import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUI, cardShadow } from '../theme/ui';

const TXNS = [
  { icon: '⬇️', title: 'Referral Bonus', date: 'Jun 18, 2025', amount: '+₹500', credit: true },
  { icon: '⬆️', title: 'Booking Payment', date: 'Jun 15, 2025', amount: '-₹500', credit: false },
  { icon: '🎁', title: 'Welcome Bonus', date: 'Jun 1, 2025', amount: '+₹250', credit: true },
  { icon: '⭐', title: 'Rating Reward', date: 'May 28, 2025', amount: '+₹100', credit: true },
];

const STAT_LIST = [
  { label: 'Earned', value: '₹1,250', color: '#10b981' },
  { label: 'Used', value: '₹500', color: '#22d3ee' },
  { label: 'Referrals', value: '3', color: '#f59e0b' },
];

export function OffersScreen() {
  const C = useUI();
  const [filter, setFilter] = useState<'All' | 'Credits' | 'Debits'>('All');
  const txns = TXNS.filter((t) => filter === 'All' ? true : filter === 'Credits' ? t.credit : !t.credit);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>

        {/* Header */}
        <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 4 }}>
          <Text style={{ color: C.ink, fontSize: 24, fontWeight: '800', letterSpacing: -0.5 }}>Wallet</Text>
          <Text style={{ color: C.muted, fontSize: 13, marginTop: 2 }}>Your credits & earnings</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>

          {/* Balance card */}
          <View style={{ paddingHorizontal: 20, paddingTop: 16 }}>
            <View
              style={{
                borderRadius: 24, padding: 24, gap: 20, alignItems: 'center',
                backgroundColor: C.dark ? '#13132a' : '#ffffff',
                borderWidth: 1,
                borderColor: C.dark ? 'rgba(168,85,247,0.3)' : 'rgba(168,85,247,0.2)',
                ...cardShadow(C.dark),
              }}
            >
              {/* Decorative orb */}
              <View style={{ position: 'absolute', top: -20, right: -20, width: 120, height: 120, borderRadius: 60, backgroundColor: C.dark ? 'rgba(34,211,238,0.06)' : 'rgba(34,211,238,0.05)' }} />

              <View style={{ alignItems: 'center', gap: 6 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: C.green }} />
                  <Text style={{ color: C.muted, fontSize: 13, fontWeight: '600' }}>Total Balance</Text>
                </View>
                <Text style={{ color: C.ink, fontSize: 52, fontWeight: '800', letterSpacing: -1 }}>₹750</Text>
                <Text style={{ color: C.muted, fontSize: 13 }}>Available for your next booking</Text>
              </View>

              <View style={{ flexDirection: 'row', gap: 10, width: '100%' }}>
                <Pressable style={{ flex: 1, height: 48, borderRadius: 14, backgroundColor: C.cyan, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: '#0d0d1a', fontSize: 14, fontWeight: '800' }}>Add Money</Text>
                </Pressable>
                <Pressable style={{ flex: 1, height: 48, borderRadius: 14, borderWidth: 1.5, borderColor: C.purple, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: C.purple, fontSize: 14, fontWeight: '800' }}>Withdraw</Text>
                </Pressable>
              </View>
            </View>
          </View>

          {/* Stats row */}
          <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 20, paddingTop: 14 }}>
            {STAT_LIST.map((s) => (
              <View key={s.label} style={{ flex: 1, backgroundColor: C.card, borderRadius: 16, padding: 14, gap: 6, borderWidth: 1, borderColor: C.border, ...cardShadow(C.dark) }}>
                <Text style={{ color: C.muted, fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 }}>{s.label}</Text>
                <Text style={{ color: s.color, fontSize: 18, fontWeight: '800' }}>{s.value}</Text>
              </View>
            ))}
          </View>

          {/* Earn more */}
          <View style={{ paddingHorizontal: 20, paddingTop: 22 }}>
            <Text style={{ color: C.muted, fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 12 }}>Earn More</Text>
            <Pressable
              style={{
                flexDirection: 'row', alignItems: 'center', gap: 14,
                backgroundColor: C.card, borderRadius: 20, padding: 16,
                borderWidth: 1, borderColor: C.border, ...cardShadow(C.dark),
              }}
            >
              <View style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: C.dark ? 'rgba(168,85,247,0.1)' : 'rgba(168,85,247,0.08)', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 26 }}>🎁</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: C.ink, fontSize: 15, fontWeight: '800' }}>Refer a Business</Text>
                <Text style={{ color: C.muted, fontSize: 13, marginTop: 2 }}>Earn ₹500 for each referral</Text>
              </View>
              <Pressable style={{ backgroundColor: C.purple, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10 }}>
                <Text style={{ color: '#fff', fontSize: 12, fontWeight: '800' }}>Share</Text>
              </Pressable>
            </Pressable>
          </View>

          {/* Transactions */}
          <View style={{ paddingHorizontal: 20, paddingTop: 22 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <Text style={{ color: C.muted, fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 }}>Transactions</Text>
              <View style={{ flexDirection: 'row', gap: 6 }}>
                {(['All', 'Credits', 'Debits'] as const).map((f) => {
                  const on = f === filter;
                  return (
                    <Pressable key={f} onPress={() => setFilter(f)} style={{ paddingHorizontal: 12, paddingVertical: 5, borderRadius: 8, backgroundColor: on ? C.cyan : C.chip }}>
                      <Text style={{ color: on ? '#0d0d1a' : C.muted, fontSize: 11, fontWeight: '700' }}>{f}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={{ gap: 8 }}>
              {txns.map((t) => (
                <View
                  key={t.title}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: C.border, ...cardShadow(C.dark) }}
                >
                  <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: t.credit ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontSize: 18 }}>{t.icon}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: C.ink, fontSize: 14, fontWeight: '700' }}>{t.title}</Text>
                    <Text style={{ color: C.muted, fontSize: 12, marginTop: 2 }}>{t.date}</Text>
                  </View>
                  <Text style={{ color: t.credit ? C.green : C.red, fontSize: 15, fontWeight: '800' }}>{t.amount}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
