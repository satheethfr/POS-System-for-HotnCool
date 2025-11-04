import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useBill } from '../context/BillContext';
import { getItems } from '../utils/storage';
import { addBillToHistory } from '../utils/storage';
import { v4 as uuidv4 } from '../utils/uuid';
// ItemCard and FilterBar are now converted to inline styles, but we're using custom implementations in this screen
import NumericKeypadModal from '../components/NumericKeypadModal';
import BillSummaryModal from '../components/BillSummaryModal';

const POSScreen = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [keypadVisible, setKeypadVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [billSummaryVisible, setBillSummaryVisible] = useState(false);

  const { addItem, billItems, clearBill, getTotal } = useBill();

  // Reload items whenever the screen comes into focus (including when returning from ManageItemsScreen)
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

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => handleItemPress(item)}
      style={{
        backgroundColor: '#fff',
        borderRadius: 8,
        marginBottom: 16,
        marginHorizontal: 4,
        flex: 1,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
      activeOpacity={0.7}
    >
      <View style={{ width: '100%', height: 128, backgroundColor: item.category === 'Hot' ? '#fee2e2' : '#dbeafe', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 32, fontWeight: 'bold', color: '#4b5563' }}>
          {item.name.charAt(0).toUpperCase()}
        </Text>
      </View>
      <View style={{ padding: 12 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 4 }} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#2563eb' }}>
          ${item.price.toFixed(2)}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const total = getTotal();

  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <View style={{ padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e5e7eb' }}>
        <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 8 }}>POS Screen</Text>
        <View style={{ flexDirection: 'row' }}>
          {['All', 'Hot', 'Cool', 'Best Selling'].map((filter, index) => (
            <TouchableOpacity
              key={filter}
              onPress={() => setActiveFilter(filter)}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 20,
                backgroundColor: activeFilter === filter ? '#3b82f6' : '#e5e7eb',
                marginRight: index < 3 ? 8 : 0,
              }}
            >
              <Text style={{ fontWeight: '600', color: activeFilter === filter ? '#fff' : '#374151' }}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={filteredItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{ padding: 8 }}
        ListEmptyComponent={
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 80 }}>
            <Text style={{ color: '#6b7280', fontSize: 18 }}>No items found</Text>
          </View>
        }
      />

      {billItems.length > 0 && (
        <TouchableOpacity
          onPress={handleReviewBill}
          style={{ backgroundColor: '#3b82f6', marginHorizontal: 16, marginBottom: 16, padding: 16, borderRadius: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5 }}
        >
          <Text style={{ color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 18 }}>
            Review Bill (Total: ${total.toFixed(2)})
          </Text>
        </TouchableOpacity>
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
    </View>
  );
};

export default POSScreen;


