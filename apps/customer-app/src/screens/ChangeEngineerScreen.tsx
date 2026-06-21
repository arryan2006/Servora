import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useBookingStore } from '../store/booking.store';
import { mockEngineers } from '../services/mock/data';
import { useUI } from '../theme/ui';


const AVATAR = ['#6366f1', '#ef4444', '#06b6d4', '#10b981', '#f59e0b'];

function initials(name: string) {
  const p = name.trim().split(/\s+/);
  return ((p[0]?.[0] ?? '') + (p[1]?.[0] ?? '')).toUpperCase() || '–';
}

export function ChangeEngineerScreen({ route, navigation }: AppScreenProps<'ChangeEngineer'>) {
  const C = useUI();
  const booking = useBookingStore((s) => s.bookings.find((b) => b.id === route.params.bookingId));
  const change = useBookingStore((s) => s.changeEngineer);

  const current = booking?.engineer;
  const candidates = mockEngineers.filter((e) => e.id !== current?.id);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        {/* App bar */}
        <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
            <Text style={{ color: C.white, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800' }}>Change Engineer</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24, gap: 20 }} showsVerticalScrollIndicator={false}>
          {/* Currently assigned */}
          {current ? (
            <View style={{ borderWidth: 2, borderColor: C.indigo, borderRadius: 20, padding: 14, gap: 12 }}>
              <View style={{ alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 26, backgroundColor: 'rgba(255,255,255,0.05)' }}>
                <Text style={{ color: C.muted, fontSize: 11, fontWeight: '800', textTransform: 'uppercase' }}>Currently Assigned</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Avatar name={current.name} color={C.indigo} size={48} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: C.white, fontSize: 16, fontWeight: '800' }}>{current.name}</Text>
                  <Text style={{ color: C.amber, fontSize: 13 }}>★ {current.rating} · {current.skills?.[0] ?? 'Engineer'}</Text>
                </View>
                <Pressable onPress={() => navigation.goBack()} style={{ borderWidth: 1, borderColor: C.ink, borderRadius: 36, paddingHorizontal: 16, paddingVertical: 8 }}>
                  <Text style={{ color: C.ink, fontSize: 13, fontWeight: '700' }}>Keep</Text>
                </Pressable>
              </View>
            </View>
          ) : null}

          <Text style={{ color: C.white, fontSize: 16, fontWeight: '800' }}>Choose Different Engineer</Text>

          <View style={{ gap: 10 }}>
            {candidates.map((e, i) => (
              <View key={e.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 20, borderWidth: 1, borderColor: C.border }}>
                <Avatar name={e.name} color={AVATAR[i % AVATAR.length]} size={48} />
                <View style={{ flex: 1, gap: 6 }}>
                  <View>
                    <Text style={{ color: C.white, fontSize: 15, fontWeight: '800' }}>{e.name}</Text>
                    <Text style={{ color: C.amber, fontSize: 13 }}>★ {e.rating} · {e.distanceKm} km</Text>
                  </View>
                  <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
                    {(e.skills ?? []).slice(0, 2).map((sk) => (
                      <View key={sk} style={{ borderWidth: 1, borderColor: 'rgba(249,250,251,0.4)', borderRadius: 28, paddingHorizontal: 8, paddingVertical: 4 }}>
                        <Text style={{ color: C.muted, fontSize: 10 }}>{sk}</Text>
                      </View>
                    ))}
                  </View>
                </View>
                <Pressable
                  onPress={() => { change(route.params.bookingId, e); navigation.goBack(); }}
                  style={{ backgroundColor: C.indigo, borderRadius: 44, paddingHorizontal: 16, paddingVertical: 10 }}
                >
                  <Text style={{ color: C.white, fontSize: 13, fontWeight: '800' }}>Assign</Text>
                </Pressable>
              </View>
            ))}
          </View>

          <Pressable onPress={() => navigation.replace('Reschedule', { bookingId: route.params.bookingId })} hitSlop={6}>
            <Text style={{ color: C.cyan, fontSize: 14, fontWeight: '600', textAlign: 'center' }}>Reschedule instead →</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function Avatar({ name, color, size }: { name: string; color: string; size: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#fff', fontSize: 18, fontWeight: '800' }}>{initials(name)}</Text>
    </View>
  );
}
