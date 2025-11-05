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
import { getItems, saveItems, getHistory, addBillToHistory, addStockPayment, getStocks } from '../utils/storage';
import { exportAllData, importAllData } from '../utils/storage';
import { v4 as uuidv4 } from '../utils/uuid';
import Share from 'react-native-share';
import DocumentPicker from 'react-native-document-picker';
import ItemCard from '../components/ItemCard';
import ItemForm from '../components/ItemForm';
import GradientHeader from '../components/GradientHeader';
import GradientBackground from '../components/GradientBackground';
import { getDefaultItems } from '../utils/defaultData';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../constants/theme';

// ============================================================================
// TEST DATA GENERATORS - Comment out these functions to disable test data
// ============================================================================

const generateRandomSales = async () => {
  try {
    const items = await getItems();
    if (items.length === 0) {
      Alert.alert('Error', 'No items available. Please add items first.');
      return;
    }

    const bills = [];
    const now = Date.now();
    
    // Generate 40 random sales over the last 30 days
    const numberOfSales = 40;
    console.log('Generating', numberOfSales, 'random sales transactions');
    for (let i = 0; i < numberOfSales; i++) {
      const daysAgo = Math.floor(Math.random() * 30);
      const billDate = now - (daysAgo * 24 * 60 * 60 * 1000);
      
      // Random number of items per bill (1-5)
      const numItems = Math.floor(Math.random() * 5) + 1;
      const billItems = [];
      let totalAmount = 0;
      
      // Select random items
      const selectedItems = [];
      for (let j = 0; j < numItems; j++) {
        const randomItem = items[Math.floor(Math.random() * items.length)];
        if (!selectedItems.find(item => item.id === randomItem.id)) {
          const quantity = Math.floor(Math.random() * 5) + 1;
          const itemTotal = randomItem.price * quantity;
          totalAmount += itemTotal;
          billItems.push({
            ...randomItem,
            quantity,
          });
          selectedItems.push(randomItem);
        }
      }
      
      const bill = {
        id: uuidv4(),
        date: billDate,
        items: billItems,
        totalAmount: totalAmount,
      };
      
      bills.push(bill);
    }
    
    // Add all bills to history
    console.log('ManageItemsScreen: Adding', bills.length, 'bills to history...');
    for (const bill of bills) {
      await addBillToHistory(bill);
    }
    
    // Verify all bills were saved
    const verifyHistory = await getHistory();
    console.log('ManageItemsScreen: Verification - Total bills in history:', verifyHistory.length);
    
    Alert.alert('Success', `Generated ${bills.length} random sales transactions`);
    // Data will be visible when you navigate to History tab
  } catch (error) {
    console.error('Error generating random sales:', error);
    Alert.alert('Error', 'Failed to generate random sales');
  }
};

const generateRandomStockPurchases = async () => {
  try {
    const stocks = await getStocks();
    if (stocks.length === 0) {
      Alert.alert('Error', 'No stock items available. Please add stock items first.');
      return;
    }

    const payments = [];
    const now = Date.now();
    
    // Generate 15 random stock purchases over the last 30 days
    for (let i = 0; i < 15; i++) {
      const daysAgo = Math.floor(Math.random() * 30);
      const paymentDate = now - (daysAgo * 24 * 60 * 60 * 1000);
      
      // Random stock item
      const randomStock = stocks[Math.floor(Math.random() * stocks.length)];
      
      // Random quantity based on unit type
      let quantity;
      if (randomStock.unitType === 'count') {
        quantity = Math.floor(Math.random() * 50) + 10; // 10-60 pieces
      } else if (randomStock.unitType === 'Kg') {
        quantity = Math.random() * 10 + 1; // 1-11 kg
      } else if (randomStock.unitType === 'g') {
        quantity = Math.floor(Math.random() * 5000) + 500; // 500-5500g
      } else if (randomStock.unitType === 'liter') {
        quantity = Math.random() * 5 + 0.5; // 0.5-5.5 liters
      } else {
        quantity = Math.floor(Math.random() * 5000) + 500; // 500-5500ml
      }
      
      // Random amount (roughly 50-500 LKR)
      const amount = Math.random() * 450 + 50;
      
      const payment = {
        id: uuidv4(),
        stockId: randomStock.id,
        stockName: randomStock.name,
        stockUnitType: randomStock.unitType,
        quantity: parseFloat(quantity.toFixed(2)),
        amount: parseFloat(amount.toFixed(2)),
        date: paymentDate,
      };
      
      payments.push(payment);
    }
    
    // Add all payments to history
    for (const payment of payments) {
      await addStockPayment(payment);
    }
    
    Alert.alert('Success', `Generated ${payments.length} random stock purchases`);
    // Force reload - the useFocusEffect in StockPaymentsHistoryScreen will reload the data
  } catch (error) {
    console.error('Error generating random stock purchases:', error);
    Alert.alert('Error', 'Failed to generate random stock purchases');
  }
};

