import React, { useRef, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useScreenCaptureGuard } from '@servora/mobile-shared';

import type { AppScreenProps } from '../navigation/types';
import { useJobStore } from '../store/job.store';
import { useUI } from '../theme/ui';

export function StartJobScreen({ navigation }: AppScreenProps<'StartJob'>) {
  const C = useUI();
  useScreenCaptureGuard(); // block screenshots on the OTP screen (B5)
  const job = useJobStore((s) => s.job);
  const startJob = useJobStore((s) => s.startJob);
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const onChange = (v: string) => {
    setError(false);
    setCode(v.replace(/\D/g, '').slice(0, 4));
  };

  const verify = () => {
    if (code.length !== 4) return;
    // Real verification is server-side; mock accepts any 4-digit code.
    startJob();
    navigation.replace('JobInProgress');
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ width: 40 }}>
            <Text style={{ color: C.ink, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.ink, fontSize: 18, fontWeight: '800' }}>Start Job</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 24 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {/* Secure OTP card */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 24, alignItems: 'center', gap: 14 }}>
            <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: C.dark ? 'rgba(99,102,241,0.15)' : '#eef2ff', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 26 }}>🔒</Text>
            </View>
            <Text style={{ color: C.ink, fontWeight: '800', fontSize: 18 }}>Enter Start OTP</Text>
            <Text style={{ color: C.muted, fontSize: 14, textAlign: 'center', lineHeight: 20 }}>
              Ask the customer for the 4-digit code shown in their app.
            </Text>

            {/* OTP boxes */}
            <Pressable onPress={() => inputRef.current?.focus()} style={{ flexDirection: 'row', gap: 12, marginTop: 4 }}>
              <TextInput
                ref={inputRef}
                value={code}
                onChangeText={onChange}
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
                      width: 56,
                      height: 64,
                      borderRadius: 14,
                      borderWidth: 2,
                      borderColor: error ? C.red : filled ? C.indigo : (C.dark ? 'rgba(255,255,255,0.12)' : C.border),
                      backgroundColor: filled ? (C.dark ? 'rgba(99,102,241,0.12)' : '#eef2ff') : C.bg,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ color: C.ink, fontSize: 28, fontWeight: '900' }}>{code[i] ?? ''}</Text>
                  </View>
                );
              })}
            </Pressable>

            {error ? <Text style={{ color: C.red, fontSize: 13, fontWeight: '600' }}>Incorrect OTP, please try again</Text> : null}

            <Pressable hitSlop={8} onPress={() => inputRef.current?.focus()}>
              <Text style={{ color: C.indigo, fontSize: 13, fontWeight: '700' }}>Tap to copy from SMS</Text>
            </Pressable>
          </View>

          {/* Job summary */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: C.muted, fontSize: 13 }}>Service</Text>
              <Text style={{ color: C.ink, fontSize: 14, fontWeight: '700' }}>{job?.serviceName}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
              <Text style={{ color: C.muted, fontSize: 13 }}>Customer</Text>
              <Text style={{ flex: 1, color: C.ink, fontSize: 14, fontWeight: '700', textAlign: 'right' }}>{job?.customerName}</Text>
            </View>
            <View style={{ height: 1, backgroundColor: C.line }} />
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: C.muted, fontSize: 13 }}>Payout on verify</Text>
              <Text style={{ color: C.green, fontSize: 16, fontWeight: '800' }}>₹{job?.payout.toLocaleString('en-IN')}</Text>
            </View>
          </View>
        </ScrollView>

        {/* Verify CTA */}
        <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 }}>
          <Pressable onPress={verify} disabled={code.length !== 4} style={{ height: 56, borderRadius: 16, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center', opacity: code.length !== 4 ? 0.4 : 1 }}>
            <Text style={{ color: '#fff', fontSize: 17, fontWeight: '800' }}>Verify & Start Job</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}
