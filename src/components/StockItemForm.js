import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import GradientHeader from './GradientHeader';
import { v4 as uuidv4 } from '../utils/uuid';
import { colors, typography, spacing, borderRadius, shadows } from '../constants/theme';

const StockItemForm = ({ visible, onClose, stock, onSave }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('fruits');
  const [unitType, setUnitType] = useState('count');

  useEffect(() => {
    if (stock) {
      setName(stock.name);
      setCategory(stock.category);
      setUnitType(stock.unitType);
    } else {
      resetForm();
    }
  }, [stock, visible]);

  const resetForm = () => {
    setName('');
    setCategory('fruits');
    setUnitType('count');
  };

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter stock item name');
      return;
    }

    const stockData = {
      id: stock?.id || uuidv4(),
      name: name.trim(),
      category,
      unitType,
    };

    onSave(stockData);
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
        <GradientHeader 
          style={{
            paddingTop: spacing['3xl'],
            paddingBottom: spacing.xl,
            paddingHorizontal: spacing.lg,
            ...shadows.xl,
          }}
          imageSource={require('../../Header_bg.png')}
          imageOpacity={1.0}
        >
          <Text style={{
            fontSize: typography['2xl'],
            fontWeight: typography.bold,
            color: colors.textLight,
            textAlign: 'center',
            letterSpacing: 0.3,
          }}>
            {stock ? 'Edit Stock' : 'Add Stock Item'}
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
              placeholder="e.g., Bun, Sugar, Apple"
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
              Category
            </Text>
            <View style={{
              backgroundColor: colors.bgPrimary,
              borderRadius: borderRadius.lg,
              borderWidth: 2,
              borderColor: colors.border,
              overflow: 'hidden',
              minHeight: 60,
            }}>
              <Picker
                selectedValue={category}
                onValueChange={setCategory}
                style={{ 
                  height: 60,
                }}
                itemStyle={{
                  fontSize: typography.base,
                  height: 60,
                  paddingVertical: spacing.sm,
                }}
              >
                <Picker.Item label="🍎 Fruits" value="fruits" />
                <Picker.Item label="🍞 Bun" value="bun" />
                <Picker.Item label="🥩 Meat" value="meat" />
                <Picker.Item label="🥬 Vegetables" value="vegetables" />
                <Picker.Item label="🛒 Other Groceries" value="other" />
              </Picker>
            </View>
          </View>

          <View style={{ marginBottom: spacing.lg }}>
            <Text style={{
              fontSize: typography.base,
              fontWeight: typography.semibold,
              marginBottom: spacing.sm,
              color: colors.textPrimary,
            }}>
              Unit Type
            </Text>
            <View style={{
              backgroundColor: colors.bgPrimary,
              borderRadius: borderRadius.lg,
              borderWidth: 2,
              borderColor: colors.border,
              overflow: 'hidden',
            }}>
              <Picker
                selectedValue={unitType}
                onValueChange={setUnitType}
                style={{ height: 50 }}
              >
                <Picker.Item label="Count" value="count" />
                <Picker.Item label="Kilogram (Kg)" value="Kg" />
                <Picker.Item label="Gram (g)" value="g" />
                <Picker.Item label="Liter" value="liter" />
                <Picker.Item label="Milliliter (ml)" value="ml" />
              </Picker>
            </View>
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
                Cancel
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
                Save
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

export default StockItemForm;

