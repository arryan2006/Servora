import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AuthScreenProps } from '../navigation/types';
import { useLogin } from '../features/auth';
import { useUI } from '../theme/ui';

export function LoginScreen({ navigation }: AuthScreenProps<'Login'>) {
  const C = useUI();
  const login = useLogin();
  const [email, setEmail] = useState('rohit@eng.example');
  const [password, setPassword] = useState('Servora@123');
  const [showPw, setShowPw] = useState(false);

  const submit = () => login.mutate({ email: email.trim(), password });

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

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            {/* Hero */}
            <View style={{ height: 280, alignItems: 'center', justifyContent: 'center', gap: 16, paddingHorizontal: 24 }}>
              <View style={{ width: 60, height: 60, borderRadius: 14, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: C.white, fontSize: 24, fontWeight: '800' }}>SP</Text>
              </View>
              <View style={{ alignItems: 'center', gap: 8 }}>
                <Text style={{ color: C.ink, fontSize: 34, fontWeight: '800' }}>Servora Partner</Text>
                <Text style={{ color: C.muted, fontSize: 14 }}>Your engineering career, powered up</Text>
              </View>
              <View style={{ backgroundColor: C.chip, borderWidth: 1, borderColor: C.dark ? 'rgba(255,255,255,0.06)' : C.border, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 99 }}>
                <Text style={{ color: C.ink, fontSize: 12, fontWeight: '600' }}>⚡ For verified IT engineers</Text>
              </View>
            </View>

            {/* Form card */}
            <View style={{ flex: 1, backgroundColor: C.card, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, gap: 28 }}>
              <View style={{ gap: 4 }}>
                <Text style={{ color: C.ink, fontSize: 26, fontWeight: '800' }}>Welcome back</Text>
                <Text style={{ color: C.muted, fontSize: 14 }}>Sign in to your partner account</Text>
              </View>

              <View style={{ gap: 14 }}>
                <View style={inputBox}>
                  <Text style={{ fontSize: 17 }}>✉️</Text>
                  <TextInput value={email} onChangeText={setEmail} placeholder="Email address" placeholderTextColor={C.placeholder} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" style={{ flex: 1, color: C.ink, fontSize: 14, padding: 0 }} />
                </View>
                <View style={inputBox}>
                  <Text style={{ fontSize: 17 }}>🔒</Text>
                  <TextInput value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor={C.placeholder} secureTextEntry={!showPw} onSubmitEditing={submit} returnKeyType="go" style={{ flex: 1, color: C.ink, fontSize: 14, padding: 0 }} />
                  <Pressable onPress={() => setShowPw((v) => !v)} hitSlop={10}>
                    <Text style={{ color: C.muted, fontSize: 13, fontWeight: '700' }}>{showPw ? 'HIDE' : 'SHOW'}</Text>
                  </Pressable>
                </View>
                <Pressable hitSlop={8} style={{ alignSelf: 'flex-end' }}>
                  <Text style={{ color: C.indigo, fontSize: 14, fontWeight: '600' }}>Forgot password?</Text>
                </Pressable>
              </View>

              <View style={{ gap: 24 }}>
                {login.isError ? <Text style={{ color: C.danger, fontSize: 13 }}>Sign in failed. Check your details.</Text> : null}
                <Pressable onPress={submit} disabled={login.isPending} style={{ height: 56, borderRadius: 16, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center', opacity: login.isPending ? 0.7 : 1 }}>
                  <Text style={{ color: C.white, fontSize: 17, fontWeight: '800' }}>{login.isPending ? 'Signing in…' : 'Sign in'}</Text>
                </Pressable>

                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={{ flex: 1, height: 1, backgroundColor: C.line }} />
                  <Text style={{ color: C.placeholder, fontSize: 14 }}>or</Text>
                  <View style={{ flex: 1, height: 1, backgroundColor: C.line }} />
                </View>

                <Pressable hitSlop={6} onPress={() => navigation.navigate('Register')} style={{ flexDirection: 'row', justifyContent: 'center', gap: 4 }}>
                  <Text style={{ color: C.muted, fontSize: 14 }}>New engineer?</Text>
                  <Text style={{ color: C.indigo, fontSize: 14, fontWeight: '800' }}>Create account →</Text>
                </Pressable>
              </View>

              <Text style={{ color: C.placeholder, fontSize: 11, textAlign: 'center', lineHeight: 16 }}>
                By signing in you agree to Servora Partner Terms and Conditions
              </Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
