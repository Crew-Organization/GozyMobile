import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Modal,
  TextInput,
  Alert,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, Layout, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { useApp } from '@/src/context/app-context';
import { HapticsService } from '@/src/services/secure-storage';
import { colors, radius, spacing, typography } from '@/src/theme/tokens';

const { width: screenWidth } = Dimensions.get('window');

type TransactionItem = {
  id: string;
  title: string;
  amount: number;
  type: 'credit' | 'debit';
  date: string;
  category: string;
};

export default function WalletScreen() {
  const insets = useSafeAreaInsets();
  const { walletBalance, setWalletBalance, addMoney } = useApp();

  // Simulated local states that persist during the session
  const [cashbackBalance, setCashbackBalance] = useState(850);
  const [coinsBalance, setCoinsBalance] = useState(4320);
  const [rewardPoints, setRewardPoints] = useState(1200);
  const [flightsCredits, setFlightsCredits] = useState(5000);
  const [hotelCredits, setHotelCredits] = useState(2500);
  const [vouchersCount, setVouchersCount] = useState(3);
  const [isPremiumActive, setIsPremiumActive] = useState(false);
  const [isBaliTripSettled, setIsBaliTripSettled] = useState(false);

  // Local transactions list (cloned from context initially, can append actions)
  const [txns, setTxns] = useState<TransactionItem[]>([
    { id: '1', title: 'Flight Booking (IndiGo)', amount: 4500, type: 'debit', date: 'Today, 10:30 AM', category: 'travel' },
    { id: '2', title: 'Food Order (Biryani House)', amount: 350, type: 'debit', date: 'Today, 01:15 PM', category: 'food' },
    { id: '3', title: 'Movie Ticket (PVR)', amount: 600, type: 'debit', date: 'Today, 08:45 PM', category: 'entertainment' },
  ]);

  // Modal control states
  const [addMoneyModalVisible, setAddMoneyModalVisible] = useState(false);
  const [addAmountInput, setAddAmountInput] = useState('');
  const [showForexModal, setShowForexModal] = useState(false);
  const [forexAmount, setForexAmount] = useState('100');
  const [forexCurrency, setForexCurrency] = useState<'USD' | 'EUR' | 'AED' | 'GBP'>('USD');
  const [showGiftCardModal, setShowGiftCardModal] = useState(false);
  const [selectedGiftCard, setSelectedGiftCard] = useState<string | null>(null);

  // Interactive Settle Group Expense
  const handleSettleBaliTrip = () => {
    if (isBaliTripSettled) {
      Alert.alert('Already Settled', 'Your Bali Trip expense split has already been settled.');
      return;
    }

    Alert.alert(
      'Settle Bali Trip split',
      'This will pay ₹4,500 using your available wallet balance. Do you want to proceed?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Pay Now',
          onPress: () => {
            if (walletBalance < 4500) {
              Alert.alert('Insufficient Balance', 'Please add money to your wallet first.');
              return;
            }
            setWalletBalance((prev) => prev - 4500);
            setIsBaliTripSettled(true);
            const newTxn: TransactionItem = {
              id: `settle-${Date.now()}`,
              title: 'Settle Expense (Bali Trip)',
              amount: 4500,
              type: 'debit',
              date: 'Just now',
              category: 'travel',
            };
            setTxns((prev) => [newTxn, ...prev]);
            Alert.alert('Success 🎉', 'Bali Trip expense split has been successfully settled!');
          },
        },
      ]
    );
  };

  // Interactive Add Money Flow
  const handleAddMoneyConfirm = () => {
    const amt = parseFloat(addAmountInput);
    if (isNaN(amt) || amt <= 0) {
      Alert.alert('Error', 'Please enter a valid amount.');
      return;
    }
    addMoney(amt); // Updates context and saves mock transaction
    setAddMoneyModalVisible(false);
    setAddAmountInput('');
    Alert.alert('Success 🎉', `₹${amt} has been successfully added to your Gozy Wallet.`);
  };

  // Interactive Redeem Cashback
  const handleRedeemCashback = () => {
    if (cashbackBalance <= 0) {
      Alert.alert('Redeemed', 'No cashback balance available for redemption.');
      return;
    }
    Alert.alert(
      'Redeem Cashback',
      `Would you like to transfer your ₹${cashbackBalance} cashback balance to your Gozy Wallet?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Redeem',
          onPress: () => {
            setWalletBalance((prev) => prev + cashbackBalance);
            const newTxn: TransactionItem = {
              id: `cashback-${Date.now()}`,
              title: 'Cashback Redeemed',
              amount: cashbackBalance,
              type: 'credit',
              date: 'Just now',
              category: 'rewards',
            };
            setTxns((prev) => [newTxn, ...prev]);
            setCashbackBalance(0);
            Alert.alert('Success 🎉', 'Cashback has been transferred to your wallet balance!');
          },
        },
      ]
    );
  };

  // Interactive Purchase Premium membership
  const handleJoinPremium = () => {
    router.push('/(profile)/premium');
  };

  // Interactive Forex rates converter
  const getRate = () => {
    if (forexCurrency === 'USD') return 83.40;
    if (forexCurrency === 'EUR') return 90.12;
    if (forexCurrency === 'AED') return 22.73;
    return 105.15;
  };

  const handleBuyForexConfirm = () => {
    const amt = parseFloat(forexAmount);
    if (isNaN(amt) || amt <= 0) {
      Alert.alert('Error', 'Please enter a valid amount.');
      return;
    }
    const rate = getRate();
    const inrValue = Math.round(amt * rate);
    Alert.alert(
      'Confirm Forex Purchase',
      `Buy ${forexCurrency} ${amt} for ₹${inrValue.toLocaleString()}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Buy Now',
          onPress: () => {
            if (walletBalance < inrValue) {
              Alert.alert('Insufficient Balance', 'Please add money to your wallet first.');
              return;
            }
            setWalletBalance((prev) => prev - inrValue);
            const newTxn: TransactionItem = {
              id: `forex-${Date.now()}`,
              title: `Buy Forex (${forexCurrency} ${amt})`,
              amount: inrValue,
              type: 'debit',
              date: 'Just now',
              category: 'forex',
            };
            setTxns((prev) => [newTxn, ...prev]);
            setShowForexModal(false);
            Alert.alert('Success 🎉', `You purchased ${forexCurrency} ${amt}. Your doorstep delivery order is scheduled.`);
          },
        },
      ]
    );
  };

  // Interactive Gift Card Purchase
  const handleBuyGiftCardConfirm = (brand: string, price: number) => {
    Alert.alert(
      `Buy ${brand} Gift Card`,
      `Purchase ₹${price} gift card using your available wallet balance?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Purchase',
          onPress: () => {
            if (walletBalance < price) {
              Alert.alert('Insufficient Balance', 'Please add money to your wallet first.');
              return;
            }
            setWalletBalance((prev) => prev - price);
            const newTxn: TransactionItem = {
              id: `gift-${Date.now()}`,
              title: `${brand} Gift Card Purchase`,
              amount: price,
              type: 'debit',
              date: 'Just now',
              category: 'giftcard',
            };
            setTxns((prev) => [newTxn, ...prev]);
            setShowGiftCardModal(false);
            Alert.alert('Gift Card Unlocked 🎁', `Code successfully sent to your registered email and mobile!`);
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.mainContainer, { paddingTop: insets.top }]}>
      {/* â”€â”€â”€ Header â”€â”€â”€ */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.headerIcon}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#1E293B" />
        </Pressable>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Gozy Wallet</Text>
          <View style={styles.secureBadge}>
            <MaterialCommunityIcons name="shield-check" size={14} color="#1565C0" />
            <Text style={styles.secureText}>Secure & Encrypted</Text>
          </View>
        </View>
        <Pressable style={styles.helpButton} onPress={() => Alert.alert('Support', '24/7 Gozy Wallet Help Desk initiated.')}>
          <MaterialCommunityIcons name="help-circle-outline" size={20} color="#1565C0" />
          <Text style={styles.helpText}>Help & Support</Text>
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ─── Balance Hero Card (Skeuomorphic Glassmorphism) ─── */}
        <Animated.View style={[styles.heroCard, { backgroundColor: '#111827', borderWidth: 1, borderColor: '#374151', borderRadius: 20, overflow: 'hidden' }]}>
          <LinearGradient
            colors={['rgba(255,255,255,0.15)', 'rgba(255,255,255,0.02)', 'transparent']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFillObject}
          />
          <View style={styles.heroCardHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Text style={[styles.heroCardLabel, { color: 'rgba(255,255,255,0.7)' }]}>GOZYPAY BALANCE</Text>
              <MaterialCommunityIcons name="shield-check" size={16} color="rgba(255,255,255,0.7)" />
            </View>
            <View style={[styles.premiumBadgeIndicator, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
              <Text style={[styles.premiumBadgeIndicatorText, { color: '#FFF' }]}>NFC READY</Text>
            </View>
          </View>
          <Text style={[styles.heroCardBalance, { color: '#FFFFFF', fontSize: 38, letterSpacing: -1, textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 8 }]} numberOfLines={1} adjustsFontSizeToFit>₹{walletBalance.toLocaleString('en-IN')}.00</Text>
          <Text style={[styles.updatedText, { color: 'rgba(255,255,255,0.5)' }]}>Valid Thru 12/29</Text>

          <View style={[styles.heroCardActions, { borderTopWidth: 1, borderColor: 'rgba(255,255,255,0.1)', paddingTop: 16, marginTop: 16 }]}>
            <Pressable style={styles.quickIconBtn} onPress={() => { HapticsService.trigger('heavy'); setAddMoneyModalVisible(true); }}>
              <View style={[styles.quickIconBg, { backgroundColor: 'rgba(255,255,255,0.15)' }]}><MaterialCommunityIcons name="plus" size={20} color="#FFF" /></View>
              <Text style={[styles.quickIconText, { color: '#FFF' }]}>Add</Text>
            </Pressable>
            <Pressable style={styles.quickIconBtn} onPress={() => { HapticsService.trigger('heavy'); Alert.alert('Send Money', 'Transfer money instantly via phone, contacts, or bank Account.'); }}>
              <View style={[styles.quickIconBg, { backgroundColor: 'rgba(255,255,255,0.15)' }]}><MaterialCommunityIcons name="arrow-up-right" size={20} color="#FFF" /></View>
              <Text style={[styles.quickIconText, { color: '#FFF' }]}>Send</Text>
            </Pressable>
            <Pressable style={styles.quickIconBtn} onPress={() => { HapticsService.trigger('heavy'); Alert.alert('Receive Money', 'Show your UPI QR code or phone number to receive money.'); }}>
              <View style={[styles.quickIconBg, { backgroundColor: 'rgba(255,255,255,0.15)' }]}><MaterialCommunityIcons name="arrow-down-left" size={20} color="#FFF" /></View>
              <Text style={[styles.quickIconText, { color: '#FFF' }]}>Receive</Text>
            </Pressable>
            <Pressable style={styles.quickIconBtn} onPress={() => { HapticsService.trigger('heavy'); Alert.alert('History', 'Filter statement files or view full ledger.'); }}>
              <View style={[styles.quickIconBg, { backgroundColor: 'rgba(255,255,255,0.15)' }]}><MaterialCommunityIcons name="history" size={20} color="#FFF" /></View>
              <Text style={[styles.quickIconText, { color: '#FFF' }]}>History</Text>
            </Pressable>
          </View>
        </Animated.View>

        {/* ─── Quick Actions Grid ─── */}
        <View style={styles.cardContainer}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <Pressable onPress={() => Alert.alert('Quick Actions', 'All digital asset triggers unlocked.')}>
              <Text style={styles.viewAllText}>View All →</Text>
            </Pressable>
          </View>
          <View style={styles.quickActionsGrid}>
            <Pressable style={styles.actionGridItem} onPress={() => setAddMoneyModalVisible(true)}>
              <View style={[styles.actionGridIconBg, { backgroundColor: '#E3F2FD' }]}>
                <MaterialCommunityIcons name="plus-circle-outline" size={22} color="#1565C0" />
              </View>
              <Text style={styles.actionGridLabel}>Add Money</Text>
            </Pressable>
            <Pressable style={styles.actionGridItem} onPress={() => Alert.alert('Bank Transfer', 'Instantly wire funds to any savings/current account.')}>
              <View style={[styles.actionGridIconBg, { backgroundColor: '#F0FDF4' }]}>
                <MaterialCommunityIcons name="bank-outline" size={22} color="#16A34A" />
              </View>
              <Text style={styles.actionGridLabel}>Bank Transfer</Text>
            </Pressable>
            <Pressable style={styles.actionGridItem} onPress={() => Alert.alert('UPI', 'Verify and send money to any external virtual payment address.')}>
              <View style={[styles.actionGridIconBg, { backgroundColor: '#EFF6FF' }]}>
                <MaterialCommunityIcons name="flash-outline" size={22} color="#2563EB" />
              </View>
              <Text style={styles.actionGridLabel}>UPI</Text>
            </Pressable>
            <Pressable style={styles.actionGridItem} onPress={() => Alert.alert('Manage Cards', 'Attach, configure, or delete credit/debit cards.')}>
              <View style={[styles.actionGridIconBg, { backgroundColor: '#FDF2F8' }]}>
                <MaterialCommunityIcons name="credit-card-outline" size={22} color="#DB2777" />
              </View>
              <Text style={styles.actionGridLabel}>Cards</Text>
            </Pressable>
            <Pressable style={styles.actionGridItem} onPress={() => setShowForexModal(true)}>
              <View style={[styles.actionGridIconBg, { backgroundColor: '#FFF7ED' }]}>
                <MaterialCommunityIcons name="earth" size={22} color="#EA580C" />
              </View>
              <Text style={styles.actionGridLabel}>Forex</Text>
            </Pressable>
            <Pressable style={styles.actionGridItem} onPress={() => setShowGiftCardModal(true)}>
              <View style={[styles.actionGridIconBg, { backgroundColor: '#E8F5E9' }]}>
                <MaterialCommunityIcons name="gift-outline" size={22} color="#2E7D32" />
              </View>
              <Text style={styles.actionGridLabel}>Gift Cards</Text>
            </Pressable>
            <Pressable style={styles.actionGridItem} onPress={() => Alert.alert('More Utilities', 'Unlock Split-bills, Wallet credits, and Insurances.')}>
              <View style={[styles.actionGridIconBg, { backgroundColor: '#F8FAFC' }]}>
                <MaterialCommunityIcons name="dots-horizontal-circle-outline" size={22} color="#64748B" />
              </View>
              <Text style={styles.actionGridLabel}>More</Text>
            </Pressable>
          </View>
        </View>

        {/* â”€â”€â”€ Wallet Overview Grid â”€â”€â”€ */}
        <View style={styles.cardContainer}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Wallet Overview</Text>
            <Pressable onPress={() => Alert.alert('Overview', 'Full wallet overview and analytics.')}
            >
              <Text style={styles.viewAllText}>View All →</Text>
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -4 }} contentContainerStyle={{ gap: 10, paddingHorizontal: 4 }}>
            <View style={styles.overviewCard}>
              <View style={[styles.overviewIconBg, { backgroundColor: '#E3F2FD' }]}>
                <MaterialCommunityIcons name="wallet-outline" size={20} color="#1565C0" />
              </View>
              <Text style={styles.overviewCardLabel}>Wallet Balance</Text>
              <Text style={styles.overviewCardValue}>₹{walletBalance.toLocaleString('en-IN')}</Text>
              <Text style={styles.overviewCardSub}>Available</Text>
            </View>

            <View style={styles.overviewCard}>
              <View style={[styles.overviewIconBg, { backgroundColor: '#FFF3E0' }]}>
                <MaterialCommunityIcons name="alpha-c-circle-outline" size={20} color="#E65100" />
              </View>
              <Text style={styles.overviewCardLabel}>Gozy Coins</Text>
              <Text style={styles.overviewCardValue}>{coinsBalance.toLocaleString()}</Text>
              <Text style={styles.overviewCardSub}>Earned Coins</Text>
            </View>

            <View style={styles.overviewCard}>
              <View style={[styles.overviewIconBg, { backgroundColor: '#E8F5E9' }]}>
                <MaterialCommunityIcons name="star-outline" size={20} color="#2E7D32" />
              </View>
              <Text style={styles.overviewCardLabel}>Reward Points</Text>
              <Text style={styles.overviewCardValue}>{rewardPoints.toLocaleString()}</Text>
              <Text style={styles.overviewCardSub}>Total Points</Text>
            </View>

            <Pressable style={styles.overviewCard} onPress={handleRedeemCashback}>
              <View style={[styles.overviewIconBg, { backgroundColor: '#FCE4EC' }]}>
                <MaterialCommunityIcons name="cash-multiple" size={20} color="#C62828" />
              </View>
              <Text style={styles.overviewCardLabel}>Cashback</Text>
              <Text style={styles.overviewCardValue}>₹{cashbackBalance}</Text>
              <Text style={styles.overviewCardSub}>Tap to Redeem 💰</Text>
            </Pressable>
          </ScrollView>
        </View>

        {/* â”€â”€â”€ Travel Wallet Card â”€â”€â”€ */}
        <View style={styles.cardContainer}>
          <View style={styles.sectionHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <MaterialCommunityIcons name="airplane-takeoff" size={20} color="#1565C0" />
              <Text style={styles.sectionTitle}>Travel Wallet</Text>
            </View>
            <Pressable onPress={() => Alert.alert('Travel Wallet', 'Manage active vouchers & credits.')}>
              <Text style={styles.viewAllText}>Manage Travel Credits →</Text>
            </Pressable>
          </View>

          <View style={styles.travelCreditsRow}>
            <View style={styles.travelCreditItem}>
              <Text style={styles.travelCreditLabel}>Flights Credits</Text>
              <Text style={styles.travelCreditValue}>₹{flightsCredits.toLocaleString('en-IN')}</Text>
              <Text style={styles.travelCreditSub}>Available</Text>
            </View>
            <View style={styles.travelCreditDivider} />
            <View style={styles.travelCreditItem}>
              <Text style={styles.travelCreditLabel}>Hotel Credits</Text>
              <Text style={styles.travelCreditValue}>₹{hotelCredits.toLocaleString('en-IN')}</Text>
              <Text style={styles.travelCreditSub}>Available</Text>
            </View>
            <View style={styles.travelCreditDivider} />
            <View style={styles.travelCreditItem}>
              <Text style={styles.travelCreditLabel}>Travel Vouchers</Text>
              <Text style={styles.travelCreditValue}>{vouchersCount}</Text>
              <Text style={styles.travelCreditSub}>Active Vouchers</Text>
            </View>
          </View>
        </View>

        {/* â”€â”€â”€ Gozy Coins panel â”€â”€â”€ */}
        <View style={styles.cardContainer}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Gozy Coins</Text>
            <Pressable onPress={() => Alert.alert('Coins History', 'View detailed statement of Gozy rewards.')}>
              <Text style={styles.viewAllText}>View All →</Text>
            </Pressable>
          </View>

          <View style={styles.coinsSplitCard}>
            <View style={styles.coinsLeftPanel}>
              <View style={[styles.coinsInnerCard, { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0' }]}>
                <MaterialCommunityIcons name="trophy-award" size={28} color="#FFD700" />
                <Text style={styles.coinsCardBalance}>{coinsBalance}</Text>
                <Text style={styles.coinsCardLabel}>Gozy Coins</Text>
                <Text style={styles.coinsCardDetail}>Earn Coins on every booking & transaction</Text>
              </View>
            </View>

            <View style={styles.coinsRightPanel}>
              {[
                { label: 'Flight Bookings', coins: '150 Coins' },
                { label: 'Hotel Bookings', coins: '100 Coins' },
                { label: 'Food Orders', coins: '50 Coins' },
                { label: 'Shopping', coins: '100 Coins' },
                { label: 'Travel Connect', coins: '80 Coins' },
                { label: 'Referrals', coins: '200 Coins' },
              ].map((item, idx) => (
                <View key={idx} style={styles.coinsEarnRow}>
                  <Text style={styles.coinsEarnLabel}>{item.label}</Text>
                  <Text style={styles.coinsEarnValue}>Earn up to {item.coins}</Text>
                </View>
              ))}
            </View>
          </View>

          <Pressable style={styles.outlinedCoinsBtn} onPress={() => Alert.alert('Redeem Coins', 'Simulating coins redemption... Coins can be used as flight/hotel discounts!')}>
            <Text style={styles.outlinedCoinsBtnText}>Redeem Coins</Text>
          </Pressable>
        </View>

        {/* â”€â”€â”€ Forex Center Panel â”€â”€â”€ */}
        <View style={styles.cardContainer}>
          <View style={styles.sectionHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <MaterialCommunityIcons name="earth" size={20} color="#1565C0" />
              <Text style={styles.sectionTitle}>Forex Center</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={styles.liveIndicatorBadge}>
                <View style={styles.liveIndicatorDot} />
                <Text style={styles.liveIndicatorText}>Live Rates</Text>
              </View>
              <Pressable onPress={() => Alert.alert('Forex Rates', 'Live Interbank Forex feeds.')}>
                <Text style={styles.viewAllText}>View All →</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.forexSplitRow}>
            <View style={styles.forexRatesTable}>
              {[
                { code: 'USD', flag: '🇺🇸', name: 'US Dollar', rate: '₹83.40' },
                { code: 'EUR', flag: '🇪🇺', name: 'Euro', rate: '₹90.12' },
                { code: 'AED', flag: '🇦🇪', name: 'Dirham', rate: '₹22.73' },
                { code: 'GBP', flag: '🇬🇧', name: 'Pound Sterling', rate: '₹105.15' },
              ].map((c) => (
                <View key={c.code} style={styles.forexRateRow}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Text style={{ fontSize: 18 }}>{c.flag}</Text>
                    <Text style={styles.forexCode}>{c.code}</Text>
                    <Text style={styles.forexCurrencyName}>1 {c.code}</Text>
                  </View>
                  <Text style={styles.forexExchangeRate}>= {c.rate}</Text>
                </View>
              ))}
            </View>

            <View style={styles.forexFeaturesPanel}>
              {[
                { icon: 'shield-airplane-outline', text: 'Buy Forex at best exchange rates' },
                { icon: 'card-bulleted-outline', text: 'Multi currency travel cards' },
                { icon: 'truck-delivery-outline', text: 'Safe & secure doorstep delivery' },
                { icon: 'wallet-travel', text: 'Hold up to 10+ currencies in wallet' },
              ].map((feat, idx) => (
                <View key={idx} style={styles.forexFeatureItem}>
                  <MaterialCommunityIcons name={feat.icon as any} size={16} color="#1565C0" />
                  <Text style={styles.forexFeatureText} numberOfLines={1}>{feat.text}</Text>
                </View>
              ))}
            </View>
          </View>

          <Pressable style={styles.solidForexBtn} onPress={() => setShowForexModal(true)}>
            <Text style={styles.solidForexBtnText}>Buy Forex Now</Text>
          </Pressable>
        </View>

        {/* â”€â”€â”€ Gift Cards Hub â”€â”€â”€ */}
        <View style={styles.cardContainer}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Gift Cards Hub</Text>
            <Pressable onPress={() => setShowGiftCardModal(true)}>
              <Text style={styles.viewAllText}>View All →</Text>
            </Pressable>
          </View>

          <View style={styles.giftCardsLogoGrid}>
            {[
              { name: 'Amazon', icon: 'amazon' },
              { name: 'Flipkart', icon: 'shopping-outline' },
              { name: 'Netflix', icon: 'netflix' },
              { name: 'Google Play', icon: 'google-play' },
              { name: 'Swiggy', icon: 'food-fork-drink' },
              { name: 'Uber', icon: 'taxi' },
            ].map((gc) => (
              <Pressable key={gc.name} style={[styles.giftCardBrandBadge, { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#000000' }]} onPress={() => { setSelectedGiftCard(gc.name); setShowGiftCardModal(true); }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <MaterialCommunityIcons name={gc.icon as any} size={16} color="#000000" />
                  <Text style={[styles.giftCardBrandName, { color: '#000000' }]}>{gc.name}</Text>
                </View>
              </Pressable>
            ))}
          </View>

          <Pressable style={styles.outlinedGiftBtn} onPress={() => setShowGiftCardModal(true)}>
            <Text style={styles.outlinedGiftBtnText}>Buy Gift Cards</Text>
          </Pressable>
        </View>

        {/* â”€â”€â”€ Group Expenses Card â”€â”€â”€ */}
        <View style={styles.cardContainer}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Group Expenses</Text>
            <Pressable onPress={() => Alert.alert('Group Connect', 'Settle and track split bills with travel groups.')}>
              <Text style={styles.viewAllText}>View All →</Text>
            </Pressable>
          </View>

          <View style={styles.groupSplitCard}>
            <View style={styles.groupTripLeft}>
              <Image source={{ uri: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=200&q=80' }} style={styles.tripImage} />
              <View>
                <Text style={styles.tripTitle}>Bali Trip</Text>
                <Text style={styles.tripSub}>5 Members</Text>
                <Text style={styles.tripTotal}>Total Expense: ₹50,000</Text>
                <View style={styles.avatarsRow}>
                  {['https://api.dicebear.com/7.x/avataaars/png?seed=John', 'https://api.dicebear.com/7.x/avataaars/png?seed=Jane', 'https://api.dicebear.com/7.x/avataaars/png?seed=Bob', 'https://api.dicebear.com/7.x/avataaars/png?seed=Alice'].map((av, avIdx) => (
                    <Image key={avIdx} source={{ uri: av }} style={[styles.avatarRound, { marginLeft: avIdx > 0 ? -8 : 0 }]} />
                  ))}
                  <View style={styles.avatarMoreBubble}><Text style={styles.avatarMoreText}>+2</Text></View>
                </View>
              </View>
            </View>

            <View style={styles.groupOweRight}>
              {isBaliTripSettled ? (
                <View style={styles.settledContainer}>
                  <MaterialCommunityIcons name="checkbox-marked-circle" size={24} color="#10B981" />
                  <Text style={styles.settledText}>Settled</Text>
                </View>
              ) : (
                <>
                  <Text style={styles.oweLabel}>You Owe</Text>
                  <Text style={styles.oweAmount}>₹4,500</Text>
                  <Pressable style={styles.settleUpBtn} onPress={handleSettleBaliTrip}>
                    <Text style={styles.settleUpBtnText}>Settle Up</Text>
                  </Pressable>
                </>
              )}
            </View>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, paddingHorizontal: 4 }}>
            <Text style={{ fontSize: 11, color: '#64748B', fontWeight: '600' }}>3 members settled</Text>
            <Text style={{ fontSize: 11, color: '#64748B', fontWeight: '600' }}>2 pending</Text>
          </View>
        </View>

        {/* â”€â”€â”€ Gozy Premium Card â”€â”€â”€ */}
        <View style={styles.cardContainer}>
          <View style={[styles.premiumCard, { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0' }]}>
            <View style={styles.sectionHeaderRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <MaterialCommunityIcons name="crown-outline" size={22} color="#FBBF24" />
                <Text style={styles.premiumTitle}>Gozy Premium</Text>
              </View>
              {isPremiumActive ? (
                <View style={styles.premiumActiveBadge}>
                  <Text style={styles.premiumActiveBadgeText}>Active</Text>
                </View>
              ) : (
                <Pressable onPress={handleJoinPremium}>
                  <Text style={styles.premiumLinkText}>Activate Now →</Text>
                </Pressable>
              )}
            </View>

            <View style={styles.premiumFeaturesGrid}>
              <View style={styles.premiumFeatureCell}>
                <MaterialCommunityIcons name="airplane" size={18} color="#FBBF24" />
                <Text style={styles.premiumFeatureCellTitle}>Airport Lounge</Text>
                <Text style={styles.premiumFeatureCellSub}>Complimentary access</Text>
              </View>
              <View style={styles.premiumFeatureCell}>
                <MaterialCommunityIcons name="percent" size={18} color="#FBBF24" />
                <Text style={styles.premiumFeatureCellTitle}>Extra Cashback</Text>
                <Text style={styles.premiumFeatureCellSub}>Up to 10% on bookings</Text>
              </View>
              <View style={styles.premiumFeatureCell}>
                <MaterialCommunityIcons name="headset" size={18} color="#FBBF24" />
                <Text style={styles.premiumFeatureCellTitle}>Priority Support</Text>
                <Text style={styles.premiumFeatureCellSub}>Dedicated 24/7 VIP hotline</Text>
              </View>
              <View style={styles.premiumFeatureCell}>
                <MaterialCommunityIcons name="tag-outline" size={18} color="#FBBF24" />
                <Text style={styles.premiumFeatureCellTitle}>Premium Deals</Text>
                <Text style={styles.premiumFeatureCellSub}>Exclusive discount cards</Text>
              </View>
            </View>

            <View style={styles.premiumPriceActionRow}>
              <Text style={styles.premiumPriceText}>₹399 <Text style={{ fontSize: 13, fontWeight: '400', color: '#CBD5E1' }}>for 3 months</Text></Text>
              <Pressable style={styles.premiumSolidBtn} onPress={handleJoinPremium}>
                <Text style={styles.premiumSolidBtnText}>{isPremiumActive ? 'Premium Member' : 'Join Premium'}</Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* â”€â”€â”€ Cashback Center â”€â”€â”€ */}
        <View style={styles.cardContainer}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Cashback Center</Text>
            <Pressable onPress={handleRedeemCashback}>
              <Text style={styles.viewAllText}>Redeem Cashback →</Text>
            </Pressable>
          </View>

          <View style={styles.cashbackSummaryRow}>
            <Text style={styles.cashbackValue}>₹{cashbackBalance}</Text>
            <Text style={styles.cashbackSubText}>Available Cashback</Text>
          </View>

          <View style={styles.cashbackLogList}>
            {[
              { title: 'Flight Cashback (IndiGo)', amt: '+ ₹200', date: '12 Feb 2026' },
              { title: 'Hotel Cashback (Taj Hotels)', amt: '+ ₹300', date: '10 Feb 2026' },
              { title: 'Food Cashback (Pizza Hut)', amt: '+ ₹150', date: '09 Feb 2026' },
            ].map((item, idx) => (
              <View key={idx} style={styles.cashbackLogItem}>
                <View>
                  <Text style={styles.cashbackLogTitle}>{item.title}</Text>
                  <Text style={styles.cashbackLogDate}>{item.date}</Text>
                </View>
                <Text style={styles.cashbackLogAmount}>{item.amt}</Text>
              </View>
            ))}
          </View>

          <Pressable style={styles.outlinedCashbackBtn} onPress={handleRedeemCashback}>
            <Text style={styles.outlinedCashbackBtnText}>Redeem Cashback</Text>
          </Pressable>
        </View>

        {/* â”€â”€â”€ Transaction History â”€â”€â”€ */}
        <View style={styles.cardContainer}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            <Pressable onPress={() => Alert.alert('Full Statement', 'Downloading digital invoice list...')}>
              <Text style={styles.viewAllText}>View All →</Text>
            </Pressable>
          </View>

          <Text style={styles.historyGroupTitle}>Today</Text>
          <View style={styles.historyList}>
            {txns.map((t, index) => (
              <Animated.View key={t.id} entering={FadeInDown.delay(index * 100).springify()} style={[styles.historyRow, { borderBottomWidth: 1, borderColor: '#F1F5F9', paddingVertical: 12 }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={[styles.historyIconCircle, { backgroundColor: t.type === 'credit' ? '#E8F5E9' : '#FEE2E2', width: 40, height: 40, borderRadius: 20 }]}>
                    <MaterialCommunityIcons 
                      name={
                        t.category === 'travel' ? 'airplane' :
                        t.category === 'food' ? 'food-fork-drink' :
                        t.category === 'entertainment' ? 'movie-outline' :
                        t.type === 'credit' ? 'plus' : 'minus'
                      } 
                      size={20} 
                      color={t.type === 'credit' ? '#16A34A' : '#EF4444'} 
                    />
                  </View>
                  <View>
                    <Text style={[styles.historyName, { fontSize: 14, fontWeight: '700', color: '#0F172A', marginBottom: 2 }]}>{t.title}</Text>
                    <Text style={[styles.historyDate, { fontSize: 12, color: '#64748B', fontWeight: '500' }]}>{t.date}</Text>
                  </View>
                </View>
                <Text style={[styles.historyAmount, { fontSize: 15, fontWeight: '800' }, t.type === 'credit' ? { color: '#16A34A' } : { color: '#0F172A' }]}>
                  {t.type === 'credit' ? '+' : '-'} ₹{t.amount.toLocaleString('en-IN')}
                </Text>
              </Animated.View>
            ))}
          </View>
        </View>

        {/* â”€â”€â”€ Financial Spending Insights â”€â”€â”€ */}
        <View style={styles.cardContainer}>
          <View style={styles.sectionHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <MaterialCommunityIcons name="chart-pie" size={20} color="#1565C0" />
              <Text style={styles.sectionTitle}>Spending Insights</Text>
            </View>
            <View style={styles.monthSelectorBadge}>
              <Text style={styles.monthSelectorText}>This Month</Text>
              <MaterialCommunityIcons name="chevron-down" size={14} color="#64748B" />
            </View>
          </View>

          <View style={styles.insightsRow}>
            <View style={styles.donutPlaceholder}>
              <View style={styles.donutOuterCircle}>
                <View style={styles.donutInnerCircle}>
                  <Text style={styles.donutCenterValue}>₹25,300</Text>
                  <Text style={styles.donutCenterLabel}>Total Spent</Text>
                </View>
              </View>
            </View>

            <View style={styles.insightsLegend}>
              {[
                { label: 'Travel', amt: '₹12,500', percent: '49%', color: '#1565C0' },
                { label: 'Food', amt: '₹3,200', percent: '13%', color: '#10B981' },
                { label: 'Shopping', amt: '₹8,400', percent: '33%', color: '#3B82F6' },
                { label: 'Entertainment', amt: '₹1,200', percent: '5%', color: '#FBBF24' },
              ].map((item, idx) => (
                <View key={idx} style={styles.legendRow}>
                  <View style={[styles.legendDot, { backgroundColor: item.color }]} />
                  <Text style={styles.legendLabel}>{item.label}</Text>
                  <Text style={styles.legendValue}>{item.amt}</Text>
                  <Text style={styles.legendPercentage}>{item.percent}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.taraTipBanner}>
            <MaterialCommunityIcons name="robot" size={20} color="#1565C0" />
            <Text style={styles.taraTipText}>
              Tara AI Suggests: <Text style={{ fontWeight: '700' }}>You spent 18% less than last month 🎉</Text>
            </Text>
          </View>
        </View>

        {/* â”€â”€â”€ Rewards & Loyalty â”€â”€â”€ */}
        <View style={styles.cardContainer}>
          <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>Rewards & Loyalty</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <Text style={{ fontSize: 13, fontWeight: '700', color: '#1E293B' }}>Level 4 Explorer</Text>
            <Text style={{ fontSize: 12, fontWeight: '600', color: '#64748B' }}>{coinsBalance} Coins</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${(coinsBalance / 5000) * 100}%` }]} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
            <Text style={{ fontSize: 10, color: '#64748B' }}>0 Coins</Text>
            <Text style={{ fontSize: 10, color: '#64748B', fontWeight: '600' }}>Next Level: 5,000 Coins</Text>
          </View>
        </View>

        {/* Extra Bottom Spacing for Floating button */}
        <View style={{ height: 120 }} />

      </ScrollView>

      {/* â”€â”€â”€ Local Styled Bottom Navigation Bar â”€â”€â”€ */}
      <View style={styles.walletBottomTabs}>
        <Pressable style={styles.bottomTabItem} onPress={() => router.push('/(explore)')}>
          <MaterialCommunityIcons name="home-outline" size={24} color="#64748B" />
          <Text style={[styles.bottomTabLabel, { color: '#64748B' }]}>Home</Text>
        </Pressable>
        <Pressable style={styles.bottomTabItem} onPress={() => router.push('/(reels)/reels')}>
          <MaterialCommunityIcons name="play-circle-outline" size={24} color="#64748B" />
          <Text style={[styles.bottomTabLabel, { color: '#64748B' }]}>Reels</Text>
        </Pressable>
        <Pressable style={styles.bottomTabItem} onPress={() => router.push('/(explore)/explore')}>
          <MaterialCommunityIcons name="compass-outline" size={24} color="#64748B" />
          <Text style={[styles.bottomTabLabel, { color: '#64748B' }]}>Explore</Text>
        </Pressable>
        <Pressable style={styles.bottomTabItem} onPress={() => router.push('/(chat)/chat')}>
          <MaterialCommunityIcons name="chat-outline" size={24} color="#64748B" />
          <Text style={[styles.bottomTabLabel, { color: '#64748B' }]}>Chat</Text>
        </Pressable>
        <Pressable style={styles.bottomTabItem} onPress={() => Alert.alert('Profile', 'Navigating to Profile...')}>
          <MaterialCommunityIcons name="account-circle-outline" size={24} color="#64748B" />
          <Text style={[styles.bottomTabLabel, { color: '#64748B' }]}>Profile</Text>
        </Pressable>
      </View>

      {/* â”€â”€â”€ MODALS â”€â”€â”€ */}

      {/* 1. Add Money Modal */}
      <Modal visible={addMoneyModalVisible} transparent animationType="slide" onRequestClose={() => setAddMoneyModalVisible(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setAddMoneyModalVisible(false)}>
          <View style={styles.modalCard} onStartShouldSetResponder={() => true}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Money</Text>
              <Pressable onPress={() => setAddMoneyModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={20} color="#1E293B" />
              </Pressable>
            </View>

            <TextInput
              style={styles.modalInput}
              placeholder="Enter Amount (₹)"
              placeholderTextColor="#94A3B8"
              keyboardType="numeric"
              value={addAmountInput}
              onChangeText={setAddAmountInput}
            />

            <View style={styles.quickAmountRow}>
              {['500', '1000', '2000', '5000'].map((amt) => (
                <Pressable key={amt} style={styles.quickAmtBtn} onPress={() => setAddAmountInput(amt)}>
                  <Text style={styles.quickAmtBtnText}>+₹{amt}</Text>
                </Pressable>
              ))}
            </View>

            <Pressable style={styles.modalConfirmBtn} onPress={handleAddMoneyConfirm}>
              <Text style={styles.modalConfirmBtnText}>Confirm Add Money</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>

      {/* 2. Buy Forex Modal */}
      <Modal visible={showForexModal} transparent animationType="slide" onRequestClose={() => setShowForexModal(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setShowForexModal(false)}>
          <View style={styles.modalCard} onStartShouldSetResponder={() => true}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Forex Center</Text>
              <Pressable onPress={() => setShowForexModal(false)}>
                <MaterialCommunityIcons name="close" size={20} color="#1E293B" />
              </Pressable>
            </View>

            <Text style={styles.modalSubheading}>Select Currency:</Text>
            <View style={styles.currencySelectRow}>
              {(['USD', 'EUR', 'AED', 'GBP'] as const).map((curr) => (
                <Pressable
                  key={curr}
                  style={[styles.currencySelectBtn, forexCurrency === curr && styles.currencySelectBtnActive]}
                  onPress={() => setForexCurrency(curr)}
                >
                  <Text style={[styles.currencySelectBtnText, forexCurrency === curr && { color: '#FFF' }]}>{curr}</Text>
                </Pressable>
              ))}
            </View>

            <TextInput
              style={styles.modalInput}
              placeholder="Amount to purchase"
              placeholderTextColor="#94A3B8"
              keyboardType="numeric"
              value={forexAmount}
              onChangeText={setForexAmount}
            />

            <View style={styles.forexSummaryCalc}>
              <Text style={{ fontSize: 13, color: '#64748B', fontWeight: '500' }}>Exchange Rate:</Text>
              <Text style={{ fontSize: 13, color: '#1E293B', fontWeight: '700' }}>1 {forexCurrency} = ₹{getRate()}</Text>
            </View>
            <View style={styles.forexSummaryCalc}>
              <Text style={{ fontSize: 14, color: '#64748B', fontWeight: '700' }}>Total Cost:</Text>
               <Text style={{ fontSize: 16, color: '#1565C0', fontWeight: '800' }}>
                ₹{((parseFloat(forexAmount) || 0) * getRate()).toLocaleString('en-IN', { maximumFractionDigits: 2 })}
              </Text>
            </View>

            <Pressable style={styles.modalConfirmBtn} onPress={handleBuyForexConfirm}>
              <Text style={styles.modalConfirmBtnText}>Purchase & Order Delivery</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>

      {/* 3. Buy Gift Cards Modal */}
      <Modal visible={showGiftCardModal} transparent animationType="slide" onRequestClose={() => setShowGiftCardModal(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setShowGiftCardModal(false)}>
          <View style={styles.modalCard} onStartShouldSetResponder={() => true}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Purchase Gift Card</Text>
              <Pressable onPress={() => setShowGiftCardModal(false)}>
                <MaterialCommunityIcons name="close" size={20} color="#1E293B" />
              </Pressable>
            </View>

            <Text style={{ fontSize: 14, color: '#64748B', marginBottom: 12 }}>
              Choose a brand and denomination:
            </Text>

            <ScrollView style={{ maxHeight: 280 }} showsVerticalScrollIndicator={false}>
              {[
                { brand: 'Amazon', price: 1000 },
                { brand: 'Amazon', price: 2000 },
                { brand: 'Flipkart', price: 500 },
                { brand: 'Flipkart', price: 1000 },
                { brand: 'Netflix', price: 799 },
                { brand: 'Netflix', price: 1500 },
                { brand: 'Google Play', price: 500 },
                { brand: 'Swiggy', price: 250 },
                { brand: 'Swiggy', price: 500 },
                { brand: 'Uber', price: 500 },
              ].map((item, idx) => (
                <Pressable 
                  key={idx}                   style={[styles.giftCardDenomRow as any, selectedGiftCard === item.brand && { borderColor: '#1565C0', backgroundColor: '#E3F2FD' }]}
                  onPress={() => handleBuyGiftCardConfirm(item.brand, item.price)}
                >
                  <Text style={{ fontSize: 14, fontWeight: '700', color: '#1E293B' }}>{item.brand}</Text>
                  <Text style={{ fontSize: 14, fontWeight: '800', color: '#1565C0' }}>₹{item.price}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  headerIcon: {
    padding: 4,
  },
  headerTitleContainer: {
    flex: 1,
    marginLeft: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
  },
  secureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  secureText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
  },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  helpText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1565C0',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40,
    gap: 16,
  },
  heroCard: {
    borderRadius: 24,
    padding: 20,
    shadowColor: '#1565C0',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  heroCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroCardLabel: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '700',
  },
  premiumBadgeIndicator: {
    backgroundColor: '#FBBF24',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  premiumBadgeIndicatorText: {
    fontSize: 8.5,
    fontWeight: '900',
    color: '#1E1B4B',
  },
  heroCardBalance: {
    color: '#0F172A',
    fontSize: 32,
    fontWeight: '900',
    marginTop: 8,
    letterSpacing: -0.5,
  },
  updatedText: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 4,
  },
  heroCardActions: {
    marginTop: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  addMoneyPillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  addMoneyPillText: {
    color: '#1565C0',
    fontSize: 13,
    fontWeight: '800',
  },
  quickIconRow: {
    flexDirection: 'row',
    gap: 14,
  },
  quickIconBtn: {
    alignItems: 'center',
    width: '28%',
    gap: 4,
    marginBottom: 8,
  },
  quickIconBg: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickIconText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EEF2F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 1,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#1E293B',
  },
  viewAllText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1565C0',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'flex-start',
  },
  actionGridItem: {
    alignItems: 'center',
    width: '30%',
    gap: 6,
    marginBottom: 8,
  },
  actionGridIconBg: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionGridLabel: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#475569',
    textAlign: 'center',
  },
  overviewGrid: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    gap: 10,
  },
  overviewCard: {
    width: 130,
    borderWidth: 1,
    borderColor: '#E3F2FD',
    borderRadius: 16,
    padding: 12,
    gap: 6,
    backgroundColor: '#FAFCFF',
  },
  overviewIconBg: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overviewCardLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
  },
  overviewCardValue: {
    fontSize: 16,
    fontWeight: '900',
    color: '#1E293B',
  },
  overviewCardSub: {
    fontSize: 9,
    color: '#94A3B8',
    fontWeight: '600',
  },
  travelCreditsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  travelCreditItem: {
    flex: 1,
    alignItems: 'center',
  },
  travelCreditLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 4,
  },
  travelCreditValue: {
    fontSize: 15,
    fontWeight: '900',
    color: '#1E293B',
    marginBottom: 2,
  },
  travelCreditSub: {
    fontSize: 8.5,
    fontWeight: '700',
    color: '#94A3B8',
  },
  travelCreditDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#E2E8F0',
  },
  coinsSplitCard: {
    flexDirection: 'row',
    gap: 16,
  },
  coinsLeftPanel: {
    flex: 1.1,
  },
  coinsInnerCard: {
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    gap: 4,
    height: '100%',
    justifyContent: 'center',
  },
  coinsCardBalance: {
    fontSize: 20,
    fontWeight: '900',
    color: '#0F172A',
    marginTop: 4,
  },
  coinsCardLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#64748B',
  },
  coinsCardDetail: {
    fontSize: 8,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 2,
    fontWeight: '600',
  },
  coinsRightPanel: {
    flex: 1.5,
    gap: 6,
    justifyContent: 'center',
  },
  coinsEarnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: '#EEF2F6',
    paddingBottom: 4,
  },
  coinsEarnLabel: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#475569',
  },
  coinsEarnValue: {
    fontSize: 9,
    fontWeight: '700',
    color: '#1565C0',
  },
  outlinedCoinsBtn: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#1565C0',
    paddingVertical: 10,
    borderRadius: 24,
    alignItems: 'center',
  },
  outlinedCoinsBtnText: {
    color: '#1565C0',
    fontSize: 12,
    fontWeight: '800',
  },
  liveIndicatorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  liveIndicatorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#16A34A',
  },
  liveIndicatorText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#16A34A',
  },
  forexSplitRow: {
    flexDirection: 'row',
    gap: 16,
  },
  forexRatesTable: {
    flex: 1.3,
    gap: 8,
  },
  forexRateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: '#EEF2F6',
    paddingBottom: 6,
  },
  forexCode: {
    fontSize: 11,
    fontWeight: '900',
    color: '#1E293B',
  },
  forexCurrencyName: {
    fontSize: 9,
    color: '#64748B',
    fontWeight: '600',
  },
  forexExchangeRate: {
    fontSize: 11.5,
    fontWeight: '900',
    color: '#0F172A',
  },
  forexFeaturesPanel: {
    flex: 1.2,
    gap: 10,
    justifyContent: 'center',
  },
  forexFeatureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  forexFeatureText: {
    fontSize: 9,
    color: '#475569',
    fontWeight: '700',
    flex: 1,
  },
  solidForexBtn: {
    marginTop: 16,
    backgroundColor: '#1565C0',
    paddingVertical: 11,
    borderRadius: 24,
    alignItems: 'center',
  },
  solidForexBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  giftCardsLogoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'space-between',
  },
  giftCardBrandBadge: {
    width: (screenWidth - 60) / 3,
    height: 38,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#E2E8F0',
  },
  giftCardBrandName: {
    fontSize: 11,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  outlinedGiftBtn: {
    marginTop: 16,
    borderWidth: 1.5,
    borderColor: '#1565C0',
    paddingVertical: 10,
    borderRadius: 24,
    alignItems: 'center',
  },
  outlinedGiftBtnText: {
    color: '#1565C0',
    fontSize: 12,
    fontWeight: '800',
  },
  groupSplitCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEF2F6',
    borderRadius: 16,
    padding: 12,
  },
  groupTripLeft: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    flex: 1.5,
  },
  tripImage: {
    width: 68,
    height: 68,
    borderRadius: 12,
  },
  tripTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#1E293B',
  },
  tripSub: {
    fontSize: 9.5,
    color: '#64748B',
    fontWeight: '700',
    marginTop: 1,
  },
  tripTotal: {
    fontSize: 9.5,
    color: '#475569',
    fontWeight: '700',
    marginTop: 3,
  },
  avatarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  avatarRound: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  avatarMoreMore: {
    marginLeft: -6,
  },
  avatarMoreText: {
    fontSize: 8,
    fontWeight: '800',
    color: '#1565C0',
  },
  avatarMoreBubble: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    marginLeft: -8,
  },
  groupOweRight: {
    flex: 0.8,
    alignItems: 'flex-end',
    gap: 2,
  },
  oweLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#64748B',
  },
  oweAmount: {
    fontSize: 16,
    fontWeight: '900',
    color: '#EF4444',
  },
  settleUpBtn: {
    backgroundColor: '#1565C0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginTop: 4,
  },
  settleUpBtnText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
  },
  settledContainer: {
    alignItems: 'center',
    gap: 2,
  },
  settledText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#10B981',
  },
  premiumCard: {
    borderRadius: 20,
    padding: 16,
  },
  premiumTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
  },
  premiumActiveBadge: {
    backgroundColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  premiumActiveBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  premiumLinkText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FBBF24',
  },
  premiumFeaturesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14,
    justifyContent: 'space-between',
  },
  premiumFeatureCell: {
    width: (screenWidth - 72) / 2,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 10,
    borderRadius: 12,
    gap: 4,
  },
  premiumFeatureCellTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#0F172A',
    marginTop: 2,
  },
  premiumFeatureCellSub: {
    fontSize: 8.5,
    color: '#64748B',
    fontWeight: '600',
  },
  premiumPriceActionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    borderTopWidth: 0.5,
    borderTopColor: '#F1F5F9',
    paddingTop: 12,
  },
  premiumPriceText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0F172A',
  },
  premiumSolidBtn: {
    backgroundColor: '#FBBF24',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  premiumSolidBtnText: {
    color: '#1E1B4B',
    fontSize: 11.5,
    fontWeight: '900',
  },
  cashbackSummaryRow: {
    backgroundColor: '#F0FDF4',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    gap: 2,
    marginBottom: 12,
  },
  cashbackValue: {
    fontSize: 22,
    fontWeight: '900',
    color: '#10B981',
  },
  cashbackSubText: {
    fontSize: 10,
    color: '#16A34A',
    fontWeight: '700',
  },
  cashbackLogList: {
    gap: 8,
  },
  cashbackLogItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: '#EEF2F6',
    paddingBottom: 8,
  },
  cashbackLogTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#334155',
  },
  cashbackLogDate: {
    fontSize: 9,
    color: '#94A3B8',
    fontWeight: '600',
    marginTop: 2,
  },
  cashbackLogAmount: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#10B981',
  },
  outlinedCashbackBtn: {
    marginTop: 16,
    borderWidth: 1.5,
    borderColor: '#10B981',
    paddingVertical: 10,
    borderRadius: 24,
    alignItems: 'center',
  },
  outlinedCashbackBtnText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '800',
  },
  historyGroupTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  historyList: {
    gap: 12,
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyName: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#1E293B',
  },
  historyDate: {
    fontSize: 9.5,
    color: '#94A3B8',
    fontWeight: '600',
    marginTop: 1,
  },
  historyAmount: {
    fontSize: 13,
    fontWeight: '900',
  },
  monthSelectorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
  },
  monthSelectorText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
  },
  insightsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    justifyContent: 'space-between',
  },
  donutPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutOuterCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 12,
    borderColor: '#1565C0', // Primary category indicator
    borderLeftColor: '#42A5F5',
    borderTopColor: '#10B981',
    borderBottomColor: '#FBBF24',
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutInnerCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutCenterValue: {
    fontSize: 12,
    fontWeight: '900',
    color: '#1E293B',
  },
  donutCenterLabel: {
    fontSize: 8,
    color: '#64748B',
    fontWeight: '700',
  },
  insightsLegend: {
    flex: 1.2,
    gap: 6,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  legendLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#475569',
    flex: 1,
  },
  legendValue: {
    fontSize: 10,
    fontWeight: '800',
    color: '#1E293B',
    marginRight: 8,
  },
  legendPercentage: {
    fontSize: 9.5,
    color: '#94A3B8',
    fontWeight: '800',
  },
  taraTipBanner: {
    marginTop: 14,
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#BBDEFB',
  },
  taraTipText: {
    fontSize: 10,
    color: '#0D47A1',
    fontWeight: '600',
    flex: 1,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#1565C0',
    borderRadius: 4,
  },
  walletBottomTabs: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    height: 64,
    alignItems: 'center',
    justifyContent: 'space-around',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 4,
  },
  bottomTabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  bottomTabLabel: {
    fontSize: 9,
    fontWeight: '700',
    marginTop: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 40,
    gap: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#1E293B',
  },
  modalSubheading: {
    fontSize: 12,
    fontWeight: '800',
    color: '#64748B',
    marginBottom: -4,
  },
  modalInput: {
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '700',
  },
  quickAmountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  quickAmtBtn: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  quickAmtBtnText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#475569',
  },
  modalConfirmBtn: {
    backgroundColor: '#1565C0',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  modalConfirmBtnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '900',
  },
  currencySelectRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  currencySelectBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  currencySelectBtnActive: {
    backgroundColor: '#1565C0',
    borderColor: '#1565C0',
  },
  currencySelectBtnText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#475569',
  },
  forexSummaryCalc: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  giftCardDenomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEF2F6',
    marginBottom: 8,
  },
});