// ============================================================================
// END TEST DATA GENERATORS
// ============================================================================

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
              borderRadius: borderRadius.xl,
              paddingVertical: spacing.md,
              paddingHorizontal: spacing.lg,
              marginBottom: spacing.md,
              ...shadows.md,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            activeOpacity={0.8}
          >
            <Text style={{
              color: colors.textLight,
              textAlign: 'center',
              fontWeight: typography.bold,
              fontSize: typography.base,
              letterSpacing: 0.3,
            }}>
              {icons.add} Add New Item
            </Text>
          </TouchableOpacity>

          {/* Quick Actions - Compact Row */}
          <View style={{
            flexDirection: 'row',
            marginBottom: spacing.md,
          }}>
            <TouchableOpacity
              onPress={() => navigation.navigate('Items')}
              style={{
                flex: 1,
                backgroundColor: colors.info,
                borderRadius: borderRadius.lg,
                paddingVertical: spacing.md,
                paddingHorizontal: spacing.sm,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: spacing.sm,
                ...shadows.sm,
              }}
              activeOpacity={0.8}
            >
              <Text style={{
                color: colors.textLight,
                textAlign: 'center',
                fontWeight: typography.semibold,
                fontSize: typography.sm,
                letterSpacing: 0.2,
              }}>
                View Items
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('Stocks')}
              style={{
                flex: 1,
                backgroundColor: colors.accent,
                borderRadius: borderRadius.lg,
                paddingVertical: spacing.md,
                paddingHorizontal: spacing.sm,
                alignItems: 'center',
                justifyContent: 'center',
                ...shadows.sm,
              }}
              activeOpacity={0.8}
            >
              <Text style={{
                color: colors.textLight,
                textAlign: 'center',
                fontWeight: typography.semibold,
                fontSize: typography.sm,
                letterSpacing: 0.2,
              }}>
                Stocks
              </Text>
            </TouchableOpacity>
          </View>

          {/* Auto-Calculate Best Sellers */}
          <TouchableOpacity
            onPress={handleAutoCalculateBestSellers}
            style={{
              backgroundColor: colors.bgPrimary,
              borderRadius: borderRadius.xl,
              paddingVertical: spacing.md,
              paddingHorizontal: spacing.lg,
              marginBottom: spacing.md,
              borderWidth: 2,
              borderColor: colors.accent,
              alignItems: 'center',
              justifyContent: 'center',
              ...shadows.sm,
            }}
            activeOpacity={0.8}
          >
            <Text style={{
              color: colors.accent,
              textAlign: 'center',
              fontWeight: typography.bold,
              fontSize: typography.base,
              letterSpacing: 0.3,
            }}>
              {icons.best} Auto-Calculate Best Sellers
            </Text>
          </TouchableOpacity>

          {/* Export/Import Buttons */}
          <View style={{ 
            flexDirection: 'row',
          }}>
            <TouchableOpacity
              onPress={handleExportData}
              style={{
                flex: 1,
                backgroundColor: colors.primaryLight,
                borderRadius: borderRadius.lg,
                paddingVertical: spacing.md,
                paddingHorizontal: spacing.sm,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: spacing.sm,
                ...shadows.sm,
              }}
              activeOpacity={0.8}
            >
              <Text style={{
                color: colors.textLight,
                textAlign: 'center',
                fontWeight: typography.semibold,
                fontSize: typography.sm,
                letterSpacing: 0.2,
              }}>
                {icons.export} Export
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleImportData}
              style={{
                flex: 1,
                backgroundColor: colors.primary,
                borderRadius: borderRadius.lg,
                paddingVertical: spacing.md,
                paddingHorizontal: spacing.sm,
                alignItems: 'center',
                justifyContent: 'center',
                ...shadows.sm,
              }}
              activeOpacity={0.8}
            >
              <Text style={{
                color: colors.textLight,
                textAlign: 'center',
                fontWeight: typography.semibold,
                fontSize: typography.sm,
                letterSpacing: 0.2,
              }}>
                {icons.import} Import
              </Text>
            </TouchableOpacity>
          </View>

          {/* ==================================================================== */}
          {/* TEST DATA BUTTONS - Comment out this entire section to disable */}
          {/* ==================================================================== */}
          <View style={{
            marginTop: spacing.lg,
            paddingTop: spacing.lg,
            borderTopWidth: 2,
            borderTopColor: colors.border,
          }}>
            <Text style={{
              fontSize: typography.sm,
              fontWeight: typography.bold,
              color: colors.textSecondary,
              marginBottom: spacing.md,
              textAlign: 'center',
            }}>
              🧪 TEST DATA GENERATORS
            </Text>
            
            <TouchableOpacity
              onPress={generateRandomSales}
              style={{
                backgroundColor: colors.warning,
                borderRadius: borderRadius.lg,
                paddingVertical: spacing.md,
                paddingHorizontal: spacing.sm,
                marginBottom: spacing.sm,
                alignItems: 'center',
                justifyContent: 'center',
                ...shadows.sm,
              }}
              activeOpacity={0.8}
            >
              <Text style={{
                color: colors.textLight,
                textAlign: 'center',
                fontWeight: typography.semibold,
                fontSize: typography.sm,
                letterSpacing: 0.2,
              }}>
                Generate Random Sales (40 transactions)
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={generateRandomStockPurchases}
              style={{
                backgroundColor: colors.warning,
                borderRadius: borderRadius.lg,
                paddingVertical: spacing.md,
                paddingHorizontal: spacing.sm,
                alignItems: 'center',
                justifyContent: 'center',
                ...shadows.sm,
              }}
              activeOpacity={0.8}
            >
              <Text style={{
                color: colors.textLight,
                textAlign: 'center',
                fontWeight: typography.semibold,
                fontSize: typography.sm,
                letterSpacing: 0.2,
              }}>
                Generate Random Stock Purchases (15 transactions)
              </Text>
            </TouchableOpacity>
          </View>
          {/* ==================================================================== */}
          {/* END TEST DATA BUTTONS */}
          {/* ==================================================================== */}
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
