import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getHistory } from '../utils/storage';
import BillListItem from '../components/BillListItem';
import GradientHeader from '../components/GradientHeader';
import GradientBackground from '../components/GradientBackground';
import { colors, typography, spacing, shadows } from '../constants/theme';

const HistoryScreen = ({ navigation }) => {
  const [history, setHistory] = useState([]);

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
          Sales History
        </Text>
      </GradientHeader>

      {history.length === 0 ? (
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
      )}
    </GradientBackground>
  );
};

export default HistoryScreen;
