import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeMode } from '@servora/mobile-shared';

import type { AppScreenProps } from '../navigation/types';

const ACCENT = {
  green: '#10b981',
  indigo: '#22d3ee',
  amber: '#f59e0b',
  cyan: '#22d3ee',
  red: '#ef4444',
  purple: '#a855f7',
  white: '#ffffff',
};

function palette(dark: boolean) {
  return {
    bg: dark ? '#0d0d1a' : '#f5f3ff',
    card: dark ? '#13132a' : '#ffffff',
    codeBox: dark ? '#1c1c38' : '#ede9fe',
    ink: dark ? '#f9fafb' : '#1e1b4b',
    muted: dark ? '#8b8bad' : '#6d6d9a',
    greyBadgeBg: dark ? '#1c1c38' : '#ede9fe',
    greyBadgeText: dark ? '#8b8bad' : '#6d6d9a',
    badgeText: dark ? '#0d0d1a' : '#ffffff',
    line: dark ? 'rgba(255,255,255,0.06)' : '#ddd6fe',
  };
}

const OFFERS = [
  { icon: '⭐', title: 'First Service Free', badge: 'NEW', badgeColor: ACCENT.green, accent: ACCENT.green, desc: 'Get your first booking absolutely free. No minimum order value.', code: 'FIRST500', meta: '• Expires Jun 30', metaColor: 'muted', apply: 'Apply →', applyColor: ACCENT.green },
  { icon: '٪', title: '15% Off Cloud Services', badge: 'LIMITED', badgeColor: ACCENT.amber, accent: ACCENT.indigo, desc: 'Valid on Cloud & Security bookings above ₹2,000.', code: 'CLOUD15', meta: '• 3 days left', metaColor: ACCENT.red, apply: 'Apply →', applyColor: ACCENT.indigo },
  { icon: '⚡', title: 'Weekend Special 20% Off', badge: 'SAT-SUN', badgeGrey: true, accent: ACCENT.amber, desc: 'Every Saturday & Sunday on all services.', code: 'WEEKEND20', meta: '• Auto-applied ✓', metaColor: ACCENT.green, apply: null },
] as const;

const COUPONS = [
  { code: 'SAVE200', color: ACCENT.indigo, desc: '₹200 off on orders above ₹2,000', meta: 'Expires Jul 15, 2025', metaColor: 'muted', border: 'rgba(99,102,241,0.3)' },
  { code: 'REFER10', color: ACCENT.amber, desc: '10% off — Referral Bonus', meta: 'No expiry', metaColor: ACCENT.green, border: 'rgba(245,158,11,0.3)' },
] as const;

