import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemeMode } from '@servora/mobile-shared';

import type { AppStackParamList } from '../navigation/types';
import { useLogout } from '../features/auth';
import { useUI } from '../theme/ui';

const SKILLS = [
  { label: 'Networking', color: '#6366f1' },
  { label: 'Cloud', color: '#06b6d4' },
  { label: 'Security', color: '#ef4444' },
  { label: 'Sysadmin', color: '#f59e0b' },
];

export function ProfileScreen() {
  const C = useUI();
  const { mode, toggle } = useThemeMode();
  const logout = useLogout();
  const nav = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const isDark = mode === 'dark';

  const row = (icon: string, tint: string, label: string, right: React.ReactNode, onPress?: () => void) => (
    <Pressable onPress={onPress} style={{ height: 64, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: C.bg }}>
      <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: C.dark ? 'rgba(99,102,241,0.15)' : tint, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 16 }}>{icon}</Text>
      </View>
      <Text style={{ flex: 1, color: C.ink, fontSize: 14, fontWeight: '500' }}>{label}</Text>
      {right}
    </Pressable>
  );

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 }}>
          <Text style={{ color: C.ink, fontSize: 24, fontWeight: '800' }}>Profile</Text>
          <Text style={{ fontSize: 20 }}>⚙️</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, gap: 24, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
          {/* Engineer card */}
          <View style={{ backgroundColor: C.indigo, borderRadius: 20, padding: 20, gap: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
              <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: C.indigo, fontSize: 28, fontWeight: '900' }}>RS</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: '#fff', fontSize: 22, fontWeight: '900' }}>Rohit Sharma</Text>
                <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>Network Engineer · Bengaluru</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Text style={{ color: '#fff', fontSize: 14, fontWeight: '800' }}>★ 4.9</Text>
                <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>156 jobs</Text>
                <Text style={{ color: C.amber, fontSize: 13, fontWeight: '800' }}>Gold</Text>
              </View>
              <View style={{ backgroundColor: C.bg, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 }}>
                <Text style={{ color: C.green, fontSize: 11, fontWeight: '900' }}>VERIFIED ✓</Text>
              </View>
            </View>
          </View>

          {/* Skills */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Skills</Text>
              <Text style={{ color: C.indigo, fontSize: 14, fontWeight: '700' }}>+ Add</Text>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {SKILLS.map((s) => (
                <View key={s.label} style={{ borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: s.color + '1a', borderWidth: 1, borderColor: s.color + '33' }}>
                  <Text style={{ color: s.color, fontSize: 11, fontWeight: '800', textTransform: 'uppercase' }}>{s.label}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Settings list */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, overflow: 'hidden' }}>
            {row('💼', '#eef2ff', 'My Jobs', <Text style={{ color: C.muted, fontSize: 18 }}>›</Text>, () => nav.navigate('MyJobs'))}
            {row('💬', '#eef2ff', 'Support & Help', <Text style={{ color: C.muted, fontSize: 18 }}>›</Text>, () => nav.navigate('Support'))}
            {row('🏦', '#f0fff4', 'Bank Account ••••4321', <Text style={{ color: C.muted, fontSize: 18 }}>›</Text>, () => nav.navigate('BankAccount'))}
            {row('🛡️', '#fef3c7', 'Documents · KYC Verified ✓', (
              <View style={{ backgroundColor: C.dark ? 'rgba(34,197,94,0.18)' : '#dcfce7', borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4 }}>
                <Text style={{ color: C.green, fontSize: 11, fontWeight: '800' }}>VERIFIED</Text>
              </View>
            ), () => nav.navigate('DocumentsKyc'))}
            <Pressable onPress={toggle} style={{ height: 64, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16 }}>
              <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: C.dark ? 'rgba(99,102,241,0.15)' : '#eef2ff', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 16 }}>🌙</Text>
              </View>
              <Text style={{ flex: 1, color: C.ink, fontSize: 14, fontWeight: '500' }}>Appearance · {isDark ? 'Dark mode' : 'Light mode'}</Text>
              {/* toggle pill */}
              <View style={{ width: 40, height: 22, borderRadius: 11, backgroundColor: isDark ? C.indigo : C.chip, justifyContent: 'center', paddingHorizontal: 2, alignItems: isDark ? 'flex-end' : 'flex-start' }}>
                <View style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: '#fff' }} />
              </View>
            </Pressable>
          </View>

          {/* Log out */}
          <Pressable onPress={logout} style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Text style={{ fontSize: 18 }}>↪</Text>
            <Text style={{ color: C.red, fontSize: 14, fontWeight: '800' }}>Log Out</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
