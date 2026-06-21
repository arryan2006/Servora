import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUI } from '../theme/ui';


const TXNS = [
  { icon: '⬇️', title: 'Referral Bonus', date: 'Jun 18, 2025', amount: '+₹500', credit: true },
  { icon: '⬆️', title: 'Booking Payment', date: 'Jun 15, 2025', amount: '-₹500', credit: false },
  { icon: '🎁', title: 'Welcome Bonus', date: 'Jun 1, 2025', amount: '+₹250', credit: true },
  { icon: '⭐', title: 'Rating Reward', date: 'May 28, 2025', amount: '+₹100', credit: true },
];

export function OffersScreen() {
  const C = useUI();
  const [filter, setFilter] = useState<'All' | 'Credits' | 'Debits'>('All');
  const txns = TXNS.filter((t) => (filter === 'All' ? true : filter === 'Credits' ? t.credit : !t.credit));

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 64, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 }}>
          <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800' }}>Servora Wallet</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
          {/* Hero balance */}
          <View style={{ paddingHorizontal: 24, paddingVertical: 8 }}>
            <View style={{ backgroundColor: C.indigo, borderRadius: 20, padding: 24, gap: 20, alignItems: 'center' }}>
              <View style={{ alignItems: 'center', gap: 4 }}>
                <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>Total Balance</Text>
                <Text style={{ color: C.white, fontSize: 52, fontWeight: '800' }}>₹750</Text>
                <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>Available for your next booking</Text>
              </View>
              <View style={{ flexDirection: 'row', gap: 8, width: '100%' }}>
                <Pressable style={{ flex: 1, height: 48, borderRadius: 99, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: C.indigo, fontSize: 14, fontWeight: '900' }}>Add Money</Text>
                </Pressable>
                <Pressable style={{ flex: 1, height: 48, borderRadius: 99, borderWidth: 1.5, borderColor: C.white, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: C.white, fontSize: 14, fontWeight: '900' }}>Withdraw</Text>
                </Pressable>
              </View>
            </View>
          </View>

          {/* Stats */}
          <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 24, paddingTop: 12 }}>
            <Stat label="Total Earned" value="₹1,250" color={C.green} card={C.card} muted={C.muted} />
            <Stat label="Total Used" value="₹500" color={C.indigo} card={C.card} muted={C.muted} />
            <Stat label="Referrals" value="3" color={C.amber} card={C.card} muted={C.muted} />
          </View>

          {/* Earn more */}
          <Label text="Earn More Credits" muted={C.muted} />
          <View style={{ paddingHorizontal: 24 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: C.card, borderRadius: 20, padding: 16 }}>
              <Text style={{ fontSize: 30 }}>🎁</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ color: C.ink, fontSize: 15, fontWeight: '800' }}>Refer a Business</Text>
                <Text style={{ color: C.muted, fontSize: 13 }}>Earn ₹500 for each referral</Text>
              </View>
              <Pressable style={{ backgroundColor: C.indigo, borderRadius: 99, paddingHorizontal: 14, paddingVertical: 10 }}>
                <Text style={{ color: C.white, fontSize: 13, fontWeight: '800' }}>Share Link</Text>
              </Pressable>
            </View>
          </View>

          {/* Transactions */}
          <Label text="Transaction History" muted={C.muted} />
          <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 24, paddingBottom: 12 }}>
            {(['All', 'Credits', 'Debits'] as const).map((f) => {
              const on = f === filter;
              return (
                <Pressable key={f} onPress={() => setFilter(f)} style={{ paddingHorizontal: 16, paddingVertical: 8, borderRadius: 99, backgroundColor: on ? C.indigo : 'transparent', borderWidth: on ? 0 : 1, borderColor: C.line }}>
                  <Text style={{ color: on ? C.white : C.ink, fontSize: 13, fontWeight: '700' }}>{f}</Text>
                </Pressable>
              );
            })}
          </View>

          <View style={{ paddingHorizontal: 24, gap: 8 }}>
            {txns.map((t) => (
              <View key={t.title} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.card, borderRadius: 20, padding: 14 }}>
                <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 16 }}>{t.icon}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: C.ink, fontSize: 14, fontWeight: '700' }}>{t.title}</Text>
                  <Text style={{ color: C.muted, fontSize: 12 }}>{t.date}</Text>
                </View>
                <Text style={{ color: t.credit ? C.green : C.red, fontSize: 15, fontWeight: '800' }}>{t.amount}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function Stat({ label, value, color, card, muted }: { label: string; value: string; color: string; card: string; muted: string }) {
  return (
    <View style={{ flex: 1, backgroundColor: card, borderRadius: 16, padding: 14, gap: 6 }}>
      <Text style={{ color: muted, fontSize: 11, fontWeight: '900', textTransform: 'uppercase' }}>{label}</Text>
      <Text style={{ color, fontSize: 18, fontWeight: '800' }}>{value}</Text>
    </View>
  );
}

function Label({ text, muted }: { text: string; muted: string }) {
  return (
    <View style={{ paddingHorizontal: 24, paddingVertical: 8, paddingTop: 16 }}>
      <Text style={{ color: muted, fontSize: 11, fontWeight: '900', textTransform: 'uppercase' }}>{text}</Text>
    </View>
  );
}
