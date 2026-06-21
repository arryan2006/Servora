import React, { useEffect } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { AppStackParamList } from '../navigation/types';
import { useJobStore } from '../store/job.store';
import { config } from '../services/config';
import { dispatchSocket } from '../services/socket';
import { useUI } from '../theme/ui';

export function HomeScreen() {
  const C = useUI();
  const nav = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { online, setOnline, simulateOffer, status, earningsToday, jobsToday } = useJobStore();
  const receiveOffer = useJobStore((s) => s.receiveOffer);

  useEffect(() => {
    if (status === 'offer') nav.navigate('IncomingOffer');
  }, [status, nav]);

  useEffect(() => {
    if (config.useMocks || !online) return;
    const socket = dispatchSocket();
    socket.connect();
    socket.on('job:offer', (payload: any) => receiveOffer(payload));
    return () => {
      socket.disconnect();
    };
  }, [online, receiveOffer]);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 72, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 }}>
          <Text style={{ color: C.ink, fontSize: 22, fontWeight: '800' }}>Hi, Rohit 👋</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <Pressable
              onPress={() => setOnline(!online)}
              style={{ width: 76, height: 40, borderRadius: 20, backgroundColor: online ? C.green : C.chip, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 6, justifyContent: online ? 'space-between' : 'flex-start', gap: 6 }}
            >
              {online ? <Text style={{ color: '#fff', fontSize: 10, fontWeight: '900', marginLeft: 4 }}>ON</Text> : null}
              <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: '#fff' }} />
              {!online ? <Text style={{ color: C.muted, fontSize: 10, fontWeight: '900' }}>OFF</Text> : null}
            </Pressable>
            <Text style={{ fontSize: 22 }}>🔔</Text>
          </View>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 8, paddingBottom: 32, gap: 24 }} showsVerticalScrollIndicator={false}>
          {/* Stats */}
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <View style={{ flex: 1, backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 4 }}>
              <Text style={{ color: C.muted, fontSize: 12 }}>Earnings Today</Text>
              <Text style={{ color: C.green, fontSize: 26, fontWeight: '800' }}>₹{earningsToday.toLocaleString('en-IN')} ↑</Text>
            </View>
            <View style={{ flex: 1, backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 4 }}>
              <Text style={{ color: C.muted, fontSize: 12 }}>Jobs Today</Text>
              <Text style={{ color: C.indigo, fontSize: 26, fontWeight: '800' }}>{jobsToday} 💼</Text>
            </View>
          </View>

          {/* Active job / offline */}
          {online ? (
            <View style={{ backgroundColor: C.card, borderRadius: 20, borderTopWidth: 2, borderTopColor: C.indigo, padding: 16, gap: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ backgroundColor: C.indigo, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 }}>
                  <Text style={{ color: '#eef2ff', fontSize: 10, fontWeight: '900' }}>ACTIVE JOB</Text>
                </View>
                <View style={{ backgroundColor: C.bg, borderWidth: 1, borderColor: C.dark ? 'rgba(255,255,255,0.06)' : C.border, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 99 }}>
                  <Text style={{ color: C.ink, fontSize: 12, fontWeight: '600' }}>In Progress</Text>
                </View>
              </View>
              <Text style={{ color: C.ink, fontSize: 18, fontWeight: '800' }}>Network Infrastructure Setup</Text>
              <View style={{ gap: 8 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={{ fontSize: 14 }}>👤</Text>
                  <Text style={{ color: C.ink, fontSize: 14 }}>Nexus Tech Pvt Ltd</Text>
                  <Text style={{ color: C.muted }}>·</Text>
                  <Text style={{ color: C.amber, fontSize: 12 }}>★ 4.8</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
                  <Text style={{ fontSize: 14 }}>📍</Text>
                  <Text style={{ flex: 1, color: C.muted, fontSize: 13 }}>4th Floor, Nexus Tower, MG Road</Text>
                </View>
              </View>
              <Pressable onPress={simulateOffer} style={{ height: 56, borderRadius: 16, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#fff', fontSize: 17, fontWeight: '800' }}>Open Job →</Text>
              </Pressable>
            </View>
          ) : (
            <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 18 }}>
              <Text style={{ color: C.muted, fontSize: 14 }}>You're offline. Go online to receive job offers.</Text>
            </View>
          )}

          {/* Weekly quest */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: C.ink, fontSize: 15, fontWeight: '800' }}>⚡ Weekly Quest</Text>
              <View style={{ backgroundColor: C.bg, borderWidth: 1, borderColor: C.dark ? 'rgba(255,255,255,0.06)' : C.border, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 }}>
                <Text style={{ color: C.amber, fontSize: 13, fontWeight: '800' }}>₹800</Text>
              </View>
            </View>
            <Text style={{ color: C.muted, fontSize: 13 }}>Complete 12 jobs this week</Text>
            <View style={{ gap: 8 }}>
              <View style={{ height: 8, borderRadius: 12, backgroundColor: C.chip, overflow: 'hidden' }}>
                <View style={{ height: 8, width: '67%', backgroundColor: C.indigo }} />
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: C.muted, fontSize: 12 }}>8 of 12 jobs · 4 more to unlock</Text>
                <Text style={{ color: C.amber, fontSize: 12, fontWeight: '700' }}>₹800 reward</Text>
              </View>
            </View>
          </View>

          {/* Scheduled job */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={{ fontSize: 16 }}>📅</Text>
              <Text style={{ flex: 1, color: C.ink, fontSize: 13 }}>Scheduled for Tomorrow, 10:00 AM</Text>
            </View>
            <Text style={{ color: C.ink, fontSize: 15, fontWeight: '600' }}>Wi-Fi Configuration & Setup</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Text style={{ fontSize: 13 }}>📍</Text>
                <Text style={{ color: C.muted, fontSize: 12 }}>HSR Layout, Bengaluru</Text>
              </View>
              <Text style={{ color: C.green, fontSize: 14, fontWeight: '800' }}>₹1,200</Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
