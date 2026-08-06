import React, { useState } from 'react';
import {
  StyleSheet, Text, View, ScrollView, Pressable, Alert,
  Dimensions, Switch,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { HapticsService } from '@/src/services/secure-storage';

const { width: SW } = Dimensions.get('window');

// â”€â”€â”€ Plans â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const plans = [
  {
    id: 'lite',
    name: 'Premium Lite',
    monthlyPrice: 99,
    yearlyPrice: 79,
    tag: null,
    tagColor: '',
    tagBg: '',
    features: ['Exclusive Deals', 'Priority Support', '2x Gozy Coins', 'Early Access Offers'],
    btnLabel: 'Choose Lite',
    btnColor: '#1565C0',
    btnTextColor: '#FFFFFF',
    cardBg: '#FFFFFF',
    borderColor: '#E2E8F0',
    highlighted: false,
  },
  {
    id: 'plus',
    name: 'Premium Plus',
    monthlyPrice: 299,
    yearlyPrice: 239,
    tag: 'MOST POPULAR',
    tagColor: '#FFFFFF',
    tagBg: '#1565C0',
    features: ['Everything in Lite', 'Up to 20% Off Flights', 'Up to 35% Off Hotels', 'Extra Cashback & Offers', 'Travel Connect Premium', 'Free Travel Insurance'],
    btnLabel: 'Choose Plus',
    btnColor: '#1565C0',
    btnTextColor: '#FFFFFF',
    cardBg: '#FFFFFF',
    borderColor: '#1565C0',
    highlighted: true,
  },
  {
    id: 'elite',
    name: 'Premium Elite',
    monthlyPrice: 999,
    yearlyPrice: 799,
    tag: 'ELITE',
    tagColor: '#FFFFFF',
    tagBg: '#0D47A1',
    features: ['Everything in Plus', 'Airport Lounge Access', 'Premium Travel Concierge', 'Best Forex Rates', 'VIP Customer Support', 'Priority Services'],
    btnLabel: 'Choose Elite',
    btnColor: '#0D47A1',
    btnTextColor: '#FFFFFF',
    cardBg: '#FFFFFF',
    borderColor: '#90CAF9',
    highlighted: false,
  },
];

const benefitSections = [
  {
    icon: 'airplane-takeoff', label: 'Travel Benefits', color: '#1565C0', bg: '#E3F2FD',
    items: ['Up to 20% Off Flights', 'Up to 35% Off Hotels', 'Free Travel Insurance', 'Priority Check-in Deals', 'Exclusive Holiday Packages'],
  },
  {
    icon: 'food-fork-drink', label: 'Food Benefits', color: '#BF360C', bg: '#FBE9E7',
    items: ['50% OFF Food Orders', 'Free Delivery', 'Premium Restaurant Deals', "Members-only Offers"],
  },
  {
    icon: 'shopping', label: 'Shopping Benefits', color: '#4A148C', bg: '#EDE7F6',
    items: ['Extra Cashback', 'Premium Flash Sales', 'Early Product Access', 'Exclusive Brand Discounts'],
  },
  {
    icon: 'movie-open', label: 'Entertainment', color: '#B71C1C', bg: '#FFEBEE',
    items: ['Movie Ticket Discounts', 'Concert Presales', 'Event Pass Discounts', 'Premium Reels Features'],
  },
  {
    icon: 'earth', label: 'Forex Benefits', color: '#1B5E20', bg: '#E8F5E9',
    items: ['Best Exchange Rates', 'Zero Processing Fees', 'Travel Cards Discounts', 'Priority Delivery'],
  },
  {
    icon: 'robot', label: 'Tara Premium', color: '#1565C0', bg: '#E3F2FD',
    items: ['AI Trip Planner Pro', 'AI Budget Planner', 'Personal Travel Assistant', 'Smart Booking Suggestions'],
    badge: 'NEW',
  },
  {
    icon: 'account-group', label: 'Travel Connect Premium', color: '#7B1FA2', bg: '#F3E5F5',
    items: ['Verified Badge', 'Priority Matching', 'Exclusive Travel Groups', 'Unlimited Connections'],
  },
  {
    icon: 'trophy-award', label: 'Rewards & Coins', color: '#E65100', bg: '#FFF3E0',
    items: ['Earn 5X More Coins', 'Premium Cashback', 'Special Challenges', 'Bonus Referral Rewards'],
  },
  {
    icon: 'briefcase', label: 'Gozy Concierge', color: '#0D47A1', bg: '#E3F2FD',
    items: ['24/7 Concierge', 'Flight Changes', 'Hotel Assistance', 'Emergency Travel Support', 'Visa Guidance'],
    badge: 'ELITE',
  },
];

