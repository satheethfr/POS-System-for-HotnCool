import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../constants/theme';

const ItemCard = ({ item, onPress }) => {
  const renderImage = () => {
    if (item.imageUri && item.imageUri !== 'placeholder') {
      return (
        <Image
          source={{ uri: item.imageUri }}
          style={{
            width: '100%',
            height: 128,
            borderTopLeftRadius: borderRadius.lg,
            borderTopRightRadius: borderRadius.lg,
          }}
          resizeMode="cover"
        />
      );
    } else {
      const initial = item.name.charAt(0).toUpperCase();
      let bgColor = colors.coolBg;
      let accentColor = colors.coolAccent;
      let categoryIcon = icons.cool;
      
      if (item.category === 'Hot') {
        bgColor = colors.hotBg;
        accentColor = colors.hotAccent;
        categoryIcon = icons.hot;
      } else if (item.category === 'Ice') {
        bgColor = colors.iceBg;
        accentColor = colors.iceAccent;
        categoryIcon = icons.ice;
      } else if (item.category === 'Others') {
        bgColor = colors.othersBg;
        accentColor = colors.othersAccent;
        categoryIcon = icons.others;
      }
      
      return (
        <View style={{
          backgroundColor: bgColor,
          width: '100%',
          height: 128,
          borderTopLeftRadius: borderRadius.lg,
          borderTopRightRadius: borderRadius.lg,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Text style={{
            fontSize: typography['4xl'],
            fontWeight: typography.extrabold,
            color: accentColor,
          }}>
            {categoryIcon} {initial}
          </Text>
        </View>
      );
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: colors.bgSecondary,
        borderRadius: borderRadius.xl,
        ...shadows.lg,
        marginBottom: spacing.lg,
        overflow: 'hidden',
        flex: 1,
        marginHorizontal: spacing.sm,
        borderWidth: 1,
        borderColor: colors.borderLight,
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
            ...shadows.md,
            borderWidth: 2,
            borderColor: colors.bestSellingLight,
          }}>
            <Text style={{
              fontSize: typography.sm,
              fontWeight: typography.black,
              color: colors.bestSellingText,
              letterSpacing: typography.letterSpacing.wide,
            }}>
              ⭐ BEST
            </Text>
          </View>
        )}
      </View>
      <View style={{ padding: spacing.lg }}>
        <Text style={{
          fontSize: typography.lg,
          fontWeight: typography.extrabold,
          marginBottom: spacing.sm,
          color: colors.textPrimary,
          letterSpacing: typography.letterSpacing.tight,
        }} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={{
          fontSize: typography.xl,
          fontWeight: typography.black,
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
