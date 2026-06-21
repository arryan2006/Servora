import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useUI } from '../theme/ui';

const SUMMARY = [
  { label: 'Aadhaar Card', value: 'Submitted ✓', done: true },
  { label: 'PAN Card', value: 'Submitted ✓', done: true },
  { label: 'Resume/CV', value: 'Submitted ✓', done: true },
  { label: 'Certifications', value: '2 added', done: false },
];

export function KycSubmittedScreen({ navigation }: AppScreenProps<'KycSubmitted'>) {
  const C = useUI();

  const goHome = () => navigation.navigate('Tabs');

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 60, paddingBottom: 24, gap: 32, alignItems: 'center' }} showsVerticalScrollIndicator={false}>
          {/* Success badge */}
          <View style={{ width: 96, height: 96, borderRadius: 48, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#fff', fontSize: 44, fontWeight: '900' }}>✓</Text>
          </View>

          <View style={{ alignItems: 'center', gap: 12 }}>
            <Text style={{ color: C.ink, fontSize: 28, fontWeight: '900' }}>Documents Submitted!</Text>
            <View style={{ alignItems: 'center', gap: 8 }}>
              <Text style={{ color: C.muted, fontSize: 15, textAlign: 'center' }}>Your KYC documents are under review.</Text>
              <Text style={{ color: C.muted, fontSize: 14, textAlign: 'center' }}>Verification usually takes 24-48 hours.</Text>
            </View>
          </View>

          {/* Submission summary */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 20, gap: 16, alignSelf: 'stretch' }}>
            <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Submission Summary</Text>
            <View style={{ gap: 12 }}>
              {SUMMARY.map((s) => (
                <View key={s.label} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Text style={{ fontSize: 13 }}>📄</Text>
                    <Text style={{ color: C.ink, fontSize: 14 }}>{s.label}</Text>
                  </View>
                  <Text style={{ color: s.done ? C.green : C.muted, fontSize: 13, fontWeight: '700' }}>{s.value}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* What happens next */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 16, alignSelf: 'stretch' }}>
            <Text style={{ color: C.ink, fontSize: 15, fontWeight: '800' }}>What happens next?</Text>
            <View style={{ gap: 20 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: '#fff', fontSize: 12, fontWeight: '800' }}>1</Text>
                </View>
                <View>
                  <Text style={{ color: C.ink, fontSize: 14, fontWeight: '700' }}>Documents under review</Text>
                  <Text style={{ color: C.muted, fontSize: 12 }}>24-48 hours</Text>
                </View>
              </View>
              {[{ n: '2', t: 'Admin verification' }, { n: '3', t: 'Start accepting jobs!' }].map((s) => (
                <View key={s.n} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: C.dark ? '#4b5563' : C.chip, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ color: C.dark ? '#fff' : C.muted, fontSize: 12, fontWeight: '800' }}>{s.n}</Text>
                  </View>
                  <Text style={{ color: C.muted, fontSize: 14 }}>{s.t}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* WhatsApp note */}
          <View style={{ backgroundColor: C.chip, borderRadius: 12, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12, alignSelf: 'stretch' }}>
            <Text style={{ fontSize: 16 }}>💬</Text>
            <Text style={{ flex: 1, color: C.muted, fontSize: 13 }}>You'll receive a WhatsApp notification once KYC is approved.</Text>
          </View>
        </ScrollView>

        {/* Footer actions */}
        <View style={{ paddingHorizontal: 24, paddingTop: 8, paddingBottom: 12, gap: 16 }}>
          <Pressable onPress={goHome} style={{ height: 48, borderRadius: 24, borderWidth: 1, borderColor: C.dark ? 'rgba(255,255,255,0.15)' : C.border, backgroundColor: C.card, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: C.ink, fontSize: 15, fontWeight: '800' }}>Go to Home</Text>
          </Pressable>
          <Pressable hitSlop={6}>
            <Text style={{ color: C.indigo, fontSize: 14, fontWeight: '800', textAlign: 'center' }}>Check Status</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}