const whyGoReasons = [
  { icon: 'lock-clock', title: 'Priority Booking', desc: 'Lock the best slots 24 hours before regular users.' },
  { icon: 'cancel', title: 'Free Cancellation', desc: 'Cancel any booking, any time, with zero fees.' },
  { icon: 'alpha-g-circle', title: '2× Gozy Coins', desc: 'Earn double coins on every single booking you make.' },
  { icon: 'lightning-bolt', title: 'Early Access', desc: 'First look at flash deals before they go public.' },
  { icon: 'headset', title: 'Premium Support', desc: '24/7 dedicated concierge. Real humans, zero wait.' },
  { icon: 'eye-off-outline', title: 'Zero Ads', desc: 'A completely clean, distraction-free experience.' },
  { icon: 'gift', title: 'Exclusive Rewards', desc: "Member-only gifts, perks, and seasonal surprises." },
  { icon: 'tag-heart', title: 'Member-Only Deals', desc: 'Coupons and offers never shown to free users.' },
  { icon: 'chart-line', title: 'Insights Dashboard', desc: 'Track spending, savings, and coin history in one place.' },
];

const reviews = [
  { initials: 'MR', name: 'Mark R.', city: 'Delhi', text: 'Priority booking saved my Goa trip last minute. Nothing else comes close.' },
  { initials: 'SM', name: 'Sarah M.', city: 'Mumbai', text: 'Early-access flash deals got me 40% off a sold-out Coorg resort.' },
  { initials: 'AK', name: 'Arjun K.', city: 'Pune', text: 'Saved ₹4,000 last month alone. The 2× coins add up incredibly fast!' },
  { initials: 'NP', name: 'Neha P.', city: 'Bangalore', text: 'Free cancellation lets me book spontaneous trips without any anxiety.' },
  { initials: 'RV', name: 'Rahul V.', city: 'Hyderabad', text: 'Support resolved my issue at 2 AM in under 5 minutes. Unbelievable.' },
];

const faqItems = [
  'How does the free trial work?',
  'Can I cancel anytime?',
  'What payment methods are accepted?',
  'When will I be charged?',
];

