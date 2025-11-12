import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getStockPayments } from '../utils/storage';
import {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
} from '../constants/theme';

const StockPaymentsHistoryScreen = ({ startDate, endDate }) => {
  const [payments, setPayments] = useState([]);
  const [filteredPayments, setFilteredPayments] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
  const insets = useSafeAreaInsets();
  const listRef = useRef(null);
  const lastOffsetRef = useRef(0);
  const SCROLL_TOP_THRESHOLD = 4;

  useFocusEffect(
    useCallback(() => {
      loadPayments();
    }, []),
  );

  useEffect(() => {
    applyDateFilter();
    setCurrentPage(1); // Reset to page 1 when filter changes
    lastOffsetRef.current = 0;
  }, [startDate, endDate, payments]);

  const scrollToTopIfNeeded = useCallback(() => {
    if (lastOffsetRef.current > SCROLL_TOP_THRESHOLD) {
      requestAnimationFrame(() => {
        listRef.current?.scrollToOffset({ offset: 0, animated: false });
        lastOffsetRef.current = 0;
      });
    }
  }, []);

  const handleListScroll = useCallback(event => {
    lastOffsetRef.current = event.nativeEvent.contentOffset.y;
  }, []);

  // Pagination logic - use useMemo to ensure safe calculations
  const { totalPages, paginatedPayments } = useMemo(() => {
    if (!filteredPayments || filteredPayments.length === 0) {
      return { totalPages: 0, paginatedPayments: [] };
    }
    const total = Math.ceil(filteredPayments.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginated = filteredPayments.slice(startIndex, endIndex);
    return { totalPages: total, paginatedPayments: paginated };
  }, [filteredPayments, currentPage, itemsPerPage]);

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
      scrollToTopIfNeeded();
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
      scrollToTopIfNeeded();
    }
  };

  const loadPayments = async () => {
    try {
      const loadedPayments = await getStockPayments();
      // Sort by date, newest first
      const sorted = loadedPayments.sort((a, b) => b.date - a.date);
      setPayments(sorted);
    } catch (error) {
      console.error('Error loading stock payments:', error);
      setPayments([]);
    }
  };

  const applyDateFilter = () => {
    if (!startDate && !endDate) {
      setFilteredPayments(payments);
      return;
    }

    const start = startDate ? new Date(startDate).setHours(0, 0, 0, 0) : 0;
    const end = endDate
      ? new Date(endDate).setHours(23, 59, 59, 999)
      : Date.now();

    const filtered = payments.filter(payment => {
      const paymentDate = payment.date;
      return paymentDate >= start && paymentDate <= end;
    });

    setFilteredPayments(filtered);
  };

  const formatDate = timestamp => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getUnitLabel = unitType => {
    const labels = {
      count: 'pieces',
      Kg: 'kg',
      g: 'g',
      liter: 'liters',
      ml: 'ml',
    };
    return labels[unitType] || unitType;
  };

  const renderPaymentItem = ({ item }) => (
    <View
      style={{
        backgroundColor: colors.bgPrimary,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        marginBottom: spacing.md,
        marginHorizontal: spacing.lg,
        ...shadows.md,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: spacing.sm,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: typography.lg,
              fontWeight: typography.bold,
              color: colors.textPrimary,
              marginBottom: spacing.xs,
            }}
          >
            {item.stockName}
          </Text>
          <Text
            style={{
              fontSize: typography.sm,
              color: colors.textSecondary,
            }}
          >
            {item.quantity} {getUnitLabel(item.stockUnitType)}
          </Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text
            style={{
              fontSize: typography.xl,
              fontWeight: typography.bold,
              color: colors.error,
            }}
          >
            Rs. {item.amount.toFixed(2)}
          </Text>
          <Text
            style={{
              fontSize: typography.xs,
              color: colors.textTertiary,
              marginTop: spacing.xs,
            }}
          >
            {formatDate(item.date)}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      {filteredPayments.length === 0 ? (
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: spacing['3xl'],
          }}
        >
          <Text
            style={{
              fontSize: typography.xl,
              color: colors.textTertiary,
              fontWeight: typography.medium,
            }}
          >
            {payments.length === 0
              ? 'No stock payments yet'
              : 'No stock payments found for selected date range'}
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            ref={listRef}
            data={paginatedPayments}
            renderItem={renderPaymentItem}
            keyExtractor={item => item.id}
            contentContainerStyle={{
              paddingVertical: spacing.sm,
              paddingHorizontal: spacing.sm,
              paddingBottom: spacing.lg + insets.bottom + spacing['3xl'],
            }}
            style={{ flex: 1 }}
            onScroll={handleListScroll}
            scrollEventThrottle={16}
            onScrollToIndexFailed={() => {
              requestAnimationFrame(() => {
                listRef.current?.scrollToOffset({ offset: 0, animated: false });
                lastOffsetRef.current = 0;
              });
            }}
          />
          {totalPages > 1 && (
            <View
              style={{
                paddingVertical: spacing.md,
                paddingHorizontal: spacing.lg,
                marginTop: spacing.lg,
                marginBottom: insets.bottom + spacing['8xl'],
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                gap: spacing.md,
              }}
            >
              <TouchableOpacity
                onPress={handlePreviousPage}
                disabled={currentPage === 1}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor:
                    currentPage === 1 ? colors.bgTertiary : colors.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                  ...shadows.sm,
                  opacity: currentPage === 1 ? 0.5 : 1,
                }}
                activeOpacity={0.7}
              >
                <Text
                  style={{
                    color:
                      currentPage === 1
                        ? colors.textSecondary
                        : colors.textLight,
                    fontSize: typography.lg,
                    fontWeight: typography.bold,
                  }}
                >
                  ‹
                </Text>
              </TouchableOpacity>
              <View
                style={{
                  minWidth: 64,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: colors.bgSecondary,
                  borderRadius: borderRadius.lg,
                  paddingHorizontal: spacing.md,
                  paddingVertical: spacing.xs,
                  ...shadows.sm,
                }}
              >
                <Text
                  style={{
                    fontSize: typography.xs,
                    fontWeight: typography.bold,
                    color: colors.textPrimary,
                    letterSpacing: 0.3,
                  }}
                >
                  {currentPage}
                </Text>
                <Text
                  style={{
                    fontSize: typography.xs,
                    color: colors.textTertiary,
                    marginHorizontal: spacing.xs / 2,
                  }}
                >
                  /
                </Text>
                <Text
                  style={{
                    fontSize: typography.xs,
                    fontWeight: typography.semibold,
                    color: colors.textSecondary,
                  }}
                >
                  {totalPages}
                </Text>
              </View>
              <TouchableOpacity
                onPress={handleNextPage}
                disabled={currentPage === totalPages}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor:
                    currentPage === totalPages
                      ? colors.bgTertiary
                      : colors.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                  ...shadows.sm,
                  opacity: currentPage === totalPages ? 0.5 : 1,
                }}
                activeOpacity={0.7}
              >
                <Text
                  style={{
                    color:
                      currentPage === totalPages
                        ? colors.textSecondary
                        : colors.textLight,
                    fontSize: typography.lg,
                    fontWeight: typography.bold,
                  }}
                >
                  ›
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </>
      )}
    </View>
  );
};

export default StockPaymentsHistoryScreen;
