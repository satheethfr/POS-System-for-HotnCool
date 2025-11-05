import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useBill } from '../context/BillContext';
import { getItems } from '../utils/storage';
import { addBillToHistory } from '../utils/storage';
import { v4 as uuidv4 } from '../utils/uuid';
import NumericKeypadModal from '../components/NumericKeypadModal';
import BillSummaryModal from '../components/BillSummaryModal';
import GradientHeader from '../components/GradientHeader';
import GradientBackground from '../components/GradientBackground';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../constants/theme';

const POSScreen = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [keypadVisible, setKeypadVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [billSummaryVisible, setBillSummaryVisible] = useState(false);

  const { addItem, billItems, clearBill, getTotal } = useBill();

  useFocusEffect(
    useCallback(() => {
      console.log('POSScreen focused - reloading items...');
      loadItems();
    }, [])
  );

  useEffect(() => {
    filterItems();
  }, [items, activeFilter]);

  const loadItems = async () => {
    try {
      console.log('Loading items...');
      const loadedItems = await getItems();
      console.log('Loaded items:', loadedItems.length);
      setItems(loadedItems);
    } catch (error) {
      console.error('Error loading items:', error);
      setItems([]);
    }
  };

  const filterItems = () => {
    let filtered = [...items];

    if (activeFilter === 'Hot') {
      filtered = filtered.filter((item) => item.category === 'Hot');
    } else if (activeFilter === 'Cool') {
      filtered = filtered.filter((item) => item.category === 'Cool');
    } else if (activeFilter === 'Ice') {
      filtered = filtered.filter((item) => item.category === 'Ice');
    } else if (activeFilter === 'Others') {
      filtered = filtered.filter((item) => item.category === 'Others');
    } else if (activeFilter === 'Best Selling') {
      filtered = filtered.filter((item) => item.isBestSelling === true);
    }

    setFilteredItems(filtered);
  };

  const handleItemPress = (item) => {
    setSelectedItem(item);
    setKeypadVisible(true);
  };

  const handleQuantityConfirm = (quantity) => {
    if (selectedItem && quantity > 0) {
      addItem(selectedItem, quantity);
      setSelectedItem(null);
    }
  };

  const handleConfirmSale = async () => {
    if (billItems.length === 0) return;

    const bill = {
      id: uuidv4(),
      date: Date.now(),
      items: billItems,
      totalAmount: getTotal(),
    };

    await addBillToHistory(bill);
    clearBill();
  };

  const handleReviewBill = () => {
    if (billItems.length > 0) {
      setBillSummaryVisible(true);
    }
  };

  const getFilterIcon = (filter) => {
    return ''; // Icons removed - text only
  };

  const renderItem = ({ item }) => {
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
        let bgColor = colors.coolBg;
        let accentColor = colors.coolAccent;
        if (item.category === 'Hot') {
          bgColor = colors.hotBg;
          accentColor = colors.hotAccent;
        } else if (item.category === 'Ice') {
          bgColor = colors.iceBg;
          accentColor = colors.iceAccent;
        } else if (item.category === 'Others') {
          bgColor = colors.othersBg;
          accentColor = colors.othersAccent;
        }
        
        return (
          <View style={{
            width: '100%',
            height: 140,
            backgroundColor: bgColor,
            alignItems: 'center',
            justifyContent: 'center',
            borderTopLeftRadius: borderRadius.lg,
            borderTopRightRadius: borderRadius.lg,
          }}>
            <Text style={{
              fontSize: typography['4xl'],
              fontWeight: typography.extrabold,
              color: accentColor,
            }}>
              {initial}
            </Text>
          </View>
        );
      }
    };

    return (
      <TouchableOpacity
        onPress={() => handleItemPress(item)}
        style={{
          backgroundColor: colors.bgSecondary,
          borderRadius: borderRadius.xl,
          marginBottom: spacing.lg,
          marginHorizontal: spacing.sm,
          flex: 1,
          overflow: 'hidden',
          ...shadows.lg,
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

  const total = getTotal();

  return (
    <GradientBackground style={{ backgroundColor: colors.bgSecondary }}>
      {/* Modern Header - Red to Blue Gradient */}
      <GradientHeader style={{
        paddingTop: spacing['3xl'],
        paddingBottom: spacing.xl,
        paddingHorizontal: spacing.lg,
        ...shadows.xl,
      }}>
        <Text style={{
          fontSize: typography['2xl'],
          fontWeight: typography.extrabold,
          color: colors.textLight,
          marginBottom: spacing.md,
          letterSpacing: 0.5,
        }}>
          Point of Sale
        </Text>
        {/* Filter Buttons - Professional Segmented Control */}
        <View style={{
          backgroundColor: colors.bgTertiary,
          borderRadius: borderRadius.xl,
          padding: spacing.xs,
          ...shadows.sm,
        }}>
          <View style={{ flexDirection: 'row' }}>
            {['All', 'Hot', 'Cool', 'Ice', 'Others', 'Best Selling'].map((filter, index) => {
              const isActive = activeFilter === filter;
              return (
                <TouchableOpacity
                  key={filter}
                  onPress={() => setActiveFilter(filter)}
                  style={{
                    flex: 1,
                    paddingVertical: spacing.sm,
                    paddingHorizontal: spacing.xs,
                    borderRadius: borderRadius.lg,
                    backgroundColor: isActive ? colors.primary : 'transparent',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginHorizontal: spacing.xs / 2,
                  }}
                  activeOpacity={0.7}
                >
                  {isActive && (
                    <View style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      flexDirection: 'row',
                      borderRadius: borderRadius.lg,
                    }}>
                      {/* Red half - left side */}
                      <View style={{
                        flex: 1,
                        backgroundColor: colors.filterRed,
                        borderTopLeftRadius: borderRadius.lg,
                        borderBottomLeftRadius: borderRadius.lg,
                      }} />
                      {/* Blue half - right side */}
                      <View style={{
                        flex: 1,
                        backgroundColor: colors.filterBlue,
                        borderTopRightRadius: borderRadius.lg,
                        borderBottomRightRadius: borderRadius.lg,
                      }} />
                    </View>
                  )}
                  <Text style={{
                    fontWeight: isActive ? typography.bold : typography.semibold,
                    fontSize: typography.xs,
                    color: isActive ? colors.textLight : colors.textSecondary,
                    textAlign: 'center',
                    letterSpacing: 0.3,
                    position: 'relative',
                    zIndex: 1,
                  }}>
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </GradientHeader>

      <FlatList
        data={filteredItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{ padding: spacing.sm, paddingBottom: spacing.xl + 60 }}
        ListEmptyComponent={
          <View style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: spacing['3xl'] * 2,
          }}>
            <Text style={{
              color: colors.textTertiary,
              fontSize: typography.lg,
              fontWeight: typography.medium,
            }}>
              No items found
            </Text>
          </View>
        }
      />

      {billItems.length > 0 && (
        <View style={{
          flexDirection: 'row',
          marginHorizontal: spacing.lg,
          marginBottom: spacing.xl + 60,
          ...shadows.xl,
        }}>
          <TouchableOpacity
            onPress={() => clearBill()}
            style={{
              backgroundColor: colors.secondary,
              flex: 1,
              paddingVertical: spacing.lg,
              paddingHorizontal: spacing.md,
              borderRadius: borderRadius.xl,
              marginRight: spacing.md,
              alignItems: 'center',
              justifyContent: 'center',
              ...shadows.secondary,
            }}
            activeOpacity={0.85}
          >
            <Text style={{
              color: colors.textLight,
              textAlign: 'center',
              fontWeight: typography.extrabold,
              fontSize: typography.lg,
              letterSpacing: typography.letterSpacing.wide,
            }}>
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleReviewBill}
            style={{
              backgroundColor: colors.primary,
              flex: 2,
              paddingVertical: spacing.lg,
              paddingHorizontal: spacing.md,
              borderRadius: borderRadius.xl,
              ...shadows.primary,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            activeOpacity={0.85}
          >
            <Text style={{
              color: colors.textLight,
              textAlign: 'center',
              fontWeight: typography.bold,
              fontSize: typography.lg,
            }}>
              Review Bill • Rs. {total.toFixed(2)}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <NumericKeypadModal
        visible={keypadVisible}
        onClose={() => {
          setKeypadVisible(false);
          setSelectedItem(null);
        }}
        onConfirm={handleQuantityConfirm}
        title="How many?"
      />

      <BillSummaryModal
        visible={billSummaryVisible}
        onClose={() => setBillSummaryVisible(false)}
        onConfirmSale={handleConfirmSale}
      />
    </GradientBackground>
  );
};

export default POSScreen;
