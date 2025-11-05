import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, Platform, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { getHistory, getStockPayments } from '../utils/storage';
import { colors, typography, spacing, borderRadius, shadows } from '../constants/theme';

const ProfitCheckerTab = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);
  const [revenue, setRevenue] = useState(0);
  const [expenses, setExpenses] = useState(0);
  const [profit, setProfit] = useState(0);
  const [profitMargin, setProfitMargin] = useState(0);

  const calculateProfit = useCallback(async () => {
    try {
      const bills = await getHistory();
      const payments = await getStockPayments();

      // Filter by date range if dates are selected
      let filteredBills = bills;
      let filteredPayments = payments;

      if (startDate || endDate) {
        const start = startDate ? new Date(startDate).setHours(0, 0, 0, 0) : 0;
        const end = endDate ? new Date(endDate).setHours(23, 59, 59, 999) : Date.now();

        filteredBills = bills.filter(bill => {
          const billDate = bill.date;
          return billDate >= start && billDate <= end;
        });

        filteredPayments = payments.filter(payment => {
          const paymentDate = payment.date;
          return paymentDate >= start && paymentDate <= end;
        });
      }

      // Calculate revenue from bills
      const totalRevenue = filteredBills.reduce((sum, bill) => sum + bill.totalAmount, 0);

      // Calculate expenses from stock payments
      const totalExpenses = filteredPayments.reduce((sum, payment) => sum + payment.amount, 0);

      // Calculate profit and margin
      const totalProfit = totalRevenue - totalExpenses;
      const margin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;

      setRevenue(totalRevenue);
      setExpenses(totalExpenses);
      setProfit(totalProfit);
      setProfitMargin(margin);
    } catch (error) {
      console.error('Error calculating profit:', error);
    }
  }, [startDate, endDate]);

  useFocusEffect(
    useCallback(() => {
      // Reload data when History screen comes into focus
      calculateProfit();
    }, [calculateProfit])
  );

  useEffect(() => {
    calculateProfit();
  }, [calculateProfit]);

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
    <View style={{ flex: 1, padding: spacing.lg }}>
      {/* Date Range Selector */}
      <View style={{
        backgroundColor: colors.bgPrimary,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        marginBottom: spacing.lg,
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

      {/* Profit/Loss Summary Cards */}
      <View style={{ flex: 1 }}>
        {/* Revenue Card */}
        <View style={{
          backgroundColor: colors.bgPrimary,
          borderRadius: borderRadius.lg,
          padding: spacing.lg,
          marginBottom: spacing.md,
          ...shadows.md,
        }}>
          <Text style={{
            fontSize: typography.sm,
            color: colors.textSecondary,
            marginBottom: spacing.xs,
          }}>
            Total Revenue
          </Text>
          <Text style={{
            fontSize: typography['2xl'],
            fontWeight: typography.extrabold,
            color: colors.success,
          }}>
            Rs. {revenue.toFixed(2)}
          </Text>
        </View>

        {/* Expenses Card */}
        <View style={{
          backgroundColor: colors.bgPrimary,
          borderRadius: borderRadius.lg,
          padding: spacing.lg,
          marginBottom: spacing.md,
          ...shadows.md,
        }}>
          <Text style={{
            fontSize: typography.sm,
            color: colors.textSecondary,
            marginBottom: spacing.xs,
          }}>
            Total Expenses
          </Text>
          <Text style={{
            fontSize: typography['2xl'],
            fontWeight: typography.extrabold,
            color: colors.error,
          }}>
            Rs. {expenses.toFixed(2)}
          </Text>
        </View>

        {/* Profit/Loss Card */}
        <View style={{
          backgroundColor: profit >= 0 ? colors.success : colors.error,
          borderRadius: borderRadius.lg,
          padding: spacing.lg,
          marginBottom: spacing.md,
          ...shadows.md,
        }}>
          <Text style={{
            fontSize: typography.sm,
            color: colors.textLight,
            marginBottom: spacing.xs,
            opacity: 0.9,
          }}>
            {profit >= 0 ? 'Profit' : 'Loss'}
          </Text>
          <Text style={{
            fontSize: typography['3xl'],
            fontWeight: typography.extrabold,
            color: colors.textLight,
          }}>
            Rs. {Math.abs(profit).toFixed(2)}
          </Text>
        </View>

        {/* Profit Margin Card */}
        <View style={{
          backgroundColor: colors.bgPrimary,
          borderRadius: borderRadius.lg,
          padding: spacing.lg,
          ...shadows.md,
        }}>
          <Text style={{
            fontSize: typography.sm,
            color: colors.textSecondary,
            marginBottom: spacing.xs,
          }}>
            Profit Margin
          </Text>
          <Text style={{
            fontSize: typography['2xl'],
            fontWeight: typography.extrabold,
            color: profitMargin >= 0 ? colors.success : colors.error,
          }}>
            {profitMargin.toFixed(2)}%
          </Text>
        </View>
      </View>
    </View>
  );
};

export default ProfitCheckerTab;

