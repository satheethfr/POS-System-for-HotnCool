import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const BillListItem = ({ bill, onPress }) => {
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{ backgroundColor: '#fff', borderRadius: 8, padding: 16, marginBottom: 12, marginHorizontal: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 }}
      activeOpacity={0.7}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#1f2937' }}>
            {formatDate(bill.date)}
          </Text>
          <Text style={{ fontSize: 14, color: '#6b7280', marginTop: 4 }}>
            {bill.items.length} item{bill.items.length !== 1 ? 's' : ''}
          </Text>
        </View>
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#2563eb' }}>
          ${bill.totalAmount.toFixed(2)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default BillListItem;
