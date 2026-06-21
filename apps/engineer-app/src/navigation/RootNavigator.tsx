import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSessionStore, useTheme } from '@servora/mobile-shared';

import type { AppStackParamList, AuthStackParamList } from './types';
import { useUI } from '../theme/ui';
import { TabIcon, type TabName } from '../components/TabIcons';
import { LoginScreen } from '../screens/LoginScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { DesignSystemScreen } from '../screens/DesignSystemScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { EarningsScreen } from '../screens/EarningsScreen';
import { RewardsScreen } from '../screens/RewardsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { IncomingOfferScreen } from '../screens/IncomingOfferScreen';
import { NavigateScreen } from '../screens/NavigateScreen';
import { StartJobScreen } from '../screens/StartJobScreen';
import { JobInProgressScreen } from '../screens/JobInProgressScreen';
import { CloseJobScreen } from '../screens/CloseJobScreen';
import { RateCustomerScreen } from '../screens/RateCustomerScreen';
import { MyJobsScreen } from '../screens/MyJobsScreen';
import { JobDetailScreen } from '../screens/JobDetailScreen';
import { BankAccountScreen } from '../screens/BankAccountScreen';
import { DocumentsKycScreen } from '../screens/DocumentsKycScreen';
import { KycPendingScreen } from '../screens/KycPendingScreen';
import { KycUploadScreen } from '../screens/KycUploadScreen';
import { KycSubmittedScreen } from '../screens/KycSubmittedScreen';
import { WalletScreen } from '../screens/WalletScreen';
import { SupportScreen } from '../screens/SupportScreen';

const Auth = createNativeStackNavigator<AuthStackParamList>();
const App = createNativeStackNavigator<AppStackParamList>();
const Tab = createBottomTabNavigator();

function Tabs() {
  const C = useUI();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: C.indigo,
        tabBarInactiveTintColor: C.muted,
        tabBarStyle: {
          backgroundColor: C.bg,
          borderTopColor: C.dark ? 'rgba(255,255,255,0.06)' : C.border,
          borderTopWidth: 1,
          height: 64,
          paddingTop: 10,
          paddingBottom: 10,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ color }) => <TabIcon name={route.name as TabName} color={color} size={24} />,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Earnings" component={EarningsScreen} />
      <Tab.Screen name="Rewards" component={RewardsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function AppStack() {
  return (
    <App.Navigator screenOptions={{ headerShown: false }}>
      <App.Screen name="Tabs" component={Tabs} />
      {/* Incoming offer is presented modally over the tabs. */}
      <App.Screen name="IncomingOffer" component={IncomingOfferScreen} options={{ presentation: 'fullScreenModal' }} />
      <App.Screen name="Navigate" component={NavigateScreen} />
      <App.Screen name="StartJob" component={StartJobScreen} />
      <App.Screen name="JobInProgress" component={JobInProgressScreen} />
      <App.Screen name="CloseJob" component={CloseJobScreen} />
      <App.Screen name="RateCustomer" component={RateCustomerScreen} />
      <App.Screen name="MyJobs" component={MyJobsScreen} />
      <App.Screen name="JobDetail" component={JobDetailScreen} />
      <App.Screen name="BankAccount" component={BankAccountScreen} />
      <App.Screen name="DocumentsKyc" component={DocumentsKycScreen} />
      <App.Screen name="KycPending" component={KycPendingScreen} options={{ presentation: 'fullScreenModal' }} />
      <App.Screen name="KycUpload" component={KycUploadScreen} />
      <App.Screen name="KycSubmitted" component={KycSubmittedScreen} />
      <App.Screen name="Wallet" component={WalletScreen} />
      <App.Screen name="Support" component={SupportScreen} />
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
