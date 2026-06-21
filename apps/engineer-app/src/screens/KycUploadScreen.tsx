import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useUI } from '../theme/ui';

export function KycUploadScreen({ navigation }: AppScreenProps<'KycUpload'>) {
  const C = useUI();

  const thumb = () => (
    <View style={{ width: 72, height: 52, borderRadius: 8, backgroundColor: C.chip, borderWidth: 1, borderColor: C.dark ? 'rgba(255,255,255,0.06)' : C.border }} />
  );

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ width: 40 }}>
            <Text style={{ color: C.ink, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800' }}>Upload Documents</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Progress */}
        <View style={{ gap: 8, paddingBottom: 4 }}>
          <View style={{ height: 5, backgroundColor: C.chip }}>
            <View style={{ height: 5, width: '66%', backgroundColor: C.indigo }} />
          </View>
          <Text style={{ color: C.muted, fontSize: 12, textAlign: 'center' }}>2 of 3 — Document Upload</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, gap: 12, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
          {/* Aadhaar — uploaded */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, borderWidth: 2, borderColor: C.green, padding: 16, gap: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 }}>
                <View style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: C.dark ? '#0d2818' : '#dcfce7', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 18 }}>🪪</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: C.ink, fontSize: 15, fontWeight: '800' }}>Aadhaar Card</Text>
                  <Text style={{ color: C.green, fontSize: 13 }}>Required · Front & back uploaded</Text>
                </View>
              </View>
              <View style={{ backgroundColor: C.bg, borderRadius: 99, paddingHorizontal: 12, paddingVertical: 4 }}>
                <Text style={{ color: C.green, fontSize: 12, fontWeight: '800' }}>Uploaded ✓</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>{thumb()}{thumb()}</View>
          </View>

          {/* PAN — uploaded */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, borderWidth: 2, borderColor: C.green, padding: 16, gap: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 }}>
                <View style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: C.dark ? '#0d2818' : '#dcfce7', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 18 }}>📄</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: C.ink, fontSize: 15, fontWeight: '800' }}>PAN Card</Text>
                  <Text style={{ color: C.green, fontSize: 13 }}>Required · Uploaded</Text>
                </View>
              </View>
              <View style={{ backgroundColor: C.bg, borderRadius: 99, paddingHorizontal: 12, paddingVertical: 4 }}>
                <Text style={{ color: C.green, fontSize: 12, fontWeight: '800' }}>Uploaded ✓</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>{thumb()}</View>
          </View>

          {/* Resume — pending upload */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, borderWidth: 2, borderStyle: 'dashed', borderColor: C.indigo, padding: 16, gap: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 }}>
                <View style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: C.dark ? '#1c1640' : '#eef2ff', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 18 }}>📃</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: C.ink, fontSize: 15, fontWeight: '800' }}>Resume / CV</Text>
                  <Text style={{ color: C.muted, fontSize: 13 }}>Required · PDF or DOC</Text>
                </View>
              </View>
              <Pressable style={{ backgroundColor: C.indigo, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 8 }}>
                <Text style={{ color: '#fff', fontSize: 13, fontWeight: '800' }}>Upload</Text>
              </Pressable>
            </View>
            <View style={{ height: 80, borderRadius: 12, borderWidth: 1, borderStyle: 'dashed', borderColor: C.dark ? '#4b5563' : C.border, backgroundColor: C.chip, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Text style={{ fontSize: 16 }}>☁️</Text>
              <Text style={{ color: C.muted, fontSize: 13 }}>Tap to upload or drag</Text>
            </View>
          </View>

          {/* Certifications — optional */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, borderWidth: 2, borderStyle: 'dashed', borderColor: C.dark ? 'rgba(99,102,241,0.3)' : C.border, padding: 16, gap: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 }}>
                <View style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: C.dark ? '#1a1200' : '#fef3c7', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 18 }}>🏅</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: C.ink, fontSize: 15, fontWeight: '800' }}>Certifications</Text>
                  <Text style={{ color: C.muted, fontSize: 13 }}>Optional · CCNA, CompTIA, etc.</Text>
                </View>
              </View>
              <Pressable style={{ borderWidth: 1, borderColor: C.indigo, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 8 }}>
                <Text style={{ color: C.indigo, fontSize: 13, fontWeight: '800' }}>+ Add</Text>
              </Pressable>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {['CCNA', 'CompTIA N+'].map((c) => (
                <View key={c} style={{ backgroundColor: C.bg, borderWidth: 1, borderColor: C.green, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4 }}>
                  <Text style={{ color: C.green, fontSize: 11, fontWeight: '800' }}>{c}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Help note */}
          <View style={{ backgroundColor: C.chip, borderRadius: 14, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 8 }}>
            <Text style={{ fontSize: 16 }}>❔</Text>
            <Text style={{ flex: 1, color: C.muted, fontSize: 12, lineHeight: 17 }}>Ensure documents are clear, valid, and not expired. Blurry or expired docs will be rejected.</Text>
          </View>
        </ScrollView>

        {/* Continue */}
        <View style={{ paddingHorizontal: 24, paddingTop: 8, paddingBottom: 12 }}>
          <Pressable onPress={() => navigation.replace('KycSubmitted')} style={{ height: 56, borderRadius: 28, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#fff', fontSize: 17, fontWeight: '800' }}>Continue →</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}
