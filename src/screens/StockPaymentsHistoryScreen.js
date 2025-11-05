import React, { useState, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
import { getStockPayments } from '../utils/storage';
import { colors, typography, spacing, borderRadius, shadows } from '../constants/theme';

const StockPaymentsHistoryScreen = () => {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    loadPayments();
  }, []);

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

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getUnitLabel = (unitType) => {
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
    <View style={{
      backgroundColor: colors.bgPrimary,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      marginBottom: spacing.md,
      marginHorizontal: spacing.lg,
      ...shadows.md,
    }}>
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: spacing.sm,
      }}>
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: typography.lg,
            fontWeight: typography.bold,
            color: colors.textPrimary,
            marginBottom: spacing.xs,
          }}>
            {item.stockName}
          </Text>
          <Text style={{
            fontSize: typography.sm,
            color: colors.textSecondary,
          }}>
            {item.quantity} {getUnitLabel(item.stockUnitType)}
          </Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{
            fontSize: typography.xl,
            fontWeight: typography.bold,
            color: colors.error,
          }}>
            Rs. {item.amount.toFixed(2)}
          </Text>
          <Text style={{
            fontSize: typography.xs,
            color: colors.textTertiary,
            marginTop: spacing.xs,
          }}>
            {formatDate(item.date)}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <>
      {payments.length === 0 ? (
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
            No stock payments yet
          </Text>
        </View>
      ) : (
        <FlatList
          data={payments}
          renderItem={renderPaymentItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingVertical: spacing.sm, paddingHorizontal: spacing.sm, paddingBottom: spacing.xl + 60 }}
        />
      )}
    </>
  );
};

export default StockPaymentsHistoryScreen;

