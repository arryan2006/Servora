import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useUI } from '../theme/ui';

const TIMELINE = [
  { label: 'Assigned', time: '10:30 AM' },
  { label: 'In Progress', time: '11:15 AM' },
  { label: 'Photos submitted', time: '12:45 PM' },
  { label: 'OTP verified', time: '1:10 PM' },
  { label: 'Completed & Paid', time: '1:12 PM' },
];

export function JobDetailScreen({ navigation }: AppScreenProps<'JobDetail'>) {
  const C = useUI();

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
              <Text style={{ color: C.ink, fontSize: 24 }}>←</Text>
            </Pressable>
            <Text style={{ color: C.ink, fontSize: 22, fontWeight: '800' }}>Job Detail</Text>
          </View>
          <View style={{ backgroundColor: C.dark ? 'rgba(34,197,94,0.18)' : '#dcfce7', borderWidth: 1, borderColor: C.green, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4 }}>
            <Text style={{ color: C.green, fontSize: 11, fontWeight: '800' }}>COMPLETED</Text>
          </View>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, gap: 24, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
          {/* Hero */}
          <View style={{ backgroundColor: C.indigo, borderRadius: 20, padding: 20, gap: 12 }}>
            <Text style={{ color: '#fff', fontSize: 20, fontWeight: '900' }}>Network Infrastructure Setup</Text>
            <View style={{ gap: 4 }}>
              <Text style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>Nexus Tech Pvt Ltd</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Text style={{ fontSize: 12 }}>📍</Text>
                <Text style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12 }}>4th Floor, Nexus Tower, MG Road</Text>
              </View>
            </View>
          </View>

          {/* Payment breakdown */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 16 }}>
            <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Payment Breakdown</Text>
            <View style={{ gap: 12 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: C.muted, fontSize: 14 }}>Service fee</Text>
                <Text style={{ color: C.ink, fontSize: 14 }}>₹1,640</Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: C.amber, fontSize: 14 }}>Peak bonus</Text>
                <Text style={{ color: C.amber, fontSize: 14 }}>+₹200</Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: C.muted, fontSize: 14 }}>GST (18%)</Text>
                <Text style={{ color: C.ink, fontSize: 14 }}>₹342</Text>
              </View>
              <View style={{ height: 1, backgroundColor: C.line }} />
              <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Total Payout</Text>
                <Text style={{ color: C.green, fontSize: 26, fontWeight: '900' }}>₹1,840</Text>
              </View>
            </View>
          </View>

          {/* Timeline */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 16 }}>
            <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Job Timeline</Text>
            <View>
              {TIMELINE.map((t, i) => {
                const last = i === TIMELINE.length - 1;
                return (
                  <View key={t.label} style={{ flexDirection: 'row', gap: 16 }}>
                    <View style={{ alignItems: 'center', width: 24 }}>
                      <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: C.green, alignItems: 'center', justifyContent: 'center' }}>
                        <Text style={{ color: '#fff', fontSize: 12, fontWeight: '900' }}>✓</Text>
                      </View>
                      {!last ? <View style={{ flex: 1, width: 2, backgroundColor: C.green, opacity: 0.3, minHeight: 20 }} /> : null}
                    </View>
                    <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between', paddingBottom: last ? 0 : 24 }}>
                      <Text style={{ color: C.ink, fontSize: 14, fontWeight: '600' }}>{t.label}</Text>
                      <Text style={{ color: C.muted, fontSize: 12 }}>{t.time}</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
