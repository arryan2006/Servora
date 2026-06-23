import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSessionStore } from '@servora/mobile-shared';

import type { AppStackParamList } from '../navigation/types';
import { usePopularServices, useCoupons } from '../features/catalog';
import { useUI, cardShadow } from '../theme/ui';

const TILES = [
  { color: '#7c3aed', icon: '📶', label: 'Networking' },
  { color: '#0891b2', icon: '☁️', label: 'Cloud' },
  { color: '#dc2626', icon: '🛡️', label: 'Security' },
  { color: '#d97706', icon: '💻', label: 'Hardware' },
];

const QUICK_ACTIONS = [
  { icon: '🔧', label: 'On-site Repair' },
  { icon: '🌐', label: 'Networking' },
  { icon: '💾', label: 'Data Recovery' },
  { icon: '📡', label: 'More' },
];

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export function HomeScreen() {
  const C = useUI();
  const nav = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const popular = usePopularServices();
  const coupons = useCoupons();
  const user = useSessionStore((s) => s.user);
  const company = user?.name || 'Acme Technologies';
  const [searchQuery, setSearchQuery] = useState('');

  const banner = coupons.find((c) => c.type === 'flat') ?? coupons[0];
  const services = popular.data ?? [];

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      {/* Top orb */}
      <View style={{ position: 'absolute', top: -50, right: -30, width: 180, height: 180, borderRadius: 90, backgroundColor: C.dark ? 'rgba(168,85,247,0.1)' : 'rgba(168,85,247,0.07)' }} />

      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>

          {/* Header */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16 }}>
            <View style={{ gap: 2 }}>
              <Text style={{ color: C.muted, fontSize: 13 }}>{greeting()},</Text>
              <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800', letterSpacing: -0.3 }} numberOfLines={1}>{company}</Text>
            </View>
            <Pressable hitSlop={10} style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: C.card, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center', ...cardShadow(C.dark) }}>
              <Text style={{ fontSize: 20 }}>🔔</Text>
              <View style={{ position: 'absolute', right: 9, top: 9, width: 8, height: 8, borderRadius: 4, backgroundColor: C.cyan, borderWidth: 1.5, borderColor: C.bg }} />
            </Pressable>
          </View>

          <View style={{ paddingHorizontal: 20, gap: 20 }}>

            {/* Search bar */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, height: 50, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1, borderColor: searchQuery ? C.cyan : C.border, backgroundColor: C.field }}>
              <Text style={{ fontSize: 15 }}>🔍</Text>
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search services, engineers..."
                placeholderTextColor={C.placeholder}
                style={{ flex: 1, color: C.ink, fontSize: 14, padding: 0 }}
              />
              {searchQuery.length > 0 && (
                <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
                  <Text style={{ color: C.muted, fontSize: 18 }}>×</Text>
                </Pressable>
              )}
            </View>

            {/* Coupon banner */}
            {banner && (
              <Pressable
                style={{
                  flexDirection: 'row', alignItems: 'center', gap: 14,
                  padding: 16, borderRadius: 18, borderWidth: 1,
                  borderColor: C.dark ? 'rgba(168,85,247,0.3)' : 'rgba(168,85,247,0.2)',
                  backgroundColor: C.dark ? 'rgba(28,28,56,0.9)' : 'rgba(237,233,254,0.7)',
                  ...cardShadow(C.dark),
                }}
              >
                <View style={{ width: 46, height: 46, borderRadius: 14, backgroundColor: C.dark ? 'rgba(168,85,247,0.15)' : 'rgba(168,85,247,0.12)', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 22 }}>⚡</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: C.ink, fontSize: 17, fontWeight: '800' }}>
                    {banner.type === 'flat' ? `Save ₹${banner.value}` : `${banner.value}% off`}
                  </Text>
                  <Text style={{ color: C.muted, fontSize: 13 }}>on your next booking</Text>
                </View>
                <View style={{ backgroundColor: C.purple, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 }}>
                  <Text style={{ color: '#fff', fontSize: 11, fontWeight: '800', letterSpacing: 0.5 }}>{banner.code}</Text>
                </View>
              </Pressable>
            )}

            {/* Quick actions */}
            <View style={{ gap: 12 }}>
              <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Quick Actions</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                {QUICK_ACTIONS.map((q) => (
                  <Pressable key={q.label} style={{ alignItems: 'center', gap: 8 }}>
                    <View style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: C.card, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center', ...cardShadow(C.dark) }}>
                      <Text style={{ fontSize: 24 }}>{q.icon}</Text>
                    </View>
                    <Text style={{ color: C.muted, fontSize: 11, fontWeight: '600', textAlign: 'center' }}>{q.label}</Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Services section */}
            <View style={{ gap: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Popular Services</Text>
                <Pressable hitSlop={8}>
                  <Text style={{ color: C.cyan, fontSize: 13, fontWeight: '700' }}>See all →</Text>
                </Pressable>
              </View>

              <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 }}>
                {(services.length > 0 ? services : TILES.map((t, i) => ({ id: String(i), name: t.label, rating: 4.8, engineersNearby: 12, price: 499 }))).map((s, i) => {
                  const tile = TILES[i % TILES.length];
                  return (
                    <Pressable
                      key={s.id}
                      onPress={() => nav.navigate('ServiceDetail', { serviceId: s.id })}
                      style={{ width: '48.5%', backgroundColor: C.card, borderRadius: 18, overflow: 'hidden', borderWidth: 1, borderColor: C.border, ...cardShadow(C.dark) }}
                    >
                      {/* Tile header */}
                      <View style={{ height: 88, alignItems: 'center', justifyContent: 'center', backgroundColor: C.dark ? `${tile.color}22` : `${tile.color}18`, borderBottomWidth: 1, borderBottomColor: C.dark ? `${tile.color}30` : `${tile.color}20` }}>
                        <Text style={{ fontSize: 34 }}>{tile.icon}</Text>
                      </View>
                      <View style={{ padding: 12, gap: 5 }}>
                        <Text style={{ color: C.ink, fontSize: 13, fontWeight: '700' }} numberOfLines={1}>{s.name}</Text>
                        <Text style={{ color: C.amber, fontSize: 11, fontWeight: '600' }}>
                          ★ {s.rating} · <Text style={{ color: C.muted }}>{s.engineersNearby} nearby</Text>
                        </Text>
                        <Text style={{ color: C.cyan, fontSize: 12, fontWeight: '700' }}>
                          From ₹{s.price.toLocaleString('en-IN')}/hr
                        </Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* CTA banner */}
            <Pressable
              style={{
                padding: 20, borderRadius: 20, borderWidth: 1,
                borderColor: C.dark ? 'rgba(34,211,238,0.2)' : 'rgba(34,211,238,0.25)',
                backgroundColor: C.dark ? 'rgba(19,19,42,0.8)' : 'rgba(240,253,255,0.8)',
                flexDirection: 'row', alignItems: 'center', gap: 16,
              }}
            >
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Custom Request?</Text>
                <Text style={{ color: C.muted, fontSize: 13 }}>Describe your issue and we'll match the right engineer.</Text>
              </View>
              <View style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: C.cyan, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#0d0d1a', fontSize: 18, fontWeight: '900' }}>→</Text>
              </View>
            </Pressable>

          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
