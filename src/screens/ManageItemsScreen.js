import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getItems, saveItems, getHistory } from '../utils/storage';
import { exportAllData, importAllData } from '../utils/storage';
import Share from 'react-native-share';
import DocumentPicker from 'react-native-document-picker';
import ItemCard from '../components/ItemCard';
import ItemForm from '../components/ItemForm';
import { getDefaultItems } from '../utils/defaultData';

const ManageItemsScreen = () => {
  const [items, setItems] = useState([]);
  const [formVisible, setFormVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useFocusEffect(
    useCallback(() => {
      loadItems();
    }, [])
  );

  const loadItems = async () => {
    try {
      const loadedItems = await getItems();
      if (loadedItems.length === 0) {
        // Initialize with default items - wrap in try-catch to handle UUID errors
        try {
          const defaultItems = getDefaultItems();
          await saveItems(defaultItems);
          setItems(defaultItems);
        } catch (uuidError) {
          console.error('Error generating default items (UUID issue):', uuidError);
          // If UUID fails, continue with empty items - user can add manually
          setItems([]);
        }
      } else {
        setItems(loadedItems);
      }
    } catch (error) {
      console.error('Error loading items:', error);
      // Try to continue with empty items if there's an error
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
    if (editingItem) {
      // Update existing item
      updatedItems = items.map((item) =>
        item.id === itemData.id ? itemData : item
      );
    } else {
      // Add new item
      updatedItems = [...items, itemData];
    }
    await saveItems(updatedItems);
    setItems(updatedItems);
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

            // Count total quantity sold for each item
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

            // Sort items by sales quantity
            const sortedItems = Object.entries(itemSales)
              .sort(([, a], [, b]) => b - a)
              .slice(0, 10)
              .map(([itemId]) => itemId);

            // Update items with best selling flags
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
    <View style={{ backgroundColor: '#fff', borderRadius: 8, padding: 12, marginBottom: 12, marginHorizontal: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flex: 1, marginRight: 12 }}>
          <ItemCard item={item} onPress={() => {}} />
        </View>
        <View>
          <TouchableOpacity
            onPress={() => handleEditItem(item)}
            style={{ backgroundColor: '#3b82f6', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, marginBottom: 8 }}
          >
            <Text style={{ color: '#fff', fontWeight: '600' }}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleDeleteItem(item)}
            style={{ backgroundColor: '#ef4444', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 }}
          >
            <Text style={{ color: '#fff', fontWeight: '600' }}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <View style={{ backgroundColor: '#3b82f6', padding: 16, paddingTop: 48 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#fff', textAlign: 'center' }}>
          Manage Items
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }}>
        <View style={{ padding: 16 }}>
          <TouchableOpacity
            onPress={handleAddItem}
            style={{ backgroundColor: '#22c55e', borderRadius: 8, padding: 16, marginBottom: 12 }}
          >
            <Text style={{ color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 18 }}>
              + Add New Item
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleAutoCalculateBestSellers}
            style={{ backgroundColor: '#eab308', borderRadius: 8, padding: 16, marginBottom: 12 }}
          >
            <Text style={{ color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 18 }}>
              Auto-Calculate Best Sellers
            </Text>
          </TouchableOpacity>

          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity
              onPress={handleExportData}
              style={{ backgroundColor: '#a855f7', borderRadius: 8, padding: 16, flex: 1, marginRight: 12 }}
            >
              <Text style={{ color: '#fff', textAlign: 'center', fontWeight: 'bold' }}>
                Export Data
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleImportData}
              style={{ backgroundColor: '#6366f1', borderRadius: 8, padding: 16, flex: 1 }}
            >
              <Text style={{ color: '#fff', textAlign: 'center', fontWeight: 'bold' }}>
                Import Data
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={{ fontSize: 18, fontWeight: 'bold', paddingHorizontal: 16, marginBottom: 8 }}>Items ({items.length})</Text>
        <FlatList
          data={items}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />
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
    </View>
  );
};

export default ManageItemsScreen;
