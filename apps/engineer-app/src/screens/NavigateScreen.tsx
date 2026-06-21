import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useJobStore } from '../store/job.store';
import { useUI } from '../theme/ui';

export function NavigateScreen({ navigation }: AppScreenProps<'Navigate'>) {
  const C = useUI();
  const job = useJobStore((s) => s.job);
  const arrive = useJobStore((s) => s.arrive);

  const onArrived = () => {
    arrive();
    navigation.replace('StartJob');
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ width: 40 }}>
            <Text style={{ color: C.ink, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.ink, fontSize: 18, fontWeight: '800' }}>Navigate to Job</Text>
          <Pressable hitSlop={10} style={{ width: 40, alignItems: 'flex-end' }}>
            <Text style={{ fontSize: 18 }}>↗</Text>
          </Pressable>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
          {/* Map placeholder (grid + route + pin) */}
          <View style={{ height: 240, borderRadius: 20, overflow: 'hidden', backgroundColor: C.dark ? '#0e1424' : '#e8edf5', borderWidth: 1, borderColor: C.dark ? 'rgba(255,255,255,0.06)' : C.border }}>
            {/* grid */}
            {[0, 1, 2, 3, 4].map((i) => (
              <View key={`h${i}`} style={{ position: 'absolute', left: 0, right: 0, top: `${(i + 1) * 16}%`, height: 1, backgroundColor: C.dark ? 'rgba(255,255,255,0.05)' : 'rgba(15,23,42,0.06)' }} />
            ))}
            {[0, 1, 2, 3, 4].map((i) => (
              <View key={`v${i}`} style={{ position: 'absolute', top: 0, bottom: 0, left: `${(i + 1) * 16}%`, width: 1, backgroundColor: C.dark ? 'rgba(255,255,255,0.05)' : 'rgba(15,23,42,0.06)' }} />
            ))}
            {/* route line (diagonal) */}
            <View style={{ position: 'absolute', top: '70%', left: '15%', width: '60%', height: 3, backgroundColor: C.indigo, borderRadius: 2, transform: [{ rotate: '-28deg' }] }} />
            {/* start dot */}
            <View style={{ position: 'absolute', top: '74%', left: '14%', width: 12, height: 12, borderRadius: 6, backgroundColor: C.indigo, borderWidth: 2, borderColor: '#fff' }} />
            {/* destination pin */}
            <View style={{ position: 'absolute', top: '32%', left: '68%', alignItems: 'center' }}>
              <Text style={{ fontSize: 28 }}>📍</Text>
            </View>
            {/* distance chip */}
            <View style={{ position: 'absolute', top: 12, left: 12, backgroundColor: C.card, borderRadius: 99, paddingHorizontal: 12, paddingVertical: 6, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Text style={{ color: C.ink, fontSize: 12, fontWeight: '700' }}>{job?.distanceKm} km · ~{job?.etaMin} min</Text>
            </View>
            {/* open in maps */}
            <View style={{ position: 'absolute', bottom: 12, right: 12, backgroundColor: C.indigo, borderRadius: 99, paddingHorizontal: 14, paddingVertical: 8 }}>
              <Text style={{ color: '#fff', fontSize: 12, fontWeight: '800' }}>Open in Google Maps ↗</Text>
            </View>
          </View>

          {/* Customer card */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#fff', fontWeight: '900', fontSize: 15 }}>{(job?.customerName ?? 'C').slice(0, 2).toUpperCase()}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: C.ink, fontWeight: '800', fontSize: 15 }}>{job?.customerName}</Text>
                <Text style={{ color: C.muted, fontSize: 13 }}>{job?.serviceName}</Text>
              </View>
              <Pressable style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: C.dark ? 'rgba(34,197,94,0.15)' : '#dcfce7', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 18 }}>📞</Text>
              </Pressable>
            </View>
            <View style={{ height: 1, backgroundColor: C.line }} />
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
              <Text style={{ fontSize: 14 }}>📍</Text>
              <Text style={{ flex: 1, color: C.muted, fontSize: 13 }}>{job?.address}</Text>
            </View>
          </View>

          {/* Stats row */}
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1, backgroundColor: C.card, borderRadius: 16, padding: 14, gap: 2 }}>
              <Text style={{ color: C.muted, fontSize: 11 }}>Distance</Text>
              <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>{job?.distanceKm} km</Text>
            </View>
            <View style={{ flex: 1, backgroundColor: C.card, borderRadius: 16, padding: 14, gap: 2 }}>
              <Text style={{ color: C.muted, fontSize: 11 }}>ETA</Text>
              <Text style={{ color: C.amber, fontSize: 16, fontWeight: '800' }}>~{job?.etaMin} min</Text>
            </View>
            <View style={{ flex: 1, backgroundColor: C.card, borderRadius: 16, padding: 14, gap: 2 }}>
              <Text style={{ color: C.muted, fontSize: 11 }}>Payout</Text>
              <Text style={{ color: C.green, fontSize: 16, fontWeight: '800' }}>₹{job?.payout.toLocaleString('en-IN')}</Text>
            </View>
          </View>
        </ScrollView>

        {/* Arrived CTA */}
        <View style={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12 }}>
          <Pressable onPress={onArrived} style={{ height: 56, borderRadius: 16, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#fff', fontSize: 17, fontWeight: '800' }}>I've Arrived ✓</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}
