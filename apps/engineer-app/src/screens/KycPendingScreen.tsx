import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useUI } from '../theme/ui';

export function KycPendingScreen({ navigation }: AppScreenProps<'KycPending'>) {
  const C = useUI();

  const step = (n: string, label: string, done: boolean) => (
    <View style={{ alignItems: 'center', gap: 8 }}>
      <View style={{ width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? C.indigo : 'transparent', borderWidth: done ? 0 : 1, borderColor: C.dark ? '#4b5563' : C.border }}>
        <Text style={{ color: done ? '#fff' : C.muted, fontSize: 12, fontWeight: '800' }}>{n}</Text>
      </View>
      <Text style={{ color: done ? C.indigo : C.muted, fontSize: 11, fontWeight: '500' }}>{label}</Text>
    </View>
  );

  const chip = (label: string, dashed?: boolean) => (
    <View style={{ paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, backgroundColor: C.chip, borderWidth: 1, borderStyle: dashed ? 'dashed' : 'solid', borderColor: C.dark ? '#4b5563' : C.border }}>
      <Text style={{ color: dashed ? C.muted : C.ink, fontSize: 13 }}>{label}</Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      {/* Dimmed home skeleton behind the sheet */}
      <SafeAreaView edges={['top']} style={{ opacity: 0.4 }}>
        <View style={{ height: 72, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 }}>
          <Text style={{ color: C.ink, fontSize: 22, fontWeight: '800' }}>Hi, Rohit 👋</Text>
          <View style={{ width: 76, height: 40, borderRadius: 20, backgroundColor: C.chip }} />
        </View>
        <View style={{ padding: 24, gap: 24 }}>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <View style={{ flex: 1, height: 100, borderRadius: 20, backgroundColor: C.card }} />
            <View style={{ flex: 1, height: 100, borderRadius: 20, backgroundColor: C.card }} />
          </View>
          <View style={{ height: 220, borderRadius: 20, backgroundColor: C.card }} />
        </View>
      </SafeAreaView>

      {/* KYC bottom sheet */}
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: C.card, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 24, paddingTop: 12, paddingBottom: 40, gap: 28 }}>
        <View style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: C.chip, alignSelf: 'flex-start' }} />

        {/* Header */}
        <View style={{ alignItems: 'center', gap: 16 }}>
          <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: C.amber, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#fff', fontSize: 32, fontWeight: '900' }}>!</Text>
          </View>
          <View style={{ alignItems: 'center', gap: 8 }}>
            <Text style={{ color: C.ink, fontSize: 24, fontWeight: '800' }}>Complete KYC to Start</Text>
            <Text style={{ color: C.muted, fontSize: 14, textAlign: 'center', lineHeight: 20 }}>
              Your account is created! Verify your identity to start accepting jobs. This takes 2-3 minutes.
            </Text>
          </View>
        </View>

        {/* Steps */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 }}>
          {step('1', 'Account', true)}
          <View style={{ width: 50, height: 1, borderWidth: 0.5, borderColor: C.dark ? '#4b5563' : C.border, borderStyle: 'dashed' }} />
          {step('2', 'KYC Docs', true)}
          <View style={{ width: 50, height: 1, borderWidth: 0.5, borderColor: C.dark ? '#4b5563' : C.border, borderStyle: 'dashed' }} />
          {step('3', 'Verified', false)}
        </View>

        {/* Doc chips */}
        <View style={{ gap: 12 }}>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {chip('Aadhaar')}
            {chip('PAN Card')}
            {chip('Resume')}
          </View>
          {chip('Certifications (optional)', true)}
        </View>

        {/* CTA */}
        <View style={{ gap: 12 }}>
          <Pressable onPress={() => navigation.navigate('KycUpload')} style={{ height: 60, borderRadius: 16, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#fff', fontSize: 17, fontWeight: '800' }}>Complete KYC Now →</Text>
          </Pressable>
          <Text style={{ color: C.muted, fontSize: 12, textAlign: 'center' }}>Takes only 2-3 minutes · Approved in 24-48 hrs</Text>
        </View>
      </View>
    </View>
  );
}
