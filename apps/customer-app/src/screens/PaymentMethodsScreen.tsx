import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useUI } from '../theme/ui';


const SECTIONS = [
  {
    title: 'SAVED UPI',
    items: [
      { badge: 'UPI', name: 'rahul@okaxis', sub: 'Axis Bank UPI' },
      { badge: '📵', name: 'nexus@ybl', sub: 'Google Pay' },
    ],
  },
  {
    title: 'SAVED CARDS',
    items: [{ badge: '4242', name: 'HDFC Bank Visa', sub: 'Expires 09/27', wide: true }],
  },
  {
    title: 'NET BANKING',
    items: [{ badge: '🏛️', name: 'HDFC Bank', sub: 'Savings Account' }],
  },
];

export function PaymentMethodsScreen({ navigation }: AppScreenProps<'PaymentMethods'>) {
  const C = useUI();
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10}><Text style={{ color: C.white, fontSize: 24 }}>←</Text></Pressable>
          <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800' }}>Payment Methods</Text>
          <Text style={{ color: C.white, fontSize: 24 }}>＋</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, paddingTop: 8, gap: 10 }} showsVerticalScrollIndicator={false}>
          {SECTIONS.map((sec) => (
            <View key={sec.title} style={{ gap: 10 }}>
              <Text style={{ color: C.muted, fontSize: 11, fontWeight: '900', textTransform: 'uppercase', marginTop: 8 }}>{sec.title}</Text>
              {sec.items.map((it) => (
                <View key={it.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.card, borderRadius: 20, padding: 16 }}>
                  <View style={{ width: it.wide ? 40 : 30, height: it.wide ? 28 : 30, borderRadius: 8, backgroundColor: C.chip, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ color: it.badge.length > 2 ? C.muted : C.indigo, fontSize: it.badge.length > 2 ? 10 : 16, fontWeight: '700' }}>{it.badge}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: C.ink, fontSize: 14, fontWeight: '600' }}>{it.name}</Text>
                    <Text style={{ color: C.muted, fontSize: 12 }}>{it.sub}</Text>
                  </View>
                  <Pressable hitSlop={6}><Text style={{ color: C.red, fontSize: 13, fontWeight: '600' }}>Remove</Text></Pressable>
                </View>
              ))}
            </View>
          ))}

          <Pressable style={{ height: 56, marginTop: 12, borderRadius: 999, borderWidth: 1, borderColor: C.indigo, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 10 }}>
            <Text style={{ color: C.indigo, fontSize: 18 }}>＋</Text>
            <Text style={{ color: C.indigo, fontSize: 16, fontWeight: '800' }}>Add Payment Method</Text>
          </Pressable>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 16, backgroundColor: C.card }}>
            <Text style={{ fontSize: 16 }}>🛡️</Text>
            <Text style={{ flex: 1, color: C.muted, fontSize: 13 }}>All payment data is encrypted with 256-bit SSL. We never store full card details.</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
