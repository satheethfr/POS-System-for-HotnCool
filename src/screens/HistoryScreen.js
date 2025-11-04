import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getHistory } from '../utils/storage';
import BillListItem from '../components/BillListItem';

const HistoryScreen = ({ navigation }) => {
  const [history, setHistory] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  const loadHistory = async () => {
    const loadedHistory = await getHistory();
    // Sort by date, newest first
    const sorted = loadedHistory.sort((a, b) => b.date - a.date);
    setHistory(sorted);
  };

  const handleBillPress = (bill) => {
    navigation.navigate('BillDetail', { bill });
  };

  const renderItem = ({ item }) => (
    <BillListItem bill={item} onPress={() => handleBillPress(item)} />
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <View style={{ backgroundColor: '#3b82f6', padding: 16, paddingTop: 48 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#fff', textAlign: 'center' }}>
          Sales History
        </Text>
      </View>

      {history.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 20, color: '#6b7280' }}>No sales history yet</Text>
        </View>
      ) : (
        <FlatList
          data={history}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingVertical: 8 }}
        />
      )}
    </View>
  );
};

export default HistoryScreen;
