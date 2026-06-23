import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useBookingStore } from '../store/booking.store';
import { useUI } from '../theme/ui';


const ENG_TAGS = ['Professional', 'On Time', 'Skilled', 'Polite'];
const PLATFORM_TAGS = ['Easy Booking', 'Fair Price', 'Good Support'];

function initials(name?: string) {
  if (!name) return 'EN';
  const p = name.trim().split(/\s+/);
  return ((p[0]?.[0] ?? '') + (p[1]?.[0] ?? '')).toUpperCase() || 'EN';
}

function StarRow({ value, onChange, size = 34 }: { value: number; onChange: (v: number) => void; size?: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Pressable key={i} onPress={() => onChange(i)} hitSlop={4}>
          <Text style={{ fontSize: size, color: i <= value ? '#f59e0b' : '#4b5563' }}>★</Text>
        </Pressable>
      ))}
    </View>
  );
}

function TagChip({ label, on, onPress, accent, muted }: { label: string; on: boolean; onPress: () => void; accent: string; muted: string }) {
  return (
    <Pressable onPress={onPress} style={{ paddingHorizontal: 14, paddingVertical: 7, borderRadius: 10, backgroundColor: on ? `${accent}20` : 'transparent', borderWidth: 1, borderColor: on ? accent : muted }}>
      <Text style={{ color: on ? accent : muted, fontSize: 13, fontWeight: '700' }}>{label}</Text>
    </Pressable>
  );
}

export function RateJobScreen({ route, navigation }: AppScreenProps<'RateJob'>) {
  const C = useUI();
  const rate = useBookingStore((s) => s.rate);
  const booking = useBookingStore((s) => s.bookings.find((b) => b.id === route.params.bookingId));

  const [engStars, setEngStars] = useState(5);
  const [platformStars, setPlatformStars] = useState(5);
  const [engTags, setEngTags] = useState<Record<string, boolean>>({ Professional: true, 'On Time': true });
  const [platformTags, setPlatformTags] = useState<Record<string, boolean>>({ 'Easy Booking': true });
  const [review, setReview] = useState('');
  const [publicReview, setPublicReview] = useState(true);

  const submit = () => {
    rate(route.params.bookingId);
    navigation.navigate('Tabs');
  };

  const engName = booking?.engineer?.name;

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        {/* App bar */}
        <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ position: 'absolute', left: 24 }}>
            <Text style={{ color: C.white, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.white, fontSize: 20, fontWeight: '800' }}>Rate Experience</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, gap: 20, paddingBottom: 40 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {/* Rate engineer */}
          <View style={{ borderRadius: 20, borderWidth: 1, borderColor: C.border, padding: 16, gap: 20 }}>
            <Text style={{ color: C.white, fontSize: 20, fontWeight: '800' }}>Rate your Engineer</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: C.white, fontSize: 20, fontWeight: '800' }}>{initials(engName)}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: C.white, fontSize: 16, fontWeight: '800' }}>{engName ?? 'Your Engineer'}</Text>
                <Text style={{ color: C.muted, fontSize: 13 }}>Service Engineer</Text>
              </View>
            </View>

            <StarRow value={engStars} onChange={setEngStars} />

            <View style={{ gap: 10 }}>
              <Text style={{ color: C.muted, fontSize: 12, fontWeight: '700', textTransform: 'uppercase' }}>What went well?</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {ENG_TAGS.map((tag) => (
                  <TagChip key={tag} label={tag} on={!!engTags[tag]} accent={C.cyan} muted={C.muted} onPress={() => setEngTags((s) => ({ ...s, [tag]: !s[tag] }))} />
                ))}
              </View>
            </View>

            <TextInput
              value={review}
              onChangeText={setReview}
              placeholder="Share your experience with the engineer..."
              placeholderTextColor={C.muted}
              multiline
              style={{ height: 80, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(249,250,251,0.08)', padding: 12, color: C.ink, fontSize: 13, textAlignVertical: 'top' }}
            />

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: C.ink, fontSize: 15, fontWeight: '500' }}>Public review</Text>
              <Pressable onPress={() => setPublicReview((v) => !v)} style={{ width: 44, height: 24, borderRadius: 12, backgroundColor: publicReview ? C.indigo : C.grey, justifyContent: 'center', paddingHorizontal: 2, alignItems: publicReview ? 'flex-end' : 'flex-start' }}>
                <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: C.white }} />
              </Pressable>
            </View>
          </View>

          {/* Rate Servora */}
          <View style={{ borderRadius: 20, borderWidth: 1, borderColor: C.border, padding: 14, gap: 16 }}>
            <Text style={{ color: C.white, fontSize: 16, fontWeight: '800' }}>Rate Servora</Text>
            <StarRow value={platformStars} onChange={setPlatformStars} size={28} />
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {PLATFORM_TAGS.map((tag) => (
                <TagChip key={tag} label={tag} on={!!platformTags[tag]} accent={C.purple} muted={C.muted} onPress={() => setPlatformTags((s) => ({ ...s, [tag]: !s[tag] }))} />
              ))}
            </View>
            <Text style={{ color: C.muted, fontSize: 13, fontStyle: 'italic' }}>Internal feedback only</Text>
          </View>

          {/* Actions */}
          <View style={{ gap: 16, paddingTop: 4 }}>
            <Pressable onPress={submit} style={{ height: 56, borderRadius: 99, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: C.white, fontSize: 16, fontWeight: '900' }}>Submit Reviews</Text>
            </Pressable>
            <Pressable onPress={() => navigation.navigate('Tabs')} hitSlop={6}>
              <Text style={{ color: C.cyan, fontSize: 15, fontWeight: '600', textAlign: 'center' }}>Skip for now</Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
