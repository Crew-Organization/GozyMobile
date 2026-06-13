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

// â”€â”€ Static mock data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const upcomingTrips = [
  { id: '1', name: 'Goa Trip', dates: '24 Jun â€“ 28 Jun', type: 'Flight + Hotel', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&q=80' },
  { id: '2', name: 'Bali Vacation', dates: '12 Jul â€“ 20 Jul', type: 'Flight + Resort', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80' },
];

const recentActivity = [
  { id: 'a1', icon: 'airplane', label: 'Flight Booking', sub: 'Mumbai â†’ Delhi • 24 Jun', amount: '₹4,589', date: '2 May, 10:30 AM', tab: 'Travel', color: '#007AFF', bg: '#EAF4FF' },
  { id: 'a2', icon: 'food-fork-drink', label: 'Food Order', sub: 'Biryani House • Mumbai', amount: '₹350', date: '1 May, 08:45 PM', tab: 'Food', color: '#BF360C', bg: '#FBE9E7' },
  { id: 'a3', icon: 'movie-open', label: 'Movie Ticket', sub: 'Avatar 3: The Seed Bearer', amount: '₹600', date: '30 Apr, 06:20 PM', tab: 'Movies', color: '#B71C1C', bg: '#FFEBEE' },
  { id: 'a4', icon: 'shopping', label: 'Shopping Purchase', sub: 'Fossil Leather Watch', amount: '₹7,995', date: '28 Apr, 11:15 AM', tab: 'Shopping', color: '#4A148C', bg: '#EDE7F6' },
];

const activityTabs = ['All', 'Travel', 'Food', 'Shopping', 'Movies'];

const myLocations = [
  { icon: 'home', label: 'Home', address: '2110 Baker Street, Mumbai', color: '#007AFF', bg: '#EAF4FF' },
  { icon: 'briefcase', label: 'Work', address: 'Orion Business Park, Bangalore', color: '#10B981', bg: '#F0FDF4' },
  { icon: 'beach', label: 'Vacation', address: 'Candolim Beach, Goa', color: '#F59E0B', bg: '#FFFBEB' },
];

const taraConversations = [
  { icon: 'airplane', text: 'Plan Bali Trip' },
  { icon: 'office-building', text: 'Find Hotels in Goa' },
  { icon: 'food-fork-drink', text: 'Order Biryani Near Me' },
  { icon: 'movie-open', text: 'Book Movie Tickets' },
];

const supportItems = [
  { icon: 'help-circle-outline', label: 'Help Center', onPress: '/help' },
  { icon: 'chat-outline', label: 'Live Chat', onPress: null },
  { icon: 'phone-outline', label: 'Call Support', onPress: null },
  { icon: 'alert-circle-outline', label: 'Report Issue', onPress: null },
  { icon: 'frequently-asked-questions', label: 'FAQ', onPress: null },
];

const settingsItems = [
  { icon: 'account-cog-outline', label: 'Account Settings' },
  { icon: 'bell-outline', label: 'Notifications' },
  { icon: 'shield-lock-outline', label: 'Privacy' },
  { icon: 'credit-card-outline', label: 'Payments' },
  { icon: 'translate', label: 'Language' },
  { icon: 'palette-outline', label: 'Theme' },
  { icon: 'lock-outline', label: 'Security' },
];

const legalItems = [
  { label: 'Terms & Conditions' },
  { label: 'Privacy Policy' },
  { label: 'Refund Policy' },
  { label: 'Community Guidelines' },
];

// â”€â”€ Component â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { session, logout, walletBalance } = useApp();
  const { wishlist } = useSuperAppStore();

  const [activityTab, setActivityTab] = useState('All');

  const filteredActivity = activityTab === 'All'
    ? recentActivity
    : recentActivity.filter(a => a.tab === activityTab);

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: () => { logout(); router.replace('/(auth)/welcome'); } },
    ]);
  };

  const userName = session?.user?.name || 'Sandeep Naik';
  const userEmail = session?.user?.email || 'sandeep@gozy.online';

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>

      {/* â”€â”€ Top Header Bar â”€â”€ */}
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.topBarBack}>
          <MaterialCommunityIcons name="arrow-left" size={22} color="#1E293B" />
        </Pressable>
        <View>
          <Text style={styles.topBarEyebrow}>Home â€º Profile</Text>
          <Text style={styles.topBarTitle}>My Profile</Text>
        </View>
        <View style={styles.topBarActions}>
          <Pressable onPress={() => router.push('/(profile)/wallet')} style={styles.walletPill}>
            <MaterialCommunityIcons name="wallet-outline" size={13} color={BLUE} />
            <Text style={styles.walletPillText}>₹{walletBalance.toLocaleString('en-IN')}</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/(profile)/premium')} style={styles.topBarIconBtn}>
            <MaterialCommunityIcons name="crown" size={18} color="#F59E0B" />
          </Pressable>
          <Pressable onPress={() => router.push('/(profile)/help')} style={styles.topBarIconBtn}>
            <MaterialCommunityIcons name="help-circle-outline" size={18} color={BLUE} />
          </Pressable>
          <Pressable style={styles.topBarIconBtn} onPress={() => router.push('/notifications')}>
            <MaterialCommunityIcons name="bell-outline" size={18} color="#1E293B" />
            <View style={styles.notifDot} />
          </Pressable>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* â”€â”€ Profile Section â”€â”€ */}
        <View style={styles.profileCard}>
          <View style={styles.profileAvatarWrap}>
            <Image
              source={session?.user?.avatar || { uri: 'https://api.dicebear.com/7.x/avataaars/png?seed=Sandeep' }}
              style={styles.profileAvatar}
              contentFit="cover"
            />
            <Pressable style={styles.editAvatarBtn} onPress={() => Alert.alert('Edit Photo', 'Change your profile photo')}>
              <MaterialCommunityIcons name="camera" size={13} color="#FFFFFF" />
            </Pressable>
          </View>
          <View style={styles.profileInfo}>
            <View style={styles.profileNameRow}>
              <Text style={styles.profileName}>{userName}</Text>
              <MaterialCommunityIcons name="check-decagram" size={16} color={BLUE} />
            </View>
            <Text style={styles.profileEmail}>{userEmail}</Text>
            <View style={styles.verifiedBadge}>
              <MaterialCommunityIcons name="shield-check" size={11} color={BLUE} />
              <Text style={styles.verifiedText}>Verified User</Text>
            </View>
          </View>
          <Pressable style={styles.editProfileBtn} onPress={() => Alert.alert('Edit Profile', 'Opening profile editor...')}>
            <MaterialCommunityIcons name="pencil-outline" size={13} color={BLUE} />
            <Text style={styles.editProfileBtnText}>Edit Profile</Text>
          </Pressable>
        </View>

        {/* â”€â”€ Gozy Premium Card â”€â”€ */}
        <Pressable onPress={() => router.push('/(profile)/premium')} style={styles.premiumCardWrap}>
          <LinearGradient colors={['#0D47A1', '#1565C0', '#1976D2', '#42A5F5']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.premiumCard}>
            {/* Shine overlay */}
            <View style={styles.premiumShine} />
            <View style={styles.premiumLeft}>
              <View style={styles.premiumTitleRow}>
                <MaterialCommunityIcons name="crown" size={16} color="#F59E0B" />
                <Text style={styles.premiumTitle}>GOZY PREMIUM</Text>
              </View>
              <Text style={styles.premiumCategories}>Travel • Food • Shopping • Entertainment</Text>
              <Text style={styles.premiumTagline}>Unlock Premium Benefits</Text>
              <Text style={styles.premiumSavings}>Save ₹6,070 This Month</Text>
              <Pressable style={styles.upgradeBtn} onPress={() => router.push('/(profile)/premium')}>
                <Text style={styles.upgradeBtnText}>Upgrade Now</Text>
                <MaterialCommunityIcons name="arrow-right" size={14} color="#1565C0" />
              </Pressable>
            </View>
            <View style={styles.premiumRight}>
              <View style={styles.premiumIconBg}>
                <MaterialCommunityIcons name="crown" size={32} color="#F59E0B" />
              </View>
              <Text style={styles.premiumBrandText}>GOZY{'\n'}PREMIUM</Text>
            </View>
          </LinearGradient>
        </Pressable>

        {/* â”€â”€ Dashboard Stats â”€â”€ */}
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

        {/* â”€â”€ Quick Actions â”€â”€ */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Actions</Text>
          <View style={styles.quickGrid}>
            {[
              { icon: 'package-variant-closed', label: 'My Orders', color: '#BF360C', bg: '#FBE9E7', onPress: () => Alert.alert('My Orders', 'Viewing your orders...') },
              { icon: 'wallet-outline', label: 'Wallet', color: BLUE, bg: LIGHT_BLUE, onPress: () => router.push('/(profile)/wallet') },
              { icon: 'heart-outline', label: 'Wishlist', color: '#E91E63', bg: '#FCE4EC', onPress: () => router.push('/wishlist') },
              { icon: 'trophy-outline', label: 'Rewards', color: '#F59E0B', bg: '#FFFBEB', onPress: () => Alert.alert('Rewards', 'Your rewards & coins') },
              { icon: 'crown-outline', label: 'Premium', color: '#0D47A1', bg: LIGHT_BLUE, onPress: () => router.push('/(profile)/premium') },
              { icon: 'map-marker-outline', label: 'Locations', color: '#10B981', bg: '#F0FDF4', onPress: () => Alert.alert('Locations', 'Manage saved addresses') },
              { icon: 'account-group-outline', label: 'Travel Connect', color: '#7B1FA2', bg: '#F3E5F5', onPress: () => Alert.alert('Travel Connect', 'Open Travel Connect') },
              { icon: 'gift-outline', label: 'Invite & Earn', color: '#E65100', bg: '#FFF3E0', onPress: () => Alert.alert('Invite & Earn', 'Invite friends and earn ₹500') },
            ].map((action) => (
              <Pressable key={action.label} style={styles.quickItem} onPress={action.onPress}>
                <View style={[styles.quickIconBg, { backgroundColor: action.bg }]}>
                  <MaterialCommunityIcons name={action.icon as any} size={20} color={action.color} />
                </View>
                <Text style={styles.quickLabel}>{action.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* â”€â”€ Upcoming Trips â”€â”€ */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Upcoming Trips</Text>
            <Pressable onPress={() => Alert.alert('My Trips', 'All your upcoming trips')}><Text style={styles.viewAll}>View All â†’</Text></Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
            {upcomingTrips.map((trip) => (
              <View key={trip.id} style={styles.tripCard}>
                <Image source={{ uri: trip.img }} style={styles.tripImage} contentFit="cover" />
                <LinearGradient colors={['transparent', 'rgba(0,0,0,0.75)']} style={StyleSheet.absoluteFillObject} />
                <View style={styles.tripInfo}>
                  <Text style={styles.tripName}>{trip.name}</Text>
                  <Text style={styles.tripDates}>{trip.dates}</Text>
                  <Text style={styles.tripType}>{trip.type}</Text>
                  <Pressable style={styles.viewTripBtn} onPress={() => Alert.alert(trip.name, `${trip.dates}\n${trip.type}`)}>
                    <Text style={styles.viewTripBtnText}>View Trip</Text>
                  </Pressable>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* â”€â”€ Recent Activity + Travel Connect (side by side) â”€â”€ */}
        <View style={styles.twoCol}>

          {/* Recent Activity */}
          <View style={[styles.halfCard, { flex: 1.15 }]}>
            <View style={styles.cardHeaderRow}>
              <Text style={[styles.cardTitle, { fontSize: 13 }]}>Recent Activity</Text>
              <Pressable><Text style={styles.viewAll}>View All â†’</Text></Pressable>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, marginBottom: 10 }}>
              {activityTabs.map((tab) => (
                <Pressable
                  key={tab}
                  style={[styles.actTab, activityTab === tab && styles.actTabActive]}
                  onPress={() => setActivityTab(tab)}
                >
                  <Text style={[styles.actTabText, activityTab === tab && styles.actTabTextActive]}>{tab}</Text>
                </Pressable>
              ))}
            </ScrollView>
            {filteredActivity.map((item) => (
              <Pressable key={item.id} style={styles.actRow} onPress={() => Alert.alert(item.label, `${item.sub}\n${item.amount}`)}>
                <View style={[styles.actIconCircle, { backgroundColor: item.bg }]}>
                  <MaterialCommunityIcons name={item.icon as any} size={16} color={item.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.actLabel}>{item.label}</Text>
                  <Text style={styles.actSub} numberOfLines={1}>{item.sub}</Text>
                  <Text style={styles.actDate}>{item.date}</Text>
                </View>
                <Text style={styles.actAmount}>{item.amount}</Text>
              </Pressable>
            ))}
          </View>

          {/* Travel Connect */}
          <View style={[styles.halfCard, { flex: 0.85 }]}>
            <View style={styles.cardHeaderRow}>
              <Text style={[styles.cardTitle, { fontSize: 12 }]}>Travel Connect</Text>
              <View style={styles.premiumTag}><Text style={styles.premiumTagText}>Premium</Text></View>
            </View>
            <View style={styles.tcStats}>
              {[{ value: '24', label: 'Connections' }, { value: '8', label: 'Groups' }, { value: '3', label: 'Upcoming\nTrips' }].map((s, i) => (
                <View key={s.label} style={[styles.tcStat, i < 2 && styles.tcStatBorder]}>
                  <Text style={styles.tcStatValue}>{s.value}</Text>
                  <Text style={styles.tcStatLabel}>{s.label}</Text>
                </View>
              ))}
            </View>
            <Pressable style={styles.tcBtn} onPress={() => Alert.alert('Travel Connect', 'Opening Travel Connect...')}>
              <Text style={styles.tcBtnText}>Open Travel Connect</Text>
            </Pressable>
            <Pressable style={styles.tcOutlineBtn} onPress={() => Alert.alert('Create Group', 'Create a new travel group!')}>
              <Text style={styles.tcOutlineBtnText}>Create Group</Text>
            </Pressable>
          </View>
        </View>

        {/* â”€â”€ Wallet & Rewards â”€â”€ */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Wallet & Rewards</Text>
            <Pressable onPress={() => router.push('/(profile)/wallet')}><Text style={styles.viewAll}>View Wallet â†’</Text></Pressable>
          </View>
          <View style={styles.walletGrid}>
            {[
              { icon: 'wallet-outline', label: 'Wallet Balance', value: `₹${walletBalance.toLocaleString('en-IN')}`, color: BLUE, bg: LIGHT_BLUE },
              { icon: 'alpha-c-circle-outline', label: 'Gozy Coins', value: '4,320', color: '#F59E0B', bg: '#FFFBEB' },
              { icon: 'cash-multiple', label: 'Cashback', value: '₹850', color: '#10B981', bg: '#F0FDF4' },
              { icon: 'wallet-travel', label: 'Travel Credits', value: '₹2,400', color: '#7B1FA2', bg: '#F3E5F5' },
            ].map((w) => (
              <Pressable key={w.label} style={styles.walletItem} onPress={() => router.push('/(profile)/wallet')}>
                <View style={[styles.walletIcon, { backgroundColor: w.bg }]}>
                  <MaterialCommunityIcons name={w.icon as any} size={20} color={w.color} />
                </View>
                <Text style={styles.walletValue}>{w.value}</Text>
                <Text style={styles.walletLabel}>{w.label}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={styles.openWalletBtn} onPress={() => router.push('/(profile)/wallet')}>
            <MaterialCommunityIcons name="wallet-outline" size={16} color="#FFFFFF" />
            <Text style={styles.openWalletBtnText}>Open Wallet</Text>
          </Pressable>
        </View>

        {/* â”€â”€ My Locations + Invite & Earn + Tara AI + Support (2×2 grid) â”€â”€ */}
        <View style={styles.twoCol}>
          {/* My Locations */}
          <View style={styles.halfCard}>
            <View style={styles.cardHeaderRow}>
              <Text style={[styles.cardTitle, { fontSize: 12 }]}>My Locations</Text>
              <Pressable><Text style={styles.viewAll}>Manage â†’</Text></Pressable>
            </View>
            {myLocations.map((loc) => (
              <Pressable key={loc.label} style={styles.locRow} onPress={() => Alert.alert(loc.label, loc.address)}>
                <View style={[styles.locIcon, { backgroundColor: loc.bg }]}>
                  <MaterialCommunityIcons name={loc.icon as any} size={14} color={loc.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.locLabel}>{loc.label}</Text>
                  <Text style={styles.locAddress} numberOfLines={1}>{loc.address}</Text>
                </View>
              </Pressable>
            ))}
            <Pressable style={styles.addLocBtn} onPress={() => Alert.alert('Add Address', 'Add a new saved address')}>
              <MaterialCommunityIcons name="plus" size={14} color={BLUE} />
              <Text style={styles.addLocBtnText}>Add New Address</Text>
            </Pressable>
          </View>

          {/* Invite & Earn */}
          <View style={styles.halfCard}>
            <Text style={[styles.cardTitle, { fontSize: 12, marginBottom: 10 }]}>Invite & Earn</Text>
            <Text style={styles.referralSubtext}>Your Referral Code</Text>
            <View style={styles.referralCodeRow}>
              <Text style={styles.referralCode}>GOZY-AB123</Text>
              <Pressable onPress={() => { Alert.alert('Copied!', 'Referral code copied to clipboard'); }}>
                <MaterialCommunityIcons name="content-copy" size={16} color={BLUE} />
              </Pressable>
            </View>
            <Text style={styles.referralEarn}>Earn ₹500 per referral</Text>
            <Text style={styles.referralCredits}>Credits earned: ₹0</Text>
            <View style={styles.referralBtns}>
              <Pressable style={styles.copyCodeBtn} onPress={() => Alert.alert('Copied!', 'GOZY-AB123 copied!')}>
                <Text style={styles.copyCodeBtnText}>Copy Code</Text>
              </Pressable>
              <Pressable style={styles.inviteBtn} onPress={() => Alert.alert('Invite', 'Sharing your referral code...')}>
                <Text style={styles.inviteBtnText}>Invite Friends</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.twoCol}>
          {/* Tara AI */}
          <View style={styles.halfCard}>
            <View style={styles.cardHeaderRow}>
              <Text style={[styles.cardTitle, { fontSize: 12 }]}>Tara AI</Text>
              <Pressable onPress={() => router.push('/(chatbot)/chatbot')}><Text style={styles.viewAll}>Open Tara â†’</Text></Pressable>
            </View>
            <View style={styles.taraAvatarRow}>
              <View style={styles.taraAvatarCircle}>
                <MaterialCommunityIcons name="robot" size={24} color="#60A5FA" />
                <View style={styles.taraOnline} />
              </View>
              <Text style={styles.taraTitle}>Recent Conversations</Text>
            </View>
            {taraConversations.map((c) => (
              <Pressable key={c.text} style={styles.taraConvRow} onPress={() => router.push('/(chatbot)/chatbot')}>
                <MaterialCommunityIcons name={c.icon as any} size={13} color={BLUE} />
                <Text style={styles.taraConvText}>{c.text}</Text>
              </Pressable>
            ))}
            <Pressable style={styles.openTaraBtn} onPress={() => router.push('/(chatbot)/chatbot')}>
              <Text style={styles.openTaraBtnText}>Open Tara</Text>
            </Pressable>
          </View>

          {/* Support */}
          <View style={styles.halfCard}>
            <View style={styles.cardHeaderRow}>
              <Text style={[styles.cardTitle, { fontSize: 12 }]}>Support</Text>
              <Pressable onPress={() => router.push('/(profile)/help')}><Text style={styles.viewAll}>Manage â†’</Text></Pressable>
            </View>
            {supportItems.map((s) => (
              <Pressable
                key={s.label}
                style={styles.supportRow}
                onPress={() => s.onPress ? router.push(s.onPress as any) : Alert.alert(s.label, `Opening ${s.label}...`)}
              >
                <MaterialCommunityIcons name={s.icon as any} size={15} color={BLUE} />
                <Text style={styles.supportLabel}>{s.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* â”€â”€ Settings â”€â”€ */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Settings</Text>
            <Pressable><Text style={styles.viewAll}>Manage â†’</Text></Pressable>
          </View>
          <View style={styles.settingsGrid}>
            {settingsItems.map((s) => (
              <Pressable key={s.label} style={styles.settingsItem} onPress={() => Alert.alert(s.label, `Opening ${s.label}...`)}>
                <View style={styles.settingsIconBg}>
                  <MaterialCommunityIcons name={s.icon as any} size={18} color="#475569" />
                </View>
                <Text style={styles.settingsLabel}>{s.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* â”€â”€ Legal + About (2 col) â”€â”€ */}
        <View style={styles.twoCol}>
          <View style={styles.halfCard}>
            <View style={styles.cardHeaderRow}>
              <Text style={[styles.cardTitle, { fontSize: 12 }]}>Legal</Text>
              <Pressable><Text style={styles.viewAll}>View All â†’</Text></Pressable>
            </View>
            {legalItems.map((l) => (
              <Pressable key={l.label} style={styles.legalRow} onPress={() => Alert.alert(l.label, `Opening ${l.label}...`)}>
                <Text style={styles.legalLabel}>{l.label}</Text>
                <MaterialCommunityIcons name="chevron-right" size={14} color="#CBD5E1" />
              </Pressable>
            ))}
          </View>

          <View style={styles.halfCard}>
            <View style={styles.cardHeaderRow}>
              <Text style={[styles.cardTitle, { fontSize: 12 }]}>About Gozy</Text>
              <Pressable><Text style={styles.viewAll}>Manage â†’</Text></Pressable>
            </View>
            {[
              { icon: 'information-outline', label: 'Version 4.2.0' },
              { icon: 'update', label: 'App Updates' },
              { icon: 'star-outline', label: 'Rate App' },
              { icon: 'share-variant-outline', label: 'Share App' },
            ].map((a) => (
              <Pressable key={a.label} style={styles.legalRow} onPress={() => Alert.alert(a.label, `${a.label}...`)}>
                <MaterialCommunityIcons name={a.icon as any} size={14} color="#64748B" />
                <Text style={styles.legalLabel}>{a.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* â”€â”€ Logout â”€â”€ */}
        <Pressable style={styles.logoutBtn} onPress={handleLogout}>
          <MaterialCommunityIcons name="logout" size={18} color="#EF4444" />
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

// â”€â”€ Styles â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const CARD_SHADOW = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.06,
  shadowRadius: 20,
  elevation: 3,
} as const;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },

  // Top Bar
  topBar: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10,
    backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#F1F5F9',
    ...CARD_SHADOW,
  },
  topBarBack: { padding: 4, marginRight: 8 },
  topBarEyebrow: { fontSize: 9, color: '#94A3B8', fontWeight: '600' },
  topBarTitle: { fontSize: 17, fontWeight: '900', color: '#0F172A' },
  topBarActions: { flexDirection: 'row', alignItems: 'center', gap: 8, marginLeft: 'auto' },
  walletPill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: LIGHT_BLUE, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 14,
  },
  walletPillText: { fontSize: 11, fontWeight: '800', color: BLUE },
  topBarIconBtn: {
    width: 34, height: 34, borderRadius: 17, backgroundColor: '#F1F5F9',
    alignItems: 'center', justifyContent: 'center', position: 'relative',
  },
  notifDot: {
    position: 'absolute', top: 4, right: 4, width: 7, height: 7, borderRadius: 4,
    backgroundColor: '#EF4444', borderWidth: 1.5, borderColor: '#FFFFFF',
  },

  scroll: { paddingHorizontal: 14, paddingTop: 16, gap: 14 },

  // Profile Card
  profileCard: {
    backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16,
    flexDirection: 'row', alignItems: 'center', gap: 14, ...CARD_SHADOW,
  },
  profileAvatarWrap: { position: 'relative' },
  profileAvatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: LIGHT_BLUE },
  editAvatarBtn: {
    position: 'absolute', bottom: 0, right: 0, width: 22, height: 22, borderRadius: 11,
    backgroundColor: BLUE, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFFFFF',
  },
  profileInfo: { flex: 1 },
  profileNameRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  profileName: { fontSize: 16, fontWeight: '900', color: '#0F172A' },
  profileEmail: { fontSize: 11, color: '#64748B', fontWeight: '600', marginTop: 2 },
  verifiedBadge: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 4 },
  verifiedText: { fontSize: 9.5, color: BLUE, fontWeight: '700' },
  editProfileBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    borderWidth: 1.5, borderColor: BLUE, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12,
  },
  editProfileBtnText: { fontSize: 11, fontWeight: '800', color: BLUE },

  // Premium Card
  premiumCardWrap: { borderRadius: 20, overflow: 'hidden', ...CARD_SHADOW },
  premiumCard: { padding: 18, flexDirection: 'row', alignItems: 'center', gap: 12 },
  premiumShine: {
    position: 'absolute', top: 0, left: 0, right: 0, height: '40%',
    backgroundColor: 'rgba(255,255,255,0.08)', borderTopLeftRadius: 20, borderTopRightRadius: 20,
  },
  premiumLeft: { flex: 1 },
  premiumTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 3 },
  premiumTitle: { fontSize: 13, fontWeight: '900', color: '#F59E0B', letterSpacing: 0.5 },
  premiumCategories: { fontSize: 9, color: 'rgba(255,255,255,0.75)', fontWeight: '600', marginBottom: 6 },
  premiumTagline: { fontSize: 14, fontWeight: '900', color: '#FFFFFF', marginBottom: 2 },
  premiumSavings: { fontSize: 10, color: 'rgba(255,255,255,0.85)', fontWeight: '700', marginBottom: 12 },
  upgradeBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: '#FFFFFF', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, alignSelf: 'flex-start',
  },
  upgradeBtnText: { fontSize: 11, fontWeight: '900', color: '#1565C0' },
  premiumRight: { alignItems: 'center', gap: 6 },
  premiumIconBg: { width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
  premiumBrandText: { fontSize: 8, fontWeight: '900', color: 'rgba(255,255,255,0.7)', textAlign: 'center', letterSpacing: 0.5 },

  // Stats Row
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: {
    flex: 1, backgroundColor: '#FFFFFF', borderRadius: 16, padding: 10, alignItems: 'center', gap: 4,
    ...CARD_SHADOW,
  },
  statIconBg: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 2 },
  statValue: { fontSize: 12, fontWeight: '900', color: '#0F172A', textAlign: 'center' },
  statLabel: { fontSize: 8.5, color: '#64748B', fontWeight: '700', textAlign: 'center' },

  // Card
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16, ...CARD_SHADOW },
  cardTitle: { fontSize: 14, fontWeight: '900', color: '#0F172A' },
  cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  viewAll: { fontSize: 11, fontWeight: '800', color: BLUE },

  // Quick Actions
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  quickItem: { width: (SW - 76) / 4, alignItems: 'center', gap: 6 },
  quickIconBg: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  quickLabel: { fontSize: 9.5, fontWeight: '700', color: '#475569', textAlign: 'center' },

  // Trips
  tripCard: {
    width: SW * 0.55, height: 160, borderRadius: 16, overflow: 'hidden',
    ...CARD_SHADOW,
  },
  tripImage: { width: '100%', height: '100%' },
  tripInfo: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 12 },
  tripName: { fontSize: 13, fontWeight: '900', color: '#FFFFFF', marginBottom: 2 },
  tripDates: { fontSize: 9.5, color: 'rgba(255,255,255,0.85)', fontWeight: '700' },
  tripType: { fontSize: 9, color: 'rgba(255,255,255,0.7)', fontWeight: '600', marginBottom: 8 },
  viewTripBtn: { backgroundColor: BLUE, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10, alignSelf: 'flex-start' },
  viewTripBtnText: { fontSize: 10, fontWeight: '900', color: '#FFFFFF' },

  // Two Column
  twoCol: { flexDirection: 'row', gap: 12 },
  halfCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 14, ...CARD_SHADOW },

  // Activity Tabs
  actTab: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 14, backgroundColor: '#F1F5F9' },
  actTabActive: { backgroundColor: BLUE },
  actTabText: { fontSize: 10, fontWeight: '700', color: '#64748B' },
  actTabTextActive: { color: '#FFFFFF', fontWeight: '900' },
  actRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, borderBottomWidth: 0.5, borderBottomColor: '#F8FAFC' },
  actIconCircle: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  actLabel: { fontSize: 11, fontWeight: '800', color: '#0F172A' },
  actSub: { fontSize: 9.5, color: '#64748B', fontWeight: '600' },
  actDate: { fontSize: 9, color: '#94A3B8', fontWeight: '600', marginTop: 1 },
  actAmount: { fontSize: 11, fontWeight: '900', color: '#0F172A' },

  // Travel Connect
  tcStats: { flexDirection: 'row', backgroundColor: LIGHT_BLUE, borderRadius: 12, padding: 10, marginBottom: 12 },
  tcStat: { flex: 1, alignItems: 'center', gap: 3 },
  tcStatBorder: { borderRightWidth: 1, borderRightColor: '#BFDBFE' },
  tcStatValue: { fontSize: 16, fontWeight: '900', color: '#0D47A1' },
  tcStatLabel: { fontSize: 8, color: '#1565C0', fontWeight: '700', textAlign: 'center' },
  tcBtn: { backgroundColor: BLUE, paddingVertical: 9, borderRadius: 12, alignItems: 'center', marginBottom: 8 },
  tcBtnText: { fontSize: 11, fontWeight: '900', color: '#FFFFFF' },
  tcOutlineBtn: { borderWidth: 1.5, borderColor: BLUE, paddingVertical: 8, borderRadius: 12, alignItems: 'center' },
  tcOutlineBtnText: { fontSize: 11, fontWeight: '800', color: BLUE },
  premiumTag: { backgroundColor: '#FFF8E1', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8 },
  premiumTagText: { fontSize: 8.5, fontWeight: '900', color: '#92400E' },

  // Wallet Grid
  walletGrid: { flexDirection: 'row', gap: 10, marginBottom: 14, flexWrap: 'wrap' },
  walletItem: { width: (SW - 72) / 2, alignItems: 'center', gap: 5, borderWidth: 1, borderColor: '#F1F5F9', borderRadius: 14, padding: 12 },
  walletIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  walletValue: { fontSize: 14, fontWeight: '900', color: '#0F172A' },
  walletLabel: { fontSize: 9, color: '#64748B', fontWeight: '700', textAlign: 'center' },
  openWalletBtn: { backgroundColor: BLUE, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 13, borderRadius: 14 },
  openWalletBtnText: { fontSize: 13, fontWeight: '900', color: '#FFFFFF' },

  // Locations
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 7, borderBottomWidth: 0.5, borderBottomColor: '#F8FAFC' },
  locIcon: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  locLabel: { fontSize: 10.5, fontWeight: '800', color: '#0F172A' },
  locAddress: { fontSize: 9, color: '#94A3B8', fontWeight: '600' },
  addLocBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 8 },
  addLocBtnText: { fontSize: 11, fontWeight: '800', color: BLUE },

  // Referral
  referralSubtext: { fontSize: 9.5, color: '#94A3B8', fontWeight: '600', marginBottom: 6 },
  referralCodeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: LIGHT_BLUE, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12, marginBottom: 6 },
  referralCode: { fontSize: 13, fontWeight: '900', color: BLUE, letterSpacing: 0.5 },
  referralEarn: { fontSize: 10, color: '#64748B', fontWeight: '700', marginBottom: 2 },
  referralCredits: { fontSize: 10, color: '#94A3B8', fontWeight: '600', marginBottom: 10 },
  referralBtns: { flexDirection: 'row', gap: 8 },
  copyCodeBtn: { flex: 1, borderWidth: 1.5, borderColor: BLUE, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  copyCodeBtnText: { fontSize: 10, fontWeight: '800', color: BLUE },
  inviteBtn: { flex: 1, backgroundColor: BLUE, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  inviteBtnText: { fontSize: 10, fontWeight: '900', color: '#FFFFFF' },

  // Tara AI
  taraAvatarRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  taraAvatarCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#1565C0', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  taraOnline: { position: 'absolute', bottom: 0, right: 0, width: 8, height: 8, borderRadius: 4, backgroundColor: '#10B981', borderWidth: 1.5, borderColor: '#FFFFFF' },
  taraTitle: { fontSize: 10, fontWeight: '800', color: '#475569' },
  taraConvRow: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingVertical: 5, borderBottomWidth: 0.5, borderBottomColor: '#F8FAFC' },
  taraConvText: { fontSize: 10.5, color: '#334155', fontWeight: '600' },
  openTaraBtn: { backgroundColor: '#1565C0', paddingVertical: 8, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  openTaraBtnText: { fontSize: 11, fontWeight: '900', color: '#FFFFFF' },

  // Support
  supportRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 7, borderBottomWidth: 0.5, borderBottomColor: '#F8FAFC' },
  supportLabel: { fontSize: 11, color: '#334155', fontWeight: '700' },

  // Settings
  settingsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  settingsItem: { width: (SW - 76) / 4, alignItems: 'center', gap: 5 },
  settingsIconBg: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' },
  settingsLabel: { fontSize: 8.5, fontWeight: '700', color: '#475569', textAlign: 'center' },

  // Legal / About
  legalRow: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 7, borderBottomWidth: 0.5, borderBottomColor: '#F8FAFC' },
  legalLabel: { flex: 1, fontSize: 10.5, color: '#334155', fontWeight: '700' },

  // Logout
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    borderWidth: 1.5, borderColor: '#EF4444', paddingVertical: 15, borderRadius: 20,
    backgroundColor: '#FFFFFF', ...CARD_SHADOW,
  },
  logoutText: { fontSize: 15, fontWeight: '900', color: '#EF4444' },
});

