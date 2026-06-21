import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useBookingStore } from '../store/booking.store';
import { useUI } from '../theme/ui';


export function CustomRequestScreen({ route, navigation }: AppScreenProps<'CustomRequest'>) {
  const C = useUI();
  const createCustom = useBookingStore((s) => s.createCustom);
  const category = route.params?.categoryName ?? 'Custom';
  const [description, setDescription] = useState('');
  const valid = description.trim().length >= 10;

  const submit = () => {
    createCustom({ categoryName: category, description, address: 'HQ — 12 MG Road, Bengaluru' });
    navigation.navigate('Tabs');
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        {/* App bar */}
        <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
            <Text style={{ color: C.white, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.white, fontSize: 20, fontWeight: '800' }}>Custom Request</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24, gap: 24 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {/* Category */}
          <View style={{ gap: 8 }}>
            <Text style={{ color: C.muted, fontSize: 12, fontWeight: '800', textTransform: 'uppercase' }}>Category</Text>
            <View style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.indigo, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 34 }}>
              <Text style={{ color: C.white, fontSize: 15, fontWeight: '800' }}>{category}</Text>
              <Text style={{ fontSize: 13 }}>🔒</Text>
            </View>
          </View>

          {/* Describe */}
          <View style={{ borderRadius: 20, borderWidth: 1, borderColor: C.border, padding: 14, gap: 12 }}>
            <Text style={{ color: C.white, fontSize: 16, fontWeight: '800' }}>Describe your requirement</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="E.g., Need AWS S3 bucket configuration and cross-account IAM policy setup for our media pipeline..."
              placeholderTextColor={C.muted}
              multiline
              style={{ height: 160, borderRadius: 12, borderWidth: 1, borderColor: C.border, padding: 12, color: C.ink, fontSize: 14, textAlignVertical: 'top' }}
            />
            <Text style={{ alignSelf: 'flex-end', color: valid ? C.green : C.muted, fontSize: 12 }}>
              {description.trim().length} / min 10
            </Text>
          </View>

          {/* Admin note */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 16, borderLeftWidth: 3, borderLeftColor: C.indigo, backgroundColor: 'rgba(99,102,241,0.06)' }}>
            <Text style={{ fontSize: 18 }}>❓</Text>
            <Text style={{ flex: 1, color: C.cyan, fontSize: 13 }}>Admin reviews and responds with a quote within 2 business hours.</Text>
          </View>

          {/* Response info */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: C.border }}>
            <Text style={{ fontSize: 16 }}>⏱️</Text>
            <Text style={{ color: C.cyan, fontSize: 14 }}>Typical response: <Text style={{ fontWeight: '800' }}>2–3 business hours</Text></Text>
          </View>

          {/* Submit */}
          <Pressable onPress={submit} disabled={!valid} style={{ height: 56, borderRadius: 999, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center', opacity: valid ? 1 : 0.4 }}>
            <Text style={{ color: C.white, fontSize: 16, fontWeight: '800' }}>Submit Request →</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
