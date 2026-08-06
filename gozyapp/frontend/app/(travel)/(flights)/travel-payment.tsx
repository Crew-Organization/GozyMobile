import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Pressable, ScrollView, TextInput, ActivityIndicator, Modal, Image as RNImage, Alert } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import Animated, { useAnimatedStyle, withTiming, useSharedValue } from 'react-native-reanimated';

import { useSuperAppStore } from '@/src/store/super-app-store';
import { formatCurrency } from '@/src/lib/travel-data';
import { colors, radius, touchTargets, shadow } from '@/src/theme/tokens';
import { HapticsService } from '@/src/services/secure-storage';

const popularBanks = [
  { id: 'axis', name: 'Axis Bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Axis_Bank_logo.svg/512px-Axis_Bank_logo.svg.png' },
  { id: 'hdfc', name: 'HDFC Bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/HDFC_Bank_Logo.svg/512px-HDFC_Bank_Logo.svg.png' },
  { id: 'icici', name: 'ICICI Bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/ICICI_Bank_Logo.svg/512px-ICICI_Bank_Logo.svg.png' },
  { id: 'sbi', name: 'State Bank of India', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/SBI-logo.svg/512px-SBI-logo.svg.png' },
];

const upiApps = [
  { id: 'gpay', name: 'GPay', logo: 'https://cdn.iconscout.com/icon/free/png-256/free-google-pay-2036034-1713217.png' },
  { id: 'phonepe', name: 'PhonePe', logo: 'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/phonepe-logo-icon.png' },
  { id: 'paytm', name: 'Paytm', logo: 'https://cdn.iconscout.com/icon/free/png-256/free-paytm-226448.png' },
  { id: 'amazon', name: 'Amazon Pay', logo: 'https://cdn.iconscout.com/icon/free/png-256/free-amazon-pay-226446.png' },
];

function AccordionItem({ title, subtitle, icon, isExpanded, onPress, children, badge }: any) {
  const height = useSharedValue(isExpanded ? 1 : 0);
  
  useEffect(() => {
    height.value = withTiming(isExpanded ? 1 : 0, { duration: 300 });
  }, [isExpanded]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      maxHeight: height.value === 0 ? 0 : 500, // Approximate max height for content
      opacity: height.value,
      overflow: 'hidden',
    };
  });

  return (
    <View style={[styles.accordionContainer, isExpanded && styles.accordionContainerActive]}>
      <Pressable 
        accessibilityRole="button"
        accessibilityState={{ expanded: isExpanded }}
        onPress={onPress} 
        style={styles.accordionHeader}
        hitSlop={touchTargets.hitSlop}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
          <View style={[styles.iconCircle, isExpanded && { backgroundColor: '#EFF6FF' }]}>
            <MaterialCommunityIcons name={icon} size={22} color={isExpanded ? colors.interactive : colors.textMuted} />
          </View>
          <View style={{ marginLeft: 16, flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={[styles.accordionTitle, isExpanded && { color: colors.interactive }]}>{title}</Text>
              {badge && (
                <View style={styles.badgeWrap}>
                  <Text style={styles.badgeText}>{badge}</Text>
                </View>
              )}
            </View>
            <Text style={styles.accordionSub} numberOfLines={1}>{subtitle}</Text>
          </View>
        </View>
        <Feather name={isExpanded ? 'chevron-up' : 'chevron-down'} size={24} color={isExpanded ? colors.interactive : colors.textMuted} />
      </Pressable>
      <Animated.View style={[animatedStyle, { backgroundColor: '#F8FAFC' }]}>
        <View style={styles.accordionContent}>
          {children}
        </View>
      </Animated.View>
    </View>
  );
}

export default function TravelPaymentScreen() {
  const { selectedTravelOffer, travelSearch } = useSuperAppStore();
  const [expandedSection, setExpandedSection] = useState<string | null>('UPI');
  const [donate, setDonate] = useState(true);
  const insets = useSafeAreaInsets();
  
  // Form states
  const [selectedUpi, setSelectedUpi] = useState('gpay');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [selectedBank, setSelectedBank] = useState<string | null>(null);

  const [isProcessing, setIsProcessing] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentStep, setPaymentStep] = useState(0);

  useEffect(() => {
    if (!selectedTravelOffer) {
      router.replace('/travel-results');
    }
  }, [selectedTravelOffer]);

  if (!selectedTravelOffer) return null;

  const displayPrice = selectedTravelOffer.price * travelSearch.travellers + (donate ? 10 : 0);

  const toggleSection = (section: string) => {
    HapticsService.trigger('selection');
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handlePayment = () => {
    HapticsService.trigger('medium');
    setShowPaymentModal(true);
    setPaymentStep(0);

    setTimeout(() => {
      setPaymentStep(1);
      setTimeout(() => {
        HapticsService.trigger('success');
        setPaymentStep(2);
        setTimeout(() => {
          setShowPaymentModal(false);
          router.push('/travel-confirmation');
        }, 1500);
      }, 3000);
    }, 2000);
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable 
            accessibilityRole="button" 
            accessibilityLabel="Go back" 
            onPress={() => { HapticsService.trigger('light'); router.back(); }} 
            style={styles.backButton}
            hitSlop={touchTargets.hitSlop}
          >
            <Feather name="arrow-left" size={24} color={colors.text} />
          </Pressable>
          <View>
            <Text style={styles.headerTitle}>Complete Payment</Text>
            <Text style={styles.headerSubtitle}>{travelSearch.originCity} → {travelSearch.destinationCity}</Text>
          </View>
        </View>
        <Text style={styles.headerPrice}>{formatCurrency(displayPrice)}</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* PCI-DSS Security Banner */}
        <View style={styles.securityBanner} accessibilityRole="summary">
          <MaterialCommunityIcons name="shield-check-outline" size={24} color="#10B981" />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.securityTitle}>100% Secure Checkout</Text>
            <Text style={styles.securitySub}>PCI-DSS Level 1 Compliant. Your data is encrypted.</Text>
          </View>
        </View>

        {/* Summary Block */}
        <View style={styles.summaryCard}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
            <Image source={{ uri: `https://images.kiwi.com/airlines/64/${selectedTravelOffer.airlineCode}.png` }} style={{ width: 24, height: 24, borderRadius: 4, marginRight: 8 }} />
            <Text style={styles.summaryTitle}>{selectedTravelOffer.airline} Flight</Text>
          </View>
          <Text style={styles.summarySub}>Class: {selectedTravelOffer.cabin || 'Economy'} | Date: {new Date(travelSearch.departureDate).toDateString()}</Text>
          <Text style={styles.summaryTraveller}>{travelSearch.travellers} Traveller(s)</Text>
        </View>

        {/* Donation Block */}
        <View style={styles.donationCard}>
          <View style={styles.donationTop}>
            <View style={styles.donationIconBox}>
              <MaterialCommunityIcons name="hand-heart" size={22} color="#D97706" />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.donationTitle}>Donate ₹10 to GOZY Foundation</Text>
              <Text style={styles.donationSub}>Earn ₹100 GOZY Cash</Text>
            </View>
            <Pressable onPress={() => { HapticsService.trigger('selection'); setDonate(!donate); }} hitSlop={touchTargets.hitSlop}>
              <MaterialCommunityIcons name={donate ? "checkbox-marked" : "checkbox-blank-outline"} size={26} color={donate ? colors.interactive : colors.textMuted} />
            </Pressable>
          </View>
        </View>

        <Text style={styles.sectionHeading}>PAYMENT OPTIONS</Text>

        {/* Accordions */}
        <View style={styles.paymentListContainer}>
          <AccordionItem 
            title="UPI Options" 
            subtitle="Pay via GPay, PhonePe, Paytm" 
            icon="qrcode-scan" 
            isExpanded={expandedSection === 'UPI'} 
            onPress={() => toggleSection('UPI')}
            badge="POPULAR"
          >
            <Text style={styles.formLabel}>Select UPI App</Text>
            <View style={styles.upiGrid}>
              {upiApps.map((app) => (
                <Pressable 
                  key={app.id} 
                  onPress={() => { HapticsService.trigger('selection'); setSelectedUpi(app.id); }} 
                  style={[styles.upiGridItem, selectedUpi === app.id && styles.upiGridItemActive]}
                >
                  <Image source={{ uri: app.logo }} style={{ width: 32, height: 32, borderRadius: 16 }} contentFit="contain" />
                  <Text style={[styles.upiGridItemText, selectedUpi === app.id && { color: colors.interactive }]}>{app.name}</Text>
                  {selectedUpi === app.id && (
                    <View style={styles.upiGridCheck}>
                      <MaterialCommunityIcons name="check-circle" size={16} color={colors.interactive} />
                    </View>
                  )}
                </Pressable>
              ))}
            </View>
          </AccordionItem>

          <AccordionItem 
            title="Credit & Debit Cards" 
            subtitle="Visa, MasterCard, Amex, RuPay" 
            icon="credit-card-outline" 
            isExpanded={expandedSection === 'CARDS'} 
            onPress={() => toggleSection('CARDS')}
          >
            <View style={styles.cardInputWrapper}>
              <View style={[styles.inputBox, { marginBottom: 12 }]}>
                <MaterialCommunityIcons name="credit-card" size={20} color={colors.textMuted} style={{ marginRight: 10 }} />
                <TextInput 
                  value={cardNumber} 
                  onChangeText={(val) => setCardNumber(val.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim())} 
                  placeholder="Card Number" 
                  keyboardType="number-pad" 
                  maxLength={19} 
                  style={styles.textInput} 
                />
              </View>
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <View style={[styles.inputBox, { flex: 1 }]}>
                  <TextInput value={cardExpiry} onChangeText={setCardExpiry} placeholder="MM/YY" keyboardType="number-pad" maxLength={5} style={styles.textInput} />
                </View>
                <View style={[styles.inputBox, { flex: 1 }]}>
                  <TextInput value={cardCvv} onChangeText={setCardCvv} placeholder="CVV" secureTextEntry keyboardType="number-pad" maxLength={4} style={styles.textInput} />
                  <MaterialCommunityIcons name="lock" size={16} color="#10B981" />
                </View>
              </View>
            </View>
          </AccordionItem>

          <AccordionItem 
            title="Net Banking" 
            subtitle="All major banks available" 
            icon="bank-outline" 
            isExpanded={expandedSection === 'NETBANK'} 
            onPress={() => toggleSection('NETBANK')}
          >
            <Text style={styles.formLabel}>Popular Banks</Text>
            <View style={styles.bankGrid}>
              {popularBanks.map((bank) => (
                <Pressable 
                  key={bank.id} 
                  onPress={() => { HapticsService.trigger('selection'); setSelectedBank(bank.id); }} 
                  style={[styles.bankGridItem, selectedBank === bank.id && styles.bankGridItemActive]}
                >
                  <Image source={{ uri: bank.logo }} style={{ width: 32, height: 32, borderRadius: 8, marginBottom: 8 }} contentFit="contain" />
                  <Text style={[styles.bankGridItemText, { textAlign: 'center' }]} numberOfLines={2}>{bank.name}</Text>
                  {selectedBank === bank.id && (
                    <View style={styles.bankGridCheck}>
                      <MaterialCommunityIcons name="check-circle" size={16} color={colors.interactive} />
                    </View>
                  )}
                </Pressable>
              ))}
            </View>
          </AccordionItem>
        </View>

        <View style={styles.termsBox}>
           <Text style={styles.termsText}>
             By proceeding to pay, you understand and agree with the <Text style={styles.linkText}>Terms of Service</Text>, <Text style={styles.linkText}>Privacy Policy</Text> and <Text style={styles.linkText}>User Agreement</Text> of GOZY.
           </Text>
        </View>

        {/* Spacer for sticky footer */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Sticky Bottom Footer */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <View style={styles.footerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.footerTotalLabel}>Total Pay</Text>
            <Text style={styles.footerTotalVal}>{formatCurrency(displayPrice)}</Text>
          </View>
          <Pressable 
            accessibilityRole="button"
            accessibilityLabel="Pay now securely"
            style={styles.payBtn} 
            onPress={handlePayment} 
            disabled={isProcessing}
            hitSlop={touchTargets.hitSlop}
          >
            {isProcessing ? <ActivityIndicator color="#FFF" /> : (
              <>
                <MaterialCommunityIcons name="lock" size={16} color="#FFFFFF" style={{ marginRight: 6 }} />
                <Text style={styles.payBtnText}>Pay Securely</Text>
              </>
            )}
          </Pressable>
        </View>
      </View>

      {/* Processing Modal */}
      <Modal visible={showPaymentModal} transparent animationType="fade">
        <View style={StyleSheet.absoluteFill}>
          <View style={styles.modalOverlay}>
             <View style={styles.modalCard}>
               {paymentStep === 0 && (
                 <View style={styles.modalContent}>
                   <MaterialCommunityIcons name="shield-lock" size={48} color={colors.interactive} style={{ marginBottom: 16 }} />
                   <Text style={styles.modalTitle}>Secure Checkout</Text>
                   <Text style={styles.modalSub}>Redirecting to bank gateway...</Text>
                   <ActivityIndicator size="large" color={colors.interactive} />
                 </View>
               )}
               {paymentStep === 1 && (
                 <View style={styles.modalContent}>
                   <MaterialCommunityIcons name="bank-transfer" size={48} color={colors.warning} style={{ marginBottom: 16 }} />
                   <Text style={styles.modalTitle}>Processing Payment</Text>
                   <Text style={styles.modalSub}>Please do not refresh or hit back.</Text>
                   <ActivityIndicator size="large" color={colors.warning} />
                 </View>
               )}
               {paymentStep === 2 && (
                 <View style={styles.modalContent}>
                   <View style={styles.successCircle}>
                     <MaterialCommunityIcons name="check" size={32} color={colors.success} />
                   </View>
                   <Text style={[styles.modalTitle, { color: colors.success }]}>Payment Successful!</Text>
                   <Text style={styles.modalSub}>Issuing tickets...</Text>
                 </View>
               )}
             </View>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  header: { 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', 
    paddingHorizontal: 20, paddingBottom: 14, paddingTop: 10,
    backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.line 
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  backButton: { marginRight: 16, padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: '900', color: colors.text },
  headerSubtitle: { fontSize: 12, color: colors.textMuted, marginTop: 2, fontWeight: '600' },
  headerPrice: { fontSize: 20, fontWeight: '900', color: colors.text },

  content: { padding: 16 },
  
  securityBanner: {
    flexDirection: 'row', backgroundColor: '#F0FDF4', borderWidth: 1, borderColor: '#34D399',
    padding: 12, borderRadius: radius.md, alignItems: 'center', marginBottom: 16,
  },
  securityTitle: { fontSize: 13, fontWeight: '800', color: '#065F46' },
  securitySub: { fontSize: 11, color: '#047857', marginTop: 2 },

  summaryCard: { 
    backgroundColor: colors.surface, borderRadius: radius.lg, padding: 18, marginBottom: 16, 
    borderWidth: 1, borderColor: colors.line, ...shadow.sm 
  },
  summaryTitle: { fontSize: 16, fontWeight: '900', color: colors.text },
  summarySub: { fontSize: 13, color: colors.textMuted, fontWeight: '600', marginTop: 8 },
  summaryTraveller: { fontSize: 13, color: colors.interactive, fontWeight: '800', marginTop: 4 },

  donationCard: { 
    backgroundColor: '#FFFBEB', borderRadius: radius.lg, padding: 16, marginBottom: 24, 
    borderWidth: 1, borderColor: '#FEF08A' 
  },
  donationTop: { flexDirection: 'row', alignItems: 'center' },
  donationIconBox: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FEF3C7', alignItems: 'center', justifyContent: 'center' },
  donationTitle: { fontSize: 14, fontWeight: '800', color: '#92400E' },
  donationSub: { fontSize: 12, color: '#B45309', marginTop: 2, fontWeight: '600' },

  sectionHeading: { fontSize: 12, fontWeight: '900', color: colors.textLight, marginBottom: 12, letterSpacing: 1 },

  paymentListContainer: { 
    backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1, 
    borderColor: colors.line, overflow: 'hidden' 
  },
  accordionContainer: { borderBottomWidth: 1, borderBottomColor: colors.line },
  accordionContainerActive: { backgroundColor: '#F8FAFC' },
  accordionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  iconCircle: { width: 40, height: 40, borderRadius: radius.sm, backgroundColor: colors.canvasMuted, alignItems: 'center', justifyContent: 'center' },
  accordionTitle: { fontSize: 15, fontWeight: '800', color: colors.text },
  accordionSub: { fontSize: 12, color: colors.textMuted, marginTop: 4 },
  badgeWrap: { backgroundColor: '#EEF2FF', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginLeft: 8 },
  badgeText: { fontSize: 9, fontWeight: '900', color: '#4338CA' },
  accordionContent: { padding: 16, paddingTop: 4 },
  
  formLabel: { fontSize: 12, fontWeight: '800', color: colors.textMuted, marginBottom: 12 },

  // UPI Grid
  upiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  upiGridItem: { 
    width: '48%', backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.line, 
    borderRadius: radius.md, padding: 12, alignItems: 'center', flexDirection: 'row', position: 'relative'
  },
  upiGridItemActive: { borderColor: colors.interactive, backgroundColor: '#EFF6FF' },
  upiGridItemText: { fontSize: 13, fontWeight: '700', color: colors.text, marginLeft: 12 },
  upiGridCheck: { position: 'absolute', top: -6, right: -6, backgroundColor: '#FFF', borderRadius: 10 },

  // Card Input
  cardInputWrapper: { gap: 12 },
  inputBox: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface,
    borderWidth: 1.5, borderColor: colors.lineStrong, borderRadius: radius.md,
    paddingHorizontal: 14, height: 52,
  },
  textInput: { flex: 1, fontSize: 16, color: colors.text, fontWeight: '700' },

  // Bank Grid
  bankGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  bankGridItem: { 
    width: '30%', backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.line, 
    borderRadius: radius.md, padding: 12, alignItems: 'center', position: 'relative'
  },
  bankGridItemActive: { borderColor: colors.interactive, backgroundColor: '#EFF6FF' },
  bankGridItemText: { fontSize: 11, fontWeight: '700', color: colors.textMuted, textAlign: 'center' },
  bankGridCheck: { position: 'absolute', top: -6, right: -6, backgroundColor: '#FFF', borderRadius: 10 },

  termsBox: { marginTop: 24, paddingHorizontal: 8 },
  termsText: { fontSize: 11, color: colors.textLight, lineHeight: 18, textAlign: 'center' },
  linkText: { color: colors.interactive, fontWeight: '700' },

  // Footer
  footer: { 
    position: 'absolute', bottom: 0, left: 0, right: 0, 
    backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.line,
    paddingHorizontal: 20, paddingTop: 16,
  },
  footerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  footerTotalLabel: { fontSize: 12, color: colors.textLight, fontWeight: '700' },
  footerTotalVal: { fontSize: 22, fontWeight: '900', color: colors.text },
  payBtn: { 
    flexDirection: 'row', backgroundColor: colors.interactive, borderRadius: radius.md, 
    paddingHorizontal: 24, height: 52, alignItems: 'center', justifyContent: 'center' 
  },
  payBtnText: { color: colors.white, fontSize: 16, fontWeight: '800' },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: colors.backdrop, justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalCard: { backgroundColor: colors.surface, borderRadius: radius.xl, width: '100%', padding: 32, ...shadow.lg },
  modalContent: { alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: '900', color: colors.text, marginBottom: 8, textAlign: 'center' },
  modalSub: { fontSize: 14, color: colors.textMuted, textAlign: 'center', marginBottom: 24 },
  successCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#DCFCE7', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
});
