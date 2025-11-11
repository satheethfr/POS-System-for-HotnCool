import React from 'react';
import { Pressable, View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import POSScreen from '../screens/POSScreen';
import HistoryScreen from '../screens/HistoryScreen';
import BillDetailScreen from '../screens/BillDetailScreen';
import ManageItemsScreen from '../screens/ManageItemsScreen';
import ItemsScreen from '../screens/ItemsScreen';
import StocksScreen from '../screens/StocksScreen';
import { useBill } from '../context/BillContext';
import { colors, typography, spacing, shadows, borderRadius, icons } from '../constants/theme';

Icon.loadFont();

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

const CustomTabBar = ({ state, descriptors, navigation }) => {
  const { billItems, clearBill, getTotal } = useBill();
  const rootNavigation = useNavigation();
  const focusedRoute = state.routes[state.index];
  const hideTabBar = focusedRoute?.params?.hideTabBar;

  const triggerReview = () => {
    rootNavigation.navigate('POS', { reviewBillKey: Date.now() });
  };

  if (hideTabBar) {
    return null;
  }

  if (billItems.length > 0) {
    return (
      <View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: colors.bgPrimary,
          paddingVertical: spacing.lg,
          paddingHorizontal: spacing.lg,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          ...shadows.lg,
        }}
      >
        <Pressable
          onPress={clearBill}
          android_ripple={null}
          style={{
            flex: 1,
            marginRight: spacing.sm,
            backgroundColor: colors.bgTertiary,
            borderRadius: borderRadius.lg,
            borderWidth: 1,
            borderColor: colors.border,
            paddingVertical: spacing.md,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              fontSize: typography.base,
              fontWeight: typography.semibold,
              color: colors.textSecondary,
            }}
          >
            Cancel
          </Text>
        </Pressable>

        <Pressable
          onPress={triggerReview}
          android_ripple={null}
          style={{
            flex: 1,
            backgroundColor: colors.primary,
            borderRadius: borderRadius.lg,
            paddingVertical: spacing.md,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              fontSize: typography.base,
              fontWeight: typography.bold,
              color: colors.textLight,
            }}
          >
            Review Bill • Rs. {getTotal().toFixed(2)}
          </Text>
        </Pressable>
      </View>
    );
  }

  if (billItems.length > 0) {
    return (
      <View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: colors.bgPrimary,
          paddingVertical: spacing.lg,
          paddingHorizontal: spacing.lg,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          ...shadows.lg,
        }}
      >
        <Pressable
          onPress={clearBill}
          android_ripple={null}
          style={{
            flex: 1,
            marginRight: spacing.sm,
            backgroundColor: colors.bgTertiary,
            borderRadius: borderRadius.lg,
            borderWidth: 1,
            borderColor: colors.border,
            paddingVertical: spacing.md,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              fontSize: typography.base,
              fontWeight: typography.semibold,
              color: colors.textSecondary,
            }}
          >
            Cancel
          </Text>
        </Pressable>

        <Pressable
          onPress={triggerReview}
          android_ripple={null}
          style={{
            flex: 1,
            backgroundColor: colors.primary,
            borderRadius: borderRadius.lg,
            paddingVertical: spacing.md,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              fontSize: typography.base,
              fontWeight: typography.bold,
              color: colors.textLight,
            }}
          >
            Review Bill • Rs. {getTotal().toFixed(2)}
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: colors.bgPrimary,
        borderTopLeftRadius: spacing.lg,
        borderTopRightRadius: spacing.lg,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.md,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        ...shadows.lg,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
          width: '100%',
        }}
      >
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const label =
            descriptors[route.key].options.tabBarLabel ??
            descriptors[route.key].options.title ??
            route.name;

          let iconName = icons.manage;
          if (route.name === 'POS') {
            iconName = icons.pos;
          } else if (route.name === 'History') {
            iconName = icons.history;
          }

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              android_ripple={null}
              style={{
                width: 90,
                height: 64,
                borderRadius: borderRadius.xl,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <View
                style={{
                  position: 'absolute',
                  top: isFocused ? -18 : 0,
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: isFocused ? colors.bgPrimary : 'transparent',
                  alignItems: 'center',
                  justifyContent: 'center',
                  shadowColor: colors.primary,
                  shadowOffset: { width: 0, height: 12 },
                  shadowOpacity: isFocused ? 0.2 : 0,
                  shadowRadius: isFocused ? 16 : 0,
                  elevation: isFocused ? 6 : 0,
                }}
              >
                <Icon
                  name={iconName}
                  size={24}
                  color={isFocused ? colors.primary : colors.textSecondary}
                />
              </View>
              <Text
                style={{
                  marginTop: isFocused ? 32 : 12,
                  fontSize: typography.xs,
                  fontWeight: isFocused ? typography.semibold : typography.medium,
                  color: isFocused ? colors.primary : colors.textSecondary,
                }}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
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
