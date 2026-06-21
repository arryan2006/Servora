import React, { useRef, useState } from 'react';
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

// Figma reg-step palette (nodes 86:5 / 86:64 / 87:5) — local to this screen.
const C = {
  bg: '#0a0f1e',
  indigo: '#6366f1',
  purple: '#8b5cf6',
  white: '#ffffff',
  ink: '#f9fafb',
  muted: '#9ba3af',
  placeholder: '#4b5563',
  border: 'rgba(249,250,251,0.12)',
  borderSoft: 'rgba(99,102,241,0.12)',
  amber: '#f59e0b',
  green: '#10b981',
  cyan: '#06b6d4',
  seg: 'rgba(249,250,251,0.08)',
  danger: '#ef4444',
};

const GSTIN_RE = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

type Step = 1 | 2 | 3;

export function RegisterScreen({ navigation }: AuthScreenProps<'Register'>) {
  const login = useLogin();

  const [step, setStep] = useState<Step>(1);
  const [accountType, setAccountType] = useState<'business' | 'individual'>('business');

  // Step 1
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [gstin, setGstin] = useState('');

  // Step 2
  const [emailOtp, setEmailOtp] = useState('');
  const [mobileOtp, setMobileOtp] = useState('');

  // Step 3
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [agree, setAgree] = useState(false);

  const gstValid = gstin.length === 0 || GSTIN_RE.test(gstin.toUpperCase());
  const step1Ok = company.trim().length > 1 && email.includes('@') && mobile.length === 10 && gstValid;
  const pwScore = scorePassword(password);
  const step3Ok = password.length >= 8 && pwScore >= 3 && confirm === password && agree;

  const back = () => (step > 1 ? setStep((step - 1) as Step) : navigation.goBack());

  const submit = () => login.mutate({ email: email.trim(), password });

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          {/* App bar */}
          <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 }}>
            <Pressable onPress={back} hitSlop={10} style={{ width: 40, height: 40, justifyContent: 'center' }}>
              <Text style={{ color: C.white, fontSize: 26 }}>‹</Text>
            </Pressable>
            <Text style={{ color: C.white, fontSize: 20, fontWeight: '800' }}>
              {step === 1 ? 'Create Account' : step === 2 ? 'Verify Details' : 'Security Setup'}
            </Text>
            <View style={{ width: 40 }} />
          </View>

          {/* Step indicator */}
          <View style={{ gap: 12, paddingTop: 8 }}>
            <View style={{ flexDirection: 'row', gap: 4, height: 5, paddingHorizontal: 24 }}>
              {[1, 2, 3].map((s) => (
                <View key={s} style={{ flex: 1, height: 5, borderRadius: 100, backgroundColor: s <= step ? C.indigo : C.seg }} />
              ))}
            </View>
            <View style={{ flexDirection: 'row', paddingHorizontal: 24 }}>
              <Text style={[stepLabel, { flex: 1, textAlign: 'left' }, labelColor(1, step)]}>{step > 1 ? '1 ✓ Info' : '1 Info'}</Text>
              <Text style={[stepLabel, { flex: 1, textAlign: 'center' }, labelColor(2, step)]}>{step > 2 ? '2 ✓ Verify' : '2 Verify'}</Text>
              <Text style={[stepLabel, { flex: 1, textAlign: 'right' }, labelColor(3, step)]}>3 Security</Text>
            </View>
          </View>

          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, gap: 16 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            {step === 1 && (
              <>
                {/* Account type toggle */}
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <Toggle label="Business" active={accountType === 'business'} onPress={() => setAccountType('business')} />
                  <Toggle label="Individual / Org" active={accountType === 'individual'} onPress={() => setAccountType('individual')} />
                </View>

                <View style={{ gap: 12, paddingTop: 8 }}>
                  <Field icon="🏢" placeholder={accountType === 'business' ? 'Company Name *' : 'Full Name *'} value={company} onChangeText={setCompany} />
                  <Field icon="✉️" placeholder="Work Email *" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

                  {/* Mobile */}
                  <View style={{ gap: 8 }}>
                    <View style={[inputBox, { borderColor: C.indigo, borderWidth: 2 }]}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingRight: 12, borderRightWidth: 1, borderRightColor: C.seg }}>
                        <Text style={{ fontSize: 16 }}>🇮🇳</Text>
                        <Text style={{ color: C.ink, fontSize: 14, fontWeight: '600' }}>+91</Text>
                      </View>
                      <Text style={{ fontSize: 16 }}>📱</Text>
                      <TextInput
                        value={mobile}
                        onChangeText={(v) => setMobile(v.replace(/[^0-9]/g, '').slice(0, 10))}
                        placeholder="10-digit mobile number *"
                        placeholderTextColor={C.placeholder}
                        keyboardType="number-pad"
                        style={{ flex: 1, color: C.white, fontSize: 15, padding: 0 }}
                      />
                    </View>
                    <Text style={{ color: C.amber, fontSize: 11 }}>★ Mobile number is mandatory for all accounts</Text>
                  </View>

                  <View style={{ gap: 4 }}>
                    <Field icon="🪪" placeholder="GSTIN (optional for GST invoicing)" value={gstin} onChangeText={(v) => setGstin(v.toUpperCase())} autoCapitalize="characters" />
                    {!gstValid ? <Text style={{ color: C.danger, fontSize: 12 }}>Invalid GSTIN format</Text> : null}
                  </View>
                </View>

                {/* Info note */}
                <View style={{ flexDirection: 'row', gap: 12, padding: 14, borderRadius: 14, borderLeftWidth: 3, borderLeftColor: C.indigo, backgroundColor: 'rgba(99,102,241,0.06)' }}>
                  <Text style={{ fontSize: 15 }}>ℹ️</Text>
                  <Text style={{ flex: 1, color: C.muted, fontSize: 13 }}>Both email and mobile OTPs will be sent. Verify both to continue.</Text>
                </View>

                <Cta label="Send OTPs & Continue  →" disabled={!step1Ok} onPress={() => setStep(2)} />
                <Pressable onPress={() => navigation.goBack()} hitSlop={6}>
                  <Text style={{ color: C.muted, fontSize: 13, textAlign: 'center' }}>
                    Already have an account? <Text style={{ fontWeight: '800', color: C.white }}>Sign in</Text>
                  </Text>
                </Pressable>
              </>
            )}

            {step === 2 && (
              <>
                <VerifyCard
                  icon="✉️"
                  title="Email Verification"
                  badge={emailOtp.length === 6 ? 'VERIFIED ✓' : 'PENDING'}
                  badgeOk={emailOtp.length === 6}
                  subtitle={`Code sent to ${email || 'your email'}`}
                  value={emailOtp}
                  onChange={setEmailOtp}
                />
                <VerifyCard
                  icon="📱"
                  title="Mobile Verification"
                  badge={mobileOtp.length === 6 ? 'VERIFIED ✓' : 'PENDING'}
                  badgeOk={mobileOtp.length === 6}
                  subtitle={`+91 ${mobile || '—'}`}
                  value={mobileOtp}
                  onChange={setMobileOtp}
                />
                <View style={{ flexDirection: 'row', gap: 10, padding: 12, borderRadius: 12, backgroundColor: 'rgba(99,102,241,0.06)' }}>
                  <Text style={{ fontSize: 14 }}>🔒</Text>
                  <Text style={{ flex: 1, color: C.muted, fontSize: 12 }}>OTPs expire in 10 minutes. Do not share with anyone.</Text>
                </View>
                <Cta label="Continue to Security  →" disabled={emailOtp.length < 6 || mobileOtp.length < 6} onPress={() => setStep(3)} />
              </>
            )}

            {step === 3 && (
              <>
                {/* Header card */}
                <View style={{ gap: 12, padding: 20, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(99,102,241,0.1)' }}>
                  <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(99,102,241,0.12)', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontSize: 22 }}>🛡️</Text>
                  </View>
                  <View style={{ gap: 4 }}>
                    <Text style={{ color: C.muted, fontSize: 12 }}>Step 3 of 3</Text>
                    <Text style={{ color: C.white, fontSize: 22, fontWeight: '800' }}>Secure Your Account</Text>
                    <Text style={{ color: C.muted, fontSize: 14 }}>Create a strong password to complete registration.</Text>
                  </View>
                </View>

                {/* Password */}
                <View style={{ gap: 8 }}>
                  <View style={[inputBox, { borderColor: C.indigo, borderWidth: 2 }]}>
                    <Text style={{ fontSize: 16 }}>🔒</Text>
                    <TextInput value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor={C.placeholder} secureTextEntry={!showPw} style={{ flex: 1, color: C.ink, fontSize: 15, padding: 0 }} />
                    <Pressable onPress={() => setShowPw((v) => !v)} hitSlop={10}>
                      <Text style={{ color: C.muted, fontSize: 13, fontWeight: '700' }}>{showPw ? 'HIDE' : 'SHOW'}</Text>
                    </Pressable>
                  </View>
                  {password.length > 0 && (
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                      <View style={{ flexDirection: 'row', gap: 4 }}>
                        {[0, 1, 2, 3].map((i) => (
                          <View key={i} style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: i < pwScore ? C.indigo : C.seg }} />
                        ))}
                      </View>
                      <Text style={{ color: pwScore >= 3 ? C.green : C.amber, fontSize: 12 }}>{['Weak', 'Weak', 'Fair', 'Good', 'Strong'][pwScore]}</Text>
                    </View>
                  )}
                  <Text style={{ color: C.muted, fontSize: 12 }}>8+ characters, 1 number, 1 special character</Text>
                </View>

                {/* Confirm */}
                <View style={{ gap: 8 }}>
                  <View style={[inputBox, { borderColor: 'rgba(99,102,241,0.2)' }]}>
                    <Text style={{ fontSize: 16 }}>🔒</Text>
                    <TextInput value={confirm} onChangeText={setConfirm} placeholder="Confirm password" placeholderTextColor={C.placeholder} secureTextEntry={!showPw} style={{ flex: 1, color: C.ink, fontSize: 15, padding: 0 }} />
                    {confirm.length > 0 && confirm === password ? <Text style={{ color: C.green, fontSize: 16 }}>✓</Text> : null}
                  </View>
                  {confirm.length > 0 ? (
                    <Text style={{ color: confirm === password ? C.green : C.danger, fontSize: 12 }}>
                      {confirm === password ? 'Passwords match ✓' : 'Passwords do not match'}
                    </Text>
                  ) : null}
                </View>

                {/* GSTIN (optional, carried from step 1) */}
                <View style={[inputBox, { borderColor: 'rgba(99,102,241,0.2)' }]}>
                  <Text style={{ fontSize: 16 }}>🪪</Text>
                  <TextInput value={gstin} onChangeText={(v) => setGstin(v.toUpperCase())} placeholder="GSTIN Number (optional)" placeholderTextColor={C.placeholder} autoCapitalize="characters" style={{ flex: 1, color: C.ink, fontSize: 15, padding: 0 }} />
                </View>

                {/* Terms */}
                <Pressable onPress={() => setAgree((v) => !v)} style={{ flexDirection: 'row', gap: 12, paddingTop: 8 }}>
                  <View style={{ width: 20, height: 20, borderRadius: 4, backgroundColor: agree ? C.indigo : 'transparent', borderWidth: agree ? 0 : 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center' }}>
                    {agree ? <Text style={{ color: C.white, fontSize: 12, fontWeight: '800' }}>✓</Text> : null}
                  </View>
                  <Text style={{ flex: 1, color: C.muted, fontSize: 13 }}>
                    I agree to the <Text style={{ textDecorationLine: 'underline' }}>Terms of Service</Text> and <Text style={{ textDecorationLine: 'underline' }}>Privacy Policy</Text>
                  </Text>
                </Pressable>

                {login.isError ? <Text style={{ color: C.danger, fontSize: 13 }}>Could not create account. Try again.</Text> : null}

                <Cta label={login.isPending ? 'Creating…' : 'Create Account  ✦'} disabled={!step3Ok || login.isPending} onPress={submit} />
                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 13 }}>🔒</Text>
                  <Text style={{ color: C.muted, fontSize: 12 }}>All data is encrypted and stored securely.</Text>
                </View>
              </>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

/* ---- small building blocks ---- */

function Toggle({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flex: 1,
        height: 44,
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: active ? C.indigo : 'transparent',
        borderWidth: active ? 0 : 1,
        borderColor: C.border,
      }}
    >
      <Text style={{ color: active ? C.white : C.muted, fontSize: 14, fontWeight: active ? '700' : '400' }}>{label}</Text>
    </Pressable>
  );
}

