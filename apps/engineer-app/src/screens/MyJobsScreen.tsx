import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useUI } from '../theme/ui';

type JobItem = {
  id: string;
  title: string;
  customer: string;
  location: string;
  amount: number;
  status: 'In Progress' | 'Scheduled' | 'Completed';
  rating?: number;
  cta: string;
  tab: 'Active' | 'Completed';
};

const JOBS: JobItem[] = [
  { id: '1', title: 'Network Infrastructure Setup', customer: 'Nexus Tech Pvt Ltd', location: 'MG Road, Bengaluru', amount: 1840, status: 'In Progress', cta: 'Open Job →', tab: 'Active' },
  { id: '2', title: 'Wi-Fi Configuration', customer: 'Home User', location: 'HSR Layout', amount: 1200, status: 'Scheduled', cta: 'View Details →', tab: 'Active' },
  { id: '3', title: 'Cloud Security Audit', customer: 'Startup Hub', location: 'Whitefield', amount: 2400, status: 'Completed', rating: 4.9, cta: 'Invoice →', tab: 'Completed' },
];

export function MyJobsScreen({ navigation }: AppScreenProps<'MyJobs'>) {
  const C = useUI();
  const [tab, setTab] = useState<'Active' | 'Completed'>('Active');

  const statusColor = (s: JobItem['status']) => (s === 'In Progress' ? C.amber : s === 'Scheduled' ? C.cyan : C.green);
  const jobs = JOBS.filter((j) => j.tab === tab);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 20 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
            <Text style={{ color: C.ink, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.ink, fontSize: 22, fontWeight: '800' }}>My Jobs</Text>
        </View>

        {/* Segmented tabs */}
        <View style={{ flexDirection: 'row', gap: 12, paddingHorizontal: 24, paddingVertical: 8 }}>
          {(['Active', 'Completed'] as const).map((t) => {
            const on = tab === t;
            return (
              <Pressable key={t} onPress={() => setTab(t)} style={{ paddingHorizontal: 20, paddingVertical: 10, borderRadius: 99, backgroundColor: on ? C.indigo : C.chip }}>
                <Text style={{ color: on ? '#fff' : C.muted, fontSize: 14, fontWeight: on ? '700' : '500' }}>{t}</Text>
              </Pressable>
            );
          })}
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, gap: 12, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
          {jobs.map((j) => (
            <Pressable key={j.id} onPress={() => navigation.navigate('JobDetail')} style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <Text style={{ flex: 1, color: C.ink, fontSize: 15, fontWeight: '800' }}>{j.title}</Text>
                <View style={{ backgroundColor: C.bg, borderWidth: 1, borderColor: statusColor(j.status) + '40', borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4 }}>
                  <Text style={{ color: statusColor(j.status), fontSize: 11, fontWeight: '800', textTransform: 'uppercase' }}>{j.status}</Text>
                </View>
              </View>
              <View style={{ gap: 8 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={{ color: C.muted, fontSize: 13 }}>{j.customer}</Text>
                  {j.rating ? <Text style={{ color: C.amber, fontSize: 12 }}>· ★ {j.rating}</Text> : null}
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <Text style={{ fontSize: 12 }}>📍</Text>
                    <Text style={{ color: C.muted, fontSize: 13 }}>{j.location}</Text>
                  </View>
                  <Text style={{ color: C.green, fontSize: 16, fontWeight: '800' }}>₹{j.amount.toLocaleString('en-IN')}</Text>
                </View>
              </View>
              <Text style={{ color: j.status === 'Completed' ? C.muted : C.indigo, fontSize: 13, fontWeight: '800' }}>{j.cta}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
