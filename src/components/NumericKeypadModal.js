import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  StyleSheet,
} from 'react-native';
import { colors, typography, spacing, borderRadius, shadows } from '../constants/theme';

const NumericKeypadModal = ({
  visible,
  onClose,
  onConfirm,
  title = 'Enter Quantity',
  initialValue = '',
}) => {
  const [quantity, setQuantity] = useState(initialValue ? initialValue.toString() : '0');

  useEffect(() => {
    if (visible) {
      setQuantity(initialValue ? initialValue.toString() : '0');
    }
  }, [visible, initialValue]);

  const handleNumberPress = (num) => {
    setQuantity((current) => {
      if (current === '0' && num !== '.') {
        return num;
      }
      return current + num;
    });
  };

  const handleBackspace = () => {
    setQuantity((current) => (current.length > 1 ? current.slice(0, -1) : '0'));
  };

  const handleClear = () => {
    setQuantity('0');
  };

  const handleConfirm = () => {
    const qty = parseFloat(quantity) || 0;
    if (qty > 0) {
      onConfirm(qty);
      onClose();
    }
  };

  const handleCancel = () => {
    onClose();
  };

  const NumberButton = ({ number, onPress, style = {} }) => (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.numberButton, style]}
      activeOpacity={0.7}
    >
      <Text style={styles.numberButtonText}>{number}</Text>
    </TouchableOpacity>
  );

  if (!visible) {
    return null;
  }

  return (
    <View style={styles.overlay}>
      <TouchableWithoutFeedback onPress={handleCancel}>
        <View style={StyleSheet.absoluteFill} />
      </TouchableWithoutFeedback>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardContainer}
      >
        <View style={styles.sheet}>
          <Text style={styles.title}>{title}</Text>

          <View style={styles.display}>
            <TextInput
              value={quantity}
              editable={false}
              style={styles.displayText}
              placeholder="0"
              placeholderTextColor={colors.textTertiary}
            />
          </View>

          <View style={styles.keypad}>
            <View style={styles.row}>
              <NumberButton number="7" onPress={() => handleNumberPress('7')} />
              <NumberButton number="8" onPress={() => handleNumberPress('8')} />
              <NumberButton number="9" onPress={() => handleNumberPress('9')} style={styles.noMarginRight} />
            </View>
            <View style={styles.row}>
              <NumberButton number="4" onPress={() => handleNumberPress('4')} />
              <NumberButton number="5" onPress={() => handleNumberPress('5')} />
              <NumberButton number="6" onPress={() => handleNumberPress('6')} style={styles.noMarginRight} />
            </View>
            <View style={styles.row}>
              <NumberButton number="1" onPress={() => handleNumberPress('1')} />
              <NumberButton number="2" onPress={() => handleNumberPress('2')} />
              <NumberButton number="3" onPress={() => handleNumberPress('3')} style={styles.noMarginRight} />
            </View>
            <View style={styles.row}>
              <TouchableOpacity
                onPress={handleClear}
                style={[styles.numberButton, styles.clearButton]}
                activeOpacity={0.7}
              >
                <Text style={styles.clearButtonText}>Clear</Text>
              </TouchableOpacity>
              <NumberButton number="0" onPress={() => handleNumberPress('0')} />
              <TouchableOpacity
                onPress={handleBackspace}
                style={[styles.numberButton, styles.noMarginRight]}
                activeOpacity={0.7}
              >
                <Text style={styles.backspaceText}>⌫</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity
              onPress={handleCancel}
              style={[styles.actionButton, styles.cancelButton]}
              activeOpacity={0.85}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleConfirm}
              style={[styles.actionButton, styles.confirmButton]}
              activeOpacity={0.85}
            >
              <Text style={styles.confirmText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
    zIndex: 100,
  },
  keyboardContainer: {
    width: '100%',
  },
  sheet: {
    backgroundColor: colors.bgPrimary,
    borderTopLeftRadius: borderRadius['2xl'] || 24,
    borderTopRightRadius: borderRadius['2xl'] || 24,
    padding: spacing.lg,
    ...shadows.xl,
  },
  title: {
    fontSize: typography.xl,
    fontWeight: typography.bold,
    textAlign: 'center',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  display: {
    backgroundColor: colors.bgSecondary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.primaryLight,
    marginBottom: spacing.lg,
  },
  displayText: {
    fontSize: typography['3xl'],
    fontWeight: typography.bold,
    textAlign: 'center',
    color: colors.primary,
  },
  keypad: {
    marginBottom: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  numberButton: {
    backgroundColor: colors.bgTertiary,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    flex: 1,
    marginRight: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  numberButtonText: {
    fontSize: typography['2xl'],
    fontWeight: typography.bold,
    color: colors.textPrimary,
  },
  clearButton: {
    backgroundColor: colors.bgPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  clearButtonText: {
    fontSize: typography.base,
    fontWeight: typography.semibold,
    color: colors.textSecondary,
  },
  backspaceText: {
    fontSize: typography.xl,
    fontWeight: typography.bold,
    color: colors.textPrimary,
  },
  noMarginRight: {
    marginRight: 0,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    backgroundColor: colors.bgPrimary,
    flex: 1,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: colors.border,
  },
  confirmButton: {
    backgroundColor: colors.primary,
    ...shadows.md,
  },
  cancelText: {
    fontSize: typography.base,
    fontWeight: typography.semibold,
    color: colors.textSecondary,
  },
  confirmText: {
    fontSize: typography.base,
    fontWeight: typography.bold,
    color: colors.textLight,
  },
});

export default NumericKeypadModal;
