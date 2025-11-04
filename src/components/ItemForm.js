import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import ImagePickerComponent from './ImagePickerComponent';
import { v4 as uuidv4 } from '../utils/uuid';

const ItemForm = ({ visible, onClose, item, onSave }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Hot');
  const [imageUri, setImageUri] = useState('placeholder');
  const [isBestSelling, setIsBestSelling] = useState(false);

  useEffect(() => {
    if (item) {
      setName(item.name);
      setPrice(item.price.toString());
      setCategory(item.category);
      setImageUri(item.imageUri || 'placeholder');
      setIsBestSelling(item.isBestSelling || false);
    } else {
      resetForm();
    }
  }, [item, visible]);

  const resetForm = () => {
    setName('');
    setPrice('');
    setCategory('Hot');
    setImageUri('placeholder');
    setIsBestSelling(false);
  };

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter item name');
      return;
    }

    const priceValue = parseFloat(price);
    if (isNaN(priceValue) || priceValue <= 0) {
      Alert.alert('Error', 'Please enter a valid price');
      return;
    }

    const itemData = {
      id: item?.id || uuidv4(),
      name: name.trim(),
      price: priceValue,
      category,
      imageUri: imageUri || 'placeholder',
      isBestSelling,
    };

    onSave(itemData);
    resetForm();
    onClose();
  };

  const handleCancel = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      onRequestClose={handleCancel}
    >
      <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
        <View style={{ backgroundColor: '#3b82f6', padding: 16, paddingTop: 48 }}>
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#fff', textAlign: 'center' }}>
            {item ? 'Edit Item' : 'Add New Item'}
          </Text>
        </View>

        <ScrollView style={{ flex: 1, paddingHorizontal: 16, paddingTop: 16 }}>
          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 8 }}>Name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter item name"
              style={{ backgroundColor: '#fff', borderRadius: 8, padding: 12, borderWidth: 1, borderColor: '#d1d5db' }}
            />
          </View>

          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 8 }}>Price</Text>
            <TextInput
              value={price}
              onChangeText={setPrice}
              placeholder="0.00"
              keyboardType="decimal-pad"
              style={{ backgroundColor: '#fff', borderRadius: 8, padding: 12, borderWidth: 1, borderColor: '#d1d5db' }}
            />
          </View>

          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 8 }}>Category</Text>
            <View style={{ backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#d1d5db' }}>
              <Picker
                selectedValue={category}
                onValueChange={setCategory}
                style={{ height: 50 }}
              >
                <Picker.Item label="Hot" value="Hot" />
                <Picker.Item label="Cool" value="Cool" />
              </Picker>
            </View>
          </View>

          <ImagePickerComponent
            imageUri={imageUri}
            onImageSelected={setImageUri}
            onRemove={() => setImageUri('placeholder')}
          />

          <View style={{ marginBottom: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff', padding: 16, borderRadius: 8 }}>
            <Text style={{ fontSize: 16, fontWeight: '600' }}>Mark as Best Selling</Text>
            <Switch
              value={isBestSelling}
              onValueChange={setIsBestSelling}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={isBestSelling ? '#f5dd4b' : '#f4f3f4'}
            />
          </View>

          <View style={{ flexDirection: 'row', marginBottom: 16 }}>
            <TouchableOpacity
              onPress={handleCancel}
              style={{ backgroundColor: '#d1d5db', borderRadius: 8, padding: 16, flex: 1, marginRight: 12 }}
            >
              <Text style={{ textAlign: 'center', fontWeight: 'bold', fontSize: 18 }}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSave}
              style={{ backgroundColor: '#3b82f6', borderRadius: 8, padding: 16, flex: 1 }}
            >
              <Text style={{ textAlign: 'center', fontWeight: 'bold', fontSize: 18, color: '#fff' }}>
                Save
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

export default ItemForm;
