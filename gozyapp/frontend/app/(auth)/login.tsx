import { useState, useEffect } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenShell } from '@/src/components/screen-shell';
import { useApp } from '@/src/context/app-context';
import { colors, radius, spacing, typography, touchTargets } from '@/src/theme/tokens';
import { BiometricService, HapticsService } from '@/src/services/secure-storage';
import type { AuthProvider, AuthChannel } from '@/src/types';

const COUNTRY_CODES = [
  { code: '+1', flag: '🇺🇸', label: 'US/CAN' },
  { code: '+44', flag: '🇬🇧', label: 'UK' },
  { code: '+91', flag: '🇮🇳', label: 'IND' },
  { code: '+971', flag: '🇦🇪', label: 'UAE' },
  { code: '+65', flag: '🇸🇬', label: 'SGP' },
];

export default function LoginScreen() {
  const { requestOtp, verifyOtp, continueWithProvider, continueAsDemo, triggerHaptic } = useApp();
  const insets = useSafeAreaInsets();

  const [channel, setChannel] = useState<AuthChannel>('phone');
  const [countryIndex, setCountryIndex] = useState(2); // +91 India by default
  const [phoneNumber, setPhoneNumber] = useState('9876543210');
  const [email, setEmail] = useState('demo@gozy.app');
  const [code, setCode] = useState('202626');
  const [step, setStep] = useState<'input' | 'code'>('input');
  const [busyAction, setBusyAction] = useState<'request' | 'verify' | 'biometric' | AuthProvider | null>(null);
  const [otpHint, setOtpHint] = useState('');
  const [biometricsAvailable, setBiometricsAvailable] = useState(false);
  const [biometricType, setBiometricType] = useState<'face' | 'fingerprint' | 'iris' | 'none'>('none');

  useEffect(() => {
    checkHardwareSecurity();
  }, []);

  const checkHardwareSecurity = async () => {
    const { available, biometricType: type } = await BiometricService.isAvailable();
    setBiometricsAvailable(available);
    setBiometricType(type);
  };

  const handleChannelSwitch = (selected: AuthChannel) => {
    triggerHaptic('selection');
    setChannel(selected);
    setStep('input');
  };

  const handleRequestOtp = async () => {
    triggerHaptic('light');
    const identifier = channel === 'phone' ? `${COUNTRY_CODES[countryIndex].code} ${phoneNumber.trim()}` : email.trim();
    if (!identifier.trim() || (channel === 'phone' && phoneNumber.trim().length < 6)) {
      triggerHaptic('error');
      Alert.alert('Validation Error', 'Please enter a valid phone number or email address.');
      return;
    }

    setBusyAction('request');
    try {
      const hint = await requestOtp(identifier, channel);
      setOtpHint(hint);
      setStep('code');
      triggerHaptic('success');
    } catch (e) {
      triggerHaptic('error');
      Alert.alert('Error', 'Could not dispatch security code. Please try again.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleVerify = async () => {
    if (code.trim().length < 4) {
      triggerHaptic('error');
      return;
    }
    setBusyAction('verify');
    try {
      const nextSession = await verifyOtp(code.trim());
      triggerHaptic('success');
      router.replace(nextSession.user.name ? '/(explore)' : '/(auth)/profile-setup');
    } catch (e) {
      triggerHaptic('error');
      Alert.alert('Verification Failed', 'Invalid security OTP code.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleProvider = async (provider: AuthProvider) => {
    triggerHaptic('medium');
    setBusyAction(provider);
    try {
      const nextSession = await continueWithProvider(provider, 'signin');
      router.replace(nextSession.user.name ? '/(explore)' : '/(auth)/profile-setup');
    } finally {
      setBusyAction(null);
    }
  };

  const handleBiometricLogin = async () => {
    triggerHaptic('light');
    setBusyAction('biometric');
    try {
      const authenticated = await BiometricService.authenticate('Verify your identity to log in to GOZY');
      if (authenticated) {
        await continueAsDemo();
        triggerHaptic('success');
        router.replace('/(explore)');
      }
    } finally {
      setBusyAction(null);
    }
  };

  const handleDemo = async () => {
    triggerHaptic('selection');
    setBusyAction('verify');
    try {
      await continueAsDemo();
      router.replace('/(explore)');
    } finally {
      setBusyAction(null);
    }
  };

  const cycleCountryCode = () => {
    triggerHaptic('selection');
    setCountryIndex((prev) => (prev + 1) % COUNTRY_CODES.length);
  };

  const showRecoveryHelp = () => {
    triggerHaptic('selection');
    Alert.alert(
      'Account Recovery Support',
      'If you have lost access to your phone or email, our zero-trust security recovery team can authenticate your saved KYC document or passport to restore access.',
      [{ text: 'Got it', style: 'cancel' }],
    );
  };

  const currentIdentifier = channel === 'phone' ? `${COUNTRY_CODES[countryIndex].code} ${phoneNumber}` : email;

  return (
    <ScreenShell contentContainerStyle={[styles.content, { paddingTop: Math.max(insets.top, spacing.md) }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <View style={styles.brandBadge} accessibilityRole="header">
            <MaterialCommunityIcons name="shield-check" size={16} color={colors.mint} style={{ marginRight: 6 }} />
            <Text style={styles.brandText}>GOZY ZERO-TRUST SECURITY</Text>
          </View>
          <Image
            contentFit="cover"
            source={{
              uri: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80',
            }}
            style={styles.heroImage}
            accessibilityLabel="GOZY security lifestyle banner"
          />
          <Text style={styles.headerTitle}>Welcome to Gozy</Text>
          <Text style={styles.headerSubtitle}>
            Your AI lifestyle super app for luxury flights, curated dining, shopping, and entertainment.
          </Text>
        </View>

        {/* Biometric Fast Login Prominent Button */}
        {biometricsAvailable && (
          <View style={styles.biometricSection}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Fast Login via Biometrics"
              disabled={busyAction !== null}
              onPress={handleBiometricLogin}
              style={styles.biometricButton}
              hitSlop={touchTargets.hitSlop}
            >
              <View style={styles.biometricIconBox}>
                <MaterialCommunityIcons
                  name={biometricType === 'face' ? 'face-recognition' : 'fingerprint'}
                  size={28}
                  color="#FFFFFF"
                />
              </View>
              <View style={styles.biometricTextWrap}>
                <Text style={styles.biometricTitle}>Fast Entry with {biometricType === 'face' ? 'Face ID' : 'Touch ID'}</Text>
                <Text style={styles.biometricSubtitle}>Instant hardware-encrypted authentication</Text>
              </View>
              {busyAction === 'biometric' ? (
                <ActivityIndicator color={colors.sky} size="small" />
              ) : (
                <Feather name="chevron-right" size={24} color={colors.textLight} />
              )}
            </Pressable>
            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR LOGIN VIA OTP</Text>
              <View style={styles.dividerLine} />
            </View>
          </View>
        )}

        {/* Channel Switcher Tabs */}
        <View style={styles.tabContainer}>
          <Pressable
            accessibilityRole="tab"
            accessibilityState={{ selected: channel === 'phone' }}
            style={[styles.tabButton, channel === 'phone' && styles.tabActive]}
            onPress={() => handleChannelSwitch('phone')}
          >
            <Feather name="smartphone" size={18} color={channel === 'phone' ? colors.sky : colors.textMuted} />
            <Text style={[styles.tabText, channel === 'phone' && styles.tabTextActive]}>Phone SMS</Text>
          </Pressable>
          <Pressable
            accessibilityRole="tab"
            accessibilityState={{ selected: channel === 'email' }}
            style={[styles.tabButton, channel === 'email' && styles.tabActive]}
            onPress={() => handleChannelSwitch('email')}
          >
            <Feather name="mail" size={18} color={channel === 'email' ? colors.sky : colors.textMuted} />
            <Text style={[styles.tabText, channel === 'email' && styles.tabTextActive]}>Email Address</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          {step === 'input' ? (
            <View style={styles.formGroup}>
              {channel === 'phone' ? (
                <View style={styles.phoneRow}>
                  <Pressable style={styles.countryPicker} onPress={cycleCountryCode} hitSlop={touchTargets.hitSlop}>
                    <Text style={styles.countryFlag}>{COUNTRY_CODES[countryIndex].flag}</Text>
                    <Text style={styles.countryCodeText}>{COUNTRY_CODES[countryIndex].code}</Text>
                    <Feather name="chevron-down" size={16} color={colors.textMuted} />
                  </Pressable>
                  <View style={[styles.inputWrapper, { flex: 1 }]}>
                    <TextInput
                      accessibilityLabel="Phone number input"
                      keyboardType="phone-pad"
                      onChangeText={setPhoneNumber}
                      placeholder="98765 43210"
                      placeholderTextColor={colors.textLight}
                      style={styles.input}
                      value={phoneNumber}
                      maxLength={15}
                    />
                  </View>
                </View>
              ) : (
                <View style={styles.inputWrapper}>
                  <MaterialCommunityIcons name="email-outline" size={20} color={colors.textLight} style={styles.inputIcon} />
                  <TextInput
                    accessibilityLabel="Email address input"
                    autoCapitalize="none"
                    keyboardType="email-address"
                    onChangeText={setEmail}
                    placeholder="you@example.com"
                    placeholderTextColor={colors.textLight}
                    style={styles.input}
                    value={email}
                  />
                </View>
              )}

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Send One Time Code button"
                disabled={busyAction !== null}
                onPress={handleRequestOtp}
                style={[styles.primaryButton, busyAction !== null && styles.disabledButton]}
                hitSlop={touchTargets.hitSlop}
              >
                <LinearGradient colors={['#0F172A', '#1E293B']} style={styles.gradientButton}>
                  {busyAction === 'request' ? (
                    <ActivityIndicator color="#FFFFFF" size="small" />
                  ) : (
                    <>
                      <Text style={styles.primaryButtonText}>Send Secure Code</Text>
                      <MaterialCommunityIcons name="arrow-right" size={18} color="#FFFFFF" />
                    </>
                  )}
                </LinearGradient>
              </Pressable>

              <Pressable onPress={showRecoveryHelp} style={styles.recoveryLink} hitSlop={touchTargets.hitSlop}>
                <Text style={styles.recoveryText}>Trouble logging in or lost device access?</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.formGroup}>
              <View style={styles.infoBox}>
                <MaterialCommunityIcons name="shield-lock-outline" size={22} color={colors.sky} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.infoTitle}>Verification OTP Sent</Text>
                  <Text style={styles.infoText}>
                    We dispatched a 6-digit verification pin to <Text style={{ fontWeight: '700' }}>{currentIdentifier}</Text>. 
                    In sandbox preview mode, enter code <Text style={{ fontWeight: '800', color: colors.sky }}>202626</Text>.
                  </Text>
                </View>
              </View>

              <View style={styles.inputWrapper}>
                <MaterialCommunityIcons name="key-variant" size={20} color={colors.textLight} style={styles.inputIcon} />
                <TextInput
                  accessibilityLabel="6 digit one time password input"
                  keyboardType="number-pad"
                  maxLength={6}
                  onChangeText={setCode}
                  placeholder="202626"
                  placeholderTextColor={colors.textLight}
                  style={[styles.input, styles.codeInput]}
                  value={code}
                  autoFocus
                />
              </View>

              <View style={styles.actionRow}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Change login phone or email"
                  onPress={() => { triggerHaptic('selection'); setStep('input'); }}
                  style={styles.backButton}
                  hitSlop={touchTargets.hitSlop}
                >
                  <Text style={styles.backButtonText}>Change</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Verify OTP code button"
                  disabled={busyAction !== null || code.trim().length < 4}
                  onPress={handleVerify}
                  style={[styles.verifyButton, (busyAction !== null || code.trim().length < 4) && styles.disabledButton]}
                  hitSlop={touchTargets.hitSlop}
                >
                  {busyAction === 'verify' ? (
                    <ActivityIndicator color="#FFFFFF" size="small" />
                  ) : (
                    <Text style={styles.verifyButtonText}>Confirm & Login</Text>
                  )}
                </Pressable>
              </View>
            </View>
          )}
        </View>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR CONTINUE WITH SSO</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.providerStack}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Continue with Google"
            disabled={busyAction !== null}
            onPress={() => handleProvider('google')}
            style={[styles.providerButton, styles.googleButton]}
            hitSlop={touchTargets.hitSlop}
          >
            {busyAction === 'google' ? (
              <ActivityIndicator color="#0F172A" size="small" />
            ) : (
              <>
                <MaterialCommunityIcons name="google" size={22} color="#EA4335" />
                <Text style={styles.providerButtonText}>Continue with Google</Text>
              </>
            )}
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Continue with Apple"
            disabled={busyAction !== null}
            onPress={() => handleProvider('apple')}
            style={[styles.providerButton, styles.appleButton]}
            hitSlop={touchTargets.hitSlop}
          >
            {busyAction === 'apple' ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <>
                <MaterialCommunityIcons name="apple" size={22} color="#FFFFFF" />
                <Text style={[styles.providerButtonText, { color: '#FFFFFF' }]}>Continue with Apple</Text>
              </>
            )}
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Continue with Microsoft"
            disabled={busyAction !== null}
            onPress={() => handleProvider('microsoft')}
            style={[styles.providerButton, styles.microsoftButton]}
            hitSlop={touchTargets.hitSlop}
          >
            {busyAction === 'microsoft' ? (
              <ActivityIndicator color="#0F172A" size="small" />
            ) : (
              <>
                <MaterialCommunityIcons name="microsoft-windows" size={20} color="#00A4EF" />
                <Text style={styles.providerButtonText}>Continue with Microsoft</Text>
              </>
            )}
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Continue as demo user"
            disabled={busyAction !== null}
            onPress={handleDemo}
            style={[styles.demoButton, busyAction !== null && styles.disabledButton]}
            hitSlop={touchTargets.hitSlop}
          >
            <MaterialCommunityIcons name="rocket-launch-outline" size={20} color={colors.sky} />
            <Text style={styles.demoButtonText}>Explore instantly in Sandbox Demo Mode</Text>
          </Pressable>
          <Pressable onPress={() => { triggerHaptic('selection'); router.back(); }} style={styles.backLink} hitSlop={touchTargets.hitSlop}>
            <Text style={styles.backLinkText}>Return to Welcome Gateway</Text>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl * 1.5,
    gap: spacing.md,
  },
  header: {
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: '#EEF2F6',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  brandText: {
    color: '#0F172A',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  heroImage: {
    width: '100%',
    height: 140,
    borderRadius: radius.lg,
    marginVertical: spacing.xs,
  },
  headerTitle: {
    color: '#0F172A',
    fontSize: 26,
    fontWeight: '900',
    textAlign: 'center',
  },
  headerSubtitle: {
    color: '#475569',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: spacing.sm,
  },
  biometricSection: {
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  biometricButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: '#38BDF8',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 4,
    gap: spacing.md,
  },
  biometricIconBox: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  biometricTextWrap: {
    flex: 1,
  },
  biometricTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  biometricSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: radius.md,
    padding: 4,
    marginTop: spacing.xs,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: radius.sm,
    gap: 8,
  },
  tabActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#64748B',
  },
  tabTextActive: {
    color: '#0F172A',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  formGroup: {
    gap: spacing.md,
  },
  phoneRow: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  countryPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: radius.md,
    paddingHorizontal: 12,
    height: 54,
    gap: 6,
  },
  countryFlag: {
    fontSize: 18,
  },
  countryCodeText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: radius.md,
    height: 54,
    paddingHorizontal: spacing.sm,
  },
  inputIcon: {
    marginRight: spacing.xs,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
    height: '100%',
  },
  codeInput: {
    letterSpacing: 8,
    fontSize: 20,
    fontWeight: '800',
  },
  primaryButton: {
    height: 52,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  gradientButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  recoveryLink: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  recoveryText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#EEF2FF',
    borderWidth: 1,
    borderColor: '#C7D2FE',
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1E1B4B',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 13,
    color: '#4338CA',
    lineHeight: 18,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  backButton: {
    height: 52,
    paddingHorizontal: 20,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  backButtonText: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
  },
  verifyButton: {
    flex: 1,
    height: 52,
    backgroundColor: '#10B981',
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#10B981',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  verifyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginVertical: spacing.xs,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#CBD5E1',
  },
  dividerText: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  providerStack: {
    gap: spacing.sm,
  },
  providerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
    gap: spacing.sm,
  },
  googleButton: {
    borderColor: '#E2E8F0',
  },
  appleButton: {
    backgroundColor: '#0F172A',
    borderColor: '#0F172A',
  },
  microsoftButton: {
    borderColor: '#E2E8F0',
  },
  providerButtonText: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
  },
  footer: {
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  demoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EEF2F6',
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    borderRadius: radius.pill,
    gap: spacing.xs,
  },
  demoButtonText: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '800',
  },
  backLink: {
    paddingVertical: spacing.xxs,
  },
  backLinkText: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.6,
  },
});
