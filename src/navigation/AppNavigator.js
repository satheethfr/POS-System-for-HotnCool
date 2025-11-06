import React from 'react';
import { Pressable, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import POSScreen from '../screens/POSScreen';
import HistoryScreen from '../screens/HistoryScreen';
import BillDetailScreen from '../screens/BillDetailScreen';
import ManageItemsScreen from '../screens/ManageItemsScreen';
import ItemsScreen from '../screens/ItemsScreen';
import StocksScreen from '../screens/StocksScreen';
import { colors, typography, spacing, shadows } from '../constants/theme';

const Tab = createBottomTabNavigator();
const HistoryStack = createNativeStackNavigator();
const ManageStack = createNativeStackNavigator();

const HistoryStackNavigator = () => {
  return (
    <HistoryStack.Navigator>
      <HistoryStack.Screen
        name="HistoryList"
        component={HistoryScreen}
        options={{ headerShown: false }}
      />
      <HistoryStack.Screen
        name="BillDetail"
        component={BillDetailScreen}
        options={{
          title: 'Bill Details',
          headerStyle: {
            backgroundColor: colors.primaryDark,
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: colors.textLight,
          headerTitleStyle: {
            fontWeight: typography.bold,
            fontSize: typography.xl,
          },
        }}
      />
    </HistoryStack.Navigator>
  );
};

const ManageStackNavigator = () => {
  return (
    <ManageStack.Navigator>
      <ManageStack.Screen
        name="ManageItemsMain"
        component={ManageItemsScreen}
        options={{ headerShown: false }}
      />
      <ManageStack.Screen
        name="Items"
        component={ItemsScreen}
        options={{ headerShown: false }}
      />
      <ManageStack.Screen
        name="Stocks"
        component={StocksScreen}
        options={{ headerShown: false }}
      />
    </ManageStack.Navigator>
  );
};

const AppNavigator = () => {
  console.log('AppNavigator rendering...'); // Debug log
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.textLight,
        tabBarInactiveTintColor: colors.textLight,
        headerShown: false,
        tabBarShowIcon: false, // Completely remove icon containers
        tabBarIcon: () => null, // Explicitly return null to prevent placeholder icons
        tabBarButton: (props) => (
          <Pressable
            {...props}
            android_ripple={null}
            style={({ pressed }) => [
              props.style,
              {
                opacity: pressed ? 0.7 : 1,
                justifyContent: 'center',
                alignItems: 'center',
                flex: 1,
              },
            ]}
          />
        ),
        tabBarStyle: {
          backgroundColor: 'transparent',
          borderTopWidth: 0,
          height: 60,
          elevation: 0,
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
        },
        tabBarBackground: () => (
          <View style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}>
            {/* Base red background */}
            <View
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: colors.headerRed,
              }}
            />
            
            {/* Gradient layer 1 - Red to light red */}
            <View
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: colors.headerRedLight,
                opacity: 0.7,
              }}
            />
            
            {/* Gradient layer 2 - Transition area (left to center) */}
            <View
              style={{
                position: 'absolute',
                top: 0,
                left: '25%',
                right: 0,
                bottom: 0,
                backgroundColor: colors.headerBlueLight,
                opacity: 0.5,
              }}
            />
            
            {/* Gradient layer 3 - Transition area (center to right) */}
            <View
              style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                right: 0,
                bottom: 0,
                backgroundColor: colors.headerBlueLight,
                opacity: 0.7,
              }}
            />
            
            {/* Gradient layer 4 - Blue overlay (right side) */}
            <View
              style={{
                position: 'absolute',
                top: 0,
                left: '75%',
                right: 0,
                bottom: 0,
                backgroundColor: colors.headerBlue,
                opacity: 0.6,
              }}
            />
            
            {/* Gradient layer 5 - Final blue (rightmost) */}
            <View
              style={{
                position: 'absolute',
                top: 0,
                left: '85%',
                right: 0,
                bottom: 0,
                backgroundColor: colors.headerBlue,
                opacity: 0.8,
              }}
            />
          </View>
        ),
        tabBarLabelStyle: {
          fontSize: typography.base * 1.03, // Increase by 3%
          fontWeight: typography.semibold,
          textAlign: 'center',
          marginTop: 0,
          marginBottom: 0,
          color: colors.textLight,
        },
        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
          flex: 1,
          height: '100%',
        },
      }}
    >
      <Tab.Screen
        name="POS"
        component={POSScreen}
        options={{
          tabBarLabel: 'POS',
        }}
      />
      <Tab.Screen
        name="History"
        component={HistoryStackNavigator}
        options={{
          tabBarLabel: 'History',
        }}
      />
      <Tab.Screen
        name="ManageItems"
        component={ManageStackNavigator}
        options={{
          tabBarLabel: 'Manage',
        }}
      />
    </Tab.Navigator>
  );
};

export default AppNavigator;
