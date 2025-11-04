import React from 'react';
import { View, Text, ScrollView } from 'react-native';

const BillDetailScreen = ({ route }) => {
  const { bill } = route.params;

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <View style={{ backgroundColor: '#3b82f6', padding: 16, paddingTop: 48 }}>
        <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#fff', textAlign: 'center' }}>
          Bill Details
        </Text>
        <Text style={{ color: '#fff', textAlign: 'center', marginTop: 8 }}>
          {formatDate(bill.date)}
        </Text>
      </View>

      <ScrollView style={{ flex: 1, paddingHorizontal: 16, paddingTop: 16 }}>
        {bill.items.map((item) => (
          <View
            key={item.id}
            style={{ backgroundColor: '#fff', borderRadius: 8, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 4 }}>{item.name}</Text>
                <Text style={{ color: '#4b5563' }}>
                  ${item.price.toFixed(2)} × {item.quantity}
                </Text>
              </View>
              <Text style={{ fontSize: 20, fontWeight: 'bold' }}>
                ${(item.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          </View>
        ))}

        <View style={{ backgroundColor: '#fff', borderRadius: 8, padding: 16, marginTop: 16, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Total:</Text>
            <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#2563eb' }}>
              ${bill.totalAmount.toFixed(2)}
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default BillDetailScreen;
