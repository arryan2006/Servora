import React from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSessionStore } from '@servora/mobile-shared';

import type { AppStackParamList } from '../navigation/types';
import { usePopularServices, useCoupons } from '../features/catalog';
import { useUI } from '../theme/ui';

// Per-card header colour + glyph, cycled by index (solid — no gradient dep).
const TILES = [
  { color: '#6366f1', icon: '📶' },
  { color: '#06b6d4', icon: '☁️' },
  { color: '#ef4444', icon: '🛡️' },
  { color: '#f59e0b', icon: '💻' },
];

export function HomeScreen() {
  const C = useUI();
  const nav = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const popular = usePopularServices();
  const coupons = useCoupons();
  const user = useSessionStore((s) => s.user);
  const company = user?.name || 'Acme Technologies';

  // Prefer a flat (₹ off) coupon for the banner.
  const banner = coupons.find((c) => c.type === 'flat') ?? coupons[0];
  const services = popular.data ?? [];

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={{ height: 72, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 }}>
            <View>
              <Text style={{ color: C.muted, fontSize: 12 }}>Good morning,</Text>
              <Text style={{ color: C.white, fontSize: 20, fontWeight: '800' }}>{company}</Text>
            </View>
            <Pressable hitSlop={10} style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 22 }}>🔔</Text>
              <View style={{ position: 'absolute', right: 8, top: 8, width: 8, height: 8, borderRadius: 4, backgroundColor: C.cyan }} />
            </Pressable>
          </View>

          <View style={{ paddingHorizontal: 24, gap: 24, paddingTop: 8 }}>
            {/* Search */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, height: 50, paddingHorizontal: 16, borderRadius: 999, borderWidth: 1, borderColor: C.border }}>
              <Text style={{ fontSize: 16 }}>🔍</Text>
              <TextInput
                placeholder="Search for skills, engineers..."
                placeholderTextColor={C.muted}
                style={{ flex: 1, color: C.white, fontSize: 14, padding: 0 }}
              />
            </View>

            {/* Coupon banner */}
            {banner ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 16, borderWidth: 1, borderColor: C.border }}>
                <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(245,158,11,0.12)', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 20 }}>⚡</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: C.white, fontSize: 17, fontWeight: '800' }}>
                    {banner.type === 'flat' ? `Save ₹${banner.value}` : `${banner.value}% off`}
                  </Text>
                  <Text style={{ color: C.white, fontSize: 13 }}>on your booking</Text>
                </View>
                <View style={{ backgroundColor: C.purple, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 }}>
                  <Text style={{ color: C.bg, fontSize: 12, fontWeight: '800' }}>{banner.code}</Text>
                </View>
              </View>
            ) : null}

            {/* Services */}
            <View style={{ gap: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: C.white, fontSize: 18, fontWeight: '800' }}>Services</Text>
                <Text style={{ color: C.cyan, fontSize: 14 }}>See all →</Text>
              </View>

              <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 }}>
                {services.map((s, i) => {
                  const tile = TILES[i % TILES.length];
                  return (
                    <Pressable
                      key={s.id}
                      onPress={() => nav.navigate('ServiceDetail', { serviceId: s.id })}
                      style={{ width: '48.5%', backgroundColor: C.card, borderRadius: 14, overflow: 'hidden' }}
                    >
                      <View style={{ height: 90, backgroundColor: tile.color, alignItems: 'center', justifyContent: 'center' }}>
                        <Text style={{ fontSize: 34 }}>{tile.icon}</Text>
                      </View>
                      <View style={{ padding: 12, gap: 6 }}>
                        <Text style={{ color: C.ink, fontSize: 13, fontWeight: '600' }} numberOfLines={1}>{s.name}</Text>
                        <Text style={{ color: C.faint, fontSize: 11 }} numberOfLines={1}>
                          ★ {s.rating} · {s.engineersNearby} nearby
                        </Text>
                        <Text style={{ color: C.indigo, fontSize: 11, fontWeight: '700' }}>
                          From ₹{s.price.toLocaleString('en-IN')}/hr
                        </Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
