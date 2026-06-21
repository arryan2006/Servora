import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { AppStackParamList } from '../navigation/types';
import { useJobStore } from '../store/job.store';
import { useUI } from '../theme/ui';

export function EarningsScreen() {
  const C = useUI();
  const nav = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { earningsWeek, withdrawable, payouts } = useJobStore();

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 64, justifyContent: 'center', paddingHorizontal: 24 }}>
          <Text style={{ color: C.ink, fontSize: 24, fontWeight: '800' }}>Earnings</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 8, paddingBottom: 32, gap: 24 }} showsVerticalScrollIndicator={false}>
          {/* Hero — this week */}
          <View style={{ backgroundColor: C.indigo, borderRadius: 20, padding: 20, alignItems: 'center', gap: 12 }}>
            <Text style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, fontWeight: '700' }}>This Week</Text>
            <Text style={{ color: '#fff', fontSize: 48, fontWeight: '900' }}>₹{earningsWeek.toLocaleString('en-IN')}</Text>
            <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12 }}>8 jobs · Avg ★4.9</Text>
          </View>

          {/* Withdraw card */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, borderWidth: 2, borderColor: C.green, padding: 20, gap: 16 }}>
            <View style={{ gap: 4 }}>
              <Text style={{ color: C.muted, fontSize: 12 }}>Withdrawable Balance</Text>
              <Text style={{ color: C.green, fontSize: 40, fontWeight: '900' }}>₹{withdrawable.toLocaleString('en-IN')}</Text>
            </View>
            <Pressable onPress={() => nav.navigate('Wallet')} style={{ height: 56, borderRadius: 16, backgroundColor: C.green, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontSize: 14, fontWeight: '800' }}>Withdraw to Bank →</Text>
            </Pressable>
            <Text style={{ color: C.muted, fontSize: 12 }}>HDFC ••••4321</Text>
          </View>

          {/* Recent payouts */}
          <View style={{ gap: 12 }}>
            <Text style={{ color: C.ink, fontSize: 18, fontWeight: '800' }}>Recent Payouts</Text>
            <View style={{ gap: 8 }}>
              {payouts.map((p) => (
                <View key={p.id} style={{ backgroundColor: C.card, borderRadius: 20, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: C.dark ? 'rgba(34,197,94,0.18)' : '#dcfce7', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ color: C.green, fontSize: 16, fontWeight: '900' }}>↓</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: C.ink, fontSize: 14, fontWeight: '600' }} numberOfLines={1}>{p.job}</Text>
                    <Text style={{ color: C.muted, fontSize: 12 }}>{p.when}</Text>
                  </View>
                  <Text style={{ color: C.green, fontSize: 15, fontWeight: '800' }}>+₹{p.amount.toLocaleString('en-IN')}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
