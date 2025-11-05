import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getItems, saveItems } from '../utils/storage';
import { getDefaultItems } from '../utils/defaultData';
import GradientHeader from '../components/GradientHeader';
import GradientBackground from '../components/GradientBackground';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../constants/theme';

const ItemsScreen = ({ navigation }) => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  // Define applyFilters FIRST so it's available when loadItems uses it
  const applyFilters = (itemsList, query, filter) => {
    let filtered = [...itemsList];

    // Apply search query
    if (query.trim()) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase())
      );
    }

    // Apply category filter
    if (filter !== 'All') {
      if (filter === 'Best Selling') {
        filtered = filtered.filter(item => item.isBestSelling);
      } else {
        filtered = filtered.filter(item => item.category === filter);
      }
    }

    setFilteredItems(filtered);
  };

  const loadItems = async () => {
    try {
      console.log('ItemsScreen: Loading items...');
      const loadedItems = await getItems();
      console.log('ItemsScreen: Loaded', loadedItems.length, 'items');
      
      if (loadedItems.length === 0) {
        try {
          console.log('ItemsScreen: No items found, initializing defaults...');
          const defaultItems = getDefaultItems();
          console.log('ItemsScreen: Generated', defaultItems.length, 'default items');
          await saveItems(defaultItems);
          setItems(defaultItems);
          applyFilters(defaultItems, searchQuery, activeFilter);
          console.log('ItemsScreen: Default items initialized');
        } catch (uuidError) {
          console.error('Error generating default items (UUID issue):', uuidError);
          setItems([]);
          setFilteredItems([]);
        }
      } else {
        console.log('ItemsScreen: Using existing items');
        setItems(loadedItems);
        applyFilters(loadedItems, searchQuery, activeFilter);
      }
    } catch (error) {
      console.error('Error loading items:', error);
      setItems([]);
      setFilteredItems([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      console.log('ItemsScreen: Screen focused');
      loadItems();
    }, [])
  );

  const handleSearchChange = (text) => {
    setSearchQuery(text);
    applyFilters(items, text, activeFilter);
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    applyFilters(items, searchQuery, filter);
  };

  const handleEditItem = (item) => {
    // Navigate back to ManageItemsScreen and pass the item to edit
    navigation.navigate('ManageItemsMain', { editItem: item });
  };

  const handleDeleteItem = (item) => {
    Alert.alert(
      'Delete Item',
      `Are you sure you want to delete "${item.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const updatedItems = items.filter((i) => i.id !== item.id);
              await saveItems(updatedItems);
              setItems(updatedItems);
              applyFilters(updatedItems, searchQuery, activeFilter);
            } catch (error) {
              Alert.alert('Error', 'Failed to delete item');
              console.error('Error deleting item:', error);
            }
          },
        },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={{
      backgroundColor: colors.bgSecondary,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      marginBottom: spacing.md,
      marginHorizontal: spacing.lg,
      ...shadows.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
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
          fontSize: typography.base,
          color: colors.textSecondary,
          marginBottom: spacing.xs,
        }}>
          Rs. {item.price.toFixed(2)} • {item.category}
        </Text>
        {item.isBestSelling && (
          <View style={{
            alignSelf: 'flex-start',
            backgroundColor: colors.bestSelling,
            paddingHorizontal: spacing.sm,
            paddingVertical: spacing.xs,
            borderRadius: borderRadius.full,
            marginTop: spacing.xs,
          }}>
            <Text style={{
              fontSize: typography.xs,
              fontWeight: typography.bold,
              color: colors.bestSellingText,
            }}>
              {icons.best} BEST SELLING
            </Text>
          </View>
        )}
      </View>
      <View style={{ flexDirection: 'row' }}>
        <TouchableOpacity
          onPress={() => handleEditItem(item)}
          style={{
            backgroundColor: colors.primary,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.md,
            borderRadius: borderRadius.md,
            marginRight: spacing.sm,
            ...shadows.sm,
          }}
          activeOpacity={0.8}
        >
          <Text style={{
            color: colors.textLight,
            fontWeight: typography.bold,
            fontSize: typography.sm,
          }}>
            {icons.edit} Edit
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleDeleteItem(item)}
          style={{
            backgroundColor: colors.secondary,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.md,
            borderRadius: borderRadius.md,
            ...shadows.sm,
          }}
          activeOpacity={0.8}
        >
          <Text style={{
            color: colors.textLight,
            fontWeight: typography.bold,
            fontSize: typography.sm,
          }}>
            {icons.delete} Delete
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <GradientBackground style={{ backgroundColor: colors.bgSecondary }}>
      {/* Header */}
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
          Items
        </Text>

        {/* Search Bar */}
        <View style={{
          marginBottom: spacing.md,
        }}>
          <TextInput
            style={{
              backgroundColor: colors.bgSecondary,
              borderRadius: borderRadius.lg,
              paddingHorizontal: spacing.lg,
              paddingVertical: spacing.md,
              fontSize: typography.base,
              color: colors.textPrimary,
              ...shadows.sm,
            }}
            placeholder="Search items..."
            placeholderTextColor={colors.textTertiary}
            value={searchQuery}
            onChangeText={handleSearchChange}
          />
        </View>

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
                  onPress={() => handleFilterChange(filter)}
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

      {/* Items List */}
      {filteredItems.length === 0 ? (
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
            {searchQuery ? 'No items found matching your search' : 'No items found'}
          </Text>
        </View>
      ) : (
        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: spacing.xl + 60 }}
        >
          <FlatList
            data={filteredItems}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        </ScrollView>
      )}
    </GradientBackground>
  );
};

export default ItemsScreen;

