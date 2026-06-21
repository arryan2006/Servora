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
  const styles = {
    input: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      gap: 12,
      height: 56,
      paddingHorizontal: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: C.border,
      backgroundColor: C.bg,
    },
    inputText: { flex: 1, color: C.ink, fontSize: 15, padding: 0 },
  };
  const [email, setEmail] = useState('ops@acme.example');
  const [password, setPassword] = useState('Servora@123');
  const [showPw, setShowPw] = useState(false);

  const submit = () => login.mutate({ email: email.trim(), password });

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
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
            <View style={{ height: 260, alignItems: 'center', justifyContent: 'center', gap: 14 }}>
              <View style={{ backgroundColor: C.dark ? '#1c2026' : '#dfe3e6', borderRadius: 22, paddingHorizontal: 18, paddingVertical: 6 }}>
                <Image
                  source={{ uri: C.dark ? LOGO_DARK : LOGO_LIGHT }}
                  style={{ width: 230, height: 102 }}
                  resizeMode="contain"
                />
              </View>
              <Text style={{ color: C.muted, fontSize: 14, textAlign: 'center', width: 240 }}>
                On-demand IT engineers for your business
              </Text>
            </View>

            {/* Form card */}
            <View
              style={{
                flex: 1,
                backgroundColor: C.bg,
                borderTopLeftRadius: 28,
                borderTopRightRadius: 28,
                paddingTop: 24,
                paddingBottom: 32,
                paddingHorizontal: 24,
                justifyContent: 'space-between',
              }}
            >
              <View style={{ gap: 28 }}>
                <View style={{ gap: 4 }}>
                  <Text style={{ color: C.white, fontSize: 26, fontWeight: '800' }}>Welcome back</Text>
                  <Text style={{ color: C.muted, fontSize: 14 }}>Sign in to continue</Text>
                </View>

                <View style={{ gap: 16 }}>
                  {/* Email */}
                  <View style={styles.input}>
                    <Text style={{ fontSize: 17 }}>✉️</Text>
                    <TextInput
                      value={email}
                      onChangeText={setEmail}
                      placeholder="Business email"
                      placeholderTextColor={C.placeholder}
                      autoCapitalize="none"
                      autoCorrect={false}
                      keyboardType="email-address"
                      style={styles.inputText}
                    />
                  </View>

                  {/* Password */}
                  <View style={styles.input}>
                    <Text style={{ fontSize: 17 }}>🔒</Text>
                    <TextInput
                      value={password}
                      onChangeText={setPassword}
                      placeholder="Password"
                      placeholderTextColor={C.placeholder}
                      secureTextEntry={!showPw}
                      style={styles.inputText}
                      onSubmitEditing={submit}
                      returnKeyType="go"
                    />
                    <Pressable onPress={() => setShowPw((v) => !v)} hitSlop={10}>
                      <Text style={{ fontSize: 13, color: C.muted, fontWeight: '700' }}>
                        {showPw ? 'HIDE' : 'SHOW'}
                      </Text>
                    </Pressable>
                  </View>

                  <Pressable style={{ alignSelf: 'flex-end' }} hitSlop={8}>
                    <Text style={{ color: C.muted, fontSize: 13 }}>Forgot password?</Text>
                  </Pressable>
                </View>

                {login.isError ? (
                  <Text style={{ color: C.danger, fontSize: 13 }}>
                    Sign in failed. Check your details.
                  </Text>
                ) : null}

                {/* Sign in */}
                <Pressable
                  onPress={submit}
                  disabled={login.isPending}
                  style={{
                    height: 56,
                    borderRadius: 28,
                    backgroundColor: C.indigo,
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: login.isPending ? 0.7 : 1,
                  }}
                >
                  <Text style={{ color: C.white, fontSize: 17, fontWeight: '800' }}>
                    {login.isPending ? 'Signing in…' : 'Sign in'}
                  </Text>
                </Pressable>

                {/* Divider */}
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={{ flex: 1, height: 1, backgroundColor: C.line }} />
                  <Text style={{ color: C.placeholder, fontSize: 14 }}>or</Text>
                  <View style={{ flex: 1, height: 1, backgroundColor: C.line }} />
                </View>
              </View>

              {/* Footer */}
              <View style={{ gap: 16, alignItems: 'center' }}>
                <Pressable onPress={() => navigation.navigate('Register')} hitSlop={8}>
                  <Text style={{ color: C.muted, fontSize: 14 }}>
                    Don't have an account?{' '}
                    <Text style={{ color: C.white, fontWeight: '800' }}>Register now</Text>
                  </Text>
                </Pressable>
                <Text style={{ color: C.muted, fontSize: 11, textAlign: 'center' }}>
                  By signing in you agree to Terms & Privacy
                </Text>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

