import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { AppStackParamList } from '../navigation/types';
import { useBookingStore } from '../store/booking.store';
import type { Booking, BookingStatus } from '../types';
import { useUI, cardShadow, type UI } from '../theme/ui';

const FILTERS = [
  { key: 'All' },
  { key: 'Active' },
  { key: 'Completed' },
  { key: 'Cancelled' },
] as const;
type Filter = (typeof FILTERS)[number]['key'];

const ACTIVE: BookingStatus[] = ['confirmed', 'en_route', 'in_progress', 'awaiting_payment'];

const STATUS: Record<BookingStatus, { label: string; bg: string; text: string }> = {
  quote:            { label: 'Quote',            bg: 'rgba(148,163,184,0.15)', text: '#94a3b8' },
  confirmed:        { label: 'Confirmed',        bg: 'rgba(168,85,247,0.15)',  text: '#a855f7' },
  en_route:         { label: 'En Route',         bg: 'rgba(34,211,238,0.15)',  text: '#22d3ee' },
  in_progress:      { label: 'In Progress',      bg: 'rgba(245,158,11,0.15)',  text: '#f59e0b' },
  awaiting_payment: { label: 'Pay Now',          bg: 'rgba(245,158,11,0.15)',  text: '#f59e0b' },
  completed:        { label: 'Completed',        bg: 'rgba(16,185,129,0.15)',  text: '#10b981' },
  cancelled:        { label: 'Cancelled',        bg: 'rgba(239,68,68,0.15)',   text: '#ef4444' },
};

const AVATAR_COLORS = ['#a855f7', '#22d3ee', '#10b981', '#f59e0b', '#ef4444'];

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
    filter === 'All' ? true
    : filter === 'Active' ? ACTIVE.includes(b.status)
    : filter === 'Completed' ? b.status === 'completed'
    : b.status === 'cancelled',
  );

  const counts: Record<Filter, number> = {
    All: bookings.length,
    Active: bookings.filter((b) => ACTIVE.includes(b.status)).length,
    Completed: bookings.filter((b) => b.status === 'completed').length,
    Cancelled: bookings.filter((b) => b.status === 'cancelled').length,
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>

        {/* Header */}
        <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 4 }}>
          <Text style={{ color: C.ink, fontSize: 24, fontWeight: '800', letterSpacing: -0.5 }}>My Bookings</Text>
          <Text style={{ color: C.muted, fontSize: 13, marginTop: 2 }}>{bookings.length} total bookings</Text>
        </View>

        {/* Filter chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 14, gap: 8, flexDirection: 'row' }}>
          {FILTERS.map((f) => {
            const on = filter === f.key;
            return (
              <Pressable
                key={f.key}
                onPress={() => setFilter(f.key)}
                style={{
                  flexDirection: 'row', alignItems: 'center', gap: 6,
                  paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12,
                  backgroundColor: on ? C.cyan : C.card,
                  borderWidth: 1,
                  borderColor: on ? C.cyan : C.border,
                }}
              >
                <Text style={{ color: on ? '#0d0d1a' : C.ink, fontSize: 13, fontWeight: on ? '800' : '500' }}>
                  {f.key}
                </Text>
                {counts[f.key] > 0 && (
                  <View style={{ backgroundColor: on ? 'rgba(0,0,0,0.15)' : C.chip, borderRadius: 8, paddingHorizontal: 6, paddingVertical: 1 }}>
                    <Text style={{ color: on ? '#0d0d1a' : C.muted, fontSize: 11, fontWeight: '700' }}>{counts[f.key]}</Text>
                  </View>
                )}
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Content */}
        {visible.length === 0 ? (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, paddingHorizontal: 40 }}>
            <View style={{ width: 72, height: 72, borderRadius: 22, backgroundColor: C.card, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 32 }}>🗂️</Text>
            </View>
            <Text style={{ color: C.ink, fontSize: 17, fontWeight: '800', textAlign: 'center' }}>No {filter !== 'All' ? filter.toLowerCase() : ''} bookings</Text>
            <Text style={{ color: C.muted, fontSize: 13, textAlign: 'center', lineHeight: 20 }}>
              Book a service from Home and it will appear here.
            </Text>
          </View>
        ) : (
          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, gap: 12, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
            {visible.map((b, i) => (
              <BookingCard key={b.id} booking={b} index={i} nav={nav} C={C} />
            ))}
          </ScrollView>
        )}
      </SafeAreaView>
    </View>
  );
}

