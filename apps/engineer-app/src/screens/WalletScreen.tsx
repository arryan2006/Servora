import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useJobStore } from '../store/job.store';
import { useUI } from '../theme/ui';

type Txn = { id: string; title: string; when: string; amount: number; kind: 'earn' | 'bonus' | 'withdraw' };

const TXNS: Txn[] = [
  { id: '1', title: 'Network Infrastructure Setup', when: 'Today, 3:42 PM', amount: 1840, kind: 'earn' },
  { id: '2', title: 'Cloud Security Audit', when: 'Yesterday', amount: 2400, kind: 'earn' },
  { id: '3', title: 'Peak Hour Bonus', when: 'Yesterday', amount: 400, kind: 'bonus' },
  { id: '4', title: 'Withdrawal to HDFC ••••4321', when: 'Mon, 9:00 AM', amount: -5000, kind: 'withdraw' },
  { id: '5', title: 'Wi-Fi Configuration', when: 'Sun, 5:30 PM', amount: 1200, kind: 'earn' },
];

const FILTERS = ['All', 'Earned', 'Bonuses', 'Withdrawn'] as const;

export function WalletScreen({ navigation }: AppScreenProps<'Wallet'>) {
  const C = useUI();
  const { withdrawable, earningsWeek } = useJobStore();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');

  const txns = TXNS.filter((t) =>
    filter === 'All' ? true : filter === 'Earned' ? t.kind === 'earn' : filter === 'Bonuses' ? t.kind === 'bonus' : t.kind === 'withdraw',
  );

  const icon = (k: Txn['kind']) => (k === 'bonus' ? '★' : k === 'withdraw' ? '↑' : '↓');
  const amtColor = (t: Txn) => (t.kind === 'withdraw' ? C.red : t.kind === 'bonus' ? C.amber : C.green);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 20 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
            <Text style={{ color: C.ink, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.ink, fontSize: 22, fontWeight: '800' }}>My Wallet</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
          {/* Balance card */}
          <View style={{ paddingHorizontal: 24, paddingTop: 8, gap: 24 }}>
            <View style={{ backgroundColor: C.indigo, borderRadius: 20, padding: 24, gap: 24 }}>
              <View style={{ alignItems: 'center', gap: 4 }}>
                <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>Total Balance</Text>
                <Text style={{ color: '#fff', fontSize: 48, fontWeight: '900' }}>₹{withdrawable.toLocaleString('en-IN')}</Text>
                <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>Available for withdrawal</Text>
              </View>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <Pressable style={{ flex: 1, height: 48, borderRadius: 99, borderWidth: 1, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: '#fff', fontSize: 14, fontWeight: '800' }}>Withdraw to Bank</Text>
                </Pressable>
                <Pressable style={{ flex: 1, height: 48, borderRadius: 99, borderWidth: 1, borderColor: 'rgba(255,255,255,0.6)', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: '#fff', fontSize: 14, fontWeight: '600' }}>View History</Text>
                </Pressable>
              </View>
            </View>

            {/* Mini stats */}
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <View style={{ flex: 1, backgroundColor: C.card, borderRadius: 16, padding: 14, gap: 4 }}>
                <Text style={{ color: C.muted, fontSize: 11, fontWeight: '700' }}>THIS MONTH</Text>
                <Text style={{ color: C.green, fontSize: 18, fontWeight: '800' }}>₹{earningsWeek.toLocaleString('en-IN')}</Text>
              </View>
              <View style={{ flex: 1, backgroundColor: C.card, borderRadius: 16, padding: 14, gap: 4 }}>
                <Text style={{ color: C.muted, fontSize: 11, fontWeight: '700' }}>PENDING</Text>
                <Text style={{ color: C.amber, fontSize: 18, fontWeight: '800' }}>₹1,840</Text>
              </View>
              <View style={{ flex: 1, backgroundColor: C.card, borderRadius: 16, padding: 14, gap: 4 }}>
                <Text style={{ color: C.muted, fontSize: 11, fontWeight: '700' }}>ALL TIME</Text>
                <Text style={{ color: C.indigo, fontSize: 18, fontWeight: '800' }}>₹48,200</Text>
              </View>
            </View>

            {/* Pending payout */}
            <View style={{ backgroundColor: C.card, borderRadius: 20, borderLeftWidth: 3, borderLeftColor: C.amber, padding: 16, gap: 4 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: C.ink, fontSize: 15, fontWeight: '800' }}>⏱ Pending Payout</Text>
                <Text style={{ color: C.amber, fontSize: 20, fontWeight: '900' }}>₹1,840</Text>
              </View>
              <Text style={{ color: C.muted, fontSize: 13 }}>Network Infrastructure Setup · Completed today</Text>
              <Text style={{ color: C.dark ? '#4b5563' : C.muted, fontSize: 12 }}>Usually credited within 24 hours</Text>
            </View>
          </View>

          {/* Transaction history */}
          <View style={{ gap: 16, paddingTop: 24 }}>
            <Text style={{ color: C.muted, fontSize: 11, fontWeight: '800', paddingHorizontal: 24 }}>TRANSACTION HISTORY</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, gap: 8 }}>
              {FILTERS.map((f) => {
                const on = filter === f;
                return (
                  <Pressable key={f} onPress={() => setFilter(f)} style={{ paddingHorizontal: 20, paddingVertical: 10, borderRadius: 99, backgroundColor: on ? C.ink : C.chip }}>
                    <Text style={{ color: on ? C.bg : C.muted, fontSize: 14, fontWeight: on ? '800' : '500' }}>{f}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>
            <View style={{ gap: 8, paddingHorizontal: 24 }}>
              {txns.map((t) => (
                <View key={t.id} style={{ backgroundColor: C.card, borderRadius: 20, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ color: amtColor(t), fontSize: 16, fontWeight: '900' }}>{icon(t.kind)}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: C.ink, fontSize: 14, fontWeight: '600' }} numberOfLines={1}>{t.title}</Text>
                    <Text style={{ color: C.muted, fontSize: 12 }}>{t.when}</Text>
                  </View>
                  <Text style={{ color: amtColor(t), fontSize: 14, fontWeight: '800' }}>
                    {t.amount < 0 ? '-' : '+'}₹{Math.abs(t.amount).toLocaleString('en-IN')}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
