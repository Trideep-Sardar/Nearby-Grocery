/**
 * AppNavigator.tsx
 * Root navigation setup for Nearby Grocery.
 * Uses React Navigation Stack Navigator for the root + Bottom Tab navigators for both flows.
 *
 * TODO (Backend): Add auth persistence check here — read user session from AsyncStorage/Firestore
 *                 and navigate to the right screen on app launch.
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import { RootStackParamList, CustomerTabParamList, OwnerTabParamList } from '../types';
import { COLORS, FONTS } from '../constants';

// ── Screens ──
import { WelcomeScreen } from '../screens/customer/WelcomeScreen';
import { CustomerLoginScreen } from '../screens/customer/CustomerLoginScreen';
import { HomeScreen } from '../screens/customer/HomeScreen';
import { ShopDetailScreen } from '../screens/customer/ShopDetailScreen';
import { CartScreen } from '../screens/customer/CartScreen';
import { CheckoutScreen } from '../screens/customer/CheckoutScreen';
import { OrderSuccessScreen } from '../screens/customer/OrderSuccessScreen';
import { MyOrdersScreen } from '../screens/customer/MyOrdersScreen';
import { OrderDetailScreen } from '../screens/customer/OrderDetailScreen';
import { ProfileScreen } from '../screens/customer/ProfileScreen';

import { OwnerLoginScreen } from '../screens/owner/OwnerLoginScreen';
import { OwnerDashboardScreen } from '../screens/owner/OwnerDashboardScreen';
import { IncomingOrdersScreen } from '../screens/owner/IncomingOrdersScreen';
import { OwnerOrderDetailScreen } from '../screens/owner/OwnerOrderDetailScreen';
import { OwnerProfileScreen } from '../screens/owner/OwnerProfileScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const CustomerTab = createBottomTabNavigator<CustomerTabParamList>();
const OwnerTab = createBottomTabNavigator<OwnerTabParamList>();

// ─── Customer Bottom Tabs ───
function CustomerTabs() {
  return (
    <CustomerTab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.grey,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.border,
        },
        tabBarLabelStyle: {
          fontSize: FONTS.sizes.xs,
          fontWeight: '600',
        },
        tabBarIcon: ({ focused, color }) => {
          const icons: Record<string, string> = {
            Home: '🏠',
            MyOrders: '📋',
            Profile: '👤',
          };
          return <Text style={{ fontSize: focused ? 24 : 20 }}>{icons[route.name]}</Text>;
        },
      })}
    >
      <CustomerTab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Home' }} />
      <CustomerTab.Screen name="MyOrders" component={MyOrdersScreen} options={{ tabBarLabel: 'Orders' }} />
      <CustomerTab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: 'Profile' }} />
    </CustomerTab.Navigator>
  );
}

// ─── Owner Bottom Tabs ───
function OwnerTabs() {
  return (
    <OwnerTab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.grey,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.border,
        },
        tabBarLabelStyle: {
          fontSize: FONTS.sizes.xs,
          fontWeight: '600',
        },
        tabBarIcon: ({ focused, color }) => {
          const icons: Record<string, string> = {
            Dashboard: '📊',
            IncomingOrders: '🔔',
            OwnerProfile: '🏪',
          };
          return <Text style={{ fontSize: focused ? 24 : 20 }}>{icons[route.name]}</Text>;
        },
      })}
    >
      <OwnerTab.Screen name="Dashboard" component={OwnerDashboardScreen} options={{ tabBarLabel: 'Dashboard' }} />
      <OwnerTab.Screen name="IncomingOrders" component={IncomingOrdersScreen} options={{ tabBarLabel: 'Orders' }} />
      <OwnerTab.Screen name="OwnerProfile" component={OwnerProfileScreen} options={{ tabBarLabel: 'My Shop' }} />
    </OwnerTab.Navigator>
  );
}

// ─── Root Navigator ───
export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
      >
        {/* Auth */}
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="CustomerLogin" component={CustomerLoginScreen} />
        <Stack.Screen name="OwnerLogin" component={OwnerLoginScreen} />

        {/* Customer flow */}
        <Stack.Screen name="CustomerTabs" component={CustomerTabs} />
        <Stack.Screen name="ShopDetail" component={ShopDetailScreen} />
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} />
        <Stack.Screen name="OrderSuccess" component={OrderSuccessScreen} options={{ animation: 'fade' }} />
        <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />

        {/* Owner flow */}
        <Stack.Screen name="OwnerTabs" component={OwnerTabs} />
        <Stack.Screen name="OwnerOrderDetail" component={OwnerOrderDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
