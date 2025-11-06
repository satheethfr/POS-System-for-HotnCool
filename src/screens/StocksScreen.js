import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { getStocks, saveStocks } from '../utils/storage';
import { addStockPayment } from '../utils/storage';
import StockItemForm from '../components/StockItemForm';
import StockPaymentModal from '../components/StockPaymentModal';
import GradientHeader from '../components/GradientHeader';
import GradientBackground from '../components/GradientBackground';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../constants/theme';

const StocksScreen = ({ navigation }) => {
  const [stocks, setStocks] = useState([]);
  const [formVisible, setFormVisible] = useState(false);
  const [paymentModalVisible, setPaymentModalVisible] = useState(false);
  const [editingStock, setEditingStock] = useState(null);
  const [selectedStock, setSelectedStock] = useState(null);

  useFocusEffect(
    useCallback(() => {
      loadStocks();
    }, [])
  );

  const loadStocks = async () => {
    try {
      const loadedStocks = await getStocks();
      setStocks(loadedStocks);
    } catch (error) {
      console.error('Error loading stocks:', error);
      setStocks([]);
    }
  };

  const handleAddStock = () => {
    setEditingStock(null);
    setFormVisible(true);
  };

  const handleEditStock = (stock) => {
    setEditingStock(stock);
    setFormVisible(true);
  };

  const handleDeleteStock = (stock) => {
    Alert.alert(
      'Delete Stock Item',
      `Are you sure you want to delete "${stock.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const updatedStocks = stocks.filter((s) => s.id !== stock.id);
            await saveStocks(updatedStocks);
            setStocks(updatedStocks);
          },
        },
      ]
    );
  };

  const handleSaveStock = async (stockData) => {
    let updatedStocks;
    
    if (editingStock) {
      updatedStocks = stocks.map((stock) =>
        stock.id === stockData.id ? stockData : stock
      );
    } else {
      updatedStocks = [...stocks, stockData];
    }
    
    await saveStocks(updatedStocks);
    setStocks(updatedStocks);
    setFormVisible(false);
    setEditingStock(null);
  };

  const handleStockPress = (stock) => {
    setSelectedStock(stock);
    setPaymentModalVisible(true);
  };

  const handleSavePayment = async (paymentData) => {
    await addStockPayment(paymentData);
    Toast.show({
      type: 'success',
      text1: 'Success',
      text2: 'Stock payment recorded successfully',
      position: 'top',
      visibilityTime: 3000,
    });
  };

  const getCategoryIcon = (category) => {
    const icons = {
      fruits: '🍎',
      bun: '🍞',
      meat: '🥩',
      vegetables: '🥬',
      other: '🛒',
    };
    return icons[category] || '📦';
  };

  const getUnitLabel = (unitType) => {
    const labels = {
      count: 'pieces',
      Kg: 'kg',
      g: 'g',
      liter: 'liters',
      ml: 'ml',
    };
    return labels[unitType] || unitType;
  };

  const renderStockItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => handleStockPress(item)}
      style={{
        backgroundColor: colors.bgPrimary,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        marginBottom: spacing.md,
        marginHorizontal: spacing.lg,
        ...shadows.md,
      }}
      activeOpacity={0.85}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <View style={{ flex: 1 }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: spacing.sm,
          }}>
            <Text style={{
              fontSize: typography['2xl'],
              marginRight: spacing.sm,
            }}>
              {getCategoryIcon(item.category)}
            </Text>
            <Text style={{
              fontSize: typography.lg,
              fontWeight: typography.bold,
              color: colors.textPrimary,
            }}>
              {item.name}
            </Text>
          </View>
          <Text style={{
            fontSize: typography.sm,
            color: colors.textSecondary,
            textTransform: 'capitalize',
          }}>
            Category: {item.category} • Unit: {getUnitLabel(item.unitType)}
          </Text>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity
            onPress={() => handleEditStock(item)}
            style={{
              backgroundColor: colors.primary,
              paddingHorizontal: spacing.md,
              paddingVertical: spacing.sm,
              borderRadius: borderRadius.md,
              marginRight: spacing.sm,
            }}
            activeOpacity={0.85}
          >
            <Text style={{
              color: colors.textLight,
              fontWeight: typography.semibold,
              fontSize: typography.sm,
            }}>
              {icons.edit}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleDeleteStock(item)}
            style={{
              backgroundColor: colors.secondary,
              paddingHorizontal: spacing.md,
              paddingVertical: spacing.sm,
              borderRadius: borderRadius.md,
            }}
            activeOpacity={0.85}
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
    </TouchableOpacity>
  );

  return (
    <GradientBackground style={{ backgroundColor: colors.bgSecondary }}>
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
          Stock Management
        </Text>
      </GradientHeader>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: spacing.xl + 60 }}>
             <View style={{ padding: spacing.lg }}>
                 {/* Add Stock Button */}
                 <TouchableOpacity
                   onPress={handleAddStock}
                   style={{
                     backgroundColor: colors.success,
                     borderRadius: borderRadius.xl,
                     paddingVertical: spacing.md,
                     paddingHorizontal: spacing.lg,
                     marginBottom: spacing.md,
                     alignItems: 'center',
                     justifyContent: 'center',
                     ...shadows.md,
                   }}
                   activeOpacity={0.8}
                 >
                   <Text style={{
                     color: colors.textLight,
                     textAlign: 'center',
                     fontWeight: typography.bold,
                     fontSize: typography.base,
                     letterSpacing: 0.3,
                   }}>
                     {icons.add} Add Stock Item
                   </Text>
                 </TouchableOpacity>

          {stocks.length === 0 ? (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: spacing['3xl'],
            }}>
              <Text style={{
                fontSize: typography.xl,
                color: colors.textTertiary,
                fontWeight: typography.medium,
              }}>
                No stock items yet
              </Text>
              <Text style={{
                fontSize: typography.base,
                color: colors.textTertiary,
                marginTop: spacing.sm,
                textAlign: 'center',
              }}>
                Tap "Add Stock Item" to create your first stock item
              </Text>
            </View>
          ) : (
            <FlatList
              data={stocks}
              renderItem={renderStockItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          )}
        </View>
      </ScrollView>

      <StockItemForm
        visible={formVisible}
        onClose={() => {
          setFormVisible(false);
          setEditingStock(null);
        }}
        stock={editingStock}
        onSave={handleSaveStock}
      />

      <StockPaymentModal
        visible={paymentModalVisible}
        onClose={() => {
          setPaymentModalVisible(false);
          setSelectedStock(null);
        }}
        stock={selectedStock}
        onSave={handleSavePayment}
      />
    </GradientBackground>
  );
};

export default StocksScreen;

