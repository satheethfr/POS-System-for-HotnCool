import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from 'react-native';
import { useBill } from '../context/BillContext';
import NumericKeypadModal from './NumericKeypadModal';

const BillSummaryModal = ({ visible, onClose, onConfirmSale }) => {
  const { billItems, removeItem, updateItemQuantity, getTotal } = useBill();
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const handleQuantityPress = (item) => {
    setEditingItem(item);
    setEditModalVisible(true);
  };

  const handleQuantityConfirm = (quantity) => {
    if (editingItem) {
      updateItemQuantity(editingItem.id, quantity);
      setEditingItem(null);
    }
  };

  const handleConfirmSale = () => {
    onConfirmSale();
    onClose();
  };

  const renderBillItem = ({ item }) => (
    <View style={{ backgroundColor: '#fff', borderRadius: 8, padding: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 }}>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 4 }}>{item.name}</Text>
        <Text style={{ color: '#4b5563' }}>
          ${item.price.toFixed(2)} × {item.quantity}
        </Text>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginRight: 12 }}>
          ${(item.price * item.quantity).toFixed(2)}
        </Text>
        <TouchableOpacity
          onPress={() => handleQuantityPress(item)}
          style={{ backgroundColor: '#dbeafe', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, marginRight: 12 }}
        >
          <Text style={{ color: '#1e40af', fontWeight: '600' }}>Edit Qty</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => removeItem(item.id)}
          style={{ backgroundColor: '#fee2e2', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 }}
        >
          <Text style={{ color: '#991b1b', fontWeight: '600' }}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const total = getTotal();

  return (
    <>
      <Modal
        visible={visible}
        animationType="slide"
        transparent={false}
        onRequestClose={onClose}
      >
        <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
          <View style={{ backgroundColor: '#3b82f6', padding: 16, paddingTop: 48 }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#fff', textAlign: 'center' }}>
              Review Bill
            </Text>
          </View>

          {billItems.length === 0 ? (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 20, color: '#6b7280' }}>Bill is empty</Text>
            </View>
          ) : (
            <>
              <ScrollView style={{ flex: 1, paddingHorizontal: 16, paddingTop: 16 }}>
                <FlatList
                  data={billItems}
                  renderItem={renderBillItem}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                />
              </ScrollView>

              <View style={{ backgroundColor: '#fff', padding: 16, borderTopWidth: 1, borderTopColor: '#e5e7eb' }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Total:</Text>
                  <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#2563eb' }}>
                    ${total.toFixed(2)}
                  </Text>
                </View>

                <View style={{ flexDirection: 'row' }}>
                  <TouchableOpacity
                    onPress={onClose}
                    style={{ backgroundColor: '#d1d5db', borderRadius: 8, padding: 16, flex: 1, marginRight: 12 }}
                  >
                    <Text style={{ textAlign: 'center', fontWeight: 'bold', fontSize: 18 }}>
                      Add More Items
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={handleConfirmSale}
                    style={{ backgroundColor: '#22c55e', borderRadius: 8, padding: 16, flex: 1 }}
                  >
                    <Text style={{ textAlign: 'center', fontWeight: 'bold', fontSize: 18, color: '#fff' }}>
                      Confirm Sale
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </>
          )}
        </View>
      </Modal>

      <NumericKeypadModal
        visible={editModalVisible}
        onClose={() => {
          setEditModalVisible(false);
          setEditingItem(null);
        }}
        onConfirm={handleQuantityConfirm}
        title="Edit Quantity"
        initialValue={editingItem?.quantity || ''}
      />
    </>
  );
};

export default BillSummaryModal;
