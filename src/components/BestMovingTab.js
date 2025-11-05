import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { getHistory } from '../utils/storage';
import { colors, typography, spacing, borderRadius, shadows } from '../constants/theme';

const BestMovingTab = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);
  const [rankedItems, setRankedItems] = useState([]);
  const [rankBy, setRankBy] = useState('quantity'); // 'quantity' or 'revenue'

  const calculateBestMoving = useCallback(async () => {
    try {
      const bills = await getHistory();

      // Filter by date range if dates are selected
      let filteredBills = bills;

      if (startDate || endDate) {
        const start = startDate ? new Date(startDate).setHours(0, 0, 0, 0) : 0;
        const end = endDate ? new Date(endDate).setHours(23, 59, 59, 999) : Date.now();

        filteredBills = bills.filter(bill => {
          const billDate = bill.date;
          return billDate >= start && billDate <= end;
        });
      }

      // Aggregate item sales
      const itemSales = {};

      filteredBills.forEach(bill => {
        bill.items.forEach(item => {
          if (!itemSales[item.id]) {
            itemSales[item.id] = {
              id: item.id,
              name: item.name,
              quantity: 0,
              revenue: 0,
            };
          }
          itemSales[item.id].quantity += item.quantity;
          itemSales[item.id].revenue += item.price * item.quantity;
        });
      });

      // Convert to array and sort by selected metric (quantity or revenue)
      const itemsArray = Object.values(itemSales);
      if (rankBy === 'revenue') {
        itemsArray.sort((a, b) => b.revenue - a.revenue);
      } else {
        itemsArray.sort((a, b) => b.quantity - a.quantity);
      }

      // Assign ranks (handle ties)
      const ranked = [];
      let currentRank = 1;
      let previousValue = null;
      const sortKey = rankBy === 'revenue' ? 'revenue' : 'quantity';

      itemsArray.forEach((item, index) => {
        const currentValue = item[sortKey];
        if (previousValue !== null && currentValue < previousValue) {
          currentRank = index + 1;
        }
        ranked.push({
          ...item,
          rank: currentRank,
        });
        previousValue = currentValue;
      });

      setRankedItems(ranked);
    } catch (error) {
      console.error('Error calculating best moving items:', error);
      setRankedItems([]);
    }
  }, [startDate, endDate, rankBy]);

  useFocusEffect(
    useCallback(() => {
      // Reload data when History screen comes into focus
      calculateBestMoving();
    }, [calculateBestMoving])
  );

  useEffect(() => {
    calculateBestMoving();
  }, [calculateBestMoving]);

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

  const renderItem = ({ item, index }) => {
    return (
      <View style={{
        backgroundColor: colors.bgPrimary,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        marginBottom: spacing.md,
        marginHorizontal: spacing.lg,
        ...shadows.md,
        flexDirection: 'row',
        alignItems: 'center',
      }}>
        {/* Rank */}
        <View style={{
          width: 50,
          alignItems: 'center',
          marginRight: spacing.md,
        }}>
          <Text style={{
            fontSize: typography.xl,
            fontWeight: typography.extrabold,
            color: colors.primary,
          }}>
            #{item.rank}
          </Text>
        </View>

        {/* Item Info */}
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: typography.lg,
            fontWeight: typography.bold,
            color: colors.textPrimary,
            marginBottom: spacing.xs,
          }}>
            {item.name}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{
              fontSize: typography.base,
              color: colors.textSecondary,
              marginRight: spacing.md,
            }}>
              Qty: {item.quantity}
            </Text>
            <Text style={{
              fontSize: typography.base,
              fontWeight: typography.semibold,
              color: colors.success,
            }}>
              Rs. {item.revenue.toFixed(2)}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: spacing.xl + 60 }}>
      {/* Ranking Mode Toggle */}
      <View style={{
        backgroundColor: colors.bgPrimary,
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        marginHorizontal: spacing.lg,
        marginTop: spacing.lg,
        marginBottom: spacing.md,
        ...shadows.sm,
      }}>
        <Text style={{
          fontSize: typography.sm,
          fontWeight: typography.semibold,
          color: colors.textPrimary,
          marginBottom: spacing.sm,
        }}>
          Rank By
        </Text>
        <View style={{
          flexDirection: 'row',
          backgroundColor: colors.bgTertiary,
          borderRadius: borderRadius.xl,
          padding: spacing.xs,
          ...shadows.sm,
        }}>
          <TouchableOpacity
            onPress={() => setRankBy('quantity')}
            style={{
              flex: 1,
              paddingVertical: spacing.sm,
              paddingHorizontal: spacing.xs,
              borderRadius: borderRadius.lg,
              backgroundColor: rankBy === 'quantity' ? colors.primary : 'transparent',
              alignItems: 'center',
              justifyContent: 'center',
              marginHorizontal: spacing.xs / 2,
            }}
            activeOpacity={0.7}
          >
            <Text style={{
              fontSize: typography.xs,
              fontWeight: rankBy === 'quantity' ? typography.bold : typography.semibold,
              color: rankBy === 'quantity' ? colors.textLight : colors.textSecondary,
              letterSpacing: 0.3,
            }}>
              Quantity
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setRankBy('revenue')}
            style={{
              flex: 1,
              paddingVertical: spacing.sm,
              paddingHorizontal: spacing.xs,
              borderRadius: borderRadius.lg,
              backgroundColor: rankBy === 'revenue' ? colors.primary : 'transparent',
              alignItems: 'center',
              justifyContent: 'center',
              marginHorizontal: spacing.xs / 2,
            }}
            activeOpacity={0.7}
          >
            <Text style={{
              fontSize: typography.xs,
              fontWeight: rankBy === 'revenue' ? typography.bold : typography.semibold,
              color: rankBy === 'revenue' ? colors.textLight : colors.textSecondary,
              letterSpacing: 0.3,
            }}>
              Revenue
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Date Range Selector */}
      <View style={{
        backgroundColor: colors.bgPrimary,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        marginHorizontal: spacing.lg,
        marginBottom: spacing.md,
        ...shadows.md,
      }}>
        <Text style={{
          fontSize: typography.base,
          fontWeight: typography.bold,
          color: colors.textPrimary,
          marginBottom: spacing.md,
        }}>
          Date Range
        </Text>

        <View style={{ flexDirection: 'row', marginBottom: spacing.md }}>
          <View style={{ flex: 1, marginRight: spacing.sm }}>
            <Text style={{
              fontSize: typography.sm,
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
                padding: spacing.md,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            >
              <Text style={{
                fontSize: typography.base,
                color: colors.textPrimary,
              }}>
                {formatDate(startDate)}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={{ flex: 1, marginLeft: spacing.sm }}>
            <Text style={{
              fontSize: typography.sm,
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
                padding: spacing.md,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            >
              <Text style={{
                fontSize: typography.base,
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
            padding: spacing.sm,
            alignItems: 'center',
          }}
        >
          <Text style={{
            fontSize: typography.sm,
            color: colors.textSecondary,
            fontWeight: typography.semibold,
          }}>
            Clear Dates (Show All)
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

      {/* Ranked Items List */}
      {rankedItems.length === 0 ? (
        <View style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: spacing['3xl'],
        }}>
          <Text style={{
            fontSize: typography.xl,
            color: colors.textTertiary,
            fontWeight: typography.medium,
          }}>
            No sales data found
          </Text>
        </View>
      ) : (
        <View style={{ marginHorizontal: spacing.lg }}>
          {rankedItems.map((item) => (
            <View key={item.id}>
              {renderItem({ item })}
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
};

export default BestMovingTab;