function Field({
  icon,
  ...props
}: { icon: string } & React.ComponentProps<typeof TextInput>) {
  return (
    <View style={inputBox}>
      <Text style={{ fontSize: 16 }}>{icon}</Text>
      <TextInput placeholderTextColor={C.placeholder} style={{ flex: 1, color: C.white, fontSize: 15, padding: 0 }} {...props} />
    </View>
  );
}

function Cta({ label, disabled, onPress }: { label: string; disabled?: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={{ height: 56, borderRadius: 999, alignItems: 'center', justifyContent: 'center', backgroundColor: C.indigo, opacity: disabled ? 0.4 : 1 }}
    >
      <Text style={{ color: C.white, fontSize: 17, fontWeight: '800' }}>{label}</Text>
    </Pressable>
  );
}

function VerifyCard({
  icon, title, badge, badgeOk, subtitle, value, onChange,
}: {
  icon: string; title: string; badge: string; badgeOk: boolean; subtitle: string; value: string; onChange: (v: string) => void;
}) {
  return (
    <View style={{ gap: 14, padding: 18, borderRadius: 20, borderWidth: 1, borderColor: C.borderSoft }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Text style={{ fontSize: 18 }}>{icon}</Text>
        <Text style={{ flex: 1, color: C.white, fontSize: 16, fontWeight: '800' }}>{title}</Text>
        <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 26, backgroundColor: badgeOk ? 'rgba(16,185,129,0.15)' : C.amber }}>
          <Text style={{ color: badgeOk ? C.green : C.bg, fontSize: 11, fontWeight: '800' }}>{badge}</Text>
        </View>
      </View>
      <Text style={{ color: C.muted, fontSize: 13 }}>{subtitle}</Text>
      <OtpRow value={value} onChange={onChange} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ color: C.muted, fontSize: 12 }}>Resend OTP</Text>
        <Text style={{ color: C.cyan, fontSize: 12, fontWeight: '700' }}>Resend</Text>
      </View>
    </View>
  );
}

