import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useService } from '../features/catalog';
import { useUI } from '../theme/ui';


function heroIcon(name: string) {
  const n = name.toLowerCase();
  if (n.includes('network') || n.includes('wifi')) return '📶';
  if (n.includes('cloud')) return '☁️';
  if (n.includes('secur') || n.includes('audit')) return '🛡️';
  if (n.includes('server') || n.includes('sysadmin') || n.includes('maint')) return '🖥️';
  if (n.includes('help') || n.includes('support')) return '🎧';
  return '🛠️';
}

export function ServiceDetailScreen({ route, navigation }: AppScreenProps<'ServiceDetail'>) {
  const C = useUI();
  const cardStyle = { backgroundColor: C.card, borderRadius: 20, borderWidth: 1, borderColor: C.border, padding: 16, gap: 10 } as const;
  const { data: service } = useService(route.params.serviceId);
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  if (!service) {
    return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <SafeAreaView style={{ flex: 1 }} edges={['top']}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ padding: 24 }}>
            <Text style={{ color: C.white, fontSize: 26 }}>‹</Text>
          </Pressable>
        </SafeAreaView>
      </View>
    );
  }

  const addonTotal = service.addons.filter((a) => selected[a.id]).reduce((s, a) => s + a.price, 0);
  const total = service.price + addonTotal;

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      {/* Hero */}
      <View style={{ height: 240, backgroundColor: C.dark ? '#13132a' : '#ede9fe', borderBottomWidth: 1, borderBottomColor: C.dark ? 'rgba(168,85,247,0.2)' : 'rgba(168,85,247,0.15)', alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: 100, height: 100, borderRadius: 30, backgroundColor: C.dark ? 'rgba(168,85,247,0.15)' : 'rgba(168,85,247,0.1)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.dark ? 'rgba(168,85,247,0.25)' : 'rgba(168,85,247,0.2)' }}>
          <Text style={{ fontSize: 52 }}>{heroIcon(service.name)}</Text>
        </View>
        <SafeAreaView style={{ position: 'absolute', top: 0, left: 0, right: 0 }} edges={['top']}>
          <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 }}>
            <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
              <Text style={{ color: C.white, fontSize: 28 }}>‹</Text>
            </Pressable>
            <Text style={{ color: C.white, fontSize: 20 }}>⋯</Text>
          </View>
        </SafeAreaView>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, paddingBottom: 24, gap: 16, marginTop: -20 }} showsVerticalScrollIndicator={false}>
        {/* Title + price */}
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
          <Text style={{ flex: 1, color: C.white, fontSize: 24, fontWeight: '800' }}>{service.name}</Text>
          <Text style={{ color: C.amber, fontSize: 16, fontWeight: '800' }}>from ₹{service.price.toLocaleString('en-IN')}/hr</Text>
        </View>

        {/* Stats */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: C.card, borderRadius: 20, borderWidth: 1, borderColor: C.border, padding: 14 }}>
          <Text style={{ color: C.amber, fontSize: 14, fontWeight: '700' }}>★ {service.rating} ({service.reviews.length})</Text>
          <View style={{ width: 1, height: 16, backgroundColor: 'rgba(255,255,255,0.1)' }} />
          <Text style={{ color: C.cyan, fontSize: 14, fontWeight: '700' }}>{service.engineersNearby} nearby</Text>
          <View style={{ width: 1, height: 16, backgroundColor: 'rgba(255,255,255,0.1)' }} />
          <Text style={{ color: C.muted, fontSize: 14, fontWeight: '700' }}>2–4 hrs</Text>
        </View>

        {/* About */}
        {service.summary ? (
          <View style={cardStyle}>
            <Text style={{ color: C.ink, fontSize: 16, fontWeight: '700' }}>About</Text>
            <Text style={{ color: C.muted, fontSize: 14, lineHeight: 21 }}>{service.summary}</Text>
          </View>
        ) : null}

        {/* What's included */}
        {service.included.length > 0 ? (
          <View style={cardStyle}>
            <Text style={{ color: C.ink, fontSize: 16, fontWeight: '700' }}>What's Included</Text>
            {service.included.map((i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: C.green, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: C.white, fontSize: 11, fontWeight: '900' }}>✓</Text>
                </View>
                <Text style={{ flex: 1, color: C.ink, fontSize: 14 }}>{i}</Text>
              </View>
            ))}
          </View>
        ) : null}

        {/* Add-ons */}
        {service.addons.length > 0 ? (
          <View style={cardStyle}>
            <Text style={{ color: C.ink, fontSize: 16, fontWeight: '700' }}>Add-ons</Text>
            {service.addons.map((a) => {
              const on = !!selected[a.id];
              return (
                <Pressable key={a.id} onPress={() => setSelected((s) => ({ ...s, [a.id]: !s[a.id] }))} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <View style={{ width: 22, height: 22, borderRadius: 6, backgroundColor: on ? C.indigo : 'transparent', borderWidth: on ? 0 : 2, borderColor: C.grey, alignItems: 'center', justifyContent: 'center' }}>
                      {on ? <Text style={{ color: C.white, fontSize: 12, fontWeight: '900' }}>✓</Text> : null}
                    </View>
                    <Text style={{ color: on ? C.ink : C.muted, fontSize: 14, fontWeight: '700' }}>{a.name}</Text>
                  </View>
                  <Text style={{ color: C.muted, fontSize: 14, fontWeight: '700' }}>₹{a.price.toLocaleString('en-IN')}</Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {/* Reviews */}
        {service.reviews.length > 0 ? (
          <View style={cardStyle}>
            <Text style={{ color: C.ink, fontSize: 16, fontWeight: '700' }}>Customer Reviews</Text>
            {service.reviews.map((r) => (
              <View key={r.id} style={{ gap: 4 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ color: C.ink, fontSize: 14, fontWeight: '600' }}>{r.author}</Text>
                  <Text style={{ color: C.amber, fontSize: 13 }}>{'★'.repeat(r.stars)}</Text>
                </View>
                <Text style={{ color: C.muted, fontSize: 13 }}>{r.text}</Text>
              </View>
            ))}
          </View>
        ) : null}
      </ScrollView>

      {/* Footer */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 14, paddingBottom: 28, backgroundColor: C.card, borderTopWidth: 1, borderTopColor: C.border }}>
        <View>
          <Text style={{ color: C.cyan, fontSize: 26, fontWeight: '800' }}>₹{total.toLocaleString('en-IN')}</Text>
          <Text style={{ color: C.muted, fontSize: 12 }}>Service + Add-ons</Text>
        </View>
        <Pressable
          onPress={() =>
            navigation.navigate('ConfirmBooking', {
              serviceId: service.id,
              addonIds: service.addons.filter((a) => selected[a.id]).map((a) => a.id),
            })
          }
          style={{ backgroundColor: C.cyan, paddingHorizontal: 32, paddingVertical: 16, borderRadius: 16, shadowColor: C.cyan, shadowOpacity: 0.3, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 4 }}
        >
          <Text style={{ color: '#0d0d1a', fontSize: 16, fontWeight: '800' }}>Book Now</Text>
        </Pressable>
      </View>
    </View>
  );
}
