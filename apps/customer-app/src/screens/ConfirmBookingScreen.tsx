import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useService, findCoupon } from '../features/catalog';
import { quote, useBookingStore } from '../store/booking.store';
import type { Coupon } from '../types';
import { useUI } from '../theme/ui';


export function ConfirmBookingScreen({ route, navigation }: AppScreenProps<'ConfirmBooking'>) {
  const C = useUI();
  const card = { backgroundColor: 'transparent', borderRadius: 20, borderWidth: 1, borderColor: C.border, padding: 16, gap: 12 } as const;
  const cardTitle = { color: C.ink, fontSize: 16, fontWeight: '700' } as const;
  const divider = { height: 1, backgroundColor: C.divider } as const;
  const input = { height: 48, paddingHorizontal: 16, borderRadius: 12, backgroundColor: C.field, color: C.ink, fontSize: 14 } as const;
  const Row = ({ left, right, bold, big, green }: { left: string; right: string; bold?: boolean; big?: boolean; green?: boolean }) => {
    const color = green ? C.green : bold ? C.ink : C.muted;
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={{ color, fontSize: bold ? 15 : 14, fontWeight: bold ? '800' : '400' }}>{left}</Text>
        <Text style={{ color, fontSize: big ? 18 : 14, fontWeight: bold ? '800' : '400' }}>{right}</Text>
      </View>
    );
  };
  const { data: service } = useService(route.params.serviceId);
  const createStandard = useBookingStore((s) => s.createStandard);

  const [code, setCode] = useState('');
  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [address, setAddress] = useState('HQ — 12 MG Road');
  const [city, setCity] = useState('Bengaluru, KA');
  const [pincode, setPincode] = useState('560001');

  const selectedAddons = useMemo(
    () => service?.addons.filter((a) => route.params.addonIds.includes(a.id)) ?? [],
    [service, route.params.addonIds],
  );
  const subtotal = (service?.price ?? 0) + selectedAddons.reduce((s, a) => s + a.price, 0);
  const q = quote(subtotal, coupon);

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

  const applyCoupon = () => {
    const c = findCoupon(code);
    if (!c) {
      setCoupon(null);
      setCouponError('Coupon not found');
      return;
    }
    setCoupon(c);
    setCouponError(null);
  };

  const confirm = () => {
    const id = createStandard({ service, addons: selectedAddons, address: `${address}, ${city} ${pincode}`, coupon });
    navigation.replace('LiveTracking', { bookingId: id });
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 24 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
            <Text style={{ color: C.white, fontSize: 26 }}>‹</Text>
          </Pressable>
          <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800' }}>Confirm Booking</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, gap: 12 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {/* Order summary */}
          <View style={card}>
            <Text style={cardTitle}>Order Summary</Text>
            <Row left={service.name} right={`₹${service.price.toLocaleString('en-IN')}`} bold />
            {selectedAddons.map((a) => (
              <View key={a.id} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <View style={{ width: 18, height: 18, borderRadius: 4, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ color: C.white, fontSize: 10, fontWeight: '900' }}>✓</Text>
                  </View>
                  <Text style={{ color: C.ink, fontSize: 14 }}>{a.name}</Text>
                </View>
                <Text style={{ color: C.muted, fontSize: 14 }}>₹{a.price.toLocaleString('en-IN')}</Text>
              </View>
            ))}
            <View style={divider} />
            <Row left="Total" right={`₹${subtotal.toLocaleString('en-IN')}`} bold big />
          </View>

          {/* Service address */}
          <View style={card}>
            <Text style={cardTitle}>Service Address</Text>
            <TextInput value={address} onChangeText={setAddress} placeholder="Search office location..." placeholderTextColor={C.placeholder} style={input} />
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TextInput value={city} onChangeText={setCity} placeholder="City" placeholderTextColor={C.placeholder} style={[input, { flex: 1 }]} />
              <TextInput value={pincode} onChangeText={(v) => setPincode(v.replace(/[^0-9]/g, '').slice(0, 6))} placeholder="Pincode" placeholderTextColor={C.placeholder} keyboardType="number-pad" style={[input, { width: 120 }]} />
            </View>
          </View>

          {/* Coupon */}
          <View style={card}>
            <Text style={cardTitle}>Coupon</Text>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TextInput value={code} onChangeText={(v) => setCode(v.toUpperCase())} autoCapitalize="characters" placeholder="FIRST500" placeholderTextColor={C.placeholder} style={[input, { flex: 1 }]} />
              <Pressable onPress={applyCoupon} style={{ height: 48, paddingHorizontal: 20, borderRadius: 12, backgroundColor: coupon ? C.green : C.indigo, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: C.white, fontSize: 14, fontWeight: '800' }}>{coupon ? 'Applied' : 'Apply'}</Text>
              </Pressable>
            </View>
            {couponError ? <Text style={{ color: C.red, fontSize: 12 }}>{couponError}</Text> : null}
            {coupon ? (
              <View style={{ alignSelf: 'flex-start', backgroundColor: C.green, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 4 }}>
                <Text style={{ color: C.bg, fontSize: 12, fontWeight: '800' }}>✓ {coupon.code} — {coupon.label}</Text>
              </View>
            ) : null}
          </View>

          {/* Price breakdown */}
          <View style={{ flexDirection: 'row', borderRadius: 20, borderWidth: 1, borderColor: C.border, overflow: 'hidden' }}>
            <View style={{ width: 4, backgroundColor: C.indigo }} />
            <View style={{ flex: 1, padding: 16, gap: 12 }}>
              <Row left="Subtotal" right={`₹${q.subtotal.toLocaleString('en-IN')}`} />
              {q.discount > 0 ? <Row left="Discount" right={`−₹${q.discount.toLocaleString('en-IN')}`} green /> : null}
              <Row left="GST (18%)" right={`₹${q.tax.toLocaleString('en-IN')}`} />
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4 }}>
                <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Payable</Text>
                <Text style={{ color: C.indigo, fontSize: 26, fontWeight: '800' }}>₹{q.total.toLocaleString('en-IN')}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.03)' }}>
                <Text style={{ fontSize: 13 }}>🔒</Text>
                <Text style={{ flex: 1, color: C.muted, fontSize: 13 }}>Pay on-site after job completion.</Text>
              </View>
            </View>
          </View>

          <Pressable onPress={confirm} style={{ height: 56, borderRadius: 99, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: C.white, fontSize: 17, fontWeight: '800' }}>Confirm Booking</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

