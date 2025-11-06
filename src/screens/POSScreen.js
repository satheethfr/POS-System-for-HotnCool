import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useBill } from '../context/BillContext';
import { getItems } from '../utils/storage';
import { addBillToHistory } from '../utils/storage';
import { v4 as uuidv4 } from '../utils/uuid';
import NumericKeypadModal from '../components/NumericKeypadModal';
import BillSummaryModal from '../components/BillSummaryModal';
import ItemCard from '../components/ItemCard';
import GradientHeader from '../components/GradientHeader';
import GradientBackground from '../components/GradientBackground';
import { colors, typography, spacing, borderRadius, shadows } from '../constants/theme';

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
    return <ItemCard item={item} onPress={() => handleItemPress(item)} />;
  };

  const total = getTotal();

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
          marginBottom: spacing.md,
          letterSpacing: 0.3,
        }}>
          Point of Sale
        </Text>
        {/* Filter Buttons - Minimal Professional Design */}
        <View style={{
          backgroundColor: 'rgba(248, 249, 250, 0.6)', // bgTertiary with 60% opacity
          borderRadius: borderRadius.lg,
          padding: spacing.xs,
          ...shadows.sm,
          borderWidth: 1,
          borderColor: colors.border,
        }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {['All', 'Hot', 'Cool', 'Ice', 'Others', 'Best Selling'].map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <TouchableOpacity
                  key={filter}
                  onPress={() => setActiveFilter(filter)}
                  style={{
                    paddingVertical: spacing.sm,
                    paddingHorizontal: spacing.md,
                    borderRadius: borderRadius.md,
                    backgroundColor: isActive ? colors.primary : colors.bgPrimary,
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: spacing.xs / 2,
                    borderWidth: 1,
                    borderColor: isActive ? colors.primary : colors.border,
                  }}
                  activeOpacity={0.7}
                >
                  <Text style={{
                    fontWeight: isActive ? typography.bold : typography.medium,
                    fontSize: typography.sm,
                    color: isActive ? colors.textLight : colors.textSecondary,
                    textAlign: 'center',
                    letterSpacing: 0.3,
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
              backgroundColor: colors.bgTertiary,
              flex: 1,
              paddingVertical: spacing.lg,
              paddingHorizontal: spacing.md,
              borderRadius: borderRadius.lg,
              marginRight: spacing.md,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: colors.border,
              ...shadows.sm,
            }}
            activeOpacity={0.85}
          >
            <Text style={{
              color: colors.textPrimary,
              textAlign: 'center',
              fontWeight: typography.bold,
              fontSize: typography.base,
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
              borderRadius: borderRadius.lg,
              ...shadows.md,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            activeOpacity={0.85}
          >
            <Text style={{
              color: colors.textLight,
              textAlign: 'center',
              fontWeight: typography.bold,
              fontSize: typography.base,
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
