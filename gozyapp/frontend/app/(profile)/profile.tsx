import React, { useState } from 'react';
import {
  StyleSheet, Text, View, ScrollView, Pressable,
  Alert, Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { useApp } from '@/src/context/app-context';
import { useSuperAppStore } from '@/src/store/super-app-store';
import { HapticsService } from '@/src/services/secure-storage';

const { width: SW } = Dimensions.get('window');

const BG = '#F8FAFC';
const BLUE = '#2563EB';
const TEXT_MAIN = '#0F172A';
const TEXT_MUTED = '#64748B';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { session, logout, walletBalance } = useApp();

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: () => { logout(); router.replace('/(auth)/welcome'); } },
    ]);
  };

  const userName = session?.user?.name || 'Nikshitha';
  const userEmail = session?.user?.email || '+91 98765 43210';
  const isVerified = true;
  const profileCompletion = 85;

  const menuSections = [
    {
      title: 'My Activity',
      items: [
        { id: 'trips', icon: 'map', label: 'My Trips', route: '/(profile)/trips' },
        { id: 'orders', icon: 'shopping-bag', label: 'Orders', route: '/(profile)/orders' },
        { id: 'wishlist', icon: 'heart', label: 'Wishlist', route: '/wishlist' },
        { id: 'notifications', icon: 'bell', label: 'Notifications', route: '/(explore)/notifications' },
      ],
    },
    {
      title: 'Payments & Finances',
      items: [
        { id: 'wallet', icon: 'credit-card', label: 'Wallet', route: '/(profile)/wallet' },
        { id: 'payments', icon: 'dollar-sign', label: 'Payment Methods', route: '/(profile)/payments' },
      ],
    },
    {
      title: 'Account Settings',
      items: [
        { id: 'addresses', icon: 'map-pin', label: 'Saved Addresses', route: '/(profile)/addresses' },
        { id: 'settings', icon: 'settings', label: 'Settings', route: '/(profile)/settings' },
        { id: 'support', icon: 'help-circle', label: 'Help & Support', route: '/(profile)/help' },
      ],
    },
  ];

  const navigateTo = (route: string | null, label: string) => {
    HapticsService.trigger('selection');
    if (route) {
      router.push(route as any);
    } else {
      Alert.alert(label, `Navigating to ${label}`);
    }
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* ── Top Header Bar ── */}
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.topBarBack}>
          <Feather name="arrow-left" size={24} color={TEXT_MAIN} />
        </Pressable>
        <Text style={styles.topBarTitle}>Profile</Text>
        <Pressable onPress={() => navigateTo('/(profile)/settings', 'Settings')} style={styles.topBarSettings}>
          <Feather name="settings" size={24} color={TEXT_MAIN} />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        
        {/* ── Profile Hero Section ── */}
        <View style={styles.heroCard}>
          <LinearGradient
            colors={['rgba(37, 99, 235, 0.05)', 'rgba(37, 99, 235, 0)']}
            style={styles.heroGradient}
          />
          <View style={styles.heroContent}>
            <View style={styles.avatarWrapper}>
              <Image
                source={session?.user?.avatar ? { uri: session.user.avatar } : { uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80' }}
                style={styles.avatar}
                contentFit="cover"
              />
              <Pressable style={styles.editAvatarBtn} onPress={() => Alert.alert('Edit Profile', 'Opening edit profile...')}>
                <Feather name="edit-2" size={14} color="#FFFFFF" />
              </Pressable>
            </View>

            <View style={styles.heroTextContent}>
              <View style={styles.nameRow}>
                <Text style={styles.userName}>{userName}</Text>
                {isVerified && (
                  <View style={styles.verifiedBadge}>
                    <Feather name="check" size={10} color="#FFFFFF" />
                  </View>
                )}
              </View>
              <Text style={styles.userEmail}>{userEmail}</Text>
            </View>
          </View>

          {/* Profile Completion Indicator */}
          <View style={styles.completionWrapper}>
            <View style={styles.completionHeader}>
              <Text style={styles.completionText}>Profile Completion</Text>
              <Text style={styles.completionPercent}>{profileCompletion}%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: `${profileCompletion}%` }]} />
            </View>
          </View>
        </View>

        {/* ── Dynamic Menu Sections ── */}
        {menuSections.map((section, idx) => (
          <Animated.View key={idx} entering={FadeInDown.delay(idx * 100).springify()} style={styles.menuSection}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.glassCard}>
              {section.items.map((item, index) => (
                <Pressable
                  key={item.id}
                  style={({ pressed }) => [
                    styles.menuItem, 
                    index !== section.items.length - 1 && styles.menuItemBorder,
                    pressed && { backgroundColor: 'rgba(37, 99, 235, 0.05)' }
                  ]}
                  onPress={() => navigateTo(item.route, item.label)}
                >
                  <View style={styles.menuItemLeft}>
                    <View style={styles.iconBox}>
                      <Feather name={item.icon as any} size={18} color={BLUE} />
                    </View>
                    <Text style={styles.menuItemLabel}>{item.label}</Text>
                  </View>
                  <Feather name="chevron-right" size={18} color="#CBD5E1" />
                </Pressable>
              ))}
            </View>
          </Animated.View>
        ))}

        {/* ── Logout Button ── */}
        <Pressable style={styles.logoutBtn} onPress={handleLogout}>
          <Feather name="log-out" size={18} color="#EF4444" />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>

        <Text style={styles.versionText}>Gozy App v5.0.0 (Premium UI)</Text>
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  topBarBack: {
    padding: 4,
  },
  topBarTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: TEXT_MAIN,
  },
  topBarSettings: {
    padding: 4,
  },
  scroll: {
    padding: 16,
    gap: 20,
  },
  
  // Hero Section
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.8)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
  },
  heroGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '100%',
  },
  heroContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 16,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  editAvatarBtn: {
    position: 'absolute',
    bottom: 0,
    right: -4,
    backgroundColor: BLUE,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  heroTextContent: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  userName: {
    fontSize: 22,
    fontWeight: '800',
    color: TEXT_MAIN,
  },
  verifiedBadge: {
    backgroundColor: BLUE,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userEmail: {
    fontSize: 14,
    color: TEXT_MUTED,
    fontWeight: '500',
  },
  
  // Completion Bar
  completionWrapper: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  completionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  completionText: {
    fontSize: 12,
    fontWeight: '600',
    color: TEXT_MUTED,
  },
  completionPercent: {
    fontSize: 12,
    fontWeight: '800',
    color: BLUE,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: BLUE,
    borderRadius: 3,
  },

  // Menu Sections
  menuSection: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: TEXT_MUTED,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: 4,
  },
  glassCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 2,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: 'transparent',
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(37, 99, 235, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuItemLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: TEXT_MAIN,
  },

  // Logout
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#FEF2F2',
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FEE2E2',
    marginTop: 10,
  },
  logoutText: {
    color: '#EF4444',
    fontSize: 15,
    fontWeight: '700',
  },
  versionText: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 10,
    fontWeight: '500',
  },
});
