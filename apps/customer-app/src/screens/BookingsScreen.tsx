import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { AppStackParamList } from '../navigation/types';
import { useBookingStore } from '../store/booking.store';
import type { Booking, BookingStatus } from '../types';
import { useUI, type UI } from '../theme/ui';

const FILTERS = [
  { key: 'All', accent: '#6366f1' },
  { key: 'Active', accent: '#06b6d4' },
  { key: 'Completed', accent: '#10b981' },
  { key: 'Cancelled', accent: '#ef4444' },
] as const;
type Filter = (typeof FILTERS)[number]['key'];

const ACTIVE: BookingStatus[] = ['confirmed', 'en_route', 'in_progress', 'awaiting_payment'];

const STATUS: Record<BookingStatus, { label: string; color: string; darkText?: boolean }> = {
  quote: { label: 'Quote', color: '#94a3b8' },
  confirmed: { label: 'Confirmed', color: '#6366f1', darkText: true },
  en_route: { label: 'En Route', color: '#06b6d4', darkText: true },
  in_progress: { label: 'In Progress', color: '#f59e0b', darkText: true },
  awaiting_payment: { label: 'Awaiting Payment', color: '#f59e0b', darkText: true },
  completed: { label: 'Completed', color: '#10b981' },
  cancelled: { label: 'Cancelled', color: '#ef4444' },
};

const AVATAR_COLORS = ['#6366f1', '#ef4444', '#10b981', '#06b6d4', '#f59e0b'];

function initials(name?: string) {
  if (!name) return '–';
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase() || '–';
}

function formatWhen(iso?: string) {
  if (!iso) return 'Not scheduled';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
}

export function BookingsScreen() {
  const C = useUI();
  const nav = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const bookings = useBookingStore((s) => s.bookings);
  const [filter, setFilter] = useState<Filter>('All');

  const visible = bookings.filter((b) =>
    filter === 'All'
      ? true
      : filter === 'Active'
        ? ACTIVE.includes(b.status)
        : filter === 'Completed'
          ? b.status === 'completed'
          : b.status === 'cancelled',
  );

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 }}>
          <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800' }}>My Bookings</Text>
        </View>

        <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 24, paddingVertical: 12 }}>
          {FILTERS.map((f) => {
            const on = filter === f.key;
            return (
              <Pressable
                key={f.key}
                onPress={() => setFilter(f.key)}
                style={{ paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999, backgroundColor: on ? f.accent : 'transparent', borderWidth: on ? 0 : 1, borderColor: C.border }}
              >
                <Text style={{ color: on ? (f.key === 'All' || f.key === 'Active' ? C.badgeText : C.white) : C.ink, fontSize: 13, fontWeight: on ? '700' : '400' }}>
                  {f.key}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {visible.length === 0 ? (
          <View style={{ alignItems: 'center', paddingTop: 80, paddingHorizontal: 24 }}>
            <Text style={{ fontSize: 40 }}>🗂️</Text>
            <Text style={{ color: C.ink, fontSize: 16, fontWeight: '700', marginTop: 12 }}>No bookings yet</Text>
            <Text style={{ color: C.muted, fontSize: 13, marginTop: 4, textAlign: 'center' }}>
              Book a service from Home and it will appear here.
            </Text>
          </View>
        ) : (
          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, gap: 10 }} showsVerticalScrollIndicator={false}>
            {visible.map((b, i) => (
              <BookingCard key={b.id} booking={b} index={i} nav={nav} C={C} />
            ))}
          </ScrollView>
        )}
      </SafeAreaView>
    </View>
  );
}

function BookingCard({
  booking: b,
  index,
  nav,
  C,
}: {
  booking: Booking;
  index: number;
  nav: NativeStackNavigationProp<AppStackParamList>;
  C: UI;
}) {
  const st = STATUS[b.status];
  const avatarColor = AVATAR_COLORS[index % AVATAR_COLORS.length];

  let primary: { label: string; color: string; onPress: () => void } | null = null;
  let secondary: { label: string; color: string; onPress?: () => void } | null = null;

  if (b.status === 'awaiting_payment') {
    primary = { label: 'Pay now →', color: C.amber, onPress: () => nav.navigate('CompletePay', { bookingId: b.id }) };
    secondary = { label: 'View Details', color: C.muted, onPress: () => nav.navigate('LiveTracking', { bookingId: b.id }) };
  } else if (ACTIVE.includes(b.status)) {
    primary = { label: 'Track Live →', color: C.cyan, onPress: () => nav.navigate('LiveTracking', { bookingId: b.id }) };
    secondary = { label: 'Change', color: C.muted, onPress: () => nav.navigate('ChangeEngineer', { bookingId: b.id }) };
  } else if (b.status === 'completed') {
    primary = { label: 'Rate now →', color: C.amber, onPress: () => nav.navigate('RateJob', { bookingId: b.id }) };
    secondary = { label: 'Invoice', color: C.muted };
  } else {
    secondary = { label: 'View Details', color: C.muted, onPress: () => nav.navigate('LiveTracking', { bookingId: b.id }) };
  }

  return (
    <View style={{ padding: 16, borderRadius: 20, borderWidth: 1, borderColor: C.border, backgroundColor: C.card, gap: 14 }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
        <Text style={{ flex: 1, color: C.ink, fontSize: 15, fontWeight: '600' }}>{b.serviceName}</Text>
        <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 26, backgroundColor: st.color }}>
          <Text style={{ color: st.darkText ? C.badgeText : C.white, fontSize: 11, fontWeight: '800', textTransform: 'uppercase' }}>{st.label}</Text>
        </View>
      </View>

      {b.engineer ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: avatarColor, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: C.white, fontSize: 11, fontWeight: '800' }}>{initials(b.engineer.name)}</Text>
          </View>
          <Text style={{ flex: 1, color: C.faint, fontSize: 14 }}>{b.engineer.name}</Text>
          <Text style={{ color: C.amber, fontSize: 13 }}>★ {b.engineer.rating}</Text>
        </View>
      ) : null}

      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={{ color: C.muted, fontSize: 14 }}>📅 {formatWhen(b.scheduledAt)}</Text>
        <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>
          {b.total > 0 ? `₹${b.total.toLocaleString('en-IN')}` : 'Awaiting quote'}
        </Text>
      </View>

      {primary || secondary ? (
        <>
          <View style={{ height: 1, backgroundColor: C.divider }} />
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            {primary ? (
              <Pressable onPress={primary.onPress} hitSlop={6}>
                <Text style={{ color: primary.color, fontSize: 14, fontWeight: '700' }}>{primary.label}</Text>
              </Pressable>
            ) : <View />}
            {secondary ? (
              <Pressable onPress={secondary.onPress} hitSlop={6} disabled={!secondary.onPress}>
                <Text style={{ color: secondary.color, fontSize: 14 }}>{secondary.label}</Text>
              </Pressable>
            ) : <View />}
          </View>
        </>
      ) : null}
    </View>
  );
}
