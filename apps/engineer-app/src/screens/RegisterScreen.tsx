import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AuthScreenProps } from '../navigation/types';
import { useLogin } from '../features/auth';
import { useUI } from '../theme/ui';

function scorePassword(pw: string): number {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  return s; // 0..4
}

export function RegisterScreen({ navigation }: AuthScreenProps<'Register'>) {
  const C = useUI();
  const login = useLogin();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);

  const score = scorePassword(password);
  const valid = name.trim().length > 1 && email.includes('@') && mobile.length === 10 && password.length >= 8 && score >= 3;

  const submit = () => login.mutate({ email: email.trim() || 'rohit@eng.example', password: password || 'Servora@123' });

  const inputBox = {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 12,
    height: 56,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.dark ? 'rgba(255,255,255,0.06)' : C.border,
    backgroundColor: C.chip,
  };
  const inputText = { flex: 1, color: C.ink, fontSize: 14, padding: 0 };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
          {/* App bar */}
          <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 }}>
            <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ width: 24 }}>
              <Text style={{ color: C.ink, fontSize: 24 }}>←</Text>
            </Pressable>
            <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800' }}>Create Account</Text>
            <View style={{ width: 24 }} />
          </View>

          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, gap: 24, paddingBottom: 48 }} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag" automaticallyAdjustKeyboardInsets showsVerticalScrollIndicator={false}>
            {/* Header card */}
            <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 20, alignItems: 'center', gap: 12 }}>
              <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 22 }}>✅</Text>
              </View>
              <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800', textAlign: 'center' }}>Join as a Verified Engineer</Text>
              <Text style={{ color: C.muted, fontSize: 14, textAlign: 'center', lineHeight: 20 }}>
                Complete registration. KYC verification happens after — you can start taking jobs once approved.
              </Text>
            </View>

            {/* Personal details */}
            <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 20 }}>
              <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Personal Details</Text>
              <View style={{ gap: 14 }}>
                <View style={inputBox}>
                  <Text style={{ fontSize: 17 }}>👤</Text>
                  <TextInput value={name} onChangeText={setName} placeholder="Full name" placeholderTextColor={C.placeholder} style={inputText} />
                </View>
                <View style={inputBox}>
                  <Text style={{ fontSize: 17 }}>✉️</Text>
                  <TextInput value={email} onChangeText={setEmail} placeholder="Email address" placeholderTextColor={C.placeholder} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" style={inputText} />
                </View>
                <View style={inputBox}>
                  <Text style={{ fontSize: 17 }}>📱</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingRight: 10, borderRightWidth: 1, borderRightColor: C.line }}>
                    <Text style={{ color: C.ink, fontSize: 14, fontWeight: '700' }}>+91</Text>
                  </View>
                  <TextInput value={mobile} onChangeText={(v) => setMobile(v.replace(/[^0-9]/g, '').slice(0, 10))} placeholder="Mobile number" placeholderTextColor={C.placeholder} keyboardType="number-pad" style={inputText} />
                </View>

                <View style={{ gap: 8 }}>
                  <View style={inputBox}>
                    <Text style={{ fontSize: 17 }}>🔒</Text>
                    <TextInput value={password} onChangeText={setPassword} placeholder="Create password" placeholderTextColor={C.placeholder} secureTextEntry={!showPw} style={inputText} />
                    <Pressable onPress={() => setShowPw((v) => !v)} hitSlop={10}>
                      <Text style={{ color: C.muted, fontSize: 13, fontWeight: '700' }}>{showPw ? 'HIDE' : 'SHOW'}</Text>
                    </Pressable>
                  </View>
                  {password.length > 0 && (
                    <View style={{ gap: 6 }}>
                      <View style={{ flexDirection: 'row', gap: 4 }}>
                        {[0, 1, 2, 3].map((i) => (
                          <View key={i} style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: i < score ? C.indigo : C.chip }} />
                        ))}
                      </View>
                      <Text style={{ color: score >= 3 ? C.green : C.amber, fontSize: 12, fontWeight: '600', textAlign: 'right' }}>
                        {['Weak', 'Weak', 'Fair', 'Good', 'Strong'][score]}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            </View>

            {/* KYC notice */}
            <View style={{ flexDirection: 'row', gap: 12, padding: 14, borderRadius: 16, borderLeftWidth: 3, borderLeftColor: C.amber, backgroundColor: C.chip }}>
              <Text style={{ fontSize: 18 }}>⚠️</Text>
              <Text style={{ flex: 1, color: C.muted, fontSize: 13, lineHeight: 19 }}>
                After signup, upload Aadhaar, PAN, and bank details for KYC verification. Jobs unlock once approved.
              </Text>
            </View>

            {/* Actions */}
            <View style={{ gap: 20 }}>
              {login.isError ? <Text style={{ color: C.danger, fontSize: 13 }}>Could not create account. Try again.</Text> : null}
              <Pressable onPress={submit} disabled={!valid || login.isPending} style={{ height: 56, borderRadius: 16, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center', opacity: !valid || login.isPending ? 0.4 : 1 }}>
                <Text style={{ color: C.white, fontSize: 17, fontWeight: '800' }}>{login.isPending ? 'Creating…' : 'Create Engineer Account'}</Text>
              </Pressable>
              <Pressable onPress={() => navigation.goBack()} hitSlop={6}>
                <Text style={{ color: C.indigo, fontSize: 14, fontWeight: '600', textAlign: 'center' }}>Already have an account? Sign in</Text>
              </Pressable>
            </View>
          </ScrollView>
      </SafeAreaView>
    </View>
  );
}
