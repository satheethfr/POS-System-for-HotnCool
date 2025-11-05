import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../constants/theme';

const BillDetailScreen = ({ route }) => {
  const { bill } = route.params;

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bgSecondary }}>
      <ScrollView style={{
        flex: 1,
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.lg,
      }}>
        {/* Date Card */}
        <View style={{
          backgroundColor: colors.bgPrimary,
          borderRadius: borderRadius.lg,
          padding: spacing.lg,
          marginBottom: spacing.lg,
          ...shadows.md,
        }}>
          <Text style={{
            fontSize: typography.sm,
            color: colors.textSecondary,
            fontWeight: typography.medium,
            marginBottom: spacing.xs,
          }}>
            {icons.history} Purchase Date
          </Text>
          <Text style={{
            fontSize: typography.lg,
            fontWeight: typography.bold,
            color: colors.textPrimary,
          }}>
            {formatDate(bill.date)}
          </Text>
        </View>

        {/* Items List */}
        {bill.items.map((item) => (
          <View
            key={item.id}
            style={{
              backgroundColor: colors.bgPrimary,
              borderRadius: borderRadius.lg,
              padding: spacing.lg,
              marginBottom: spacing.md,
              ...shadows.md,
            }}
          >
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: typography.lg,
                  fontWeight: typography.bold,
                  color: colors.textPrimary,
                  marginBottom: spacing.xs,
                }}>
                  {item.name}
                </Text>
                <Text style={{
                  color: colors.textSecondary,
                  fontSize: typography.sm,
                  fontWeight: typography.medium,
                }}>
                  Rs. {item.price.toFixed(2)} × {item.quantity}
                </Text>
              </View>
              <Text style={{
                fontSize: typography.xl,
                fontWeight: typography.extrabold,
                color: colors.primary,
              }}>
                Rs. {(item.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          </View>
        ))}

        {/* Total Card */}
        <View style={{
          backgroundColor: colors.primary,
          borderRadius: borderRadius.lg,
          padding: spacing.lg,
          marginTop: spacing.md,
          marginBottom: spacing.lg,
          ...shadows.xl,
        }}>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <Text style={{
              fontSize: typography['2xl'],
              fontWeight: typography.extrabold,
              color: colors.textLight,
            }}>
              Total:
            </Text>
            <Text style={{
              fontSize: typography['3xl'],
              fontWeight: typography.extrabold,
              color: colors.textLight,
            }}>
              Rs. {bill.totalAmount.toFixed(2)}
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default BillDetailScreen;
