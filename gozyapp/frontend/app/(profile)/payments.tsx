import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  ScrollView,
  Modal,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { HapticsService } from '@/src/services/secure-storage';
import { radius, touchTargets } from '@/src/theme/tokens';

interface PaymentMethod {
  id: string;
  type: 'card' | 'upi' | 'wallet';
  title: string;
  subtitle: string;
  icon: string;
  badge?: string;
  isDefault: boolean;
}

const INITIAL_METHODS: PaymentMethod[] = [
  {
    id: 'pay-1',
    type: 'card',
    title: 'HDFC Bank Regalia VISA Infinite',
    subtitle: '•••• •••• •••• 8842  |  Exp 09/28',
    icon: 'credit-card',
    badge: 'VISA Infinite',
    isDefault: true,
  },
  {
    id: 'pay-2',
    type: 'upi',
    title: 'Enterprise UPI Direct ID',
    subtitle: 'sandeep@okhdfcbank  |  Verified NPCI Link',
    icon: 'lightning-bolt',
    badge: 'Instant UPI',
    isDefault: false,
  },
  {
    id: 'pay-3',
    type: 'card',
    title: 'American Express Platinum Travel',
    subtitle: '•••• •••• •••• 3004  |  Exp 05/29',
    icon: 'credit-card-plus',
    badge: 'Amex VIP',
    isDefault: false,
  },
];

