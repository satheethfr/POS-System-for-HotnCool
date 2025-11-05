import React, { useState, useEffect } from 'react';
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
import GradientHeader from './GradientHeader';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../constants/theme';

const BillSummaryModal = ({ visible, onClose, onConfirmSale }) => {
  const { billItems, removeItem, updateItemQuantity, getTotal, clearBill } = useBill();
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Auto-close modal when all items are removed
  useEffect(() => {
    if (visible && billItems.length === 0) {
      clearBill();
      onClose();
    }
  }, [billItems.length, visible, clearBill, onClose]);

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
    <View style={{
      backgroundColor: colors.bgPrimary,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      marginBottom: spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      ...shadows.md,
    }}>
      <View style={{ flex: 1, marginRight: spacing.md }}>
        <Text style={{
          fontSize: typography.lg,
          fontWeight: typography.bold,
          color: colors.textPrimary,
          marginBottom: spacing.xs,
        }}>
          {item.name}
        </Text>
        <Text style={{
          color: colors.textSecondary,
          fontSize: typography.sm,
          fontWeight: typography.medium,
        }}>
          Rs. {item.price.toFixed(2)} × {item.quantity}
        </Text>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={{
          fontSize: typography.lg,
          fontWeight: typography.bold,
          color: colors.primary,
          marginRight: spacing.md,
          minWidth: 60,
          textAlign: 'right',
        }}>
          Rs. {(item.price * item.quantity).toFixed(2)}
        </Text>
        <TouchableOpacity
          onPress={() => handleQuantityPress(item)}
          style={{
            backgroundColor: colors.primaryLight,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.sm,
            borderRadius: borderRadius.md,
            marginRight: spacing.sm,
          }}
          activeOpacity={0.8}
        >
          <Text style={{
            color: colors.textLight,
            fontWeight: typography.semibold,
            fontSize: typography.sm,
          }}>
            {icons.edit} Edit
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => removeItem(item.id)}
          style={{
            backgroundColor: colors.secondary,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.sm,
            borderRadius: borderRadius.md,
          }}
          activeOpacity={0.8}
        >
          <Text style={{
            color: colors.textLight,
            fontWeight: typography.semibold,
            fontSize: typography.sm,
          }}>
            {icons.delete}
          </Text>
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
              Review Bill
            </Text>
          </GradientHeader>

          {billItems.length === 0 ? (
            <View style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Text style={{
                fontSize: typography.xl,
                color: colors.textTertiary,
                fontWeight: typography.medium,
              }}>
                Bill is empty
              </Text>
            </View>
          ) : (
            <>
              <ScrollView style={{
                flex: 1,
                paddingHorizontal: spacing.lg,
                paddingTop: spacing.lg,
              }}>
                <FlatList
                  data={billItems}
                  renderItem={renderBillItem}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                />
              </ScrollView>

              {/* Footer with Total and Actions */}
              <View style={{
                backgroundColor: colors.bgPrimary,
                padding: spacing.lg,
                borderTopWidth: 2,
                borderTopColor: colors.border,
                ...shadows.xl,
              }}>
                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: spacing.lg,
                  paddingBottom: spacing.md,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.borderLight,
                }}>
                  <Text style={{
                    fontSize: typography['2xl'],
                    fontWeight: typography.extrabold,
                    color: colors.textPrimary,
                  }}>
                    Total:
                  </Text>
                  <Text style={{
                    fontSize: typography['3xl'],
                    fontWeight: typography.extrabold,
                    color: colors.primary,
                  }}>
                    Rs. {total.toFixed(2)}
                  </Text>
                </View>

                <View style={{ flexDirection: 'row' }}>
                  <TouchableOpacity
                    onPress={() => {
                      clearBill();
                      onClose();
                    }}
                    style={{
                      backgroundColor: colors.secondary,
                      borderRadius: borderRadius.lg,
                      paddingVertical: spacing.lg,
                      paddingHorizontal: spacing.md,
                      flex: 1,
                      marginRight: spacing.md,
                      alignItems: 'center',
                    }}
                    activeOpacity={0.85}
                  >
                    <Text style={{
                      textAlign: 'center',
                      fontWeight: typography.bold,
                      fontSize: typography.base,
                      color: colors.textLight,
                    }}>
                      {icons.cancel} Cancel
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={onClose}
                    style={{
                      backgroundColor: colors.bgTertiary,
                      borderRadius: borderRadius.lg,
                      paddingVertical: spacing.lg,
                      paddingHorizontal: spacing.md,
                      flex: 1,
                      marginRight: spacing.md,
                      alignItems: 'center',
                    }}
                    activeOpacity={0.85}
                  >
                    <Text style={{
                      textAlign: 'center',
                      fontWeight: typography.bold,
                      fontSize: typography.base,
                      color: colors.textPrimary,
                    }}>
                      Add More
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={handleConfirmSale}
                    style={{
                      backgroundColor: colors.success,
                      borderRadius: borderRadius.lg,
                      paddingVertical: spacing.lg,
                      paddingHorizontal: spacing.md,
                      flex: 1,
                      alignItems: 'center',
                    }}
                    activeOpacity={0.85}
                  >
                    <Text style={{
                      textAlign: 'center',
                      fontWeight: typography.bold,
                      fontSize: typography.base,
                      color: colors.textLight,
                    }}>
                      {icons.check} Confirm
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
