import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useScreenCaptureGuard } from '@servora/mobile-shared';

import type { AppScreenProps } from '../navigation/types';
import { useBookingStore } from '../store/booking.store';
import { openCheckout } from '../services/payments';
import { useUI } from '../theme/ui';


const METHODS = [
  { key: 'UPI', label: 'UPI', sub: 'PhonePe / GPay / Paytm', icon: '📲' },
  { key: 'Card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard', icon: '💳' },
  { key: 'Net banking', label: 'Net Banking', sub: 'All major banks', icon: '🏦' },
] as const;

export function CompletePayScreen({ route, navigation }: AppScreenProps<'CompletePay'>) {
  const C = useUI();
  useScreenCaptureGuard();
  const booking = useBookingStore((s) => s.bookings.find((b) => b.id === route.params.bookingId));
  const pay = useBookingStore((s) => s.pay);
  const [method, setMethod] = useState<(typeof METHODS)[number]['key']>('UPI');
  const [paying, setPaying] = useState(false);

  if (!booking) {
    return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <SafeAreaView style={{ flex: 1 }} edges={['top']}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ padding: 24 }}>
            <Text style={{ color: C.white, fontSize: 24 }}>←</Text>
          </Pressable>
        </SafeAreaView>
      </View>
    );
  }

  const paid = booking.paid;
  const otpDigits = (booking.completionOtp ?? '').padEnd(4, ' ').slice(0, 4).split('');
  const cardBox = { backgroundColor: C.card, borderRadius: 20, borderWidth: 1, borderColor: C.cardLine, padding: 14, gap: 14 } as const;
  const cardTitle = { color: C.ink, fontSize: 16, fontWeight: '800' } as const;
  const ctaBtn = { backgroundColor: C.indigo, paddingHorizontal: 28, paddingVertical: 14, borderRadius: 99 } as const;
  const ctaText = { color: C.white, fontSize: 16, fontWeight: '900' } as const;
  const PriceRow = ({ label, value, green }: { label: string; value: string; green?: boolean }) => (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <Text style={{ color: green ? C.green : C.muted, fontSize: 15, fontWeight: '500' }}>{label}</Text>
      <Text style={{ color: green ? C.green : C.ink, fontSize: 13, fontWeight: '800' }}>{value}</Text>
    </View>
  );

  const onPay = async () => {
    setPaying(true);
    const result = await openCheckout({ amount: booking.total, bookingId: booking.id });
    if (result.success) pay(booking.id, method);
    setPaying(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ position: 'absolute', left: 24 }}>
            <Text style={{ color: C.white, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.white, fontSize: 20, fontWeight: '800' }}>Complete Job</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 160, gap: 20 }} showsVerticalScrollIndicator={false}>
          {/* Job done banner */}
          <View style={{ backgroundColor: C.green, borderRadius: 20, padding: 18, alignItems: 'center', gap: 8 }}>
            <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: C.white, fontSize: 20, fontWeight: '900' }}>✓</Text>
            </View>
            <Text style={{ color: C.white, fontSize: 20, fontWeight: '800' }}>Job Marked Complete</Text>
            <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13 }}>{booking.engineer?.name ? `${booking.engineer.name} has finished the work` : 'The engineer has finished the work'}</Text>
          </View>

          {/* Proof of work */}
          <View style={cardBox}>
            <Text style={cardTitle}>Proof of Work</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {(booking.proof.length ? booking.proof : ['', '']).map((_p, i) => (
                <View key={i} style={{ width: '48.5%', height: 110, borderRadius: 12, backgroundColor: C.cardLine, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 26, opacity: 0.5 }}>📷</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Payment method */}
          {!paid ? (
            <View style={cardBox}>
              <Text style={cardTitle}>Payment Method</Text>
              {METHODS.map((m, i) => {
                const on = method === m.key;
                return (
                  <Pressable key={m.key} onPress={() => setMethod(m.key)} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, height: 56, paddingHorizontal: 14, borderRadius: 8, backgroundColor: on ? C.cardLine : 'transparent', borderTopWidth: i > 0 ? 1 : 0, borderTopColor: C.cardLine }}>
                    <Text style={{ fontSize: 18 }}>{m.icon}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: C.ink, fontSize: 15, fontWeight: '500' }}>{m.label}</Text>
                    </View>
                    <Text style={{ color: C.muted, fontSize: 13 }}>{m.sub}</Text>
                    <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: on ? C.indigo : C.grey, alignItems: 'center', justifyContent: 'center' }}>
                      {on ? <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: C.indigo }} /> : null}
                    </View>
                  </Pressable>
                );
              })}
            </View>
          ) : null}

          {/* Amount summary */}
          <View style={{ flexDirection: 'row', borderRadius: 20, overflow: 'hidden', backgroundColor: C.card, borderWidth: 1, borderColor: C.cardLine }}>
            <View style={{ width: 3, backgroundColor: C.indigo }} />
            <View style={{ flex: 1, padding: 16, gap: 8 }}>
              <PriceRow label="Subtotal" value={`₹${booking.subtotal.toLocaleString('en-IN')}`} />
              {booking.discount > 0 ? <PriceRow label="Coupon Savings" value={`-₹${booking.discount.toLocaleString('en-IN')}`} green /> : null}
              <PriceRow label="GST (18%)" value={`₹${booking.tax.toLocaleString('en-IN')}`} />
              <View style={{ height: 1, backgroundColor: C.cardLine, marginVertical: 2 }} />
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Total Amount</Text>
                <Text style={{ color: C.indigo, fontSize: 26, fontWeight: '800' }}>₹{booking.total.toLocaleString('en-IN')}</Text>
              </View>
            </View>
          </View>

          {/* Completion OTP */}
          <View style={{ borderRadius: 20, borderWidth: 2, borderColor: C.indigo, borderStyle: 'dashed', backgroundColor: C.card, padding: 18, alignItems: 'center', gap: 16 }}>
            <View style={{ alignItems: 'center', gap: 4 }}>
              <Text style={{ fontSize: 28 }}>{paid ? '🔓' : '🔒'}</Text>
              <Text style={{ color: C.ink, fontSize: 15, fontWeight: '600' }}>Completion OTP</Text>
              <Text style={{ color: C.muted, fontSize: 13 }}>{paid ? 'Read it to the engineer to close the job' : 'Unlocks after payment'}</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {otpDigits.map((d, i) => (
                <View key={i} style={{ width: 56, height: 64, borderRadius: 12, borderWidth: 1.5, borderColor: C.grey, borderStyle: 'dashed', backgroundColor: C.cardLine, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: C.white, fontSize: 24, fontWeight: '800' }}>{paid ? d.trim() : '🔒'}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: C.card, borderTopWidth: 1, borderTopColor: C.cardLine, paddingTop: 12, paddingBottom: 28, paddingHorizontal: 24 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 12 }}>
            <View>
              <Text style={{ color: C.muted, fontSize: 12 }}>Payable Amount</Text>
              <Text style={{ color: C.indigo, fontSize: 22, fontWeight: '900' }}>₹{booking.total.toLocaleString('en-IN')}</Text>
            </View>
            {paid ? (
              <Pressable onPress={() => navigation.replace('RateJob', { bookingId: booking.id })} style={ctaBtn}>
                <Text style={ctaText}>Continue →</Text>
              </Pressable>
            ) : (
              <Pressable onPress={onPay} disabled={paying} style={[ctaBtn, { opacity: paying ? 0.7 : 1 }]}>
                <Text style={ctaText}>{paying ? 'Paying…' : 'Pay & Complete'}</Text>
              </Pressable>
            )}
          </View>
          <Text style={{ color: C.grey, fontSize: 11, textAlign: 'center' }}>🔒 Secured · 256-bit SSL encryption</Text>
        </View>
      </SafeAreaView>
    </View>
  );
}

