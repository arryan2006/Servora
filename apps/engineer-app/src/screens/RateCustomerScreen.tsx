import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useJobStore } from '../store/job.store';
import { useUI } from '../theme/ui';

const TAGS = ['Clear requirements', 'Cooperative', 'Safe site', 'Prompt OTP'];

export function RateCustomerScreen({ navigation }: AppScreenProps<'RateCustomer'>) {
  const C = useUI();
  const job = useJobStore((s) => s.job);
  const finish = useJobStore((s) => s.finish);
  const [stars, setStars] = useState(4);
  const [tags, setTags] = useState<Record<string, boolean>>({ 'Clear requirements': true, Cooperative: true });
  const [note, setNote] = useState('');

  const done = () => {
    finish();
    navigation.navigate('Tabs');
  };

  const name = job?.customerName ?? 'Customer';
  const initials = name.slice(0, 2).toUpperCase();

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ width: 40 }}>
            <Text style={{ color: C.ink, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.ink, fontSize: 18, fontWeight: '800' }}>Rate Customer</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, gap: 20, paddingBottom: 32 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {/* Admin-only note */}
          <View style={{ backgroundColor: C.card, borderRadius: 16, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Text style={{ fontSize: 16 }}>👁️</Text>
            <Text style={{ flex: 1, color: C.muted, fontSize: 13 }}>Visible to admin only — not shown to customer.</Text>
          </View>

          {/* Rating card */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 20, alignItems: 'center', gap: 24 }}>
            <View style={{ alignItems: 'center', gap: 12 }}>
              <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: C.chip, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: C.indigo, fontSize: 22, fontWeight: '800' }}>{initials}</Text>
              </View>
              <View style={{ alignItems: 'center', gap: 4 }}>
                <Text style={{ color: C.ink, fontSize: 18, fontWeight: '800' }}>{name}</Text>
                <Text style={{ color: C.muted, fontSize: 14 }}>How was this customer?</Text>
              </View>
            </View>

            {/* Stars */}
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Pressable key={n} onPress={() => setStars(n)} hitSlop={4}>
                  <Text style={{ fontSize: 40, color: n <= stars ? C.amber : (C.dark ? 'rgba(255,255,255,0.15)' : '#d1d5db') }}>★</Text>
                </Pressable>
              ))}
            </View>

            {/* Tags */}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignSelf: 'stretch' }}>
              {TAGS.map((tag) => {
                const on = !!tags[tag];
                return (
                  <Pressable key={tag} onPress={() => setTags((s) => ({ ...s, [tag]: !s[tag] }))} style={{ height: 34, paddingHorizontal: 14, borderRadius: 999, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? C.indigo : C.chip, borderWidth: on ? 0 : 1, borderColor: C.dark ? 'rgba(255,255,255,0.1)' : C.border }}>
                    <Text style={{ color: on ? '#fff' : C.muted, fontSize: 13, fontWeight: on ? '700' : '400' }}>{tag}</Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Notes */}
            <TextInput
              value={note}
              onChangeText={setNote}
              placeholder="Optional notes..."
              placeholderTextColor={C.placeholder}
              multiline
              style={{ alignSelf: 'stretch', minHeight: 80, borderRadius: 12, borderWidth: 1, borderColor: C.dark ? 'rgba(255,255,255,0.06)' : C.border, backgroundColor: C.chip, padding: 12, color: C.ink, fontSize: 14, textAlignVertical: 'top' }}
            />
          </View>

          {/* Actions */}
          <View style={{ gap: 16, alignItems: 'center' }}>
            <Pressable onPress={done} style={{ alignSelf: 'stretch', height: 56, borderRadius: 16, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontSize: 17, fontWeight: '800' }}>Submit Review</Text>
            </Pressable>
            <Pressable onPress={done} hitSlop={8}>
              <Text style={{ color: C.muted, fontSize: 14, fontWeight: '600' }}>Skip for now</Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
