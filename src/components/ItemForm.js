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
import GradientHeader from './GradientHeader';
import { v4 as uuidv4 } from '../utils/uuid';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../constants/theme';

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
      <View style={{ flex: 1, backgroundColor: colors.bgSecondary }}>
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
            {item ? `${icons.edit} Edit Item` : `${icons.add} Add New Item`}
          </Text>
        </GradientHeader>

        <ScrollView style={{
          flex: 1,
          paddingHorizontal: spacing.lg,
          paddingTop: spacing.lg,
        }}>
          <View style={{ marginBottom: spacing.lg }}>
            <Text style={{
              fontSize: typography.base,
              fontWeight: typography.semibold,
              marginBottom: spacing.sm,
              color: colors.textPrimary,
            }}>
              Name
            </Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter item name"
              placeholderTextColor={colors.textTertiary}
              style={{
                backgroundColor: colors.bgPrimary,
                borderRadius: borderRadius.lg,
                padding: spacing.md,
                borderWidth: 2,
                borderColor: colors.border,
                fontSize: typography.base,
                color: colors.textPrimary,
              }}
            />
          </View>

          <View style={{ marginBottom: spacing.lg }}>
            <Text style={{
              fontSize: typography.base,
              fontWeight: typography.semibold,
              marginBottom: spacing.sm,
              color: colors.textPrimary,
            }}>
              Price
            </Text>
            <TextInput
              value={price}
              onChangeText={setPrice}
              placeholder="0.00"
              placeholderTextColor={colors.textTertiary}
              keyboardType="decimal-pad"
              style={{
                backgroundColor: colors.bgPrimary,
                borderRadius: borderRadius.lg,
                padding: spacing.md,
                borderWidth: 2,
                borderColor: colors.border,
                fontSize: typography.base,
                color: colors.textPrimary,
              }}
            />
          </View>

          <View style={{ marginBottom: spacing.lg }}>
            <Text style={{
              fontSize: typography.base,
              fontWeight: typography.semibold,
              marginBottom: spacing.sm,
              color: colors.textPrimary,
            }}>
              Category
            </Text>
            <View style={{
              backgroundColor: colors.bgPrimary,
              borderRadius: borderRadius.lg,
              borderWidth: 2,
              borderColor: colors.border,
              overflow: 'hidden',
            }}>
              <Picker
                selectedValue={category}
                onValueChange={setCategory}
                style={{ height: 50 }}
              >
                <Picker.Item label={`${icons.hot} Hot`} value="Hot" />
                <Picker.Item label={`${icons.cool} Cool`} value="Cool" />
                <Picker.Item label={`${icons.ice} Ice`} value="Ice" />
                <Picker.Item label={`${icons.others} Others`} value="Others" />
              </Picker>
            </View>
          </View>

          <ImagePickerComponent
            imageUri={imageUri}
            onImageSelected={setImageUri}
            onRemove={() => setImageUri('placeholder')}
          />

          <View style={{
            marginBottom: spacing.lg,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: colors.bgPrimary,
            padding: spacing.lg,
            borderRadius: borderRadius.lg,
            ...shadows.sm,
          }}>
            <Text style={{
              fontSize: typography.base,
              fontWeight: typography.semibold,
              color: colors.textPrimary,
            }}>
              {icons.best} Mark as Best Selling
            </Text>
            <Switch
              value={isBestSelling}
              onValueChange={setIsBestSelling}
              trackColor={{ false: colors.border, true: colors.primaryLight }}
              thumbColor={isBestSelling ? colors.accent : colors.bgTertiary}
            />
          </View>

          <View style={{ flexDirection: 'row', marginBottom: spacing.lg }}>
            <TouchableOpacity
              onPress={handleCancel}
              style={{
                backgroundColor: colors.bgTertiary,
                borderRadius: borderRadius.lg,
                paddingVertical: spacing.lg,
                paddingHorizontal: spacing.md,
                flex: 1,
                marginRight: spacing.md,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              activeOpacity={0.85}
            >
              <Text style={{
                textAlign: 'center',
                fontWeight: typography.bold,
                fontSize: typography.base,
                color: colors.textPrimary,
              }}>
                {icons.cancel} Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSave}
              style={{
                backgroundColor: colors.primary,
                borderRadius: borderRadius.lg,
                paddingVertical: spacing.lg,
                paddingHorizontal: spacing.md,
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              activeOpacity={0.85}
            >
              <Text style={{
                textAlign: 'center',
                fontWeight: typography.bold,
                fontSize: typography.base,
                color: colors.textLight,
              }}>
                {icons.save} Save
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

export default ItemForm;
