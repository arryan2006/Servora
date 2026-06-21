import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSessionStore, useTheme } from '@servora/mobile-shared';

import { TabIcon, type TabName } from '../components/TabIcons';
import { useUI } from '../theme/ui';

import type { AppStackParamList, AuthStackParamList } from './types';
import { LoginScreen } from '../screens/LoginScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { DesignSystemScreen } from '../screens/DesignSystemScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { BookingsScreen } from '../screens/BookingsScreen';
import { OffersScreen } from '../screens/OffersScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { ServiceDetailScreen } from '../screens/ServiceDetailScreen';
import { CustomRequestScreen } from '../screens/CustomRequestScreen';
import { ConfirmBookingScreen } from '../screens/ConfirmBookingScreen';
import { LiveTrackingScreen } from '../screens/LiveTrackingScreen';
import { ChangeEngineerScreen } from '../screens/ChangeEngineerScreen';
import { RescheduleScreen } from '../screens/RescheduleScreen';
import { CompletePayScreen } from '../screens/CompletePayScreen';
import { RateJobScreen } from '../screens/RateJobScreen';
import { OffersDealsScreen } from '../screens/OffersDealsScreen';
import { SavedAddressesScreen } from '../screens/SavedAddressesScreen';
import { PaymentMethodsScreen } from '../screens/PaymentMethodsScreen';
import { InvoicesGstScreen } from '../screens/InvoicesGstScreen';
import { SupportHelpScreen } from '../screens/SupportHelpScreen';

const Auth = createNativeStackNavigator<AuthStackParamList>();
const App = createNativeStackNavigator<AppStackParamList>();
const Tab = createBottomTabNavigator();

// route name → icon + label ("Offers" route shows as "Wallet" per Figma).
const TAB_META: Record<string, { icon: TabName; label: string }> = {
  Home: { icon: 'Home', label: 'Home' },
  Bookings: { icon: 'Bookings', label: 'Bookings' },
  Offers: { icon: 'Wallet', label: 'Wallet' },
  Profile: { icon: 'Profile', label: 'Profile' },
};

function Tabs() {
  const C = useUI();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const meta = TAB_META[route.name] ?? { icon: 'Home' as TabName, label: route.name };
        return {
          headerShown: false,
          tabBarActiveTintColor: C.indigo,
          tabBarInactiveTintColor: C.muted,
          tabBarLabel: meta.label,
          tabBarStyle: {
            backgroundColor: C.bg,
            borderTopColor: C.border,
            borderTopWidth: 1,
            height: 64,
            paddingTop: 10,
            paddingBottom: 10,
          },
          tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
          tabBarIcon: ({ color }) => <TabIcon name={meta.icon} color={color} size={24} />,
        };
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Bookings" component={BookingsScreen} />
      <Tab.Screen name="Offers" component={OffersScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function AppStack() {
  return (
    <App.Navigator screenOptions={{ headerShown: false }}>
      <App.Screen name="Tabs" component={Tabs} />
      <App.Screen name="ServiceDetail" component={ServiceDetailScreen} />
      <App.Screen name="CustomRequest" component={CustomRequestScreen} />
      <App.Screen name="ConfirmBooking" component={ConfirmBookingScreen} />
      <App.Screen name="LiveTracking" component={LiveTrackingScreen} />
      <App.Screen name="ChangeEngineer" component={ChangeEngineerScreen} />
      <App.Screen name="Reschedule" component={RescheduleScreen} />
      <App.Screen name="CompletePay" component={CompletePayScreen} />
      <App.Screen name="RateJob" component={RateJobScreen} />
      <App.Screen name="OffersDeals" component={OffersDealsScreen} />
      <App.Screen name="SavedAddresses" component={SavedAddressesScreen} />
      <App.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
      <App.Screen name="InvoicesGst" component={InvoicesGstScreen} />
      <App.Screen name="SupportHelp" component={SupportHelpScreen} />
    </App.Navigator>
  );
}

function AuthStack() {
  return (
    <Auth.Navigator screenOptions={{ headerShown: false }}>
      <Auth.Screen name="Login" component={LoginScreen} />
      <Auth.Screen name="Register" component={RegisterScreen} />
      <Auth.Screen name="DesignSystem" component={DesignSystemScreen} />
    </Auth.Navigator>
  );
}

export function RootNavigator() {
  const t = useTheme();
  const accessToken = useSessionStore((s) => s.accessToken);
  const hydrated = useSessionStore((s) => s.hydrated);

  if (!hydrated) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: t.colors.bg }}>
        <ActivityIndicator color={t.colors.primary} />
      </View>
    );
  }
  return accessToken ? <AppStack /> : <AuthStack />;
}
