import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSessionStore, useThemeMode } from '@servora/mobile-shared';

import type { AppStackParamList } from '../navigation/types';
import { useLogout } from '../features/auth';
import { useUI, cardShadow } from '../theme/ui';

const ROWS: { icon: string; label: string; desc: string; route?: keyof AppStackParamList }[] = [
  { icon: '📍', label: 'Saved Addresses', desc: 'Manage your locations',    route: 'SavedAddresses' },
  { icon: '💳', label: 'Payment Methods', desc: 'Cards & UPI',              route: 'PaymentMethods' },
  { icon: '📄', label: 'Invoices & GST',  desc: 'Tax documents',            route: 'InvoicesGst' },
  { icon: '🎧', label: 'Support & Help',  desc: 'Get assistance',           route: 'SupportHelp' },
  { icon: '🏷️', label: 'Offers & Deals',  desc: 'Coupons & promotions',     route: 'OffersDeals' },
];

const ICON_COLORS = ['#22d3ee', '#a855f7', '#f59e0b', '#10b981', '#ef4444'];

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

        {/* Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 }}>
          <Text style={{ color: C.ink, fontSize: 24, fontWeight: '800', letterSpacing: -0.5 }}>Account</Text>
          <Pressable hitSlop={10} style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: C.card, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 18 }}>⚙️</Text>
          </Pressable>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, gap: 20, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>

          {/* Profile card */}
          <View
            style={{
              borderRadius: 24, padding: 20, alignItems: 'center', gap: 16,
              backgroundColor: C.card, borderWidth: 1,
              borderColor: C.dark ? 'rgba(168,85,247,0.2)' : 'rgba(168,85,247,0.15)',
              ...cardShadow(C.dark),
              overflow: 'hidden',
            }}
          >
            {/* Decorative orbs */}
            <View style={{ position: 'absolute', top: -30, right: -20, width: 120, height: 120, borderRadius: 60, backgroundColor: C.dark ? 'rgba(168,85,247,0.08)' : 'rgba(168,85,247,0.05)' }} />
            <View style={{ position: 'absolute', bottom: -20, left: -20, width: 100, height: 100, borderRadius: 50, backgroundColor: C.dark ? 'rgba(34,211,238,0.05)' : 'rgba(34,211,238,0.04)' }} />

            {/* Avatar */}
            <View style={{ width: 72, height: 72, borderRadius: 22, backgroundColor: C.dark ? 'rgba(34,211,238,0.12)' : 'rgba(34,211,238,0.1)', borderWidth: 2, borderColor: C.cyan, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: C.cyan, fontSize: 26, fontWeight: '800' }}>{initials(company)}</Text>
            </View>

            <View style={{ alignItems: 'center', gap: 4 }}>
              <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800', letterSpacing: -0.3 }}>{company}</Text>
              <Text style={{ color: C.muted, fontSize: 13 }}>{user?.role ? `${user.role} account` : 'Business account'}</Text>
            </View>

            {/* Badges */}
            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
              <StatBadge label="GST ✓" color={C.green} />
              <StatBadge label="12 Jobs" color={C.cyan} />
              <StatBadge label="₹28K" color={C.amber} />
            </View>
          </View>

          {/* Menu rows */}
          <View style={{ gap: 10 }}>
            <Text style={{ color: C.muted, fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 }}>Account Settings</Text>
            <View style={{ borderRadius: 20, borderWidth: 1, borderColor: C.border, backgroundColor: C.card, overflow: 'hidden', ...cardShadow(C.dark) }}>
              {ROWS.map((r, i) => (
                <Pressable
                  key={r.label}
                  onPress={() => { if (r.route) nav.navigate(r.route); }}
                  style={{ height: 66, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, borderBottomWidth: i < ROWS.length - 1 ? 1 : 0, borderBottomColor: C.rowLine }}
                >
                  <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: C.dark ? `${ICON_COLORS[i]}14` : `${ICON_COLORS[i]}12`, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontSize: 18 }}>{r.icon}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: C.ink, fontSize: 14, fontWeight: '600' }}>{r.label}</Text>
                    <Text style={{ color: C.muted, fontSize: 12, marginTop: 1 }}>{r.desc}</Text>
                  </View>
                  <Text style={{ color: C.placeholder, fontSize: 20 }}>›</Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Appearance toggle */}
          <View style={{ gap: 10 }}>
            <Text style={{ color: C.muted, fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 }}>Preferences</Text>
            <Pressable
              onPress={toggle}
              style={{ height: 64, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, borderRadius: 18, borderWidth: 1, borderColor: C.border, backgroundColor: C.card, ...cardShadow(C.dark) }}
            >
              <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: C.dark ? 'rgba(168,85,247,0.12)' : 'rgba(168,85,247,0.08)', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 18 }}>{dark ? '🌙' : '☀️'}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: C.ink, fontSize: 14, fontWeight: '600' }}>Appearance</Text>
                <Text style={{ color: C.muted, fontSize: 12, marginTop: 1 }}>{dark ? 'Dark mode' : 'Light mode'}</Text>
              </View>
              <View style={{ width: 46, height: 26, borderRadius: 13, backgroundColor: dark ? C.cyan : C.seg, justifyContent: 'center', paddingHorizontal: 3, alignItems: dark ? 'flex-end' : 'flex-start' }}>
                <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: dark ? '#0d0d1a' : C.muted }} />
              </View>
            </Pressable>
          </View>

          {/* Log out */}
          <Pressable
            onPress={logout}
            style={{ height: 56, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(239,68,68,0.2)', backgroundColor: 'rgba(239,68,68,0.06)' }}
          >
            <Text style={{ fontSize: 18 }}>🚪</Text>
            <Text style={{ color: C.red, fontSize: 15, fontWeight: '700', flex: 1 }}>Log Out</Text>
            <Text style={{ color: C.red, fontSize: 18, opacity: 0.5 }}>›</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function StatBadge({ label, color }: { label: string; color: string }) {
  return (
    <View style={{ paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10, backgroundColor: `${color}18`, borderWidth: 1, borderColor: `${color}30` }}>
      <Text style={{ color, fontSize: 12, fontWeight: '800' }}>{label}</Text>
    </View>
  );
}