export function OffersDealsScreen({ navigation }: AppScreenProps<'OffersDeals'>) {
  const { mode } = useThemeMode();
  const dark = mode === 'dark';
  const P = palette(dark);

  return (
    <View style={{ flex: 1, backgroundColor: P.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ position: 'absolute', left: 24 }}>
            <Text style={{ color: P.ink, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: P.ink, fontSize: 22, fontWeight: '800' }}>Offers & Deals</Text>
          <Text style={{ position: 'absolute', right: 24, fontSize: 20 }}>🎁</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, paddingTop: 8, gap: 16 }} showsVerticalScrollIndicator={false}>
          {/* Active Offers */}
          <SectionHeader title="Active Offers" right="See all" rightColor={ACCENT.cyan} P={P} />

          {OFFERS.map((o) => (
            <View key={o.code} style={{ backgroundColor: P.card, borderRadius: 20, borderLeftWidth: 3, borderLeftColor: o.accent, padding: 16, gap: 10, ...shadow(dark) }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={{ fontSize: 16 }}>{o.icon}</Text>
                <Text style={{ flex: 1, color: P.ink, fontSize: 16, fontWeight: '800' }}>{o.title}</Text>
                <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 28, backgroundColor: o.badgeGrey ? P.greyBadgeBg : o.badgeColor }}>
                  <Text style={{ color: o.badgeGrey ? P.greyBadgeText : P.badgeText, fontSize: 10, fontWeight: '800', textTransform: 'uppercase' }}>{o.badge}</Text>
                </View>
              </View>
              <Text style={{ color: P.muted, fontSize: 13, lineHeight: 19 }}>{o.desc}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: ACCENT.indigo, fontSize: 13, fontWeight: '800' }}>{o.code}</Text>
                <Text style={{ color: o.metaColor === 'muted' ? P.muted : o.metaColor, fontSize: 12 }}>{o.meta}</Text>
              </View>
              {o.apply ? <Text style={{ color: o.applyColor, fontSize: 13, fontWeight: '800' }}>{o.apply}</Text> : null}
            </View>
          ))}

          {/* My Coupons */}
          <SectionHeader title="My Coupons" right="2 available" rightColor={P.muted} P={P} />

          {COUPONS.map((c) => (
            <View key={c.code} style={{ flexDirection: 'row', height: 104, backgroundColor: P.card, borderRadius: 20, borderWidth: 1.5, borderColor: c.border, borderStyle: 'dashed', overflow: 'hidden', ...shadow(dark) }}>
              <View style={{ flex: 1, justifyContent: 'center', padding: 16, gap: 4 }}>
                <Text style={{ color: c.color, fontSize: 20, fontWeight: '900' }}>{c.code}</Text>
                <Text style={{ color: P.ink, fontSize: 14, fontWeight: '500' }} numberOfLines={1}>{c.desc}</Text>
                <Text style={{ color: c.metaColor === 'muted' ? P.muted : c.metaColor, fontSize: 11 }}>{c.meta}</Text>
              </View>
              <View style={{ width: 1, backgroundColor: c.border }} />
              <Pressable style={{ width: 72, alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                <Text style={{ fontSize: 18 }}>📋</Text>
                <Text style={{ color: c.color, fontSize: 10, fontWeight: '800' }}>COPY</Text>
              </Pressable>
            </View>
          ))}

          {/* Refer & Earn */}
          <SectionHeader title="Refer & Earn" P={P} />

          <View style={{ backgroundColor: P.card, borderRadius: 20, padding: 20, gap: 16, ...shadow(dark) }}>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4 }}>
              <Text style={{ color: ACCENT.green, fontSize: 28, fontWeight: '800' }}>₹500</Text>
              <Text style={{ color: P.ink, fontSize: 16, fontWeight: '500' }}> per referral</Text>
            </View>
            <Text style={{ color: P.muted, fontSize: 14, lineHeight: 21 }}>
              Invite a business, they book their first service, you earn ₹500 wallet credit instantly.
            </Text>
            <View style={{ backgroundColor: P.codeBox, borderRadius: 12, padding: 14, alignItems: 'center', gap: 6 }}>
              <Text style={{ color: ACCENT.indigo, fontSize: 18, fontWeight: '900' }}>NEXUS-2024</Text>
              <Text style={{ color: P.muted, fontSize: 11 }}>Your referral code · tap to copy</Text>
            </View>
            <Pressable style={{ backgroundColor: ACCENT.indigo, borderRadius: 99, paddingVertical: 16, alignItems: 'center' }}>
              <Text style={{ color: ACCENT.white, fontSize: 15, fontWeight: '800' }}>Share Referral Code</Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function SectionHeader({ title, right, rightColor, P }: { title: string; right?: string; rightColor?: string; P: ReturnType<typeof palette> }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8 }}>
      <Text style={{ color: P.ink, fontSize: 18, fontWeight: '800' }}>{title}</Text>
      {right ? <Text style={{ color: rightColor, fontSize: 13 }}>{right}</Text> : null}
    </View>
  );
}

function shadow(dark: boolean) {
  if (dark) return {};
  return { shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 2 };
}
