import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useUI } from '../theme/ui';

const CONTACTS = [
  { id: 'chat', icon: '🎧', tint: '#1c1640', title: 'Live Chat', sub: 'Available 24/7', subColor: 'green', cta: 'Start Chat', solid: true },
  { id: 'call', icon: '📞', tint: '#0d2818', title: 'Call Support', sub: 'Mon-Fri, 9AM-6PM', cta: 'Call Now', border: 'green' },
  { id: 'mail', icon: '✉️', tint: '#1a1200', title: 'Email Us', sub: 'Reply within 24 hours', cta: 'Send Email', border: 'amber' },
];

const FAQS = [
  { q: 'How do I go online and receive jobs?', a: '' },
  { q: 'How is my payout calculated?', a: '' },
  { q: 'When do I get paid?', a: 'Payouts are processed within 24 hours of job completion after OTP verification.' },
  { q: 'How to update KYC documents?', a: '' },
];

export function SupportScreen({ navigation }: AppScreenProps<'Support'>) {
  const C = useUI();
  const [open, setOpen] = useState<number | null>(2);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ width: 40 }}>
            <Text style={{ color: C.ink, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800' }}>Support & Help</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
          {/* Search */}
          <View style={{ paddingHorizontal: 24, paddingTop: 4 }}>
            <View style={{ height: 48, borderRadius: 999, backgroundColor: C.card, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20 }}>
              <Text style={{ fontSize: 16 }}>🔍</Text>
              <Text style={{ color: C.placeholder, fontSize: 14 }}>Search help articles...</Text>
            </View>
          </View>

          {/* Contact us */}
          <View style={{ paddingTop: 24, gap: 16 }}>
            <Text style={{ color: C.muted, fontSize: 11, fontWeight: '800', paddingHorizontal: 24 }}>CONTACT US</Text>
            <View style={{ gap: 10, paddingHorizontal: 24 }}>
              {CONTACTS.map((c) => (
                <View key={c.id} style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <View style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: C.dark ? c.tint : C.chip, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontSize: 18 }}>{c.icon}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: C.ink, fontSize: 15, fontWeight: '800' }}>{c.title}</Text>
                    <Text style={{ color: c.subColor === 'green' ? C.green : C.muted, fontSize: 12 }}>{c.sub}</Text>
                  </View>
                  <Pressable style={{ height: 36, paddingHorizontal: 16, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: c.solid ? C.indigo : 'transparent', borderWidth: c.solid ? 0 : 1, borderColor: c.border === 'green' ? C.green : c.border === 'amber' ? C.amber : C.indigo }}>
                    <Text style={{ color: '#fff', fontSize: 13, fontWeight: '800' }}>{c.cta}</Text>
                  </Pressable>
                </View>
              ))}
            </View>
          </View>

          {/* Quick help */}
          <View style={{ paddingTop: 32, gap: 16 }}>
            <Text style={{ color: C.muted, fontSize: 11, fontWeight: '800', paddingHorizontal: 24 }}>QUICK HELP</Text>
            <View style={{ gap: 8, paddingHorizontal: 24 }}>
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <Pressable key={f.q} onPress={() => setOpen(isOpen ? null : i)} style={{ backgroundColor: isOpen ? C.chip : C.card, borderRadius: isOpen ? 20 : 64, paddingHorizontal: 20, paddingVertical: 14, gap: 8 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                      <Text style={{ flex: 1, color: C.ink, fontSize: 14, fontWeight: isOpen ? '800' : '500' }}>{f.q}</Text>
                      <Text style={{ color: C.muted, fontSize: 14 }}>{isOpen ? '⌄' : '›'}</Text>
                    </View>
                    {isOpen && f.a ? <Text style={{ color: C.muted, fontSize: 13, lineHeight: 20 }}>{f.a}</Text> : null}
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Ticket history */}
          <View style={{ paddingTop: 32, gap: 16 }}>
            <Text style={{ color: C.muted, fontSize: 11, fontWeight: '800', paddingHorizontal: 24 }}>TICKET HISTORY</Text>
            <View style={{ paddingHorizontal: 24 }}>
              <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: C.dark ? '#1c1640' : C.chip, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 16 }}>🧾</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: C.ink, fontSize: 13, fontWeight: '800' }}>TKT-2024-0041 · Payout delay on Jun 15</Text>
                  <Text style={{ color: C.muted, fontSize: 11 }}>Jun 15, 2025</Text>
                </View>
                <View style={{ backgroundColor: C.bg, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4 }}>
                  <Text style={{ color: C.green, fontSize: 10, fontWeight: '800' }}>RESOLVED</Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
