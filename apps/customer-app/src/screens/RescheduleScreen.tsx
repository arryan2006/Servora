import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useBookingStore } from '../store/booking.store';
import { useUI } from '../theme/ui';

const TIMES = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];
const DISABLED = ['12:00 PM'];

function buildDays() {
  const today = new Date();
  return [0, 1, 2, 3].map((off) => {
    const d = new Date(today);
    d.setDate(d.getDate() + off);
    const label = off === 0 ? 'TODAY' : off === 1 ? 'TOMORROW' : d.toLocaleDateString('en-IN', { weekday: 'short' }).toUpperCase();
    const date = d.toLocaleDateString('en-IN', { month: 'short', day: '2-digit' });
    return { key: String(off), label, date };
  });
}

export function RescheduleScreen({ route, navigation }: AppScreenProps<'Reschedule'>) {
  const C = useUI();
  const reschedule = useBookingStore((s) => s.reschedule);
  const days = buildDays();
  const [dayKey, setDayKey] = useState('0');
  const [time, setTime] = useState('02:00 PM');

  const day = days.find((d) => d.key === dayKey) ?? days[0];

  const confirm = () => {
    reschedule(route.params.bookingId, `${day.label === 'TODAY' ? 'Today' : day.date}, ${day.date} · ${time}`);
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
          <Text style={{ color: C.white, fontSize: 20, fontWeight: '800' }}>Reschedule</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24, gap: 24 }} showsVerticalScrollIndicator={false}>
          {/* Date */}
          <View style={{ gap: 12 }}>
            <Text style={{ color: C.white, fontSize: 16, fontWeight: '800' }}>Select Date</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {days.map((d) => {
                const on = d.key === dayKey;
                return (
                  <Pressable
                    key={d.key}
                    onPress={() => setDayKey(d.key)}
                    style={{ flex: 1, height: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? C.indigo : 'transparent', borderWidth: on ? 0 : 1, borderColor: C.indigo }}
                  >
                    <Text style={{ color: on ? C.white : C.muted, fontSize: 10, fontWeight: '800' }}>{d.label}</Text>
                    <Text style={{ color: on ? C.white : C.muted, fontSize: 14, fontWeight: '700' }}>{d.date}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Time */}
          <View style={{ gap: 12 }}>
            <Text style={{ color: C.white, fontSize: 16, fontWeight: '800' }}>Select Time</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 8 }}>
              {TIMES.map((tm) => {
                const disabled = DISABLED.includes(tm);
                const on = tm === time;
                return (
                  <Pressable
                    key={tm}
                    disabled={disabled}
                    onPress={() => setTime(tm)}
                    style={{
                      width: '48.5%',
                      height: 44,
                      borderRadius: 999,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: disabled ? 'rgba(249,250,251,0.04)' : on ? C.indigo : 'transparent',
                      borderWidth: disabled || on ? 0 : 1,
                      borderColor: C.indigo,
                    }}
                  >
                    <Text style={{ color: disabled ? C.muted : on ? C.white : C.muted, fontSize: 14, fontWeight: on ? '700' : '400', textDecorationLine: disabled ? 'line-through' : 'none' }}>{tm}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Note */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 16, borderLeftWidth: 3, borderLeftColor: C.purple, backgroundColor: 'rgba(139,92,246,0.06)' }}>
            <Text style={{ fontSize: 18 }}>⚠️</Text>
            <Text style={{ flex: 1, color: C.muted, fontSize: 13 }}>Rescheduling within 2 hours may incur a fee.</Text>
          </View>

          {/* Summary */}
          <View style={{ padding: 14, borderRadius: 20, borderWidth: 1, borderColor: C.border }}>
            <Text style={{ color: C.muted, fontSize: 15 }}>
              New Schedule: <Text style={{ color: C.white, fontWeight: '800' }}>{day.label === 'TODAY' ? 'Today' : day.label}, {day.date} · {time}</Text>
            </Text>
          </View>

          <Pressable onPress={confirm} style={{ height: 56, borderRadius: 999, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: C.white, fontSize: 16, fontWeight: '800' }}>Confirm Reschedule</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
