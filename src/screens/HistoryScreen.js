import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { getHistory, getStockPayments } from '../utils/storage';
import BillListItem from '../components/BillListItem';
import GradientHeader from '../components/GradientHeader';
import GradientBackground from '../components/GradientBackground';
import StockPaymentsHistoryScreen from './StockPaymentsHistoryScreen';
import ProfitCheckerTab from '../components/ProfitCheckerTab';
import BestMovingTab from '../components/BestMovingTab';
import { colors, typography, spacing, borderRadius, shadows } from '../constants/theme';

const HistoryScreen = ({ navigation }) => {
  const [history, setHistory] = useState([]);
  const [filteredHistory, setFilteredHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('sales'); // 'sales', 'stockPayments', 'profitChecker', 'bestMoving'
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const loadHistory = useCallback(async () => {
    try {
      const loadedHistory = await getHistory();
      console.log('HistoryScreen: Total history loaded:', loadedHistory.length);
      // Sort by date, newest first
      const sorted = loadedHistory.sort((a, b) => b.date - a.date);
      console.log('HistoryScreen: Setting history to:', sorted.length, 'items');
      setHistory(sorted);
    } catch (error) {
      console.error('Error loading history:', error);
      setHistory([]);
      setFilteredHistory([]);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadHistory();
      // Force refresh of Profit and Best Moving tabs when screen comes into focus
      // The key prop will cause them to remount and reload
    }, [loadHistory])
  );

  // Reload when tab changes to ensure fresh data
  useEffect(() => {
    if (activeTab === 'sales') {
      loadHistory();
    }
  }, [activeTab, loadHistory]);

  // Apply date filter whenever history, startDate, or endDate changes
  useEffect(() => {
    if (!history || history.length === 0) {
      console.log('HistoryScreen: No history, setting filteredHistory to empty');
      setFilteredHistory([]);
      return;
    }

    if (!startDate && !endDate) {
      console.log('HistoryScreen: No date filters, setting filteredHistory to all', history.length, 'items');
      setFilteredHistory(history);
      return;
    }

    const start = startDate ? new Date(startDate).setHours(0, 0, 0, 0) : 0;
    const end = endDate ? new Date(endDate).setHours(23, 59, 59, 999) : Date.now();

    const filtered = history.filter(bill => {
      const billDate = bill.date;
      return billDate >= start && billDate <= end;
    });

    console.log('HistoryScreen: Date filtered history:', filtered.length, 'items');
    setFilteredHistory(filtered);
    setCurrentPage(1); // Reset to page 1 when filter changes
  }, [startDate, endDate, history]);

  // Pagination logic - use useMemo to ensure safe calculations
  const { totalPages, paginatedHistory } = useMemo(() => {
    if (!filteredHistory || filteredHistory.length === 0) {
      console.log('HistoryScreen: Pagination - No filtered history');
      return { totalPages: 0, paginatedHistory: [] };
    }
    const total = Math.ceil(filteredHistory.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginated = filteredHistory.slice(startIndex, endIndex);
    console.log('HistoryScreen: Pagination - Total:', filteredHistory.length, 'items, Pages:', total, 'Current page:', currentPage, 'Showing:', paginated.length, 'items');
    console.log('HistoryScreen: Pagination - Will show buttons?', total > 1);
    if (total > 1) {
      console.log('HistoryScreen: Pagination controls should be visible!');
    }
    return { totalPages: total, paginatedHistory: paginated };
  }, [filteredHistory, currentPage, itemsPerPage]);

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleBillPress = (bill) => {
    navigation.navigate('BillDetail', { bill });
  };

  const renderItem = ({ item }) => (
    <BillListItem bill={item} onPress={() => handleBillPress(item)} />
  );

  const formatDate = (date) => {
    if (!date) return 'Select Date';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleStartDateChange = (event, selectedDate) => {
    setShowStartPicker(Platform.OS === 'ios');
    if (selectedDate && event.type !== 'dismissed') {
      setStartDate(selectedDate);
    }
  };

  const handleEndDateChange = (event, selectedDate) => {
    setShowEndPicker(Platform.OS === 'ios');
    if (selectedDate && event.type !== 'dismissed') {
      setEndDate(selectedDate);
    }
  };

  const clearDates = () => {
    setStartDate(null);
    setEndDate(null);
  };

  return (
    <GradientBackground style={{ backgroundColor: colors.bgSecondary }}>
      {/* Modern Header - Red to Blue Gradient */}
      <GradientHeader 
        style={{
          paddingTop: spacing['3xl'],
          paddingBottom: spacing.xl,
          paddingHorizontal: spacing.lg,
          ...shadows.xl,
        }}
        imageSource={require('../../Header_bg.png')}
        imageOpacity={1.0}
      >
        <Text style={{
          fontSize: typography['2xl'],
          fontWeight: typography.bold,
          color: colors.textLight,
          textAlign: 'center',
          letterSpacing: 0.3,
        }}>
          History
        </Text>
      </GradientHeader>

      {/* Toggle Buttons - 4 Tabs - Compact Professional Design */}
      <View style={{
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.md,
        paddingBottom: spacing.sm,
      }}>
        <View style={{
          flexDirection: 'row',
          backgroundColor: colors.bgTertiary,
          borderRadius: borderRadius.xl,
          padding: spacing.xs,
          ...shadows.sm,
        }}>
          <TouchableOpacity
            onPress={() => setActiveTab('sales')}
            style={{
              flex: 1,
              paddingVertical: spacing.sm,
              paddingHorizontal: spacing.xs,
              borderRadius: borderRadius.lg,
              backgroundColor: activeTab === 'sales' ? colors.primary : 'transparent',
              alignItems: 'center',
              justifyContent: 'center',
              marginHorizontal: spacing.xs / 2,
            }}
            activeOpacity={0.7}
          >
            <Text style={{
              fontSize: typography.xs,
              fontWeight: activeTab === 'sales' ? typography.bold : typography.semibold,
              color: activeTab === 'sales' ? colors.textLight : colors.textSecondary,
              letterSpacing: 0.3,
            }}>
              Sales
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('stockPayments')}
            style={{
              flex: 1,
              paddingVertical: spacing.sm,
              paddingHorizontal: spacing.xs,
              borderRadius: borderRadius.lg,
              backgroundColor: activeTab === 'stockPayments' ? colors.primary : 'transparent',
              alignItems: 'center',
              justifyContent: 'center',
              marginHorizontal: spacing.xs / 2,
            }}
            activeOpacity={0.7}
          >
            <Text style={{
              fontSize: typography.xs,
              fontWeight: activeTab === 'stockPayments' ? typography.bold : typography.semibold,
              color: activeTab === 'stockPayments' ? colors.textLight : colors.textSecondary,
              letterSpacing: 0.3,
            }}>
              Stock
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('profitChecker')}
            style={{
              flex: 1,
              paddingVertical: spacing.sm,
              paddingHorizontal: spacing.xs,
              borderRadius: borderRadius.lg,
              backgroundColor: activeTab === 'profitChecker' ? colors.primary : 'transparent',
              alignItems: 'center',
              justifyContent: 'center',
              marginHorizontal: spacing.xs / 2,
            }}
            activeOpacity={0.7}
          >
            <Text style={{
              fontSize: typography.xs,
              fontWeight: activeTab === 'profitChecker' ? typography.bold : typography.semibold,
              color: activeTab === 'profitChecker' ? colors.textLight : colors.textSecondary,
              letterSpacing: 0.3,
            }}>
              Profit
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('bestMoving')}
            style={{
              flex: 1,
              paddingVertical: spacing.sm,
              paddingHorizontal: spacing.xs,
              borderRadius: borderRadius.lg,
              backgroundColor: activeTab === 'bestMoving' ? colors.primary : 'transparent',
              alignItems: 'center',
              justifyContent: 'center',
              marginHorizontal: spacing.xs / 2,
            }}
            activeOpacity={0.7}
          >
            <Text style={{
              fontSize: typography.xs,
              fontWeight: activeTab === 'bestMoving' ? typography.bold : typography.semibold,
              color: activeTab === 'bestMoving' ? colors.textLight : colors.textSecondary,
              letterSpacing: 0.3,
            }}>
              Best
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Date Filter - Only show for Sales and Stock Payments tabs */}
      {(activeTab === 'sales' || activeTab === 'stockPayments') && (
        <View style={{
          backgroundColor: colors.bgPrimary,
          borderRadius: borderRadius.lg,
          padding: spacing.md,
          marginHorizontal: spacing.lg,
          marginBottom: spacing.md,
          ...shadows.sm,
        }}>
          <Text style={{
            fontSize: typography.sm,
            fontWeight: typography.semibold,
            color: colors.textPrimary,
            marginBottom: spacing.sm,
          }}>
            Filter by Date Range
          </Text>
          <View style={{ flexDirection: 'row', marginBottom: spacing.sm }}>
            <View style={{ flex: 1, marginRight: spacing.sm }}>
              <Text style={{
                fontSize: typography.xs,
                color: colors.textSecondary,
                marginBottom: spacing.xs,
              }}>
                Start Date
              </Text>
              <TouchableOpacity
                onPress={() => setShowStartPicker(true)}
                style={{
                  backgroundColor: colors.bgSecondary,
                  borderRadius: borderRadius.md,
                  padding: spacing.sm,
                  borderWidth: 1,
                  borderColor: colors.border,
                }}
              >
                <Text style={{
                  fontSize: typography.sm,
                  color: colors.textPrimary,
                }}>
                  {formatDate(startDate)}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{ flex: 1, marginLeft: spacing.sm }}>
              <Text style={{
                fontSize: typography.xs,
                color: colors.textSecondary,
                marginBottom: spacing.xs,
              }}>
                End Date
              </Text>
              <TouchableOpacity
                onPress={() => setShowEndPicker(true)}
                style={{
                  backgroundColor: colors.bgSecondary,
                  borderRadius: borderRadius.md,
                  padding: spacing.sm,
                  borderWidth: 1,
                  borderColor: colors.border,
                }}
              >
                <Text style={{
                  fontSize: typography.sm,
                  color: colors.textPrimary,
                }}>
                  {formatDate(endDate)}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <TouchableOpacity
            onPress={clearDates}
            style={{
              backgroundColor: colors.bgTertiary,
              borderRadius: borderRadius.md,
              padding: spacing.xs,
              alignItems: 'center',
            }}
          >
            <Text style={{
              fontSize: typography.xs,
              color: colors.textSecondary,
              fontWeight: typography.semibold,
            }}>
              Clear Dates
            </Text>
          </TouchableOpacity>
          {Platform.OS === 'android' && showStartPicker && (
            <DateTimePicker
              value={startDate || new Date()}
              mode="date"
              display="default"
              onChange={handleStartDateChange}
            />
          )}
          {Platform.OS === 'android' && showEndPicker && (
            <DateTimePicker
              value={endDate || new Date()}
              mode="date"
              display="default"
              onChange={handleEndDateChange}
            />
          )}
          {Platform.OS === 'ios' && (
            <>
              {showStartPicker && (
                <DateTimePicker
                  value={startDate || new Date()}
                  mode="date"
                  display="default"
                  onChange={handleStartDateChange}
                />
              )}
              {showEndPicker && (
                <DateTimePicker
                  value={endDate || new Date()}
                  mode="date"
                  display="default"
                  onChange={handleEndDateChange}
                />
              )}
            </>
          )}
        </View>
      )}

      {activeTab === 'sales' ? (
        filteredHistory.length === 0 ? (
          <View style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Text style={{
              fontSize: typography.xl,
              color: colors.textTertiary,
              fontWeight: typography.medium,
            }}>
              {history.length === 0 ? 'No sales history yet' : 'No sales found for selected date range'}
            </Text>
          </View>
        ) : (
          <View style={{ flex: 1 }}>
            <FlatList
              data={paginatedHistory}
              renderItem={renderItem}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ 
                paddingVertical: spacing.sm, 
                paddingHorizontal: spacing.sm,
                paddingBottom: spacing.xl + 60
              }}
              style={{ flex: 1 }}
              ListFooterComponent={
                totalPages > 1 ? (
                  <View style={{
                    marginTop: spacing.xl,
                    marginBottom: spacing.lg,
                    paddingVertical: spacing.md,
                    paddingHorizontal: spacing.lg,
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                    {/* Previous Button */}
                    <TouchableOpacity
                      onPress={handlePreviousPage}
                      disabled={currentPage === 1}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 18,
                        backgroundColor: currentPage === 1 ? colors.bgTertiary : colors.primary,
                        alignItems: 'center',
                        justifyContent: 'center',
                        ...shadows.sm,
                        opacity: currentPage === 1 ? 0.5 : 1,
                        marginRight: spacing.md,
                      }}
                      activeOpacity={0.7}
                    >
                      <Text style={{
                        color: currentPage === 1 ? colors.textSecondary : colors.textLight,
                        fontSize: typography.lg,
                        fontWeight: typography.bold,
                      }}>
                        ‹
                      </Text>
                    </TouchableOpacity>
                    
                    {/* Page Indicator */}
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      backgroundColor: colors.bgSecondary,
                      borderRadius: borderRadius.lg,
                      paddingHorizontal: spacing.sm,
                      paddingVertical: spacing.xs,
                      marginHorizontal: spacing.sm,
                      ...shadows.sm,
                    }}>
                      <Text style={{
                        fontSize: typography.xs,
                        fontWeight: typography.bold,
                        color: colors.textPrimary,
                        letterSpacing: 0.3,
                      }}>
                        {currentPage}
                      </Text>
                      <Text style={{
                        fontSize: typography.xs,
                        color: colors.textTertiary,
                        marginHorizontal: spacing.xs / 2,
                      }}>
                        /
                      </Text>
                      <Text style={{
                        fontSize: typography.xs,
                        fontWeight: typography.semibold,
                        color: colors.textSecondary,
                      }}>
                        {totalPages}
                      </Text>
                    </View>
                    
                    {/* Next Button */}
                    <TouchableOpacity
                      onPress={handleNextPage}
                      disabled={currentPage === totalPages}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 18,
                        backgroundColor: currentPage === totalPages ? colors.bgTertiary : colors.primary,
                        alignItems: 'center',
                        justifyContent: 'center',
                        ...shadows.sm,
                        opacity: currentPage === totalPages ? 0.5 : 1,
                        marginLeft: spacing.md,
                      }}
                      activeOpacity={0.7}
                    >
                      <Text style={{
                        color: currentPage === totalPages ? colors.textSecondary : colors.textLight,
                        fontSize: typography.lg,
                        fontWeight: typography.bold,
                      }}>
                        ›
                      </Text>
                    </TouchableOpacity>
                  </View>
                ) : null
              }
            />
          </View>
        )
      ) : activeTab === 'stockPayments' ? (
        <StockPaymentsHistoryScreen 
          key={activeTab} 
          startDate={startDate}
          endDate={endDate}
        />
      ) : activeTab === 'profitChecker' ? (
        <ProfitCheckerTab key={activeTab} />
      ) : (
        <BestMovingTab key={activeTab} />
      )}
    </GradientBackground>
  );
};

export default HistoryScreen;
