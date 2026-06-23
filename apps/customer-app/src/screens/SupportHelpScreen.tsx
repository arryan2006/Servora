import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useUI } from '../theme/ui';


const CONTACT = [
  { icon: '🎧', title: 'Live Chat', sub: 'Available 24/7', subColor: '#10b981' as string | null, action: 'Start Chat', filled: true, color: '#22d3ee' },
  { icon: '📞', title: 'Call Support', sub: 'Mon-Fri, 9AM-6PM', subColor: null as string | null, action: 'Call Now', filled: false, color: '#a855f7' },
  { icon: '✉️', title: 'Email Us', sub: 'Reply within 24 hours', subColor: null as string | null, action: 'Send Email', filled: false, color: '#f59e0b' },
];

const FAQS = [
  { q: 'How do I book an engineer?', a: 'Pick a service on Home, choose add-ons, set your address, and confirm. An engineer is assigned automatically.' },
  { q: 'How is payment processed?', a: 'You pay on-site after the job is complete. The completion OTP unlocks right after a successful payment.' },
  { q: 'How do I track my engineer?', a: 'Once an engineer is assigned, go to your active booking and tap Track Live to see real-time location.' },
  { q: 'How to cancel a booking?', a: 'Open the booking from the Bookings tab and choose cancel. Cancellations within 2 hours may incur a fee.' },
];

export function SupportHelpScreen({ navigation }: AppScreenProps<'SupportHelp'>) {
  const C = useUI();
  const [open, setOpen] = useState<number | null>(2);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ position: 'absolute', left: 24 }}>
            <Text style={{ color: C.white, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800' }}>Support & Help</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
          {/* Search */}
          <View style={{ paddingHorizontal: 24, paddingTop: 8, paddingBottom: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, height: 48, paddingHorizontal: 16, borderRadius: 999, backgroundColor: C.card }}>
              <Text style={{ fontSize: 16 }}>🔍</Text>
              <Text style={{ color: C.placeholder, fontSize: 14 }}>Search help articles...</Text>
            </View>
          </View>

          {/* Contact us */}
          <Label muted={C.muted} text="Contact Us" />
          <View style={{ paddingHorizontal: 24, gap: 10 }}>
            {CONTACT.map((c) => (
              <View key={c.title} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: C.card, borderRadius: 20, padding: 16 }}>
                <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: C.chip, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 18 }}>{c.icon}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: C.ink, fontSize: 15, fontWeight: '800' }}>{c.title}</Text>
                  <Text style={{ color: c.subColor ?? C.muted, fontSize: 12 }}>{c.sub}</Text>
                </View>
                <Pressable style={{ borderRadius: 99, paddingHorizontal: 14, paddingVertical: 8, backgroundColor: c.filled ? c.color : 'transparent', borderWidth: c.filled ? 0 : 1, borderColor: c.color }}>
                  <Text style={{ color: c.filled ? C.white : c.color, fontSize: 13, fontWeight: '800' }}>{c.action}</Text>
                </Pressable>
              </View>
            ))}
          </View>

          {/* Quick help */}
          <Label muted={C.muted} text="Quick Help" />
          <View style={{ paddingHorizontal: 24, gap: 8 }}>
            {FAQS.map((f, i) => {
              const on = open === i;
              return (
                <Pressable key={f.q} onPress={() => setOpen(on ? null : i)} style={{ backgroundColor: on ? C.chip : C.card, borderRadius: 20, padding: 16 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                    <Text style={{ flex: 1, color: C.ink, fontSize: 14, fontWeight: on ? '700' : '400' }}>{f.q}</Text>
                    <Text style={{ color: C.muted, fontSize: 16 }}>{on ? '⌄' : '›'}</Text>
                  </View>
                  {on ? <Text style={{ color: C.muted, fontSize: 13, lineHeight: 20, marginTop: 10 }}>{f.a}</Text> : null}
                </Pressable>
              );
            })}
          </View>

          {/* Ticket history */}
          <Label muted={C.muted} text="Ticket History" />
          <View style={{ paddingHorizontal: 24 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.card, borderRadius: 20, padding: 16 }}>
              <View style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: C.chip, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 16 }}>🎫</Text>
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={{ color: C.indigo, fontSize: 12, fontWeight: '800' }}>TKT-2024-0041</Text>
                <Text style={{ color: C.ink, fontSize: 13 }}>Payment issue on last booking</Text>
                <Text style={{ color: C.muted, fontSize: 11 }}>Jun 15, 2025</Text>
              </View>
              <View style={{ backgroundColor: C.bg, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 }}>
                <Text style={{ color: C.green, fontSize: 11, fontWeight: '800' }}>Resolved</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function Label({ text, muted }: { text: string; muted: string }) {
  return (
    <View style={{ paddingHorizontal: 24, paddingVertical: 8 }}>
      <Text style={{ color: muted, fontSize: 11, fontWeight: '900', textTransform: 'uppercase' }}>{text}</Text>
    </View>
  );
}
