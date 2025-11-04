import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const NumericKeypadModal = ({ visible, onClose, onConfirm, title = 'Enter Quantity', initialValue = '' }) => {
  const [quantity, setQuantity] = useState(initialValue.toString());

  const handleNumberPress = (num) => {
    if (quantity === '0' && num !== '.') {
      setQuantity(num);
    } else {
      setQuantity(quantity + num);
    }
  };

  const handleBackspace = () => {
    setQuantity(quantity.slice(0, -1) || '0');
  };

  const handleClear = () => {
    setQuantity('0');
  };

  const handleConfirm = () => {
    const qty = parseFloat(quantity) || 0;
    if (qty > 0) {
      onConfirm(qty);
      setQuantity('');
      onClose();
    }
  };

  const handleCancel = () => {
    setQuantity('');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleCancel}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1, justifyContent: 'flex-end' }}
      >
        <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', flex: 1, justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' }}>{title}</Text>
            
            <View style={{ backgroundColor: '#f3f4f6', borderRadius: 8, padding: 16, marginBottom: 16 }}>
              <TextInput
                value={quantity}
                editable={false}
                style={{ fontSize: 30, fontWeight: 'bold', textAlign: 'center' }}
                placeholder="0"
              />
            </View>

            <View style={{ marginBottom: 16 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <TouchableOpacity
                  onPress={() => handleNumberPress('7')}
                  style={{ backgroundColor: '#e5e7eb', borderRadius: 8, padding: 16, flex: 1, marginRight: 8, alignItems: 'center' }}
                >
                  <Text style={{ fontSize: 24, fontWeight: 'bold' }}>7</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleNumberPress('8')}
                  style={{ backgroundColor: '#e5e7eb', borderRadius: 8, padding: 16, flex: 1, marginRight: 8, alignItems: 'center' }}
                >
                  <Text style={{ fontSize: 24, fontWeight: 'bold' }}>8</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleNumberPress('9')}
                  style={{ backgroundColor: '#e5e7eb', borderRadius: 8, padding: 16, flex: 1, alignItems: 'center' }}
                >
                  <Text style={{ fontSize: 24, fontWeight: 'bold' }}>9</Text>
                </TouchableOpacity>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <TouchableOpacity
                  onPress={() => handleNumberPress('4')}
                  style={{ backgroundColor: '#e5e7eb', borderRadius: 8, padding: 16, flex: 1, marginRight: 8, alignItems: 'center' }}
                >
                  <Text style={{ fontSize: 24, fontWeight: 'bold' }}>4</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleNumberPress('5')}
                  style={{ backgroundColor: '#e5e7eb', borderRadius: 8, padding: 16, flex: 1, marginRight: 8, alignItems: 'center' }}
                >
                  <Text style={{ fontSize: 24, fontWeight: 'bold' }}>5</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleNumberPress('6')}
                  style={{ backgroundColor: '#e5e7eb', borderRadius: 8, padding: 16, flex: 1, alignItems: 'center' }}
                >
                  <Text style={{ fontSize: 24, fontWeight: 'bold' }}>6</Text>
                </TouchableOpacity>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <TouchableOpacity
                  onPress={() => handleNumberPress('1')}
                  style={{ backgroundColor: '#e5e7eb', borderRadius: 8, padding: 16, flex: 1, marginRight: 8, alignItems: 'center' }}
                >
                  <Text style={{ fontSize: 24, fontWeight: 'bold' }}>1</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleNumberPress('2')}
                  style={{ backgroundColor: '#e5e7eb', borderRadius: 8, padding: 16, flex: 1, marginRight: 8, alignItems: 'center' }}
                >
                  <Text style={{ fontSize: 24, fontWeight: 'bold' }}>2</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleNumberPress('3')}
                  style={{ backgroundColor: '#e5e7eb', borderRadius: 8, padding: 16, flex: 1, alignItems: 'center' }}
                >
                  <Text style={{ fontSize: 24, fontWeight: 'bold' }}>3</Text>
                </TouchableOpacity>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <TouchableOpacity
                  onPress={handleClear}
                  style={{ backgroundColor: '#fecaca', borderRadius: 8, padding: 16, flex: 1, marginRight: 8, alignItems: 'center' }}
                >
                  <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#991b1b' }}>Clear</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleNumberPress('0')}
                  style={{ backgroundColor: '#e5e7eb', borderRadius: 8, padding: 16, flex: 1, marginRight: 8, alignItems: 'center' }}
                >
                  <Text style={{ fontSize: 24, fontWeight: 'bold' }}>0</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleBackspace}
                  style={{ backgroundColor: '#e5e7eb', borderRadius: 8, padding: 16, flex: 1, alignItems: 'center' }}
                >
                  <Text style={{ fontSize: 20, fontWeight: 'bold' }}>⌫</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity
                onPress={handleCancel}
                style={{ backgroundColor: '#d1d5db', borderRadius: 8, padding: 16, flex: 1, marginRight: 12 }}
              >
                <Text style={{ textAlign: 'center', fontWeight: 'bold', fontSize: 18 }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleConfirm}
                style={{ backgroundColor: '#3b82f6', borderRadius: 8, padding: 16, flex: 1 }}
              >
                <Text style={{ textAlign: 'center', fontWeight: 'bold', fontSize: 18, color: '#fff' }}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default NumericKeypadModal;