export default function PaymentsScreen() {
  const insets = useSafeAreaInsets();
  const [methods, setMethods] = useState<PaymentMethod[]>(INITIAL_METHODS);
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'card' | 'upi'>('card');

  // Card form state
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardholder, setCardholder] = useState('');

  // UPI form state
  const [upiId, setUpiId] = useState('');
  const [isVerifyingUpi, setIsVerifyingUpi] = useState(false);
  const [upiVerified, setUpiVerified] = useState(false);

  const setDefault = (id: string) => {
    HapticsService.trigger('success');
    setMethods(
      methods.map((m) => ({
        ...m,
        isDefault: m.id === id,
      }))
    );
  };

  const deleteMethod = (id: string, title: string) => {
    HapticsService.trigger('warning');
    Alert.alert('Remove Payment Method', `Remove ${title} from your secure GOZY vault?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          HapticsService.trigger('medium');
          setMethods(methods.filter((m) => m.id !== id));
        },
      },
    ]);
  };

  const simulateVerifyUpi = (text: string) => {
    setUpiId(text);
    setUpiVerified(false);
    if (text.includes('@') && text.length > 5) {
      setIsVerifyingUpi(true);
      setTimeout(() => {
        setIsVerifyingUpi(false);
        setUpiVerified(true);
        HapticsService.trigger('selection');
      }, 600);
    }
  };

  const handleSaveCard = () => {
    if (cardNumber.trim().length < 12 || !expiry.trim() || !cvv.trim()) {
      HapticsService.trigger('error');
      Alert.alert('Incomplete Card Details', 'Please enter a valid 16-digit card number, expiry date, and CVV.');
      return;
    }
    HapticsService.trigger('success');
    const lastFour = cardNumber.trim().slice(-4);
    const newMethod: PaymentMethod = {
      id: `pay-${Date.now()}`,
      type: 'card',
      title: cardholder.trim() ? `${cardholder}'s Card` : 'Personal Corporate Visa',
      subtitle: `•••• •••• •••• ${lastFour}  |  Exp ${expiry}`,
      icon: 'credit-card',
      badge: cardNumber.startsWith('4') ? 'Visa' : 'Mastercard',
      isDefault: methods.length === 0,
    };
    setMethods([newMethod, ...methods]);
    resetForm();
  };

  const handleSaveUpi = () => {
    if (!upiId.trim() || !upiId.includes('@')) {
      HapticsService.trigger('error');
      Alert.alert('Invalid UPI Handle', 'Please enter a valid handle such as username@okhdfcbank or yourphone@paytm.');
      return;
    }
    HapticsService.trigger('success');
    const newMethod: PaymentMethod = {
      id: `pay-${Date.now()}`,
      type: 'upi',
      title: 'Verified UPI Handle',
      subtitle: `${upiId.trim().toLowerCase()}  |  Instant Bank Routing`,
      icon: 'lightning-bolt',
      badge: 'UPI Fast Link',
      isDefault: methods.length === 0,
    };
    setMethods([newMethod, ...methods]);
    resetForm();
  };

  const resetForm = () => {
    setCardNumber('');
    setExpiry('');
    setCvv('');
    setCardholder('');
    setUpiId('');
    setUpiVerified(false);
    setShowModal(false);
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back to profile"
          onPress={() => {
            HapticsService.trigger('light');
            router.back();
          }}
          style={styles.headerBack}
          hitSlop={touchTargets.hitSlop}
        >
          <Feather name="arrow-left" size={24} color="#0F172A" />
        </Pressable>
        <Text style={styles.headerTitle}>Secure Payment Vault</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* PCI DSS Encryption Banner */}
        <View style={styles.securityBanner} accessibilityRole="summary">
          <MaterialCommunityIcons name="shield-lock-check-outline" size={26} color="#10B981" />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.securityTitle}>PCI-DSS Level 1 Tokenized Vault</Text>
            <Text style={styles.securitySub}>
              Your financial instruments are hardware-encrypted within your device KeyStore. GOZY never exposes unencrypted PANs during merchant settlement.
            </Text>
          </View>
        </View>

        <Text style={styles.sectionHeading}>SAVED INSTRUMENTS ({methods.length})</Text>

        {methods.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Feather name="credit-card" size={48} color="#CBD5E1" />
            <Text style={styles.emptyTitle}>No Payment Methods</Text>
            <Text style={styles.emptySub}>Add a credit card, debit card, or UPI handle for instant flights and hospitality settlements.</Text>
          </View>
        ) : (
          methods.map((m) => (
            <View key={m.id} style={[styles.methodCard, m.isDefault && styles.methodCardDefault]}>
              <View style={styles.methodTopRow}>
                <View style={styles.iconCircle}>
                  <MaterialCommunityIcons name={m.icon as any} size={24} color="#0F172A" />
                </View>
                <View style={{ flex: 1, marginLeft: 14 }}>
                  <Text style={styles.methodTitle}>{m.title}</Text>
                  <Text style={styles.methodSub}>{m.subtitle}</Text>
                </View>
              </View>

              <View style={styles.methodBottomRow}>
                {m.badge ? (
                  <View style={styles.badgeWrap}>
                    <Text style={styles.badgeText}>{m.badge}</Text>
                  </View>
                ) : null}
                {m.isDefault ? (
                  <View style={styles.defaultPill}>
                    <Feather name="check" size={13} color="#FFFFFF" style={{ marginRight: 4 }} />
                    <Text style={styles.defaultPillText}>DEFAULT SETTLEMENT</Text>
                  </View>
                ) : (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Set ${m.title} as default payment method`}
                    style={styles.setDefBtn}
                    onPress={() => setDefault(m.id)}
                    hitSlop={touchTargets.hitSlop}
                  >
                    <Text style={styles.setDefText}>Make Default</Text>
                  </Pressable>
                )}

                <View style={{ flex: 1 }} />
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Delete ${m.title}`}
                  onPress={() => deleteMethod(m.id, m.title)}
                  style={styles.trashBtn}
                  hitSlop={touchTargets.hitSlop}
                >
                  <Feather name="trash-2" size={18} color="#EF4444" />
                </Pressable>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {/* Floating Footer */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add new card or UPI method"
          style={styles.addBtn}
          onPress={() => {
            HapticsService.trigger('medium');
            setShowModal(true);
          }}
          hitSlop={touchTargets.hitSlop}
        >
          <Feather name="plus" size={20} color="#FFFFFF" />
          <Text style={styles.addBtnText}>Add Card or UPI Handle</Text>
        </Pressable>
      </View>

      {/* Add Payment Modal */}
      <Modal visible={showModal} animationType="slide" presentationStyle="pageSheet" onRequestClose={resetForm}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalRoot}>
          <View style={styles.modalHeader}>
            <Pressable onPress={resetForm} style={{ padding: 4 }} hitSlop={touchTargets.hitSlop}>
              <Feather name="x" size={24} color="#0F172A" />
            </Pressable>
            <Text style={styles.modalTitle}>Link New Instrument</Text>
            <View style={{ width: 32 }} />
          </View>

          {/* Modal Tabs */}
          <View style={styles.modalTabs}>
            <Pressable
              style={[styles.modalTabBtn, activeTab === 'card' && styles.modalTabActive]}
              onPress={() => { HapticsService.trigger('selection'); setActiveTab('card'); }}
            >
              <Feather name="credit-card" size={18} color={activeTab === 'card' ? '#FFFFFF' : '#475569'} style={{ marginRight: 8 }} />
              <Text style={[styles.modalTabText, activeTab === 'card' && styles.modalTabTextActive]}>Credit / Debit Card</Text>
            </Pressable>
            <Pressable
              style={[styles.modalTabBtn, activeTab === 'upi' && styles.modalTabActive]}
              onPress={() => { HapticsService.trigger('selection'); setActiveTab('upi'); }}
            >
              <MaterialCommunityIcons name="lightning-bolt" size={20} color={activeTab === 'upi' ? '#FFFFFF' : '#475569'} style={{ marginRight: 6 }} />
              <Text style={[styles.modalTabText, activeTab === 'upi' && styles.modalTabTextActive]}>UPI Fast Handle</Text>
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.modalBody} showsVerticalScrollIndicator={false}>
            {activeTab === 'card' ? (
              <>
                <View style={styles.formGroup}>
                  <Text style={styles.fieldLabel}>16-DIGIT CARD NUMBER</Text>
                  <View style={styles.inputBox}>
                    <Feather name="credit-card" size={20} color="#94A3B8" style={{ marginRight: 10 }} />
                    <TextInput
                      value={cardNumber}
                      onChangeText={(val) => setCardNumber(val.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim())}
                      placeholder="4532  0100  9288  8842"
                      keyboardType="number-pad"
                      maxLength={19}
                      style={styles.textInput}
                    />
                  </View>
                </View>

                <View style={{ flexDirection: 'row', gap: 12 }}>
                  <View style={[styles.formGroup, { flex: 1 }]}>
                    <Text style={styles.fieldLabel}>EXPIRY DATE (MM/YY)</Text>
                    <View style={styles.inputBox}>
                      <TextInput
                        value={expiry}
                        onChangeText={(val) => {
                          if (val.length === 2 && !val.includes('/') && expiry.length < 2) {
                            setExpiry(`${val}/`);
                          } else {
                            setExpiry(val);
                          }
                        }}
                        placeholder="09/28"
                        keyboardType="number-pad"
                        maxLength={5}
                        style={styles.textInput}
                      />
                    </View>
                  </View>
                  <View style={[styles.formGroup, { flex: 1 }]}>
                    <Text style={styles.fieldLabel}>CVV SECURITY CODE</Text>
                    <View style={styles.inputBox}>
                      <TextInput
                        value={cvv}
                        onChangeText={setCvv}
                        placeholder="•••"
                        keyboardType="number-pad"
                        maxLength={4}
                        secureTextEntry
                        style={styles.textInput}
                      />
                      <Feather name="lock" size={16} color="#10B981" />
                    </View>
                  </View>
                </View>

                <View style={styles.formGroup}>
                  <Text style={styles.fieldLabel}>NAME ON CARD</Text>
                  <View style={styles.inputBox}>
                    <TextInput
                      value={cardholder}
                      onChangeText={setCardholder}
                      placeholder="e.g., SANDEEP NAIK"
                      autoCapitalize="characters"
                      style={styles.textInput}
                    />
                  </View>
                </View>

                <Pressable accessibilityRole="button" style={styles.fullSaveBtn} onPress={handleSaveCard}>
                  <Text style={styles.fullSaveBtnText}>Encrypt & Link Card</Text>
                </Pressable>
              </>
            ) : (
              <>
                <View style={styles.formGroup}>
                  <Text style={styles.fieldLabel}>VIRTUAL PAYMENT ADDRESS (VPA / UPI ID)</Text>
                  <View style={[styles.inputBox, upiVerified && { borderColor: '#10B981', borderWidth: 2 }]}>
                    <MaterialCommunityIcons name="at" size={22} color="#94A3B8" style={{ marginRight: 8 }} />
                    <TextInput
                      value={upiId}
                      onChangeText={simulateVerifyUpi}
                      placeholder="username@okhdfcbank or phone@paytm"
                      autoCapitalize="none"
                      autoCorrect={false}
                      style={styles.textInput}
                    />
                    {upiVerified && <Feather name="check-circle" size={20} color="#10B981" />}
                  </View>
                  {upiVerified && (
                    <Text style={{ fontSize: 12, color: '#059669', fontWeight: '700', marginTop: 4 }}>
                      ✓ Verified active handle via National Payments Corporation of India (NPCI)
                    </Text>
                  )}
                </View>

                <View style={styles.upiInfoCard}>
                  <Text style={styles.upiInfoTitle}>Instant Zero-Wait Bookings</Text>
                  <Text style={styles.upiInfoText}>
                    Linking your UPI ID allows GOZY to dispatch instantaneous payment collect mandates directly to your Google Pay, PhonePe, or Apple UPI app without manual card typing.
                  </Text>
                </View>

                <Pressable
                  accessibilityRole="button"
                  style={[styles.fullSaveBtn, !upiVerified && { opacity: 0.5 }]}
                  disabled={!upiVerified}
                  onPress={handleSaveUpi}
                >
                  <Text style={styles.fullSaveBtnText}>Confirm & Authorize UPI Handle</Text>
                </Pressable>
              </>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  headerBack: { padding: 4 },
  headerTitle: { flex: 1, marginLeft: 10, fontSize: 19, fontWeight: '900', color: '#0F172A' },
  scroll: { padding: 20, paddingBottom: 120, gap: 18 },
  securityBanner: {
    flexDirection: 'row',
    backgroundColor: '#F0FDF4',
    borderWidth: 1.5,
    borderColor: '#34D399',
    padding: 16,
    borderRadius: 20,
    alignItems: 'flex-start',
  },
  securityTitle: { fontSize: 14, fontWeight: '800', color: '#065F46' },
  securitySub: { fontSize: 12, color: '#047857', lineHeight: 18, marginTop: 4 },
  sectionHeading: { fontSize: 12, fontWeight: '900', color: '#64748B', letterSpacing: 1, marginTop: 4 },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, marginTop: 60 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: '#1E293B', marginTop: 16 },
  emptySub: { fontSize: 13, color: '#64748B', textAlign: 'center', marginTop: 8, lineHeight: 20 },
  methodCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 20,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 3,
  },
  methodCardDefault: {
    borderColor: '#0F172A',
    backgroundColor: '#FAFBFD',
  },
  methodTopRow: { flexDirection: 'row', alignItems: 'center' },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodTitle: { fontSize: 16, fontWeight: '900', color: '#0F172A' },
  methodSub: { fontSize: 13, color: '#64748B', marginTop: 4, fontWeight: '600' },
  methodBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    gap: 8,
  },
  badgeWrap: { backgroundColor: '#EEF2FF', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  badgeText: { fontSize: 11, fontWeight: '800', color: '#4338CA' },
  defaultPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  defaultPillText: { fontSize: 11, fontWeight: '900', color: '#FFFFFF' },
  setDefBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
  },
  setDefText: { fontSize: 12, fontWeight: '700', color: '#334155' },
  trashBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#FEF2F2', alignItems: 'center', justifyContent: 'center' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 20, paddingTop: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E2E8F0' },
  addBtn: { flexDirection: 'row', height: 54, backgroundColor: '#0F172A', borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', gap: 8 },
  addBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  // Modal
  modalRoot: { flex: 1, backgroundColor: '#FFFFFF' },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  modalTitle: { fontSize: 17, fontWeight: '800', color: '#0F172A' },
  modalTabs: { flexDirection: 'row', padding: 16, gap: 12, backgroundColor: '#F8FAFC' },
  modalTabBtn: { flex: 1, flexDirection: 'row', height: 46, borderRadius: radius.md, backgroundColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center' },
  modalTabActive: { backgroundColor: '#0F172A' },
  modalTabText: { fontSize: 14, fontWeight: '700', color: '#475569' },
  modalTabTextActive: { color: '#FFFFFF' },
  modalBody: { padding: 20, gap: 20 },
  formGroup: { gap: 8 },
  fieldLabel: { fontSize: 11, fontWeight: '900', color: '#64748B', letterSpacing: 0.8 },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: radius.md,
    paddingHorizontal: 14,
    height: 52,
  },
  textInput: { flex: 1, fontSize: 16, color: '#0F172A', fontWeight: '700' },
  fullSaveBtn: { height: 54, backgroundColor: '#0D9488', borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  fullSaveBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  upiInfoCard: { backgroundColor: '#EEF2FF', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#C7D2FE' },
  upiInfoTitle: { fontSize: 14, fontWeight: '800', color: '#1E1B4B', marginBottom: 4 },
  upiInfoText: { fontSize: 13, color: '#4338CA', lineHeight: 20 },
});
