import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import GradientHeader from './GradientHeader';
import { v4 as uuidv4 } from '../utils/uuid';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../constants/theme';

const StockPaymentModal = ({ visible, onClose, stock, onSave }) => {
  const [quantity, setQuantity] = useState('');
  const [amount, setAmount] = useState('');

  const handleSave = () => {
    if (!quantity.trim()) {
      Alert.alert('Error', `Please enter quantity (${stock.unitType})`);
      return;
    }

    const quantityValue = parseFloat(quantity);
    if (isNaN(quantityValue) || quantityValue <= 0) {
      Alert.alert('Error', 'Please enter a valid quantity');
      return;
    }

    const amountValue = parseFloat(amount);
    if (isNaN(amountValue) || amountValue < 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    const paymentData = {
      id: uuidv4(),
      stockId: stock.id,
      stockName: stock.name,
      stockUnitType: stock.unitType,
      quantity: quantityValue,
      amount: amountValue,
      date: Date.now(),
    };

    onSave(paymentData);
    setQuantity('');
    setAmount('');
    onClose();
  };

  const handleCancel = () => {
    setQuantity('');
    setAmount('');
    onClose();
  };

  if (!stock) return null;

  const getQuantityLabel = () => {
    const unitLabels = {
      count: 'pieces',
      Kg: 'kg',
      g: 'g',
      liter: 'liters',
      ml: 'ml',
    };
    return unitLabels[stock.unitType] || stock.unitType;
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleCancel}
    >
      <View style={{
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing.lg,
      }}>
        <View style={{
          backgroundColor: colors.bgSecondary,
          borderRadius: borderRadius.xl,
          width: '100%',
          maxWidth: 400,
          ...shadows.xl,
        }}>
          {/* Modern Header - Red to Blue Gradient */}
          <GradientHeader 
            style={{
              paddingTop: spacing.xl,
              paddingBottom: spacing.lg,
              paddingHorizontal: spacing.lg,
              borderTopLeftRadius: borderRadius.xl,
              borderTopRightRadius: borderRadius.xl,
            }}
            imageSource={require('../../Header_bg.png')}
            imageOpacity={1.0}
          >
            <Text style={{
              fontSize: typography.xl,
              fontWeight: typography.bold,
              color: colors.textLight,
              textAlign: 'center',
              letterSpacing: 0.3,
            }}>
              Record Stock Payment
            </Text>
          </GradientHeader>

          <View style={{ padding: spacing.lg }}>
            <Text style={{
              fontSize: typography.lg,
              fontWeight: typography.bold,
              marginBottom: spacing.lg,
              color: colors.textPrimary,
              textAlign: 'center',
            }}>
              {stock.name}
            </Text>

            <View style={{ marginBottom: spacing.lg }}>
              <Text style={{
                fontSize: typography.base,
                fontWeight: typography.semibold,
                marginBottom: spacing.sm,
                color: colors.textPrimary,
              }}>
                How many {getQuantityLabel()}?
              </Text>
              <TextInput
                value={quantity}
                onChangeText={setQuantity}
                placeholder={`Enter quantity (${stock.unitType})`}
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
                Amount Spent
              </Text>
              <TextInput
                value={amount}
                onChangeText={setAmount}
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

            <View style={{ flexDirection: 'row', marginTop: spacing.md }}>
              <TouchableOpacity
                onPress={handleCancel}
                style={{
                  backgroundColor: colors.bgTertiary,
                  borderRadius: borderRadius.lg,
                  paddingVertical: spacing.md,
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
                  paddingVertical: spacing.md,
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
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default StockPaymentModal;

