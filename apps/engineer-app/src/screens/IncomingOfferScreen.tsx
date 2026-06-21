import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useJobStore } from '../store/job.store';
import { useUI } from '../theme/ui';

const COUNTDOWN = 38;

export function IncomingOfferScreen({ navigation }: AppScreenProps<'IncomingOffer'>) {
  const C = useUI();
  const job = useJobStore((s) => s.job);
  const accept = useJobStore((s) => s.accept);
  const decline = useJobStore((s) => s.decline);
  const [left, setLeft] = useState(COUNTDOWN);

  // Countdown — auto-pass to the next engineer at zero (dispatch model).
  useEffect(() => {
    if (!job) return;
    const tick = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(tick);
  }, [job]);

  useEffect(() => {
    if (left <= 0) {
      decline();
      navigation.goBack();
    }
  }, [left, decline, navigation]);

  if (!job) {
    return <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }} />;
  }

  const onAccept = () => {
    accept();
    navigation.replace('Navigate');
  };
  const onDecline = () => {
    decline();
    navigation.goBack();
  };

  const pct = Math.max(0, left / COUNTDOWN);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      {/* Purple offer header bar */}
      <SafeAreaView edges={['top']} style={{ backgroundColor: C.purple }}>
        <View style={{ paddingHorizontal: 20, paddingVertical: 16, alignItems: 'center', gap: 2 }}>
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: '900', letterSpacing: 0.5 }}>⚡ NEW JOB OFFER</Text>
          <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 12 }}>A new job is available near you</Text>
        </View>
      </SafeAreaView>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        {/* Countdown */}
        <View style={{ alignItems: 'center', gap: 10 }}>
          <View style={{ width: 96, height: 96, borderRadius: 48, borderWidth: 5, borderColor: left <= 10 ? C.red : C.purple, alignItems: 'center', justifyContent: 'center', backgroundColor: C.card }}>
            <Text style={{ color: left <= 10 ? C.red : C.ink, fontSize: 34, fontWeight: '900' }}>{Math.max(0, left)}s</Text>
          </View>
          <View style={{ width: '70%', height: 6, borderRadius: 3, backgroundColor: C.chip, overflow: 'hidden' }}>
            <View style={{ height: 6, width: `${pct * 100}%`, backgroundColor: left <= 10 ? C.red : C.purple }} />
          </View>
          <Text style={{ color: C.muted, fontSize: 13 }}>Job auto-passes if not accepted</Text>
        </View>

        {/* Customer mini-card */}
        <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#fff', fontWeight: '900', fontSize: 16 }}>{job.customerName.slice(0, 2).toUpperCase()}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ color: C.ink, fontWeight: '800', fontSize: 15 }}>{job.customerName}</Text>
            <Text style={{ color: C.muted, fontSize: 13 }}>★ {job.customerRating} · {job.customerJobs} jobs</Text>
          </View>
        </View>

        {/* Job details */}
        <View style={{ backgroundColor: C.card, borderRadius: 20, borderTopWidth: 3, borderTopColor: C.green, padding: 16, gap: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View>
              <Text style={{ color: C.muted, fontSize: 11, fontWeight: '800', letterSpacing: 0.5 }}>PAYOUT</Text>
              <Text style={{ color: C.green, fontSize: 26, fontWeight: '900' }}>₹{job.payout.toLocaleString('en-IN')}</Text>
            </View>
            {job.peakBonus > 0 ? (
              <View style={{ backgroundColor: C.dark ? 'rgba(245,158,11,0.15)' : '#fef3c7', borderRadius: 99, paddingHorizontal: 12, paddingVertical: 8 }}>
                <Text style={{ color: C.amber, fontSize: 12, fontWeight: '800' }}>⚡ +₹{job.peakBonus} peak bonus</Text>
              </View>
            ) : null}
          </View>

          <Text style={{ color: C.ink, fontSize: 18, fontWeight: '800' }}>{job.serviceName}</Text>

          <View style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
              <Text style={{ fontSize: 14 }}>📍</Text>
              <Text style={{ flex: 1, color: C.muted, fontSize: 13 }}>{job.address}</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 16 }}>
              <Text style={{ color: C.ink, fontSize: 13, fontWeight: '600' }}>📏 {job.distanceKm} km away</Text>
              <Text style={{ color: C.amber, fontSize: 13, fontWeight: '600' }}>⏱ ~{job.etaMin} min ETA</Text>
            </View>
          </View>

          <View style={{ height: 1, backgroundColor: C.line }} />

          <View style={{ gap: 8 }}>
            {job.tasks.map((task) => (
              <View key={task} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <View style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: C.dark ? 'rgba(34,197,94,0.15)' : '#dcfce7', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: C.green, fontSize: 11, fontWeight: '900' }}>✓</Text>
                </View>
                <Text style={{ flex: 1, color: C.ink, fontSize: 14 }}>{task}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Actions */}
        <Pressable onPress={onAccept} style={{ height: 56, borderRadius: 16, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#fff', fontSize: 17, fontWeight: '800' }}>Accept Job</Text>
        </Pressable>
        <Pressable onPress={onDecline} style={{ height: 56, borderRadius: 16, borderWidth: 1, borderColor: C.dark ? 'rgba(255,255,255,0.12)' : C.border, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: C.muted, fontSize: 16, fontWeight: '700' }}>Decline</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
