import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { colors, typography, spacing, borderRadius, shadows } from '../constants/theme';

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
        ...shadows.sm,
        borderWidth: 1,
        borderColor: colors.border,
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
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Icon name="package" size={14} color={colors.textSecondary} style={{ marginRight: spacing.xs }} />
            <Text style={{
              fontSize: typography.sm,
              color: colors.textSecondary,
              fontWeight: typography.medium,
            }}>
              {bill.items.length} item{bill.items.length !== 1 ? 's' : ''}
            </Text>
          </View>
        </View>
        <Text style={{
          fontSize: typography.xl,
          fontWeight: typography.bold,
          color: colors.primary,
        }}>
          Rs. {bill.totalAmount.toFixed(2)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default BillListItem;
