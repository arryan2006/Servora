import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSessionStore, useThemeMode } from '@servora/mobile-shared';

import type { AppStackParamList } from '../navigation/types';
import { useLogout } from '../features/auth';
import { useUI } from '../theme/ui';

const ROWS: { icon: string; label: string; route?: keyof AppStackParamList }[] = [
  { icon: '📍', label: 'Saved Addresses', route: 'SavedAddresses' },
  { icon: '💳', label: 'Payment Methods', route: 'PaymentMethods' },
  { icon: '📄', label: 'Invoices & GST', route: 'InvoicesGst' },
  { icon: '🎧', label: 'Support & Help', route: 'SupportHelp' },
  { icon: '🏷️', label: 'Offers & Deals', route: 'OffersDeals' },
];

function initials(name?: string) {
  if (!name) return 'NT';
  const p = name.trim().split(/\s+/);
  return ((p[0]?.[0] ?? '') + (p[1]?.[0] ?? '')).toUpperCase() || 'NT';
}

export function ProfileScreen() {
  const { mode, toggle } = useThemeMode();
  const C = useUI();
  const nav = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const logout = useLogout();
  const user = useSessionStore((s) => s.user);
  const company = user?.name || 'Acme Technologies';
  const dark = mode === 'dark';

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 }}>
          <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800' }}>Account</Text>
          <Text style={{ fontSize: 18 }}>⚙️</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, gap: 24 }} showsVerticalScrollIndicator={false}>
          {/* Profile card */}
          <View style={{ backgroundColor: C.indigo, borderRadius: 20, padding: 20, alignItems: 'center', gap: 16 }}>
            <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: C.white, fontSize: 22, fontWeight: '800' }}>{initials(company)}</Text>
            </View>
            <View style={{ alignItems: 'center', gap: 2 }}>
              <Text style={{ color: C.white, fontSize: 20, fontWeight: '800' }}>{company}</Text>
              <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>{user?.role ? `${user.role} account` : 'Business account'}</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Badge label="GST ✓" color={C.green} />
              <Badge label="12 Jobs" color={C.cyan} />
              <Badge label="₹28K" color={C.amber} />
            </View>
          </View>

          {/* Account settings */}
          <View style={{ gap: 12 }}>
            <Text style={{ color: C.muted, fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 }}>Account Settings</Text>
            <View style={{ borderRadius: 20, borderWidth: 1, borderColor: C.border, overflow: 'hidden' }}>
              {ROWS.map((r, i) => (
                <Pressable
                  key={r.label}
                  onPress={() => { if (r.route) nav.navigate(r.route); }}
                  style={{ height: 64, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, borderBottomWidth: i < ROWS.length - 1 ? 1 : 0, borderBottomColor: C.rowLine }}
                >
                  <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(99,102,241,0.12)', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontSize: 18 }}>{r.icon}</Text>
                  </View>
                  <Text style={{ flex: 1, color: C.ink, fontSize: 15, fontWeight: '500' }}>{r.label}</Text>
                  <Text style={{ color: C.muted, fontSize: 18 }}>›</Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Appearance */}
          <Pressable onPress={toggle} style={{ height: 60, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: C.border }}>
            <Text style={{ fontSize: 18 }}>🌙</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ color: C.ink, fontSize: 15, fontWeight: '500' }}>Appearance</Text>
              <Text style={{ color: C.faint, fontSize: 12 }}>{dark ? 'Dark mode' : 'Light mode'}</Text>
            </View>
            {/* toggle */}
            <View style={{ width: 44, height: 24, borderRadius: 12, backgroundColor: dark ? C.indigo : '#4b5563', justifyContent: 'center', paddingHorizontal: 2, alignItems: dark ? 'flex-end' : 'flex-start' }}>
              <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: C.white }} />
            </View>
          </Pressable>

          {/* Log out */}
          <Pressable onPress={logout} style={{ height: 56, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: C.border }}>
            <Text style={{ fontSize: 18 }}>🚪</Text>
            <Text style={{ color: C.red, fontSize: 15, fontWeight: '700' }}>Log Out</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function Badge({ label, color }: { label: string; color: string }) {
  return (
    <View style={{ backgroundColor: color, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 28 }}>
      <Text style={{ color: '#0a0f1e', fontSize: 11, fontWeight: '800' }}>{label}</Text>
    </View>
  );
}
