import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useJobStore } from '../store/job.store';
import { useUI } from '../theme/ui';

export function BankAccountScreen({ navigation }: AppScreenProps<'BankAccount'>) {
  const C = useUI();
  const payouts = useJobStore((s) => s.payouts);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ width: 40 }}>
            <Text style={{ color: C.ink, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800' }}>Bank Account</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, gap: 24, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
          {/* Bank card */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, borderWidth: 2, borderColor: C.green, padding: 20, gap: 20 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: C.dark ? '#0d2818' : '#dcfce7', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 20 }}>🏦</Text>
                </View>
                <View>
                  <Text style={{ color: C.ink, fontSize: 18, fontWeight: '800' }}>HDFC Bank</Text>
                  <Text style={{ color: C.muted, fontSize: 13 }}>Savings Account</Text>
                </View>
              </View>
              <View style={{ backgroundColor: C.bg, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 }}>
                <Text style={{ color: C.green, fontSize: 11, fontWeight: '900' }}>VERIFIED ✓</Text>
              </View>
            </View>
            <View style={{ height: 1, backgroundColor: C.line }} />
            <View style={{ gap: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: C.muted, fontSize: 12 }}>Account Number</Text>
                <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>••••  ••••  ••••  4321</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: C.muted, fontSize: 12 }}>IFSC Code</Text>
                <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>HDFC0001234</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: C.muted, fontSize: 12 }}>Account Holder</Text>
                <Text style={{ color: C.ink, fontSize: 14, fontWeight: '700' }}>Rohit Sharma</Text>
              </View>
            </View>
          </View>

          {/* Security note */}
          <View style={{ backgroundColor: C.chip, borderRadius: 16, borderLeftWidth: 3, borderLeftColor: C.green, padding: 14, flexDirection: 'row', gap: 12 }}>
            <Text style={{ fontSize: 16 }}>🛡️</Text>
            <Text style={{ flex: 1, color: C.muted, fontSize: 13, lineHeight: 19 }}>
              Payouts are processed within 24 hours directly to this account. Bank details are encrypted with AES-256.
            </Text>
          </View>

          {/* Recent payouts */}
          <View style={{ gap: 16 }}>
            <Text style={{ color: C.ink, fontSize: 18, fontWeight: '800' }}>Recent Payouts</Text>
            <View style={{ gap: 12 }}>
              {payouts.map((p) => (
                <View key={p.id} style={{ backgroundColor: C.card, borderRadius: 20, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: C.dark ? 'rgba(34,197,94,0.13)' : '#dcfce7', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ color: C.green, fontSize: 16, fontWeight: '900' }}>↓</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: C.ink, fontSize: 14, fontWeight: '700' }} numberOfLines={1}>{p.job}</Text>
                    <Text style={{ color: C.muted, fontSize: 12 }}>{p.when}</Text>
                  </View>
                  <Text style={{ color: C.green, fontSize: 15, fontWeight: '800' }}>+₹{p.amount.toLocaleString('en-IN')}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Change bank */}
          <Pressable style={{ height: 48, borderRadius: 24, borderWidth: 1, borderColor: C.indigo, alignItems: 'center', justifyContent: 'center', backgroundColor: C.card }}>
            <Text style={{ color: C.indigo, fontSize: 14, fontWeight: '800' }}>Change Bank Account</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