function BookingCard({ booking: b, index, nav, C }: { booking: Booking; index: number; nav: NativeStackNavigationProp<AppStackParamList>; C: UI }) {
  const st = STATUS[b.status];
  const avatarColor = AVATAR_COLORS[index % AVATAR_COLORS.length];

  let primary: { label: string; color: string; onPress: () => void } | null = null;
  let secondary: { label: string; onPress?: () => void } | null = null;

  if (b.status === 'awaiting_payment') {
    primary   = { label: 'Pay now →',    color: C.amber, onPress: () => nav.navigate('CompletePay',    { bookingId: b.id }) };
    secondary = { label: 'View Details',                 onPress: () => nav.navigate('LiveTracking',   { bookingId: b.id }) };
  } else if (ACTIVE.includes(b.status)) {
    primary   = { label: 'Track Live →', color: C.cyan,  onPress: () => nav.navigate('LiveTracking',   { bookingId: b.id }) };
    secondary = { label: 'Change Engineer',              onPress: () => nav.navigate('ChangeEngineer', { bookingId: b.id }) };
  } else if (b.status === 'completed') {
    primary   = { label: 'Rate now →',   color: C.amber, onPress: () => nav.navigate('RateJob',        { bookingId: b.id }) };
    secondary = { label: 'Invoice' };
  } else {
    secondary = { label: 'View Details',                 onPress: () => nav.navigate('LiveTracking',   { bookingId: b.id }) };
  }

  return (
    <View style={{ borderRadius: 20, borderWidth: 1, borderColor: C.border, backgroundColor: C.card, overflow: 'hidden', ...cardShadow(C.dark) }}>
      {/* Status accent bar */}
      <View style={{ height: 3, backgroundColor: st.text, opacity: 0.6 }} />

      <View style={{ padding: 16, gap: 14 }}>
        {/* Title row */}
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
          <Text style={{ flex: 1, color: C.ink, fontSize: 15, fontWeight: '700', lineHeight: 22 }}>{b.serviceName}</Text>
          <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, backgroundColor: st.bg }}>
            <Text style={{ color: st.text, fontSize: 11, fontWeight: '800', textTransform: 'uppercase' }}>{st.label}</Text>
          </View>
        </View>

        {/* Engineer row */}
        {b.engineer && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: 12, backgroundColor: C.chip }}>
            <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: avatarColor, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontSize: 12, fontWeight: '800' }}>{initials(b.engineer.name)}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: C.ink, fontSize: 13, fontWeight: '600' }}>{b.engineer.name}</Text>
              <Text style={{ color: C.muted, fontSize: 11 }}>Assigned Engineer</Text>
            </View>
            <Text style={{ color: C.amber, fontSize: 13, fontWeight: '700' }}>★ {b.engineer.rating}</Text>
          </View>
        )}

        {/* Meta row */}
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ color: C.muted, fontSize: 13, flex: 1 }}>📅 {formatWhen(b.scheduledAt)}</Text>
          <Text style={{ color: C.ink, fontSize: 17, fontWeight: '800' }}>
            {b.total > 0 ? `₹${b.total.toLocaleString('en-IN')}` : 'Awaiting quote'}
          </Text>
        </View>

        {/* Actions */}
        {(primary || secondary) && (
          <>
            <View style={{ height: 1, backgroundColor: C.divider }} />
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              {secondary ? (
                <Pressable onPress={secondary.onPress} hitSlop={8} disabled={!secondary.onPress}>
                  <Text style={{ color: C.muted, fontSize: 13, fontWeight: '600' }}>{secondary.label}</Text>
                </Pressable>
              ) : <View />}
              {primary ? (
                <Pressable onPress={primary.onPress} hitSlop={8} style={{ paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, backgroundColor: C.dark ? `${primary.color}20` : `${primary.color}15`, borderWidth: 1, borderColor: `${primary.color}40` }}>
                  <Text style={{ color: primary.color, fontSize: 13, fontWeight: '800' }}>{primary.label}</Text>
                </Pressable>
              ) : <View />}
            </View>
          </>
        )}
      </View>
    </View>
  );
}
