import React, { useState } from 'react';
import {
  Image,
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
import { LOGO_DARK, LOGO_LIGHT } from './logoData';

export function LoginScreen({ navigation }: AuthScreenProps<'Login'>) {
  const C = useUI();
  const login = useLogin();
  const [email, setEmail] = useState('ops@acme.example');
  const [password, setPassword] = useState('Servora@123');
  const [showPw, setShowPw] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [pwFocused, setPwFocused] = useState(false);

  const submit = () => login.mutate({ email: email.trim(), password });

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      {/* Decorative orbs */}
      <View
        style={{
          position: 'absolute', top: -80, right: -60,
          width: 260, height: 260, borderRadius: 130,
          backgroundColor: C.dark ? 'rgba(168,85,247,0.12)' : 'rgba(168,85,247,0.08)',
        }}
      />
      <View
        style={{
          position: 'absolute', top: 120, left: -80,
          width: 200, height: 200, borderRadius: 100,
          backgroundColor: C.dark ? 'rgba(34,211,238,0.07)' : 'rgba(34,211,238,0.06)',
        }}
      />
      <View
        style={{
          position: 'absolute', bottom: 120, right: -40,
          width: 160, height: 160, borderRadius: 80,
          backgroundColor: C.dark ? 'rgba(168,85,247,0.08)' : 'rgba(168,85,247,0.05)',
        }}
      />

      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Hero */}
            <View style={{ height: 280, alignItems: 'center', justifyContent: 'center', gap: 16 }}>
              {/* Logo pill */}
              <View
                style={{
                  borderRadius: 24,
                  borderWidth: 1,
                  borderColor: C.dark ? 'rgba(168,85,247,0.25)' : 'rgba(168,85,247,0.2)',
                  backgroundColor: C.dark ? 'rgba(28,28,56,0.8)' : 'rgba(237,233,254,0.9)',
                  paddingHorizontal: 20,
                  paddingVertical: 10,
                }}
              >
                <Image
                  source={{ uri: C.dark ? LOGO_DARK : LOGO_LIGHT }}
                  style={{ width: 200, height: 90 }}
                  resizeMode="contain"
                />
              </View>

              {/* Tagline */}
              <View style={{ alignItems: 'center', gap: 4 }}>
                <Text style={{ color: C.cyan, fontSize: 12, fontWeight: '700', letterSpacing: 2, textTransform: 'uppercase' }}>
                  On-Demand IT Services
                </Text>
                <Text style={{ color: C.muted, fontSize: 13, textAlign: 'center' }}>
                  Expert engineers at your doorstep
                </Text>
              </View>
            </View>

            {/* Form card */}
            <View
              style={{
                flex: 1,
                backgroundColor: C.dark ? 'rgba(19,19,42,0.95)' : 'rgba(255,255,255,0.95)',
                borderTopLeftRadius: 32,
                borderTopRightRadius: 32,
                borderTopWidth: 1,
                borderLeftWidth: 1,
                borderRightWidth: 1,
                borderColor: C.dark ? 'rgba(168,85,247,0.15)' : 'rgba(168,85,247,0.12)',
                paddingTop: 32,
                paddingBottom: 36,
                paddingHorizontal: 24,
              }}
            >
              {/* Header */}
              <View style={{ gap: 6, marginBottom: 28 }}>
                <Text style={{ color: C.ink, fontSize: 28, fontWeight: '800', letterSpacing: -0.5 }}>
                  Welcome back
                </Text>
                <Text style={{ color: C.muted, fontSize: 14 }}>
                  Sign in to continue to Servora
                </Text>
              </View>

              <View style={{ gap: 14 }}>
                {/* Email field */}
                <View>
                  <Text style={{ color: C.muted, fontSize: 12, fontWeight: '600', letterSpacing: 0.5, marginBottom: 8, textTransform: 'uppercase' }}>
                    Email
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 12,
                      height: 54,
                      paddingHorizontal: 16,
                      borderRadius: 14,
                      borderWidth: emailFocused ? 1.5 : 1,
                      borderColor: emailFocused ? C.cyan : C.border,
                      backgroundColor: C.field,
                    }}
                  >
                    <Text style={{ fontSize: 16, opacity: 0.8 }}>✉️</Text>
                    <TextInput
                      value={email}
                      onChangeText={setEmail}
                      placeholder="your@email.com"
                      placeholderTextColor={C.placeholder}
                      autoCapitalize="none"
                      autoCorrect={false}
                      keyboardType="email-address"
                      onFocus={() => setEmailFocused(true)}
                      onBlur={() => setEmailFocused(false)}
                      style={{ flex: 1, color: C.ink, fontSize: 15, padding: 0 }}
                    />
                  </View>
                </View>

                {/* Password field */}
                <View>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <Text style={{ color: C.muted, fontSize: 12, fontWeight: '600', letterSpacing: 0.5, textTransform: 'uppercase' }}>
                      Password
                    </Text>
                    <Pressable hitSlop={8}>
                      <Text style={{ color: C.cyan, fontSize: 12, fontWeight: '700' }}>Forgot?</Text>
                    </Pressable>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 12,
                      height: 54,
                      paddingHorizontal: 16,
                      borderRadius: 14,
                      borderWidth: pwFocused ? 1.5 : 1,
                      borderColor: pwFocused ? C.cyan : C.border,
                      backgroundColor: C.field,
                    }}
                  >
                    <Text style={{ fontSize: 16, opacity: 0.8 }}>🔒</Text>
                    <TextInput
                      value={password}
                      onChangeText={setPassword}
                      placeholder="••••••••"
                      placeholderTextColor={C.placeholder}
                      secureTextEntry={!showPw}
                      onFocus={() => setPwFocused(true)}
                      onBlur={() => setPwFocused(false)}
                      onSubmitEditing={submit}
                      returnKeyType="go"
                      style={{ flex: 1, color: C.ink, fontSize: 15, padding: 0 }}
                    />
                    <Pressable onPress={() => setShowPw((v) => !v)} hitSlop={10}>
                      <Text style={{ fontSize: 12, color: C.cyan, fontWeight: '700', letterSpacing: 0.5 }}>
                        {showPw ? 'HIDE' : 'SHOW'}
                      </Text>
                    </Pressable>
                  </View>
                </View>

                {/* Error */}
                {login.isError ? (
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 8,
                      backgroundColor: 'rgba(239,68,68,0.1)',
                      borderRadius: 10,
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                      borderWidth: 1,
                      borderColor: 'rgba(239,68,68,0.2)',
                    }}
                  >
                    <Text style={{ fontSize: 14 }}>⚠️</Text>
                    <Text style={{ color: C.danger, fontSize: 13, flex: 1 }}>
                      Incorrect email or password. Please try again.
                    </Text>
                  </View>
                ) : null}

                {/* Sign in button */}
                <Pressable
                  onPress={submit}
                  disabled={login.isPending}
                  style={{
                    marginTop: 6,
                    height: 56,
                    borderRadius: 16,
                    backgroundColor: C.cyan,
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: login.isPending ? 0.7 : 1,
                    shadowColor: C.cyan,
                    shadowOpacity: C.dark ? 0.35 : 0.2,
                    shadowRadius: 16,
                    shadowOffset: { width: 0, height: 6 },
                    elevation: 6,
                  }}
                >
                  <Text style={{ color: '#0d0d1a', fontSize: 16, fontWeight: '800', letterSpacing: 0.3 }}>
                    {login.isPending ? 'Signing in…' : 'Sign in'}
                  </Text>
                </Pressable>

                {/* Divider */}
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 4 }}>
                  <View style={{ flex: 1, height: 1, backgroundColor: C.line }} />
                  <Text style={{ color: C.placeholder, fontSize: 13 }}>or</Text>
                  <View style={{ flex: 1, height: 1, backgroundColor: C.line }} />
                </View>
              </View>

              {/* Footer */}
              <View style={{ alignItems: 'center', gap: 14, marginTop: 8 }}>
                <Pressable onPress={() => navigation.navigate('Register')} hitSlop={8}>
                  <Text style={{ color: C.muted, fontSize: 14 }}>
                    Don't have an account?{' '}
                    <Text style={{ color: C.purple, fontWeight: '800' }}>Create one</Text>
                  </Text>
                </Pressable>
                <Text style={{ color: C.placeholder, fontSize: 11, textAlign: 'center', lineHeight: 17 }}>
                  By signing in you agree to our{'\n'}
                  <Text style={{ color: C.cyan }}>Terms of Service</Text>
                  {' '}and{' '}
                  <Text style={{ color: C.cyan }}>Privacy Policy</Text>
                </Text>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
