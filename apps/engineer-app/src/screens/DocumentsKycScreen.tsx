import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useUI } from '../theme/ui';

export function DocumentsKycScreen({ navigation }: AppScreenProps<'DocumentsKyc'>) {
  const C = useUI();

  const docCard = (icon: string, title: string, sub: string, opts?: { progress?: boolean; dashed?: boolean; uploaded?: string; certs?: boolean }) => (
    <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 16, borderWidth: opts?.dashed ? 2 : 0, borderColor: opts?.dashed ? C.indigo : 'transparent', borderStyle: opts?.dashed ? 'dashed' : 'solid' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 }}>
          <View style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: C.dark ? '#1c1640' : '#eef2ff', alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 18 }}>{icon}</Text>
          </View>
          <View>
            <Text style={{ color: C.ink, fontSize: 15, fontWeight: '800' }}>{title}</Text>
            <Text style={{ color: C.muted, fontSize: 13 }}>{sub}</Text>
          </View>
        </View>
        <View style={{ backgroundColor: C.bg, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 }}>
          <Text style={{ color: C.green, fontSize: 11, fontWeight: '900' }}>VERIFIED ✓</Text>
        </View>
      </View>
      {opts?.progress ? <View style={{ height: 4, borderRadius: 2, backgroundColor: C.green }} /> : null}
      {opts?.uploaded ? <Text style={{ color: C.dark ? '#4b5563' : C.muted, fontSize: 11 }}>{opts.uploaded}</Text> : null}
      {opts?.certs ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {['CCNA ✓', 'CompTIA N+ ✓'].map((c) => (
            <View key={c} style={{ backgroundColor: C.bg, borderWidth: 1, borderColor: C.dark ? 'rgba(34,197,94,0.13)' : '#dcfce7', borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4 }}>
              <Text style={{ color: C.green, fontSize: 11 }}>{c}</Text>
            </View>
          ))}
          <View style={{ borderWidth: 1, borderColor: C.dark ? '#4b5563' : C.border, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4 }}>
            <Text style={{ color: C.muted, fontSize: 11 }}>+ Add more</Text>
          </View>
        </View>
      ) : null}
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ width: 40 }}>
            <Text style={{ color: C.ink, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800' }}>Documents & KYC</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, gap: 16, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
          {/* KYC status hero */}
          <View style={{ backgroundColor: C.indigo, borderRadius: 20, padding: 16, gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Text style={{ fontSize: 20 }}>🛡️</Text>
                <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>KYC Status</Text>
              </View>
              <View style={{ backgroundColor: C.bg, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 }}>
                <Text style={{ color: C.green, fontSize: 11, fontWeight: '900' }}>VERIFIED ✓</Text>
              </View>
            </View>
            <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14 }}>All documents verified. You are eligible to take jobs.</Text>
          </View>

          {docCard('🪪', 'Aadhaar Card', 'XXXX XXXX 4521', { progress: true })}
          {docCard('📄', 'PAN Card', 'ABCDE1234F')}
          {docCard('📃', 'Resume / CV', 'rohit_sharma_resume.pdf', { uploaded: 'Uploaded 15 Jun 2025' })}
          {docCard('🏅', 'Certifications', '2 uploaded', { dashed: true, certs: true })}

          {/* Info note */}
          <View style={{ backgroundColor: C.chip, borderRadius: 16, padding: 12, flexDirection: 'row', gap: 12 }}>
            <Text style={{ fontSize: 16 }}>ℹ️</Text>
            <Text style={{ flex: 1, color: C.muted, fontSize: 13, lineHeight: 19 }}>
              Need to update a document? Tap the document to re-upload. KYC re-verification takes 24-48 hours.
            </Text>
          </View>

          <Pressable hitSlop={6} style={{ alignItems: 'center', paddingVertical: 4 }}>
            <Text style={{ color: C.cyan, fontSize: 14, fontWeight: '800' }}>View Full KYC Report ↗</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
