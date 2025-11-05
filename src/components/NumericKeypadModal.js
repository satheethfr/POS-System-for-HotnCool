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
import { colors, typography, spacing, borderRadius, shadows, icons } from '../constants/theme';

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

  const NumberButton = ({ number, onPress, style = {} }) => (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: colors.bgTertiary,
        borderRadius: borderRadius.lg,
        paddingVertical: spacing.lg,
        paddingHorizontal: spacing.md,
        flex: 1,
        marginRight: spacing.sm,
        alignItems: 'center',
        justifyContent: 'center',
        ...shadows.sm,
        ...style,
      }}
      activeOpacity={0.7}
    >
      <Text style={{
        fontSize: typography['2xl'],
        fontWeight: typography.extrabold,
        color: colors.textPrimary,
      }}>
        {number}
      </Text>
    </TouchableOpacity>
  );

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
        <View style={{
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          flex: 1,
          justifyContent: 'flex-end',
        }}>
          <View style={{
            backgroundColor: colors.bgPrimary,
            borderTopLeftRadius: borderRadius.xl * 2,
            borderTopRightRadius: borderRadius.xl * 2,
            padding: spacing.lg,
            ...shadows.xl,
          }}>
            <Text style={{
              fontSize: typography.xl,
              fontWeight: typography.extrabold,
              marginBottom: spacing.lg,
              textAlign: 'center',
              color: colors.textPrimary,
            }}>
              {title}
            </Text>
            
            <View style={{
              backgroundColor: colors.bgSecondary,
              borderRadius: borderRadius.lg,
              padding: spacing.lg,
              marginBottom: spacing.lg,
              borderWidth: 2,
              borderColor: colors.primaryLight,
            }}>
              <TextInput
                value={quantity}
                editable={false}
                style={{
                  fontSize: typography['3xl'],
                  fontWeight: typography.extrabold,
                  textAlign: 'center',
                  color: colors.primary,
                }}
                placeholder="0"
                placeholderTextColor={colors.textTertiary}
              />
            </View>

            <View style={{ marginBottom: spacing.lg }}>
              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginBottom: spacing.sm,
              }}>
                <NumberButton number="7" onPress={() => handleNumberPress('7')} />
                <NumberButton number="8" onPress={() => handleNumberPress('8')} />
                <NumberButton number="9" onPress={() => handleNumberPress('9')} style={{ marginRight: 0 }} />
              </View>
              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginBottom: spacing.sm,
              }}>
                <NumberButton number="4" onPress={() => handleNumberPress('4')} />
                <NumberButton number="5" onPress={() => handleNumberPress('5')} />
                <NumberButton number="6" onPress={() => handleNumberPress('6')} style={{ marginRight: 0 }} />
              </View>
              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginBottom: spacing.sm,
              }}>
                <NumberButton number="1" onPress={() => handleNumberPress('1')} />
                <NumberButton number="2" onPress={() => handleNumberPress('2')} />
                <NumberButton number="3" onPress={() => handleNumberPress('3')} style={{ marginRight: 0 }} />
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <TouchableOpacity
                  onPress={handleClear}
                  style={{
                    backgroundColor: colors.secondary,
                    borderRadius: borderRadius.lg,
                    paddingVertical: spacing.lg,
                    paddingHorizontal: spacing.md,
                    flex: 1,
                    marginRight: spacing.sm,
                    alignItems: 'center',
                    justifyContent: 'center',
                    ...shadows.sm,
                  }}
                  activeOpacity={0.7}
                >
                  <Text style={{
                    fontSize: typography.base,
                    fontWeight: typography.bold,
                    color: colors.textLight,
                  }}>
                    Clear
                  </Text>
                </TouchableOpacity>
                <NumberButton number="0" onPress={() => handleNumberPress('0')} />
                <TouchableOpacity
                  onPress={handleBackspace}
                  style={{
                    backgroundColor: colors.bgTertiary,
                    borderRadius: borderRadius.lg,
                    paddingVertical: spacing.lg,
                    paddingHorizontal: spacing.md,
                    flex: 1,
                    marginLeft: spacing.sm,
                    alignItems: 'center',
                    justifyContent: 'center',
                    ...shadows.sm,
                  }}
                  activeOpacity={0.7}
                >
                  <Text style={{
                    fontSize: typography.xl,
                    fontWeight: typography.extrabold,
                    color: colors.textPrimary,
                  }}>
                    ⌫
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={{ flexDirection: 'row' }}>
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
                  fontSize: typography.lg,
                  color: colors.textPrimary,
                }}>
                  {icons.cancel} Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleConfirm}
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
                  fontSize: typography.lg,
                  color: colors.textLight,
                }}>
                  {icons.check} Done
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default NumericKeypadModal;
