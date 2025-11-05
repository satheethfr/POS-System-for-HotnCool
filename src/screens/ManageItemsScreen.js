import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getItems, saveItems, getHistory } from '../utils/storage';
import { exportAllData, importAllData } from '../utils/storage';
import Share from 'react-native-share';
import DocumentPicker from 'react-native-document-picker';
import ItemCard from '../components/ItemCard';
import ItemForm from '../components/ItemForm';
import GradientHeader from '../components/GradientHeader';
import GradientBackground from '../components/GradientBackground';
import { getDefaultItems } from '../utils/defaultData';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../constants/theme';

const ManageItemsScreen = ({ route }) => {
  const navigation = useNavigation();
  const [items, setItems] = useState([]);
  const [formVisible, setFormVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useFocusEffect(
    useCallback(() => {
      loadItems();
      // Check if we need to open edit form from route params
      if (route?.params?.editItem) {
        setEditingItem(route.params.editItem);
        setFormVisible(true);
        // Clear the params after using them
        navigation.setParams({ editItem: undefined });
      }
    }, [navigation, route])
  );

  const loadItems = async () => {
    try {
      const loadedItems = await getItems();
      if (loadedItems.length === 0) {
        try {
          const defaultItems = getDefaultItems();
          await saveItems(defaultItems);
          setItems(defaultItems);
        } catch (uuidError) {
          console.error('Error generating default items (UUID issue):', uuidError);
          setItems([]);
        }
      } else {
        setItems(loadedItems);
      }
    } catch (error) {
      console.error('Error loading items:', error);
      setItems([]);
    }
  };

  const handleAddItem = () => {
    setEditingItem(null);
    setFormVisible(true);
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setFormVisible(true);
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
            const updatedItems = items.filter((i) => i.id !== item.id);
            await saveItems(updatedItems);
            setItems(updatedItems);
          },
        },
      ]
    );
  };

  const handleSaveItem = async (itemData) => {
    let updatedItems;
    const isNewItem = !editingItem;
    
    if (editingItem) {
      updatedItems = items.map((item) =>
        item.id === itemData.id ? itemData : item
      );
    } else {
      updatedItems = [...items, itemData];
    }
    await saveItems(updatedItems);
    setItems(updatedItems);
    // Close form
    setFormVisible(false);
    setEditingItem(null);
    
    // Navigate to Items page after adding new item (not when editing)
    if (isNewItem) {
      navigation.navigate('Items');
    }
  };

  const handleAutoCalculateBestSellers = async () => {
    Alert.alert(
      'Auto-Calculate Best Sellers',
      'This will analyze sales history and mark the top 10 items as best sellers. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Continue',
          onPress: async () => {
            const history = await getHistory();

            const itemSales = {};
            history.forEach((bill) => {
              bill.items.forEach((billItem) => {
                if (itemSales[billItem.id]) {
                  itemSales[billItem.id] += billItem.quantity;
                } else {
                  itemSales[billItem.id] = billItem.quantity;
                }
              });
            });

            const sortedItems = Object.entries(itemSales)
              .sort(([, a], [, b]) => b - a)
              .slice(0, 10)
              .map(([itemId]) => itemId);

            const updatedItems = items.map((item) => ({
              ...item,
              isBestSelling: sortedItems.includes(item.id),
            }));

            await saveItems(updatedItems);
            setItems(updatedItems);

            Alert.alert(
              'Success',
              `Marked ${sortedItems.length} items as best sellers based on sales history.`
            );
          },
        },
      ]
    );
  };

  const handleExportData = async () => {
    try {
      const data = await exportAllData();
      if (!data) {
        Alert.alert('Error', 'Failed to export data');
        return;
      }

      const jsonString = JSON.stringify(data, null, 2);
      const fileName = `beverage-pos-backup-${new Date().toISOString().split('T')[0]}.json`;

      await Share.open({
        title: 'Export Data',
        message: jsonString,
        type: 'application/json',
        filename: fileName,
      });
    } catch (error) {
      if (error.message !== 'User did not share') {
        Alert.alert('Error', 'Failed to export data: ' + error.message);
      }
    }
  };

  const handleImportData = async () => {
    try {
      const result = await DocumentPicker.pick({
        type: [DocumentPicker.types.json],
      });

      const fileUri = result[0].uri;
      const response = await fetch(`file://${fileUri}`);
      const jsonString = await response.text();
      const data = JSON.parse(jsonString);

      Alert.alert(
        'Import Data',
        'This will overwrite all current data. Continue?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Continue',
            style: 'destructive',
            onPress: async () => {
              const success = await importAllData(data);
              if (success) {
                await loadItems();
                Alert.alert('Success', 'Data imported successfully');
              } else {
                Alert.alert('Error', 'Failed to import data');
              }
            },
          },
        ]
      );
    } catch (error) {
      if (error.code !== 'DOCUMENT_PICKER_CANCELED') {
        Alert.alert('Error', 'Failed to import data: ' + error.message);
      }
    }
  };

  const renderItem = ({ item }) => (
    <View style={{
      backgroundColor: colors.bgPrimary,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      marginBottom: spacing.md,
      marginHorizontal: spacing.lg,
      ...shadows.md,
    }}>
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <View style={{ flex: 1, marginRight: spacing.md }}>
          <ItemCard item={item} onPress={() => {}} />
        </View>
        <View>
          <TouchableOpacity
            onPress={() => handleEditItem(item)}
            style={{
              backgroundColor: colors.primary,
              paddingHorizontal: spacing.lg,
              paddingVertical: spacing.sm,
              borderRadius: borderRadius.md,
              alignItems: 'center',
              minWidth: 80,
              marginBottom: spacing.sm,
            }}
            activeOpacity={0.85}
          >
            <Text style={{
              color: colors.textLight,
              fontWeight: typography.semibold,
              fontSize: typography.sm,
            }}>
              {icons.edit} Edit
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleDeleteItem(item)}
            style={{
              backgroundColor: colors.secondary,
              paddingHorizontal: spacing.lg,
              paddingVertical: spacing.sm,
              borderRadius: borderRadius.md,
              alignItems: 'center',
              minWidth: 80,
            }}
            activeOpacity={0.85}
          >
            <Text style={{
              color: colors.textLight,
              fontWeight: typography.semibold,
              fontSize: typography.sm,
            }}>
              {icons.delete} Delete
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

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
          textAlign: 'center',
          letterSpacing: 0.5,
        }}>
          {icons.manage} Manage Items
        </Text>
      </GradientHeader>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: spacing.xl + 60 }}>
        <View style={{ padding: spacing.lg }}>
          {/* Add New Item Button */}
          <TouchableOpacity
            onPress={handleAddItem}
            style={{
              backgroundColor: colors.success,
              borderRadius: borderRadius.lg,
              paddingVertical: spacing.lg,
              paddingHorizontal: spacing.md,
              marginBottom: spacing.md,
              ...shadows.md,
            }}
            activeOpacity={0.85}
          >
            <Text style={{
              color: colors.textLight,
              textAlign: 'center',
              fontWeight: typography.bold,
              fontSize: typography.lg,
            }}>
              {icons.add} Add New Item
            </Text>
          </TouchableOpacity>

          {/* Auto-Calculate Best Sellers */}
          <TouchableOpacity
            onPress={handleAutoCalculateBestSellers}
            style={{
              backgroundColor: colors.accent,
              borderRadius: borderRadius.lg,
              paddingVertical: spacing.lg,
              paddingHorizontal: spacing.md,
              marginBottom: spacing.md,
              ...shadows.md,
            }}
            activeOpacity={0.85}
          >
            <Text style={{
              color: colors.textLight,
              textAlign: 'center',
              fontWeight: typography.bold,
              fontSize: typography.lg,
            }}>
              {icons.best} Auto-Calculate Best Sellers
            </Text>
          </TouchableOpacity>

          {/* View Items Button */}
          <TouchableOpacity
            onPress={() => navigation.navigate('Items')}
            style={{
              backgroundColor: colors.info,
              borderRadius: borderRadius.lg,
              paddingVertical: spacing.lg,
              paddingHorizontal: spacing.md,
              marginBottom: spacing.md,
              ...shadows.md,
            }}
            activeOpacity={0.85}
          >
            <Text style={{
              color: colors.textLight,
              textAlign: 'center',
              fontWeight: typography.bold,
              fontSize: typography.lg,
            }}>
              📦 View All Items
            </Text>
          </TouchableOpacity>

          {/* Stocks Button */}
          <TouchableOpacity
            onPress={() => navigation.navigate('Stocks')}
            style={{
              backgroundColor: colors.accent,
              borderRadius: borderRadius.lg,
              paddingVertical: spacing.lg,
              paddingHorizontal: spacing.md,
              marginBottom: spacing.md,
              ...shadows.md,
            }}
            activeOpacity={0.85}
          >
            <Text style={{
              color: colors.textLight,
              textAlign: 'center',
              fontWeight: typography.bold,
              fontSize: typography.lg,
            }}>
              📦 Stocks
            </Text>
          </TouchableOpacity>

          {/* Export/Import Buttons */}
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity
              onPress={handleExportData}
              style={{
                backgroundColor: colors.primaryLight,
                borderRadius: borderRadius.lg,
                paddingVertical: spacing.lg,
                paddingHorizontal: spacing.md,
                flex: 1,
                marginRight: spacing.md,
                alignItems: 'center',
                ...shadows.md,
              }}
              activeOpacity={0.85}
            >
              <Text style={{
                color: colors.textLight,
                textAlign: 'center',
                fontWeight: typography.bold,
                fontSize: typography.base,
              }}>
                {icons.export} Export
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleImportData}
              style={{
                backgroundColor: colors.primary,
                borderRadius: borderRadius.lg,
                paddingVertical: spacing.lg,
                paddingHorizontal: spacing.md,
                flex: 1,
                alignItems: 'center',
                ...shadows.md,
              }}
              activeOpacity={0.85}
            >
              <Text style={{
                color: colors.textLight,
                textAlign: 'center',
                fontWeight: typography.bold,
                fontSize: typography.base,
              }}>
                {icons.import} Import
              </Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>

      <ItemForm
        visible={formVisible}
        onClose={() => {
          setFormVisible(false);
          setEditingItem(null);
        }}
        item={editingItem}
        onSave={handleSaveItem}
      />
    </GradientBackground>
  );
};

export default ManageItemsScreen;
