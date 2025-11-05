import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../constants/theme';

const BillListItem = ({ bill, onPress }) => {
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: colors.bgPrimary,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        marginBottom: spacing.md,
        marginHorizontal: spacing.lg,
        ...shadows.md,
      }}
      activeOpacity={0.85}
    >
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: typography.base,
            fontWeight: typography.semibold,
            color: colors.textPrimary,
            marginBottom: spacing.xs,
          }}>
            {formatDate(bill.date)}
          </Text>
          <Text style={{
            fontSize: typography.sm,
            color: colors.textSecondary,
            fontWeight: typography.medium,
          }}>
            {icons.history} {bill.items.length} item{bill.items.length !== 1 ? 's' : ''}
          </Text>
        </View>
        <View style={{
          backgroundColor: colors.primaryLight + '20',
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
          borderRadius: borderRadius.md,
        }}>
          <Text style={{
            fontSize: typography.xl,
            fontWeight: typography.extrabold,
            color: colors.primary,
          }}>
            ${bill.totalAmount.toFixed(2)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default BillListItem;
