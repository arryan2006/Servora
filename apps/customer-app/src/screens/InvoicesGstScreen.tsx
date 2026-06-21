import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useUI } from '../theme/ui';


const FILTERS = ['All', 'This Month', 'Last 3 Months'];
const INVOICES = [
  { no: 'INV-2024-0847', service: 'Network Infrastructure Setup', meta: 'Jun 18, 2025 · Rahul Sharma', amount: '₹2,400' },
  { no: 'INV-2024-0801', service: 'Cloud Security Audit', meta: 'May 22, 2025 · Sarah Lee', amount: '₹3,600' },
  { no: 'INV-2024-0754', service: 'Server Maintenance', meta: 'Apr 10, 2025 · Mike Ross', amount: '₹2,100' },
];

export function InvoicesGstScreen({ navigation }: AppScreenProps<'InvoicesGst'>) {
  const C = useUI();
  const [filter, setFilter] = useState('All');

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10}><Text style={{ color: C.white, fontSize: 24 }}>←</Text></Pressable>
          <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800' }}>Invoices & GST</Text>
          <Text style={{ fontSize: 18 }}>⬇️</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, gap: 16 }} showsVerticalScrollIndicator={false}>
          {/* GST Registration */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>GST Registration</Text>
              <View style={{ backgroundColor: C.green, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 4 }}>
                <Text style={{ color: C.bg, fontSize: 11, fontWeight: '800' }}>Verified ✓</Text>
              </View>
            </View>
            <View style={{ gap: 4 }}>
              <Text style={{ color: C.ink, fontSize: 14 }}>Nexus Tech Pvt Ltd</Text>
              <Text style={{ color: C.indigo, fontSize: 13, fontWeight: '600' }}>GSTIN: 22AAAAA0000A1Z5</Text>
            </View>
            <Pressable style={{ alignSelf: 'flex-start', height: 40, paddingHorizontal: 16, borderRadius: 999, borderWidth: 1, borderColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: C.indigo, fontSize: 13, fontWeight: '800' }}>Update GSTIN</Text>
            </Pressable>
          </View>

          <Text style={{ color: C.muted, fontSize: 11, fontWeight: '900', textTransform: 'uppercase' }}>Recent Invoices</Text>

          {/* Filters */}
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {FILTERS.map((f) => {
              const on = f === filter;
              return (
                <Pressable key={f} onPress={() => setFilter(f)} style={{ paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999, backgroundColor: on ? C.indigo : 'transparent', borderWidth: on ? 0 : 1, borderColor: C.grey }}>
                  <Text style={{ color: on ? C.white : C.muted, fontSize: 13, fontWeight: on ? '700' : '500' }}>{f}</Text>
                </Pressable>
              );
            })}
          </View>

          {/* Invoices */}
          <View style={{ gap: 12 }}>
            {INVOICES.map((iv) => (
              <View key={iv.no} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.card, borderRadius: 20, padding: 16 }}>
                <View style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: C.chip, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 16 }}>🧾</Text>
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={{ color: C.indigo, fontSize: 13, fontWeight: '800' }}>{iv.no}</Text>
                  <Text style={{ color: C.ink, fontSize: 13, fontWeight: '500' }}>{iv.service}</Text>
                  <Text style={{ color: C.muted, fontSize: 12 }}>{iv.meta}</Text>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 4 }}>
                  <Text style={{ color: C.ink, fontSize: 15, fontWeight: '800' }}>{iv.amount}</Text>
                  <Pressable hitSlop={6}><Text style={{ color: C.cyan, fontSize: 11, fontWeight: '800' }}>Download</Text></Pressable>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Footer total */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, backgroundColor: C.card, borderTopWidth: 1, borderTopColor: 'rgba(99,102,241,0.1)' }}>
          <View>
            <Text style={{ color: C.muted, fontSize: 12, fontWeight: '600' }}>Total Spent (FY 2024-25)</Text>
            <Text style={{ color: C.muted, fontSize: 12 }}>GST Paid: ₹5,112</Text>
          </View>
          <Text style={{ color: C.indigo, fontSize: 28, fontWeight: '800' }}>₹28,400</Text>
        </View>
      </SafeAreaView>
    </View>
  );
}
