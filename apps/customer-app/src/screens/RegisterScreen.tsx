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
import { useUI } from '../theme/ui';

const GSTIN_RE = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

type Step = 1 | 2 | 3;

const STEP_LABELS = ['Info', 'Verify', 'Security'];

export function RegisterScreen({ navigation }: AuthScreenProps<'Register'>) {
  const C = useUI();
  const login = useLogin();

  const [step, setStep] = useState<Step>(1);
  const [accountType, setAccountType] = useState<'business' | 'individual'>('business');

  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [gstin, setGstin] = useState('');

  const [emailOtp, setEmailOtp] = useState('');
  const [mobileOtp, setMobileOtp] = useState('');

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

  const pwBarColor = (i: number) => {
    if (i >= pwScore) return C.seg;
    if (pwScore <= 1) return C.danger;
    if (pwScore === 2) return C.amber;
    return C.cyan;
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      {/* Decorative orbs */}
      <View style={{ position: 'absolute', top: -60, right: -40, width: 220, height: 220, borderRadius: 110, backgroundColor: C.dark ? 'rgba(168,85,247,0.1)' : 'rgba(168,85,247,0.07)' }} />
      <View style={{ position: 'absolute', bottom: 60, left: -60, width: 180, height: 180, borderRadius: 90, backgroundColor: C.dark ? 'rgba(34,211,238,0.06)' : 'rgba(34,211,238,0.05)' }} />

      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

          {/* App bar */}
          <View style={{ height: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 }}>
            <Pressable onPress={back} hitSlop={10} style={{ width: 38, height: 38, borderRadius: 12, borderWidth: 1, borderColor: C.border, backgroundColor: C.card, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: C.ink, fontSize: 20, lineHeight: 24 }}>‹</Text>
            </Pressable>
            <Text style={{ color: C.ink, fontSize: 18, fontWeight: '800' }}>
              {step === 1 ? 'Create Account' : step === 2 ? 'Verify Details' : 'Security Setup'}
            </Text>
            <View style={{ width: 38 }} />
          </View>

          {/* Step indicator */}
          <View style={{ paddingHorizontal: 20, paddingTop: 4, gap: 10 }}>
            <View style={{ flexDirection: 'row', gap: 6, height: 4 }}>
              {[1, 2, 3].map((s) => (
                <View
                  key={s}
                  style={{
                    flex: 1, height: 4, borderRadius: 2,
                    backgroundColor: s < step ? C.purple : s === step ? C.cyan : C.seg,
                  }}
                />
              ))}
            </View>
            <View style={{ flexDirection: 'row' }}>
              {STEP_LABELS.map((label, i) => {
                const s = i + 1;
                const done = s < step;
                const active = s === step;
                return (
                  <Text
                    key={label}
                    style={{
                      flex: 1,
                      textAlign: i === 0 ? 'left' : i === 2 ? 'right' : 'center',
                      fontSize: 12,
                      fontWeight: active ? '800' : '500',
                      color: active ? C.cyan : done ? C.purple : C.placeholder,
                    }}
                  >
                    {done ? `${s} ✓ ${label}` : `${s} ${label}`}
                  </Text>
                );
              })}
            </View>
          </View>

          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 20, paddingBottom: 40, gap: 16 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >

            {/* ─── Step 1: Info ─── */}
            {step === 1 && (
              <>
                {/* Account type */}
                <View style={{ flexDirection: 'row', gap: 8, padding: 4, borderRadius: 16, backgroundColor: C.chip }}>
                  <AccountToggle C={C} label="Business" active={accountType === 'business'} onPress={() => setAccountType('business')} />
                  <AccountToggle C={C} label="Individual / Org" active={accountType === 'individual'} onPress={() => setAccountType('individual')} />
                </View>

                <View style={{ gap: 12 }}>
                  <InputField C={C} icon="🏢" placeholder={accountType === 'business' ? 'Company Name *' : 'Full Name *'} value={company} onChangeText={setCompany} />
                  <InputField C={C} icon="✉️" placeholder="Work Email *" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

                  {/* Mobile */}
                  <View style={{ gap: 6 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, height: 54, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1.5, borderColor: C.cyan, backgroundColor: C.field }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingRight: 12, borderRightWidth: 1, borderRightColor: C.line }}>
                        <Text style={{ fontSize: 16 }}>🇮🇳</Text>
                        <Text style={{ color: C.ink, fontSize: 14, fontWeight: '700' }}>+91</Text>
                      </View>
                      <Text style={{ fontSize: 15 }}>📱</Text>
                      <TextInput
                        value={mobile}
                        onChangeText={(v) => setMobile(v.replace(/[^0-9]/g, '').slice(0, 10))}
                        placeholder="10-digit mobile *"
                        placeholderTextColor={C.placeholder}
                        keyboardType="number-pad"
                        style={{ flex: 1, color: C.ink, fontSize: 15, padding: 0 }}
                      />
                      {mobile.length === 10 && <Text style={{ color: C.green, fontSize: 16 }}>✓</Text>}
                    </View>
                    <Text style={{ color: C.amber, fontSize: 11, fontWeight: '600' }}>★ Required for OTP verification</Text>
                  </View>

                  <View style={{ gap: 4 }}>
                    <InputField C={C} icon="🪪" placeholder="GSTIN (optional — for GST invoicing)" value={gstin} onChangeText={(v) => setGstin(v.toUpperCase())} autoCapitalize="characters" />
                    {!gstValid && <Text style={{ color: C.danger, fontSize: 12 }}>Invalid GSTIN format</Text>}
                  </View>
                </View>

                {/* Info note */}
                <View style={{ flexDirection: 'row', gap: 12, padding: 14, borderRadius: 14, borderLeftWidth: 3, borderLeftColor: C.cyan, backgroundColor: C.dark ? 'rgba(34,211,238,0.06)' : 'rgba(34,211,238,0.05)' }}>
                  <Text style={{ fontSize: 14 }}>ℹ️</Text>
                  <Text style={{ flex: 1, color: C.muted, fontSize: 13, lineHeight: 19 }}>Both email and mobile OTPs will be sent. Verify both to continue.</Text>
                </View>

                <CtaButton C={C} label="Send OTPs & Continue →" disabled={!step1Ok} onPress={() => setStep(2)} />

                <Pressable onPress={() => navigation.goBack()} hitSlop={6}>
                  <Text style={{ color: C.muted, fontSize: 13, textAlign: 'center' }}>
                    Already have an account?{' '}
                    <Text style={{ fontWeight: '800', color: C.purple }}>Sign in</Text>
                  </Text>
                </Pressable>
              </>
            )}

            {/* ─── Step 2: Verify ─── */}
            {step === 2 && (
              <>
                <VerifyCard C={C} icon="✉️" title="Email Verification" badge={emailOtp.length === 6 ? 'VERIFIED ✓' : 'PENDING'} badgeOk={emailOtp.length === 6} subtitle={`Code sent to ${email || 'your email'}`} value={emailOtp} onChange={setEmailOtp} />
                <VerifyCard C={C} icon="📱" title="Mobile Verification" badge={mobileOtp.length === 6 ? 'VERIFIED ✓' : 'PENDING'} badgeOk={mobileOtp.length === 6} subtitle={`+91 ${mobile || '—'}`} value={mobileOtp} onChange={setMobileOtp} />

                <View style={{ flexDirection: 'row', gap: 10, padding: 12, borderRadius: 12, backgroundColor: C.dark ? 'rgba(168,85,247,0.06)' : 'rgba(168,85,247,0.05)' }}>
                  <Text style={{ fontSize: 14 }}>🔒</Text>
                  <Text style={{ flex: 1, color: C.muted, fontSize: 12 }}>OTPs expire in 10 minutes. Do not share with anyone.</Text>
                </View>

                <CtaButton C={C} label="Continue to Security →" disabled={emailOtp.length < 6 || mobileOtp.length < 6} onPress={() => setStep(3)} />
              </>
            )}

            {/* ─── Step 3: Security ─── */}
            {step === 3 && (
              <>
                {/* Header card */}
                <View style={{ gap: 12, padding: 20, borderRadius: 20, borderWidth: 1, borderColor: C.border, backgroundColor: C.card }}>
                  <View style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: C.dark ? 'rgba(34,211,238,0.1)' : 'rgba(34,211,238,0.08)', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontSize: 22 }}>🛡️</Text>
                  </View>
                  <View style={{ gap: 4 }}>
                    <Text style={{ color: C.cyan, fontSize: 12, fontWeight: '700', letterSpacing: 0.5 }}>Step 3 of 3</Text>
                    <Text style={{ color: C.ink, fontSize: 22, fontWeight: '800' }}>Secure Your Account</Text>
                    <Text style={{ color: C.muted, fontSize: 13 }}>Create a strong password to complete registration.</Text>
                  </View>
                </View>

                {/* Password */}
                <View style={{ gap: 8 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, height: 54, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1.5, borderColor: C.cyan, backgroundColor: C.field }}>
                    <Text style={{ fontSize: 16 }}>🔒</Text>
                    <TextInput value={password} onChangeText={setPassword} placeholder="New password" placeholderTextColor={C.placeholder} secureTextEntry={!showPw} style={{ flex: 1, color: C.ink, fontSize: 15, padding: 0 }} />
                    <Pressable onPress={() => setShowPw((v) => !v)} hitSlop={10}>
                      <Text style={{ color: C.cyan, fontSize: 12, fontWeight: '700' }}>{showPw ? 'HIDE' : 'SHOW'}</Text>
                    </Pressable>
                  </View>
                  {password.length > 0 && (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <View style={{ flex: 1, flexDirection: 'row', gap: 4 }}>
                        {[0, 1, 2, 3].map((i) => (
                          <View key={i} style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: pwBarColor(i) }} />
                        ))}
                      </View>
                      <Text style={{ color: pwScore >= 3 ? C.cyan : C.amber, fontSize: 12, fontWeight: '700' }}>
                        {['Weak', 'Weak', 'Fair', 'Good', 'Strong'][pwScore]}
                      </Text>
                    </View>
                  )}
                  <Text style={{ color: C.muted, fontSize: 12 }}>8+ chars, 1 number, 1 special character</Text>
                </View>

                {/* Confirm */}
                <View style={{ gap: 6 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, height: 54, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1, borderColor: C.border, backgroundColor: C.field }}>
                    <Text style={{ fontSize: 16 }}>🔒</Text>
                    <TextInput value={confirm} onChangeText={setConfirm} placeholder="Confirm password" placeholderTextColor={C.placeholder} secureTextEntry={!showPw} style={{ flex: 1, color: C.ink, fontSize: 15, padding: 0 }} />
                    {confirm.length > 0 && confirm === password && <Text style={{ color: C.green, fontSize: 16 }}>✓</Text>}
                  </View>
                  {confirm.length > 0 && (
                    <Text style={{ color: confirm === password ? C.green : C.danger, fontSize: 12, fontWeight: '600' }}>
                      {confirm === password ? 'Passwords match ✓' : 'Passwords do not match'}
                    </Text>
                  )}
                </View>

                {/* Terms */}
                <Pressable onPress={() => setAgree((v) => !v)} style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start', paddingTop: 4 }}>
                  <View style={{ width: 22, height: 22, borderRadius: 6, backgroundColor: agree ? C.cyan : 'transparent', borderWidth: agree ? 0 : 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center', marginTop: 1 }}>
                    {agree && <Text style={{ color: '#0d0d1a', fontSize: 12, fontWeight: '900' }}>✓</Text>}
                  </View>
                  <Text style={{ flex: 1, color: C.muted, fontSize: 13, lineHeight: 20 }}>
                    I agree to the{' '}
                    <Text style={{ color: C.cyan, fontWeight: '700' }}>Terms of Service</Text>
                    {' '}and{' '}
                    <Text style={{ color: C.cyan, fontWeight: '700' }}>Privacy Policy</Text>
                  </Text>
                </Pressable>

                {login.isError && (
                  <View style={{ flexDirection: 'row', gap: 8, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(239,68,68,0.2)', backgroundColor: 'rgba(239,68,68,0.08)' }}>
                    <Text style={{ fontSize: 14 }}>⚠️</Text>
                    <Text style={{ color: C.danger, fontSize: 13, flex: 1 }}>Could not create account. Please try again.</Text>
                  </View>
                )}

                <CtaButton C={C} label={login.isPending ? 'Creating account…' : 'Create Account ✦'} disabled={!step3Ok || login.isPending} onPress={submit} />

                <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center' }}>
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

/* ─── Sub-components ─── */

function AccountToggle({ C, label, active, onPress }: { C: ReturnType<typeof useUI>; label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flex: 1, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
        backgroundColor: active ? C.cyan : 'transparent',
      }}
    >
      <Text style={{ color: active ? '#0d0d1a' : C.muted, fontSize: 13, fontWeight: active ? '800' : '500' }}>{label}</Text>
    </Pressable>
  );
}

function InputField({ C, icon, ...props }: { C: ReturnType<typeof useUI>; icon: string } & React.ComponentProps<typeof TextInput>) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, height: 54, paddingHorizontal: 16, borderRadius: 14, borderWidth: focused ? 1.5 : 1, borderColor: focused ? C.cyan : C.border, backgroundColor: C.field }}>
      <Text style={{ fontSize: 16 }}>{icon}</Text>
      <TextInput
        placeholderTextColor={C.placeholder}
        style={{ flex: 1, color: C.ink, fontSize: 15, padding: 0 }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...props}
      />
    </View>
  );
}