const comparisonRows = [
  { feature: 'Travel Discounts', free: '✓', plus: '✓✓', elite: '✓✓✓' },
  { feature: 'Cashback', free: '✓', plus: '✓✓', elite: '✓✓✓' },
  { feature: 'Travel Connect', free: 'Basic', plus: 'Premium', elite: 'VIP' },
  { feature: 'Tara AI', free: 'Basic', plus: 'Advanced', elite: 'Concierge AI' },
  { feature: 'Lounge Access', free: '✗', plus: '✗', elite: '✓' },
  { feature: 'Concierge', free: '✗', plus: '✗', elite: '✓' },
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function PremiumScreen() {
  const insets = useSafeAreaInsets();
  const [isYearly, setIsYearly] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const getPrice = (plan: typeof plans[0]) => isYearly ? plan.yearlyPrice : plan.monthlyPrice;

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.headerBack}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#1E293B" />
        </Pressable>
        <View>
          <View style={styles.headerTitleRow}>
            <Text style={styles.headerTitle}>Gozy Premium</Text>
            <View style={styles.headerVerifiedBadge}>
              <MaterialCommunityIcons name="check-decagram" size={14} color="#60A5FA" />
            </View>
          </View>
          <Text style={styles.headerSubtitle}>Travel more. Save more. Enjoy more.</Text>
        </View>
        <View style={styles.headerStats}>
          <Text style={styles.headerStatValue}>₹6,070</Text>
          <Text style={styles.headerStatLabel}>Saved this month</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* ── Hero Banner (Holographic / Dark Mode) ── */}
        <Animated.View entering={FadeInDown.springify()} style={[styles.heroBanner, { overflow: 'hidden', borderWidth: 1, borderColor: '#FFD70050', backgroundColor: '#1E1E2C' }]}>
          <LinearGradient 
            colors={['#1E1E2C', '#000000', '#2E1F10']} 
            start={{ x: 0, y: 0 }} 
            end={{ x: 1, y: 1 }} 
            style={StyleSheet.absoluteFillObject} 
          />
          <LinearGradient 
            colors={['rgba(255,215,0,0.1)', 'transparent']} 
            start={{ x: 0.5, y: 0 }} 
            end={{ x: 0.5, y: 1 }} 
            style={StyleSheet.absoluteFillObject} 
          />
          <View style={styles.heroContent}>
            <View style={styles.heroBadgeRow}>
              <View style={[styles.heroBadge, { backgroundColor: '#FFD70020' }]}>
                <MaterialCommunityIcons name="crown" size={12} color="#FFD700" />
                <Text style={[styles.heroBadgeText, { color: '#FFD700' }]}>GOZY PREMIUM</Text>
              </View>
            </View>
            <Text style={[styles.heroTitle, { color: '#FFFFFF', textShadowColor: 'rgba(255,215,0,0.3)', textShadowOffset: {width: 0, height: 4}, textShadowRadius: 10 }]}>Exclusive Benefits{'\n'}Across Travel, Food,{'\n'}Shopping & More!</Text>
            <View style={styles.heroTagRow}>
              {['More Savings', 'Priority Support', 'Premium Experiences'].map((t) => (
                <View key={t} style={[styles.heroTag, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
                  <MaterialCommunityIcons name="check-circle" size={11} color="#FFD700" />
                  <Text style={[styles.heroTagText, { color: '#FFFFFF' }]}>{t}</Text>
                </View>
              ))}
            </View>
            <View style={styles.heroActions}>
              <Pressable style={[styles.heroTrialBtn, { backgroundColor: '#FFD700' }]} onPress={() => { HapticsService.trigger('success'); Alert.alert('Free Trial', 'Starting your 7-day free trial!'); }}>
                <Text style={[styles.heroTrialBtnText, { color: '#000000' }]}>Start 7-Day Free Trial</Text>
              </Pressable>
              <Pressable style={[styles.heroExploreBtn, { borderColor: '#FFD700', borderWidth: 1, backgroundColor: 'transparent' }]} onPress={() => HapticsService.trigger('selection')}>
                <Text style={[styles.heroExploreBtnText, { color: '#FFD700' }]}>Explore Benefits</Text>
              </Pressable>
            </View>
          </View>
          {/* Savings card */}
          <View style={styles.heroSavingsCard}>
            <Text style={styles.heroSavingsTitle}>Your Premium Savings</Text>
            <Text style={styles.heroSavingsPeriod}>This Month</Text>
            {[
              { icon: 'airplane', label: 'Flights Saved', amount: '₹2,450' },
              { icon: 'office-building', label: 'Hotels Saved', amount: '₹1,800' },
              { icon: 'food-fork-drink', label: 'Food Saved', amount: '₹620' },
              { icon: 'shopping', label: 'Shopping Saved', amount: '₹1,200' },
            ].map((item) => (
              <View key={item.label} style={styles.heroSavingsRow}>
                <MaterialCommunityIcons name={item.icon as any} size={12} color="#64748B" />
                <Text style={styles.heroSavingsLabel}>{item.label}</Text>
                <Text style={styles.heroSavingsAmount}>{item.amount}</Text>
              </View>
            ))}
            <View style={styles.heroSavingsTotalRow}>
              <Text style={styles.heroSavingsTotalLabel}>Total Saved</Text>
              <Text style={styles.heroSavingsTotalValue}>₹6,070</Text>
            </View>
            <View style={styles.heroSavingsWow}>
              <Text style={styles.heroSavingsWowText}>Wow! 🎉</Text>
            </View>
          </View>
        </Animated.View>

        {/* â”€â”€ Plan Toggle â”€â”€ */}
        <View style={styles.planToggleSection}>
          <View style={styles.planToggleRow}>
            <Text style={styles.planToggleLabel}>Choose Your Plan</Text>
            <View style={styles.billingToggle}>
              <Text style={[styles.billingLabel, !isYearly && styles.billingLabelActive]}>Monthly</Text>
              <Switch
                value={isYearly}
                onValueChange={setIsYearly}
                trackColor={{ false: '#CBD5E1', true: '#1565C0' }}
                thumbColor="#FFFFFF"
              />
              <Text style={[styles.billingLabel, isYearly && styles.billingLabelActive]}>Yearly</Text>
              {isYearly && <View style={styles.savingsBadge}><Text style={styles.savingsBadgeText}>Save up to 20%</Text></View>}
            </View>
          </View>

          {/* Plan Cards */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.plansScrollRow}>
            {plans.map((plan) => (
              <View key={plan.id} style={[
                styles.planCard,
                { borderColor: plan.borderColor, borderWidth: plan.highlighted ? 2 : 1 },
                plan.highlighted && styles.planCardHighlighted,
              ]}>
                {plan.tag && (
                  <View style={[styles.planTag, { backgroundColor: plan.tagBg }]}>
                    <Text style={[styles.planTagText, { color: plan.tagColor }]}>{plan.tag}</Text>
                  </View>
                )}
                <MaterialCommunityIcons name="crown" size={22} color={plan.highlighted ? '#F59E0B' : '#1565C0'} />
                <Text style={styles.planName}>{plan.name}</Text>
                <Text style={styles.planDesc}>{plan.highlighted ? 'The perfect travel & lifestyle membership' : plan.id === 'lite' ? 'Great for everyday savings' : 'The ultimate premium experience'}</Text>
                <View style={styles.planPriceRow}>
                  <Text style={styles.planCurrency}>₹</Text>
                  <Text style={styles.planPrice}>{getPrice(plan)}</Text>
                  <Text style={styles.planPeriod}>/month</Text>
                </View>
                {plan.features.map((feature) => (
                  <View key={feature} style={styles.planFeatureRow}>
                    <MaterialCommunityIcons name="check" size={13} color="#10B981" />
                    <Text style={styles.planFeatureText}>{feature}</Text>
                  </View>
                ))}
                <Pressable
                  style={[styles.planBtn, { backgroundColor: plan.highlighted ? '#1565C0' : 'transparent', borderWidth: plan.highlighted ? 0 : 1.5, borderColor: '#1565C0' }]}
                  onPress={() => Alert.alert(plan.name, `Starting ${plan.name} subscription...`)}
                >
                  <Text style={[styles.planBtnText, { color: plan.highlighted ? '#FFFFFF' : '#1565C0' }]}>{plan.btnLabel}</Text>
                </Pressable>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* â”€â”€ Stats Bar â”€â”€ */}
        <View style={styles.statsBar}>
          {[
            { value: '10K+', label: 'Active Members' },
            { value: '2×', label: 'Coins Earned' },
            { value: '40%', label: 'Avg Deal Saving' },
            { value: '4.8/5', label: 'Member Rating' },
          ].map((stat, i) => (
            <View key={stat.label} style={[styles.statItem, i < 3 && styles.statItemBorder]}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* â”€â”€ Benefit Sections â”€â”€ */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Premium Benefits</Text>
            <Pressable onPress={() => Alert.alert('All Benefits', 'View all premium benefits')}><Text style={styles.viewAll}>View All Benefits →</Text></Pressable>
          </View>
          <View style={styles.benefitsGrid}>
            {benefitSections.map((b, index) => (
              <Animated.View key={b.label} entering={FadeInUp.delay(index * 100).springify()} style={{ width: '48%' }}>
                <Pressable style={styles.benefitItem} onPress={() => { HapticsService.trigger('selection'); Alert.alert(b.label, b.items.join('\n')); }}>
                  <View style={[styles.benefitIcon, { backgroundColor: b.bg }]}>
                    <MaterialCommunityIcons name={b.icon as any} size={20} color={b.color} />
                    {b.badge && (
                      <View style={[styles.benefitBadge, { backgroundColor: b.badge === 'NEW' ? '#10B981' : '#0D47A1' }]}>
                        <Text style={styles.benefitBadgeText}>{b.badge}</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.benefitLabel}>{b.label}</Text>
                  <Text style={styles.benefitDesc}>{b.items[0]}, {b.items[1]}, {b.items[2]}</Text>
                  <Text style={styles.benefitExplore}>Explore →</Text>
                </Pressable>
              </Animated.View>
            ))}
          </View>
        </View>

        {/* â”€â”€ Why Go Premium â”€â”€ */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { marginBottom: 14 }]}>Why go Premium?</Text>
          <View style={styles.whyGrid}>
            {whyGoReasons.map((r) => (
              <View key={r.title} style={styles.whyItem}>
                <View style={styles.whyIconCircle}>
                  <MaterialCommunityIcons name={r.icon as any} size={18} color="#1565C0" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.whyTitle}>{r.title}</Text>
                  <Text style={styles.whyDesc}>{r.desc}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* â”€â”€ Comparison Table â”€â”€ */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { marginBottom: 14 }]}>Compare Plans</Text>
          <View style={styles.compTable}>
            <View style={[styles.compRow, styles.compHeaderRow]}>
              <Text style={[styles.compFeature, { color: '#FFFFFF', fontWeight: '900' }]}>Feature</Text>
              <Text style={[styles.compCell, { color: '#FFFFFF', fontWeight: '900' }]}>Free</Text>
              <Text style={[styles.compCell, { color: '#FFFFFF', fontWeight: '900' }]}>Plus</Text>
              <Text style={[styles.compCell, { color: '#FFFFFF', fontWeight: '900' }]}>Elite</Text>
            </View>
            {comparisonRows.map((row, i) => (
              <View key={row.feature} style={[styles.compRow, i % 2 === 0 && styles.compRowAlt]}>
                <Text style={styles.compFeature}>{row.feature}</Text>
                <Text style={styles.compCell}>{row.free}</Text>
                <Text style={[styles.compCell, { color: '#1565C0', fontWeight: '800' }]}>{row.plus}</Text>
                <Text style={[styles.compCell, { color: '#F59E0B', fontWeight: '800' }]}>{row.elite}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* â”€â”€ Reviews â”€â”€ */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { marginBottom: 4 }]}>Loved by Thousands</Text>
          <View style={styles.reviewStarsRow}>
            <Text style={styles.reviewScore}>4.8</Text>
            <View style={styles.starsRow}>
              {[...Array(5)].map((_, i) => (
                <MaterialCommunityIcons key={i} name="star" size={16} color="#F59E0B" />
              ))}
            </View>
            <Text style={styles.reviewCount}>10,000+ Premium Members</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingBottom: 4 }}>
            {reviews.map((r) => (
              <View key={r.name} style={styles.reviewCard}>
                <View style={styles.reviewAvatar}>
                  <Text style={styles.reviewAvatarText}>{r.initials}</Text>
                </View>
                <Text style={styles.reviewName}>{r.name}</Text>
                <Text style={styles.reviewCity}>{r.city}</Text>
                <Text style={styles.reviewText}>"{r.text}"</Text>
                <View style={styles.reviewBadge}>
                  <MaterialCommunityIcons name="check-decagram" size={10} color="#1565C0" />
                  <Text style={styles.reviewBadgeText}>Verified Premium</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* â”€â”€ FAQ â”€â”€ */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { marginBottom: 14 }]}>Frequently Asked Questions</Text>
          {faqItems.map((faq, idx) => (
            <Pressable key={faq} style={styles.faqItem} onPress={() => setExpandedFaq(expandedFaq === idx ? null : idx)}>
              <Text style={styles.faqQ}>{faq}</Text>
              <MaterialCommunityIcons name={expandedFaq === idx ? 'chevron-up' : 'chevron-down'} size={18} color="#64748B" />
              {expandedFaq === idx && (
                <Text style={styles.faqA}>
                  {idx === 0 ? 'You get 7 days free, no credit card required. Cancel anytime during the trial.' :
                    idx === 1 ? 'Yes! You can cancel anytime from your profile settings with no cancellation fees.' :
                      idx === 2 ? 'We accept UPI, debit/credit cards, net banking, and Gozy Wallet.' :
                        'After your free trial ends, you will be charged on the same date each month or year.'}
                </Text>
              )}
            </Pressable>
          ))}
        </View>

        {/* â”€â”€ Final CTA â”€â”€ */}
        <LinearGradient colors={['#0D47A1', '#1565C0', '#1976D2']} style={styles.finalCta}>
          <MaterialCommunityIcons name="crown" size={32} color="#F59E0B" style={{ marginBottom: 8 }} />
          <Text style={styles.finalCtaTitle}>Ready to travel like a pro?</Text>
          <Text style={styles.finalCtaSubtitle}>Join 10,000+ Premium members. Cancel anytime.</Text>
          {['✓ 7-day free trial', '✓ No credit card needed', '✓ Cancel anytime'].map((p) => (
            <Text key={p} style={styles.finalCtaPerk}>{p}</Text>
          ))}
          <Pressable style={styles.finalCtaBtn} onPress={() => Alert.alert('Free Trial', 'Starting your 7-day free trial now!')}>
            <Text style={styles.finalCtaBtnText}>Start 7-Day Free Trial</Text>
          </Pressable>
          <Text style={styles.finalCtaNote}>30-Day Money Back Guarantee · No hidden charges</Text>
        </LinearGradient>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

// â”€â”€â”€ Styles â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F8FAFC' },

  header: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14,
    backgroundColor: '#FFFFFF', gap: 12, borderBottomWidth: 1, borderBottomColor: '#F1F5F9',
  },
  headerBack: { padding: 4 },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  headerTitle: { fontSize: 18, fontWeight: '900', color: '#0F172A' },
  headerVerifiedBadge: { backgroundColor: '#E3F2FD', borderRadius: 10, padding: 3 },
  headerSubtitle: { fontSize: 11, color: '#64748B', fontWeight: '600', marginTop: 2 },
  headerStats: { marginLeft: 'auto', alignItems: 'flex-end' },
  headerStatValue: { fontSize: 16, fontWeight: '900', color: '#1565C0' },
  headerStatLabel: { fontSize: 8.5, color: '#64748B', fontWeight: '600' },

  scrollContent: { paddingBottom: 40 },

  heroBanner: {
    margin: 16, borderRadius: 20, padding: 16, flexDirection: 'row', gap: 12,
    shadowColor: '#1565C0', shadowOpacity: 0.3, shadowRadius: 12, elevation: 6,
  },
  heroContent: { flex: 1.2 },
  heroBadgeRow: { flexDirection: 'row', marginBottom: 10 },
  heroBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(245,158,11,0.2)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10, borderWidth: 1, borderColor: 'rgba(245,158,11,0.4)' },
  heroBadgeText: { fontSize: 9, fontWeight: '900', color: '#F59E0B', letterSpacing: 0.5 },
  heroTitle: { fontSize: 16, fontWeight: '900', color: '#FFFFFF', lineHeight: 22, marginBottom: 10 },
  heroTagRow: { gap: 5, marginBottom: 14 },
  heroTag: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  heroTagText: { fontSize: 10, color: 'rgba(255,255,255,0.85)', fontWeight: '600' },
  heroActions: { gap: 8 },
  heroTrialBtn: { backgroundColor: '#FFFFFF', paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  heroTrialBtnText: { fontSize: 12, fontWeight: '900', color: '#1565C0' },
  heroExploreBtn: { borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.6)', paddingVertical: 8, borderRadius: 12, alignItems: 'center' },
  heroExploreBtnText: { fontSize: 12, fontWeight: '800', color: '#FFFFFF' },

  heroSavingsCard: { flex: 0.9, backgroundColor: '#FFFFFF', borderRadius: 14, padding: 12 },
  heroSavingsTitle: { fontSize: 11, fontWeight: '900', color: '#0F172A', marginBottom: 1 },
  heroSavingsPeriod: { fontSize: 9, color: '#64748B', fontWeight: '600', marginBottom: 8 },
  heroSavingsRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 5 },
  heroSavingsLabel: { flex: 1, fontSize: 9, color: '#64748B', fontWeight: '600' },
  heroSavingsAmount: { fontSize: 10, fontWeight: '800', color: '#0F172A' },
  heroSavingsTotalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#F1F5F9', paddingTop: 8, marginTop: 4 },
  heroSavingsTotalLabel: { fontSize: 10, fontWeight: '900', color: '#0F172A' },
  heroSavingsTotalValue: { fontSize: 15, fontWeight: '900', color: '#1565C0' },
  heroSavingsWow: { backgroundColor: '#DCFCE7', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, alignSelf: 'flex-end', marginTop: 4 },
  heroSavingsWowText: { fontSize: 9, fontWeight: '900', color: '#166534' },

  planToggleSection: { backgroundColor: '#FFFFFF', margin: 16, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: '#F1F5F9', shadowColor: '#000', shadowOpacity: 0.03, elevation: 2 },
  planToggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  planToggleLabel: { fontSize: 15, fontWeight: '900', color: '#0F172A' },
  billingToggle: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  billingLabel: { fontSize: 11, fontWeight: '700', color: '#94A3B8' },
  billingLabelActive: { color: '#1565C0', fontWeight: '900' },
  savingsBadge: { backgroundColor: '#DCFCE7', paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8 },
  savingsBadgeText: { fontSize: 9, fontWeight: '900', color: '#166534' },

  plansScrollRow: { gap: 14, paddingBottom: 4 },
  planCard: {
    width: SW * 0.6, backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16, gap: 8,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  planCardHighlighted: {
    shadowColor: '#1565C0', shadowOpacity: 0.2, shadowRadius: 10, elevation: 4,
  },
  planTag: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginBottom: 4 },
  planTagText: { fontSize: 9, fontWeight: '900', letterSpacing: 0.5 },
  planName: { fontSize: 14, fontWeight: '900', color: '#0F172A' },
  planDesc: { fontSize: 10, color: '#64748B', fontWeight: '600' },
  planPriceRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 2, marginVertical: 4 },
  planCurrency: { fontSize: 14, fontWeight: '800', color: '#1565C0', marginBottom: 3 },
  planPrice: { fontSize: 28, fontWeight: '900', color: '#0F172A' },
  planPeriod: { fontSize: 11, color: '#94A3B8', fontWeight: '600', marginBottom: 4 },
  planFeatureRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  planFeatureText: { fontSize: 11, color: '#334155', fontWeight: '600', flex: 1 },
  planBtn: { marginTop: 8, paddingVertical: 11, borderRadius: 12, alignItems: 'center' },
  planBtnText: { fontSize: 13, fontWeight: '900' },

  statsBar: {
    flexDirection: 'row', backgroundColor: '#0D47A1', marginHorizontal: 16,
    borderRadius: 16, padding: 14, marginBottom: 16,
    shadowColor: '#1565C0', shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
  },
  statItem: { flex: 1, alignItems: 'center', gap: 3 },
  statItemBorder: { borderRightWidth: 1, borderRightColor: 'rgba(255,255,255,0.2)' },
  statValue: { fontSize: 14, fontWeight: '900', color: '#FFFFFF' },
  statLabel: { fontSize: 8.5, color: 'rgba(255,255,255,0.75)', fontWeight: '600', textAlign: 'center' },

  section: {
    backgroundColor: '#FFFFFF', borderRadius: 20, marginHorizontal: 16, marginBottom: 16,
    padding: 16, borderWidth: 1, borderColor: '#F1F5F9', shadowColor: '#000', shadowOpacity: 0.03, elevation: 1,
  },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { fontSize: 15, fontWeight: '900', color: '#0F172A' },
  viewAll: { fontSize: 11, fontWeight: '800', color: '#1565C0' },

  benefitsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  benefitItem: { width: '48%', borderWidth: 1, borderColor: '#F1F5F9', borderRadius: 14, padding: 12, gap: 4 },
  benefitIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 4, position: 'relative' },
  benefitBadge: { position: 'absolute', top: -4, right: -4, paddingHorizontal: 5, paddingVertical: 2, borderRadius: 6 },
  benefitBadgeText: { fontSize: 7, fontWeight: '900', color: '#FFFFFF' },
  benefitLabel: { fontSize: 12, fontWeight: '900', color: '#0F172A' },
  benefitDesc: { fontSize: 9, color: '#64748B', fontWeight: '600', lineHeight: 13 },
  benefitExplore: { fontSize: 10, fontWeight: '800', color: '#1565C0', marginTop: 4 },

  whyGrid: { gap: 12 },
  whyItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  whyIconCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#E3F2FD', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  whyTitle: { fontSize: 13, fontWeight: '800', color: '#0F172A', marginBottom: 2 },
  whyDesc: { fontSize: 11, color: '#64748B', fontWeight: '600', lineHeight: 16 },

  compTable: { borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#E2E8F0' },
  compRow: { flexDirection: 'row', paddingHorizontal: 10, paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: '#F1F5F9' },
  compHeaderRow: { backgroundColor: '#1565C0' },
  compRowAlt: { backgroundColor: '#F8FAFC' },
  compFeature: { flex: 2, fontSize: 11, fontWeight: '700', color: '#334155' },
  compCell: { flex: 1, fontSize: 11, fontWeight: '700', color: '#64748B', textAlign: 'center' },

  reviewStarsRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  reviewScore: { fontSize: 28, fontWeight: '900', color: '#0F172A' },
  starsRow: { flexDirection: 'row', gap: 2 },
  reviewCount: { fontSize: 10, color: '#64748B', fontWeight: '600' },
  reviewCard: {
    width: SW * 0.58, backgroundColor: '#F8FAFC', borderRadius: 16, padding: 14,
    borderWidth: 1, borderColor: '#E2E8F0', gap: 4,
  },
  reviewAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#1565C0', alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  reviewAvatarText: { fontSize: 12, fontWeight: '900', color: '#FFFFFF' },
  reviewName: { fontSize: 12, fontWeight: '900', color: '#0F172A' },
  reviewCity: { fontSize: 10, color: '#64748B', fontWeight: '600' },
  reviewText: { fontSize: 11, color: '#334155', fontWeight: '600', lineHeight: 16, marginTop: 4 },
  reviewBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  reviewBadgeText: { fontSize: 9, color: '#1565C0', fontWeight: '800' },

  faqItem: { borderBottomWidth: 0.5, borderBottomColor: '#F1F5F9', paddingVertical: 12, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  faqQ: { flex: 1, fontSize: 13, fontWeight: '700', color: '#0F172A' },
  faqA: { width: '100%', fontSize: 11, color: '#64748B', fontWeight: '600', lineHeight: 18, marginTop: 8 },

  finalCta: {
    margin: 16, borderRadius: 24, padding: 24, alignItems: 'center',
    shadowColor: '#1565C0', shadowOpacity: 0.3, shadowRadius: 12, elevation: 6,
  },
  finalCtaTitle: { fontSize: 20, fontWeight: '900', color: '#FFFFFF', textAlign: 'center', marginBottom: 6 },
  finalCtaSubtitle: { fontSize: 12, color: 'rgba(255,255,255,0.8)', fontWeight: '600', textAlign: 'center', marginBottom: 14 },
  finalCtaPerk: { fontSize: 11, color: 'rgba(255,255,255,0.9)', fontWeight: '700', marginBottom: 4 },
  finalCtaBtn: { backgroundColor: '#FFFFFF', paddingVertical: 14, paddingHorizontal: 40, borderRadius: 16, marginTop: 16, marginBottom: 8 },
  finalCtaBtnText: { fontSize: 14, fontWeight: '900', color: '#1565C0' },
  finalCtaNote: { fontSize: 9.5, color: 'rgba(255,255,255,0.7)', fontWeight: '600', textAlign: 'center' },
});

