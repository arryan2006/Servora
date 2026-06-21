import React, { useRef, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useScreenCaptureGuard } from '@servora/mobile-shared';

import type { AppScreenProps } from '../navigation/types';
import { useJobStore } from '../store/job.store';
import { useUI } from '../theme/ui';

export function CloseJobScreen({ navigation }: AppScreenProps<'CloseJob'>) {
  const C = useUI();
  useScreenCaptureGuard(); // block screenshots on the OTP screen (B5)
  const job = useJobStore((s) => s.job);
  const closeJob = useJobStore((s) => s.closeJob);
  const [code, setCode] = useState('');
  const inputRef = useRef<TextInput>(null);

  const verified = code.length === 4;
  const payout = job?.payout ?? 0;
  const peak = job?.peakBonus ?? 0;
  const serviceFee = payout - peak;

  const finish = () => {
    if (!verified) return;
    closeJob();
    navigation.replace('RateCustomer');
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ width: 40 }}>
            <Text style={{ color: C.ink, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.ink, fontSize: 18, fontWeight: '800' }}>Close Job</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, gap: 24, paddingBottom: 32 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {/* Secure OTP card */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 24, alignItems: 'center', gap: 20 }}>
            <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 22 }}>🛡️</Text>
            </View>
            <View style={{ alignItems: 'center', gap: 8 }}>
              <Text style={{ color: C.ink, fontWeight: '800', fontSize: 22 }}>Enter Completion OTP</Text>
              <Text style={{ color: C.muted, fontSize: 14, textAlign: 'center', lineHeight: 20 }}>
                The customer sees this code only after they pay. Ask them to read it out.
              </Text>
            </View>

            {/* OTP boxes */}
            <Pressable onPress={() => inputRef.current?.focus()} style={{ flexDirection: 'row', gap: 12, alignSelf: 'stretch' }}>
              <TextInput
                ref={inputRef}
                value={code}
                onChangeText={(v) => setCode(v.replace(/\D/g, '').slice(0, 4))}
                keyboardType="number-pad"
                maxLength={4}
                autoFocus
                style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }}
              />
              {[0, 1, 2, 3].map((i) => {
                const filled = Boolean(code[i]);
                return (
                  <View
                    key={i}
                    style={{
                      flex: 1,
                      height: 80,
                      borderRadius: 16,
                      borderWidth: 2,
                      borderColor: filled ? C.indigo : (C.dark ? 'rgba(255,255,255,0.12)' : C.border),
                      backgroundColor: filled ? (C.dark ? 'rgba(99,102,241,0.12)' : '#eef2ff') : C.chip,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ color: C.ink, fontSize: 32, fontWeight: '900' }}>{code[i] ?? ''}</Text>
                  </View>
                );
              })}
            </Pressable>

            {verified ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: C.green, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: '#fff', fontSize: 11, fontWeight: '900' }}>✓</Text>
                </View>
                <Text style={{ color: C.green, fontSize: 13, fontWeight: '600' }}>OTP verified successfully</Text>
              </View>
            ) : (
              <Text style={{ color: C.muted, fontSize: 13 }}>Enter the 4-digit code</Text>
            )}
          </View>

          {/* Payout breakdown */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, borderLeftWidth: 3, borderLeftColor: C.green, padding: 16, gap: 16 }}>
            <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Payout on verify</Text>
            <View style={{ gap: 12 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: C.muted, fontSize: 14 }}>Service fee</Text>
                <Text style={{ color: C.ink, fontSize: 14, fontWeight: '600' }}>₹{serviceFee.toLocaleString('en-IN')}</Text>
              </View>
              {peak > 0 ? (
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ color: C.amber, fontSize: 14 }}>Peak bonus</Text>
                  <Text style={{ color: C.amber, fontSize: 14, fontWeight: '800' }}>+₹{peak.toLocaleString('en-IN')}</Text>
                </View>
              ) : null}
              <View style={{ height: 1, backgroundColor: C.line }} />
              <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Total Payout</Text>
                <Text style={{ color: C.green, fontSize: 28, fontWeight: '900' }}>₹{payout.toLocaleString('en-IN')}</Text>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Finish CTA */}
        <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 }}>
          <Pressable onPress={finish} disabled={!verified} style={{ height: 56, borderRadius: 16, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center', opacity: verified ? 1 : 0.4 }}>
            <Text style={{ color: '#fff', fontSize: 17, fontWeight: '800' }}>Verify & Finish Job</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}
