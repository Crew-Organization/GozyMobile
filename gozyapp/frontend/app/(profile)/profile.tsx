import React, { useState } from 'react';
import {
  StyleSheet, Text, View, ScrollView, Pressable,
  Alert, Dimensions, Clipboard,
} from 'react-native';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { useApp } from '@/src/context/app-context';
import { useSuperAppStore } from '@/src/store/super-app-store';

const { width: SW } = Dimensions.get('window');

const BLUE = '#007AFF';
const BLUE2 = '#4DA3FF';
const LIGHT_BLUE = '#EAF4FF';
const BG = '#F6F8FC';
const PINK_RED = '#FF3F6C'; // Myntra-like Pink/Red accent



export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { session, logout, walletBalance } = useApp();
  const { wishlist } = useSuperAppStore();

  const [isPaymentsExpanded, setIsPaymentsExpanded] = useState(false);
  const [isAddressExpanded, setIsAddressExpanded] = useState(false);
  const [isLegalExpanded, setIsLegalExpanded] = useState(false);
  const [isDiscoverExpanded, setIsDiscoverExpanded] = useState(false);
  const [isSettingsExpanded, setIsSettingsExpanded] = useState(false);

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: () => { logout(); router.replace('/(auth)/welcome'); } },
    ]);
  };

  const userName = session?.user?.name || 'Nikshitha';
  const userEmail = session?.user?.email || 'nikshitha@gozy.online';
  const firstName = userName.split(' ')[0];
  const firstLetter = firstName.charAt(0).toUpperCase() || 'N';

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>

      {/* ── Top Header Bar ── */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <Pressable onPress={() => router.back()} style={styles.topBarBack}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#1E293B" />
          </Pressable>
          <Text style={styles.topBarTitle}>My Profile</Text>
        </View>
        <View style={styles.topBarActions}>
          {/* Wallet Balance Pill */}
          <Pressable onPress={() => router.push('/(profile)/wallet')} style={styles.walletPill}>
            <Text style={styles.walletPillText}>💳 Wallet ₹{walletBalance.toLocaleString('en-IN')}</Text>
          </Pressable>
          {/* Help Pill */}
          <Pressable onPress={() => router.push('/(profile)/help')} style={styles.helpPill}>
            <Text style={styles.helpPillText}>🎧 Help</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ── Profile Hero Section ── */}
        <View style={styles.heroContainer}>
          <LinearGradient
            colors={['#E0E7FF', '#EEF2F6']}
            style={styles.heroBackground}
          />
          <View style={styles.avatarContainer}>
            <View style={styles.avatarShadowRing}>
              <Image
                source={session?.user?.avatar ? { uri: session.user.avatar } : { uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80' }}
                style={styles.heroAvatar}
                contentFit="cover"
              />
              <Pressable style={styles.editHeroAvatarBtn} onPress={() => Alert.alert('Edit Photo', 'Change your profile photo')}>
                <MaterialCommunityIcons name="plus" size={16} color="#FFFFFF" />
              </Pressable>
            </View>
          </View>
          <Text style={styles.heroName}>{userName}</Text>
          <Text style={styles.heroEmail}>{userEmail}</Text>

          <View style={styles.heroBadgesRow}>
            <Pressable style={styles.heroBadge} onPress={() => router.push('/(profile)/premium')}>
              <Text style={[styles.heroBadgeText, { color: '#D97706' }]}>👑 Gozy Premium</Text>
            </Pressable>

            <Pressable style={styles.heroBadge} onPress={() => Alert.alert('Explorer Member', 'Your Gozy Explorer level status.')}>
              <Text style={[styles.heroBadgeText, { color: '#007AFF' }]}>🌍 Explorer Member</Text>
            </Pressable>
          </View>
        </View>

        {/* ── Preferences Card ── */}
        <View style={[styles.preferencesCard, { flexDirection: 'column', alignItems: 'stretch', gap: 12 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={styles.prefInitialCircle}>
              <Text style={styles.prefInitialText}>{firstLetter}</Text>
            </View>
            <View style={styles.prefTextCol}>
              <Text style={styles.prefTitle}>{userName}'s Preferences</Text>
              <Text style={[styles.prefSub, { fontSize: 11, lineHeight: 15 }]}>
                ✈️ Travel  •  🍔 Food  •  🛍️ Shopping{'\n'}🎬 Movies  •  🤖 AI Companion Preferences
              </Text>
            </View>
          </View>
          <View style={{ height: 1, backgroundColor: '#E2E8F0', marginVertical: 4 }} />
          <Pressable style={{ backgroundColor: LIGHT_BLUE, borderRadius: 12, paddingVertical: 10, alignItems: 'center' }} onPress={() => Alert.alert('Edit Preferences', 'Editing preferences...')}>
            <Text style={{ fontSize: 12, fontWeight: '800', color: BLUE }}>Edit Preferences</Text>
          </Pressable>
        </View>

        {/* ── My Trips & Orders ── */}
        <View style={styles.listCard}>
          <Text style={styles.cardSectionTitle}>My Trips & Orders</Text>
          {[
            { id: 'flights', icon: 'airplane', label: 'Flights', onPress: () => router.push('/(travel)/(flights)/travel') },
            { id: 'hotels', icon: 'office-building', label: 'Hotels', onPress: () => router.push('/(hotels)/hotels') },
            { id: 'food', icon: 'silverware-fork-knife', label: 'Food Orders', onPress: () => router.push('/food') },
            { id: 'movies', icon: 'movie-open', label: 'Movie Tickets', onPress: () => router.push('/(movies)/movies') },
            { id: 'shopping', icon: 'shopping', label: 'Shopping Orders', onPress: () => router.push('/shopping') },
          ].map((item) => (
            <Pressable key={item.id} style={styles.listItem} onPress={item.onPress}>
              <View style={styles.listItemLeft}>
                <MaterialCommunityIcons name={item.icon as any} size={20} color="#475569" />
                <Text style={styles.listItemLabel}>{item.label}</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={18} color="#94A3B8" />
            </Pressable>
          ))}
        </View>

        {/* ── Saved Items (Wishlist) ── */}
        <View style={styles.listCard}>
          <Text style={styles.cardSectionTitle}>Saved Items</Text>
          {[
            { id: 'trips', icon: 'map-outline', label: 'Trips', onPress: () => router.push('/wishlist') },
            { id: 'hotels', icon: 'bed-outline', label: 'Hotels', onPress: () => router.push('/wishlist') },
            { id: 'products', icon: 'tag-outline', label: 'Products', onPress: () => router.push('/wishlist') },
            { id: 'movies', icon: 'filmstrip', label: 'Movies', onPress: () => router.push('/wishlist') },
            { id: 'restaurants', icon: 'silverware-clean', label: 'Restaurants', onPress: () => router.push('/wishlist') },
          ].map((item) => (
            <Pressable key={item.id} style={styles.listItem} onPress={item.onPress}>
              <View style={styles.listItemLeft}>
                <MaterialCommunityIcons name={item.icon as any} size={20} color="#475569" />
                <Text style={styles.listItemLabel}>{item.label}</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={18} color="#94A3B8" />
            </Pressable>
          ))}
        </View>

        {/* ── Travel Rewards ── */}
        <View style={styles.listCard}>
          <Text style={styles.cardSectionTitle}>Travel Rewards</Text>
          {[
            { id: 'cashback', icon: 'cash-multiple', label: 'Earn Extra Cashback', onPress: () => router.push('/(profile)/wallet') },
            { id: 'flights_rew', icon: 'airplane-takeoff', label: 'Flight Bookings', onPress: () => router.push('/(travel)/(flights)/travel') },
            { id: 'hotels_rew', icon: 'home-city-outline', label: 'Hotel Bookings', onPress: () => router.push('/(hotels)/hotels') },
            { id: 'food_rew', icon: 'food-outline', label: 'Food Orders', onPress: () => router.push('/food') },
          ].map((item) => (
            <Pressable key={item.id} style={styles.listItem} onPress={item.onPress}>
              <View style={styles.listItemLeft}>
                <MaterialCommunityIcons name={item.icon as any} size={20} color="#475569" />
                <Text style={styles.listItemLabel}>{item.label}</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={18} color="#94A3B8" />
            </Pressable>
          ))}
        </View>

        {/* ── Rewards & Benefits ── */}
        <View style={styles.listCard}>
          <Text style={styles.cardSectionTitle}>Rewards & Benefits</Text>
          <View style={styles.rewardsPillsRow}>
            {[
              { label: 'Gozy Cash', value: '₹850', color: '#10B981', onPress: () => router.push('/(profile)/wallet') },
              { label: 'Coupons', value: '4 Active', color: '#E11D48', onPress: () => Alert.alert('Coupons', 'View active coupons') },
              { label: 'Rewards', value: '3,200 Coins', color: '#F59E0B', onPress: () => Alert.alert('Rewards', 'View your Gozy Coins') },
            ].map((pill) => (
              <Pressable key={pill.label} style={styles.rewardPill} onPress={pill.onPress}>
                <Text style={styles.rewardPillLabel}>{pill.label}</Text>
                <View style={styles.rewardValueRow}>
                  <Text style={[styles.rewardPillValue, { color: pill.color }]}>{pill.value}</Text>
                  <MaterialCommunityIcons name="chevron-right" size={14} color="#94A3B8" />
                </View>
              </Pressable>
            ))}
          </View>
          <View style={styles.listItemBorder} />
          <Pressable style={[styles.listItem, { borderBottomWidth: 0 }]} onPress={() => Alert.alert('Gift Cards & Vouchers', 'Manage gift cards and vouchers')}>
            <View style={styles.listItemLeft}>
              <MaterialCommunityIcons name="gift-outline" size={20} color="#475569" />
              <Text style={styles.listItemLabel}>Gift Cards & Vouchers</Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={18} color="#94A3B8" />
          </Pressable>
        </View>

        {/* ── Dashboard Stats ── */}
        <View style={styles.statsRow}>
          {[
            { icon: 'wallet-outline', label: 'Wallet', value: `₹${walletBalance.toLocaleString('en-IN')}`, color: BLUE, bg: LIGHT_BLUE, onPress: () => router.push('/(profile)/wallet') },
            { icon: 'alpha-c-circle-outline', label: 'Gozy Coins', value: '4,320', color: '#F59E0B', bg: '#FFFBEB', onPress: () => router.push('/(profile)/wallet') },
            { icon: 'bag-checked', label: 'Bookings', value: '16', color: '#10B981', bg: '#F0FDF4', onPress: () => Alert.alert('Bookings', 'My bookings') },
            { icon: 'account-group', label: 'Travel Connect', value: '8 Trips', color: '#7B1FA2', bg: '#F3E5F5', onPress: () => Alert.alert('Travel Connect', 'Travel Connect hub') },
          ].map((stat) => (
            <Pressable key={stat.label} style={styles.statCard} onPress={stat.onPress}>
              <View style={[styles.statIconBg, { backgroundColor: stat.bg }]}>
                <MaterialCommunityIcons name={stat.icon as any} size={18} color={stat.color} />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <MaterialCommunityIcons name="chevron-right" size={12} color="#CBD5E1" />
            </Pressable>
          ))}
        </View>

        {/* ── Travel Connect Hub ── */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Travel Connect</Text>
            <View style={styles.premiumTag}><Text style={styles.premiumTagText}>Premium</Text></View>
          </View>
          <View style={styles.tcStats}>
            {[{ value: '24', label: 'Connections' }, { value: '8', label: 'Groups' }, { value: '3', label: 'Upcoming Trips' }].map((s, i) => (
              <View key={s.label} style={[styles.tcStat, i < 2 && styles.tcStatBorder]}>
                <Text style={styles.tcStatValue}>{s.value}</Text>
                <Text style={styles.tcStatLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <Pressable style={[styles.tcBtn, { flex: 1 }]} onPress={() => Alert.alert('Travel Connect', 'Opening Travel Connect...')}>
              <Text style={styles.tcBtnText}>Open Hub</Text>
            </Pressable>
            <Pressable style={[styles.tcOutlineBtn, { flex: 1 }]} onPress={() => Alert.alert('Create Group', 'Create travel group!')}>
              <Text style={styles.tcOutlineBtnText}>Create Group</Text>
            </Pressable>
          </View>
        </View>

        {/* ── Payments & Currencies (Dropdown) ── */}
        <View style={styles.listCard}>
          <Pressable style={styles.dropdownHeader} onPress={() => setIsPaymentsExpanded(!isPaymentsExpanded)}>
            <View style={styles.listItemLeft}>
              <MaterialCommunityIcons name="card-bulleted-outline" size={20} color="#475569" />
              <Text style={styles.listItemLabel}>Payments & Currencies</Text>
            </View>
            <MaterialCommunityIcons name={isPaymentsExpanded ? 'chevron-up' : 'chevron-down'} size={18} color="#94A3B8" />
          </Pressable>
          {isPaymentsExpanded && (
            <View style={styles.dropdownContent}>
              {[
                { label: 'Wallet', icon: 'wallet-outline', onPress: () => router.push('/(profile)/wallet') },
                { label: 'Forex', icon: 'currency-usd', onPress: () => Alert.alert('Forex Center', 'Manage foreign exchange...') },
                { label: 'Gift Cards', icon: 'gift-outline', onPress: () => Alert.alert('Gift Cards', 'View purchased gift cards...') },
                { label: 'Travel Credits', icon: 'ticket-percent-outline', onPress: () => Alert.alert('Travel Credits', 'View travel credit vouchers...') },
                { label: 'Transaction History', icon: 'history', onPress: () => router.push({ pathname: '/(profile)/wallet', params: { tab: 'history' } }) },
              ].map((sub) => (
                <Pressable key={sub.label} style={styles.dropdownSubItem} onPress={sub.onPress}>
                  <MaterialCommunityIcons name={sub.icon as any} size={16} color="#64748B" />
                  <Text style={styles.dropdownSubText}>{sub.label}</Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        {/* ── Manage Account (Dropdown) ── */}
        <View style={styles.listCard}>
          <Pressable style={styles.dropdownHeader} onPress={() => setIsAddressExpanded(!isAddressExpanded)}>
            <View style={styles.listItemLeft}>
              <MaterialCommunityIcons name="account-circle-outline" size={20} color="#475569" />
              <Text style={styles.listItemLabel}>Manage Account</Text>
            </View>
            <MaterialCommunityIcons name={isAddressExpanded ? 'chevron-up' : 'chevron-down'} size={18} color="#94A3B8" />
          </Pressable>
          {isAddressExpanded && (
            <View style={styles.dropdownContent}>
              {[
                { label: 'Profile Information', icon: 'account-outline', onPress: () => Alert.alert('Profile Information', 'View / edit profile information') },
                { label: 'Addresses', icon: 'map-marker-outline', onPress: () => Alert.alert('Addresses', 'Manage saved addresses') },
                { label: 'Saved Travelers', icon: 'account-multiple-outline', onPress: () => Alert.alert('Saved Travelers', 'Manage travel details for companion travelers') },
                { label: 'Documents', icon: 'file-document-outline', onPress: () => Alert.alert('Documents', 'View saved IDs, passports & visas') },
                { label: 'Notifications', icon: 'bell-outline', onPress: () => router.push('/(explore)/notifications') },
              ].map((sub) => (
                <Pressable key={sub.label} style={styles.dropdownSubItem} onPress={sub.onPress}>
                  <MaterialCommunityIcons name={sub.icon as any} size={16} color="#64748B" />
                  <Text style={styles.dropdownSubText}>{sub.label}</Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        {/* ── Discover with Gozy (Dropdown) ── */}
        <View style={styles.listCard}>
          <Pressable style={styles.dropdownHeader} onPress={() => setIsDiscoverExpanded(!isDiscoverExpanded)}>
            <View style={styles.listItemLeft}>
              <MaterialCommunityIcons name="compass-outline" size={20} color="#475569" />
              <Text style={styles.listItemLabel}>Discover with Gozy</Text>
            </View>
            <MaterialCommunityIcons name={isDiscoverExpanded ? 'chevron-up' : 'chevron-down'} size={18} color="#94A3B8" />
          </Pressable>
          {isDiscoverExpanded && (
            <View style={styles.dropdownContent}>
              {[
                { label: 'Trending Destinations', icon: 'map-outline', onPress: () => router.push('/(explore)/explore') },
                { label: 'Popular Restaurants', icon: 'food-outline', onPress: () => router.push('/food') },
                { label: 'Weekend Getaways', icon: 'beach', onPress: () => router.push('/(explore)/explore') },
                { label: 'Travel Deals', icon: 'tag-outline', onPress: () => router.push('/(explore)/explore') },
              ].map((sub) => (
                <Pressable key={sub.label} style={styles.dropdownSubItem} onPress={sub.onPress}>
                  <MaterialCommunityIcons name={sub.icon as any} size={16} color="#64748B" />
                  <Text style={styles.dropdownSubText}>{sub.label}</Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        {/* ── Settings (Dropdown) ── */}
        <View style={styles.listCard}>
          <Pressable style={styles.dropdownHeader} onPress={() => setIsSettingsExpanded(!isSettingsExpanded)}>
            <View style={styles.listItemLeft}>
              <MaterialCommunityIcons name="cog-outline" size={20} color="#475569" />
              <Text style={styles.listItemLabel}>Settings</Text>
            </View>
            <MaterialCommunityIcons name={isSettingsExpanded ? 'chevron-up' : 'chevron-down'} size={18} color="#94A3B8" />
          </Pressable>
          {isSettingsExpanded && (
            <View style={styles.dropdownContent}>
              {[
                { label: 'Language', icon: 'translate', onPress: () => Alert.alert('Language', 'Configure app language...') },
                { label: 'Theme', icon: 'palette-outline', onPress: () => Alert.alert('Theme', 'Configure theme settings...') },
                { label: 'Privacy', icon: 'shield-lock-outline', onPress: () => Alert.alert('Privacy', 'Configure privacy preferences...') },
                { label: 'Security', icon: 'lock-outline', onPress: () => Alert.alert('Security', 'Configure security options...') },
                { label: 'Permissions', icon: 'key-outline', onPress: () => Alert.alert('Permissions', 'Configure device permissions...') },
              ].map((sub) => (
                <Pressable key={sub.label} style={styles.dropdownSubItem} onPress={sub.onPress}>
                  <MaterialCommunityIcons name={sub.icon as any} size={16} color="#64748B" />
                  <Text style={styles.dropdownSubText}>{sub.label}</Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        {/* ── Legal & Policies (Dropdown) ── */}
        <View style={styles.listCard}>
          <Pressable style={styles.dropdownHeader} onPress={() => setIsLegalExpanded(!isLegalExpanded)}>
            <View style={styles.listItemLeft}>
              <MaterialCommunityIcons name="file-document-outline" size={20} color="#475569" />
              <Text style={styles.listItemLabel}>Legal & Policies</Text>
            </View>
            <MaterialCommunityIcons name={isLegalExpanded ? 'chevron-up' : 'chevron-down'} size={18} color="#94A3B8" />
          </Pressable>
          {isLegalExpanded && (
            <View style={styles.dropdownContent}>
              {[
                'Terms & Conditions',
                'Privacy Policy',
                'Refund Policy',
                'Community Guidelines',
              ].map((label) => (
                <Pressable key={label} style={styles.dropdownSubItem} onPress={() => Alert.alert(label, `Opening ${label}...`)}>
                  <MaterialCommunityIcons name="information-outline" size={16} color="#64748B" />
                  <Text style={styles.dropdownSubText}>{label}</Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        {/* ── LOG OUT ── */}
        <Pressable style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>LOG OUT</Text>
        </Pressable>

        {/* App Version */}
        <Text style={styles.versionText}>APP VERSION 4.2605.21</Text>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────
const CARD_SHADOW = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.05,
  shadowRadius: 15,
  elevation: 2,
} as const;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },

  // Top Bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  topBarBack: {
    padding: 2,
  },
  topBarTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
  },
  topBarActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  walletPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    ...CARD_SHADOW,
  },
  walletPillText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1E293B',
  },
  helpPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    ...CARD_SHADOW,
  },
  helpPillText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1E293B',
  },

  scroll: { paddingHorizontal: 16, paddingTop: 12, gap: 14 },

  // Curved Hero container
  heroContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    ...CARD_SHADOW,
  },
  heroBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '60%',
  },
  avatarContainer: {
    marginBottom: 12,
  },
  avatarShadowRing: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    position: 'relative',
    ...CARD_SHADOW,
  },
  heroAvatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: LIGHT_BLUE,
  },
  editHeroAvatarBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: BLUE,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  heroName: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1E293B',
    textAlign: 'center',
  },
  heroEmail: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
    marginTop: 2,
    textAlign: 'center',
  },
  heroBadgesRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 4,
    ...CARD_SHADOW,
  },
  heroBadgeText: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  heroBadgeTextSelect: {
    fontSize: 10,
    fontWeight: '700',
    fontStyle: 'italic',
  },

  // Preferences Card (Myntra style)
  preferencesCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...CARD_SHADOW,
  },
  prefLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  prefInitialCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E8F5E9',
    borderWidth: 2,
    borderColor: '#81C784',
    alignItems: 'center',
    justifyContent: 'center',
  },
  prefInitialText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#2E7D32',
  },
  prefTextCol: {
    flex: 1,
  },
  prefTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1E293B',
  },
  prefSub: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '600',
    marginTop: 2,
  },
  prefDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 12,
  },
  prefAddBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 6,
  },
  prefAddText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#475569',
  },

  // List Card Block
  listCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    ...CARD_SHADOW,
  },
  cardSectionTitle: {
    fontSize: 12.5,
    fontWeight: '900',
    color: '#64748B',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  listItemBorder: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginHorizontal: 16,
  },
  listItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  listItemLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },

  // Dropdown list
  dropdownHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  dropdownContent: {
    backgroundColor: '#F8FAFC',
    borderTopWidth: 1,
    borderTopColor: '#EEF2F6',
    paddingBottom: 8,
  },
  dropdownSubItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  dropdownSubText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
  },

  // Rewards pills
  rewardsPillsRow: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 4,
  },
  rewardPill: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#EEF2F6',
    gap: 6,
  },
  rewardPillLabel: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#64748B',
  },
  rewardValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rewardPillValue: {
    fontSize: 12.5,
    fontWeight: '900',
  },

  // Premium Card
  premiumCardWrap: { borderRadius: 20, overflow: 'hidden', ...CARD_SHADOW },
  premiumCard: { padding: 18, flexDirection: 'row', alignItems: 'center', gap: 12 },
  premiumShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '40%',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  premiumLeft: { flex: 1 },
  premiumTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 3 },
  premiumTitle: { fontSize: 13, fontWeight: '900', color: '#F59E0B', letterSpacing: 0.5 },
  premiumCategories: { fontSize: 9, color: 'rgba(255,255,255,0.75)', fontWeight: '600', marginBottom: 6 },
  premiumTagline: { fontSize: 14, fontWeight: '900', color: '#FFFFFF', marginBottom: 2 },
  premiumSavings: { fontSize: 10, color: 'rgba(255,255,255,0.85)', fontWeight: '700', marginBottom: 12 },
  upgradeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  upgradeBtnText: { fontSize: 11, fontWeight: '900', color: '#1565C0' },
  premiumRight: { alignItems: 'center', gap: 6 },
  premiumIconBg: { width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
  premiumBrandText: { fontSize: 8, fontWeight: '900', color: 'rgba(255,255,255,0.7)', textAlign: 'center', letterSpacing: 0.5 },

  // Stats Row
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    alignItems: 'center',
    gap: 4,
    ...CARD_SHADOW,
  },
  statIconBg: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 2 },
  statValue: { fontSize: 12, fontWeight: '900', color: '#1E293B', textAlign: 'center' },
  statLabel: { fontSize: 8.5, color: '#64748B', fontWeight: '700', textAlign: 'center' },

  // Travel Connect
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16, ...CARD_SHADOW },
  cardTitle: { fontSize: 14, fontWeight: '900', color: '#1E293B' },
  cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  tcStats: { flexDirection: 'row', backgroundColor: LIGHT_BLUE, borderRadius: 12, padding: 10, marginBottom: 12 },
  tcStat: { flex: 1, alignItems: 'center', gap: 3 },
  tcStatBorder: { borderRightWidth: 1, borderRightColor: '#BFDBFE' },
  tcStatValue: { fontSize: 16, fontWeight: '900', color: '#0D47A1' },
  tcStatLabel: { fontSize: 8, color: '#1565C0', fontWeight: '700', textAlign: 'center' },
  tcBtn: { backgroundColor: BLUE, paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  tcBtnText: { fontSize: 11, fontWeight: '900', color: '#FFFFFF' },
  tcOutlineBtn: { borderWidth: 1.5, borderColor: BLUE, paddingVertical: 9, borderRadius: 12, alignItems: 'center' },
  tcOutlineBtnText: { fontSize: 11, fontWeight: '800', color: BLUE },
  premiumTag: { backgroundColor: '#FFF8E1', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8 },
  premiumTagText: { fontSize: 8.5, fontWeight: '900', color: '#92400E' },

  // Tara AI
  taraOnline: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#10B981' },
  taraAvatarRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  taraAvatarCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#1E40AF', alignItems: 'center', justifyContent: 'center' },
  taraTitle: { fontSize: 13, fontWeight: '800', color: '#1E293B' },
  taraSubtitle: { fontSize: 10.5, color: '#64748B', fontWeight: '600', marginTop: 1 },
  openTaraBtn: { backgroundColor: '#1E40AF', paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  openTaraBtnText: { fontSize: 12, fontWeight: '900', color: '#FFFFFF' },

  // Logout
  logoutBtn: {
    borderWidth: 1.5,
    borderColor: PINK_RED,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    ...CARD_SHADOW,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '900',
    color: PINK_RED,
    letterSpacing: 0.5,
  },
  versionText: {
    fontSize: 10,
    color: '#94A3B8',
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 4,
  },
});
