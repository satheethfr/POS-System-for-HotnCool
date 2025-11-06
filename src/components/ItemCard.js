import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { colors, typography, spacing, borderRadius, shadows } from '../constants/theme';

const ItemCard = ({ item, onPress }) => {
  const renderImage = () => {
    if (item.imageUri && item.imageUri !== 'placeholder') {
      return (
        <Image
          source={{ uri: item.imageUri }}
          style={{
            width: '100%',
            height: 140,
            borderTopLeftRadius: borderRadius.lg,
            borderTopRightRadius: borderRadius.lg,
          }}
          resizeMode="cover"
        />
      );
    } else {
      const initial = item.name.charAt(0).toUpperCase();
      // Use subtle background color for all categories
      return (
        <View style={{
          backgroundColor: colors.bgSecondary, // Very Light Blue
          width: '100%',
          height: 140,
          borderTopLeftRadius: borderRadius.lg,
          borderTopRightRadius: borderRadius.lg,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Text style={{
            fontSize: typography['4xl'],
            fontWeight: typography.bold,
            color: colors.primary,
            letterSpacing: typography.letterSpacing.tight,
          }}>
            {initial}
          </Text>
        </View>
      );
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: colors.bgPrimary,
        borderRadius: borderRadius.lg,
        ...shadows.sm,
        marginBottom: spacing.lg,
        overflow: 'hidden',
        flex: 1,
        marginHorizontal: spacing.sm,
        borderWidth: 1,
        borderColor: colors.border,
      }}
      activeOpacity={0.8}
    >
      <View style={{ position: 'relative' }}>
        {renderImage()}
        {item.isBestSelling && (
          <View style={{
            position: 'absolute',
            top: spacing.md,
            right: spacing.md,
            backgroundColor: colors.bestSelling,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.sm,
            borderRadius: borderRadius.full,
            ...shadows.sm,
            borderWidth: 1,
            borderColor: colors.border,
          }}>
            <Text style={{
              fontSize: typography.xs,
              fontWeight: typography.semibold,
              color: colors.bestSellingText,
              letterSpacing: typography.letterSpacing.wide,
            }}>
              BEST
            </Text>
          </View>
        )}
      </View>
      <View style={{ padding: spacing.lg }}>
        <Text style={{
          fontSize: typography.lg,
          fontWeight: typography.semibold,
          marginBottom: spacing.sm,
          color: colors.textPrimary,
          letterSpacing: typography.letterSpacing.tight,
        }} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={{
          fontSize: typography.xl,
          fontWeight: typography.bold,
          color: colors.primary,
          letterSpacing: typography.letterSpacing.normal,
        }}>
          Rs. {item.price.toFixed(2)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default ItemCard;