function OtpRow({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const ref = useRef<TextInput>(null);
  const digits = value.padEnd(6, ' ').slice(0, 6).split('');
  return (
    <Pressable onPress={() => ref.current?.focus()} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      {digits.map((d, i) => {
        const active = i === value.length;
        return (
          <View
            key={i}
            style={{
              width: 42, height: 52, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
              borderWidth: active ? 2 : 1, borderColor: active ? C.indigo : C.borderSoft,
            }}
          >
            <Text style={{ color: C.white, fontSize: 22, fontWeight: '800' }}>{d.trim()}</Text>
          </View>
        );
      })}
      <TextInput
        ref={ref}
        value={value}
        onChangeText={(v) => onChange(v.replace(/[^0-9]/g, '').slice(0, 6))}
        keyboardType="number-pad"
        maxLength={6}
        style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }}
        autoFocus={false}
      />
    </Pressable>
  );
}

function scorePassword(pw: string): number {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  return s; // 0..4
}

const inputBox = {
  flexDirection: 'row' as const,
  alignItems: 'center' as const,
  gap: 12,
  height: 56,
  paddingHorizontal: 16,
  borderRadius: 16,
  borderWidth: 1,
  borderColor: C.border,
  backgroundColor: C.bg,
};

const stepLabel = { fontSize: 13 };

function labelColor(seg: number, step: number) {
  if (seg === step) return { color: C.indigo, fontWeight: '700' as const };
  if (seg < step) return { color: C.purple };
  return { color: C.placeholder };
}
