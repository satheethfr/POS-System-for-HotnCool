import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getHistory } from '../utils/storage';
import BillListItem from '../components/BillListItem';
import GradientHeader from '../components/GradientHeader';
import GradientBackground from '../components/GradientBackground';
import StockPaymentsHistoryScreen from './StockPaymentsHistoryScreen';
import { colors, typography, spacing, borderRadius, shadows } from '../constants/theme';

const HistoryScreen = ({ navigation }) => {
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('sales'); // 'sales' or 'stockPayments'

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  const loadHistory = async () => {
    const loadedHistory = await getHistory();
    // Sort by date, newest first
    const sorted = loadedHistory.sort((a, b) => b.date - a.date);
    setHistory(sorted);
  };

  const handleBillPress = (bill) => {
    navigation.navigate('BillDetail', { bill });
  };

  const renderItem = ({ item }) => (
    <BillListItem bill={item} onPress={() => handleBillPress(item)} />
  );

  return (
    <GradientBackground style={{ backgroundColor: colors.bgSecondary }}>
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
          History
        </Text>
      </GradientHeader>

      {/* Toggle Buttons */}
      <View style={{
        flexDirection: 'row',
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.md,
        paddingBottom: spacing.sm,
      }}>
        <TouchableOpacity
          onPress={() => setActiveTab('sales')}
          style={{
            flex: 1,
            backgroundColor: activeTab === 'sales' ? colors.primary : colors.bgTertiary,
            paddingVertical: spacing.md,
            paddingHorizontal: spacing.md,
            borderRadius: borderRadius.lg,
            marginRight: spacing.sm,
            alignItems: 'center',
            ...(activeTab === 'sales' ? shadows.md : {}),
          }}
          activeOpacity={0.85}
        >
          <Text style={{
            fontSize: typography.base,
            fontWeight: typography.bold,
            color: activeTab === 'sales' ? colors.textLight : colors.textPrimary,
          }}>
            Sales History
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab('stockPayments')}
          style={{
            flex: 1,
            backgroundColor: activeTab === 'stockPayments' ? colors.primary : colors.bgTertiary,
            paddingVertical: spacing.md,
            paddingHorizontal: spacing.md,
            borderRadius: borderRadius.lg,
            marginLeft: spacing.sm,
            alignItems: 'center',
            ...(activeTab === 'stockPayments' ? shadows.md : {}),
          }}
          activeOpacity={0.85}
        >
          <Text style={{
            fontSize: typography.base,
            fontWeight: typography.bold,
            color: activeTab === 'stockPayments' ? colors.textLight : colors.textPrimary,
          }}>
            Stock Payments
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'sales' ? (
        history.length === 0 ? (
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
              No sales history yet
            </Text>
          </View>
        ) : (
          <FlatList
            data={history}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingVertical: spacing.sm, paddingHorizontal: spacing.sm, paddingBottom: spacing.xl + 60 }}
          />
        )
      ) : (
        <StockPaymentsHistoryScreen key={activeTab} />
      )}
    </GradientBackground>
  );
};

export default HistoryScreen;