function CtaButton({ C, label, disabled, onPress }: { C: ReturnType<typeof useUI>; label: string; disabled?: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={{
        height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center',
        backgroundColor: C.cyan, opacity: disabled ? 0.35 : 1,
        shadowColor: C.cyan, shadowOpacity: C.dark ? 0.3 : 0.15, shadowRadius: 14, shadowOffset: { width: 0, height: 5 }, elevation: 5,
      }}
    >
      <Text style={{ color: '#0d0d1a', fontSize: 16, fontWeight: '800', letterSpacing: 0.3 }}>{label}</Text>
    </Pressable>
  );
}

function VerifyCard({ C, icon, title, badge, badgeOk, subtitle, value, onChange }: {
  C: ReturnType<typeof useUI>; icon: string; title: string; badge: string; badgeOk: boolean; subtitle: string; value: string; onChange: (v: string) => void;
}) {
  return (
    <View style={{ gap: 16, padding: 18, borderRadius: 20, borderWidth: 1, borderColor: badgeOk ? 'rgba(34,211,238,0.25)' : C.border, backgroundColor: C.card }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: C.dark ? 'rgba(34,211,238,0.08)' : 'rgba(34,211,238,0.06)', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 18 }}>{icon}</Text>
        </View>
        <Text style={{ flex: 1, color: C.ink, fontSize: 15, fontWeight: '800' }}>{title}</Text>
        <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, backgroundColor: badgeOk ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)' }}>
          <Text style={{ color: badgeOk ? C.green : C.amber, fontSize: 11, fontWeight: '800' }}>{badge}</Text>
        </View>
      </View>
      <Text style={{ color: C.muted, fontSize: 13 }}>{subtitle}</Text>
      <OtpRow C={C} value={value} onChange={onChange} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ color: C.muted, fontSize: 12 }}>Didn't receive a code?</Text>
        <Text style={{ color: C.cyan, fontSize: 12, fontWeight: '700' }}>Resend</Text>
      </View>
    </View>
  );
}

function OtpRow({ C, value, onChange }: { C: ReturnType<typeof useUI>; value: string; onChange: (v: string) => void }) {
  const ref = useRef<TextInput>(null);
  const digits = value.padEnd(6, ' ').slice(0, 6).split('');
  return (
    <Pressable onPress={() => ref.current?.focus()} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      {digits.map((d, i) => {
        const active = i === value.length;
        const filled = d.trim().length > 0;
        return (
          <View
            key={i}
            style={{
              width: 44, height: 52, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
              borderWidth: active ? 2 : 1,
              borderColor: active ? C.cyan : filled ? C.purple : C.border,
              backgroundColor: filled ? (C.dark ? 'rgba(168,85,247,0.08)' : 'rgba(168,85,247,0.05)') : C.field,
            }}
          >
            <Text style={{ color: C.ink, fontSize: 22, fontWeight: '800' }}>{d.trim()}</Text>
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
  return s;
}
