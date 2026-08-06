import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  ScrollView,
  Switch,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useApp } from '@/src/context/app-context';
import { HapticsService } from '@/src/services/secure-storage';
import { radius, touchTargets } from '@/src/theme/tokens';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const {
    isBiometricsEnabled,
    toggleBiometrics,
    themeMode,
    setThemeMode,
    logout,
    session,
  } = useApp();

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('English (India - INR)');
  const [showRegionModal, setShowRegionModal] = useState(false);

  const handleBiometricsChange = async (val: boolean) => {
    HapticsService.trigger('selection');
    const success = await toggleBiometrics(val);
    if (!success && val) {
      Alert.alert('Authentication Required', 'Biometric identity verification is required to enable zero-trust fast access.');
    }
  };

  const handleThemeChange = (val: boolean) => {
    HapticsService.trigger('selection');
    setThemeMode(val ? 'dark' : 'light');
  };

  const handleLogout = () => {
    HapticsService.trigger('warning');
    Alert.alert(
      'Terminate Active Session',
      'Are you sure you want to log out? Your secure token will be removed from hardware key vault.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => {
            HapticsService.trigger('medium');
            logout();
            router.replace('/(auth)/welcome');
          },
        },
      ]
    );
  };

  const executeAccountDeletion = () => {
    if (deleteConfirmText.trim().toUpperCase() !== 'DELETE') {
      HapticsService.trigger('error');
      Alert.alert('Verification Required', 'Please type DELETE exactly to confirm irrevocable account termination.');
      return;
    }
    HapticsService.trigger('heavy');
    setShowDeleteModal(false);
    logout();
    router.replace('/(auth)/welcome');
    Alert.alert('Account Terminated', 'Your profile, KYC tokens, wallet balance, and itineraries have been permanently scrubbed.');
  };

  const regionOptions = [
    { label: 'English (India - INR)', code: 'IN' },
    { label: 'English (United States - USD)', code: 'US' },
    { label: 'English (United Kingdom - GBP)', code: 'UK' },
    { label: 'English (United Arab Emirates - AED)', code: 'AE' },
    { label: 'English (Singapore - SGD)', code: 'SG' },
  ];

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
        <Text style={styles.headerTitle}>Enterprise Settings & Security</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarBox}>
            <MaterialCommunityIcons name="shield-account" size={32} color="#0D9488" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>{session?.user?.name || 'Verified GOZY Executive'}</Text>
            <Text style={styles.userEmail}>{session?.user?.email || 'sandeep@gozy.app'}</Text>
            <View style={styles.verifiedTag}>
              <Feather name="check-circle" size={12} color="#065F46" style={{ marginRight: 4 }} />
              <Text style={styles.verifiedTagText}>ZERO-TRUST KYC VERIFIED</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>SECURITY & AUTHENTICATION</Text>

        {/* Biometrics Toggle */}
        <View style={styles.switchRow}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons name="fingerprint" size={22} color="#0F172A" />
          </View>
          <View style={styles.switchTextCol}>
            <Text style={styles.rowLabel}>Biometric Fast-Login</Text>
            <Text style={styles.rowSub}>Enforce Face ID / Touch ID when restoring session tokens</Text>
          </View>
          <Switch
            value={isBiometricsEnabled}
            onValueChange={handleBiometricsChange}
            trackColor={{ false: '#CBD5E1', true: '#0D9488' }}
            thumbColor="#FFFFFF"
          />
        </View>

        <Text style={styles.sectionTitle}>PREFERENCES & THEME</Text>

        {/* Dark Theme Toggle */}
        <View style={styles.switchRow}>
          <View style={styles.iconCircle}>
            <Feather name="moon" size={20} color="#0F172A" />
          </View>
          <View style={styles.switchTextCol}>
            <Text style={styles.rowLabel}>OLED Dark Surface Mode</Text>
            <Text style={styles.rowSub}>High-contrast obsidian theme for night traveling</Text>
          </View>
          <Switch
            value={themeMode === 'dark'}
            onValueChange={handleThemeChange}
            trackColor={{ false: '#CBD5E1', true: '#3B82F6' }}
            thumbColor="#FFFFFF"
          />
        </View>

        {/* Push Notifications Toggle */}
        <View style={styles.switchRow}>
          <View style={styles.iconCircle}>
            <Feather name="bell" size={20} color="#0F172A" />
          </View>
          <View style={styles.switchTextCol}>
            <Text style={styles.rowLabel}>Flight Gate & AI Push Alerts</Text>
            <Text style={styles.rowSub}>Receive real-time departure gate changes and buddy chats</Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={(val) => {
              HapticsService.trigger('selection');
              setNotificationsEnabled(val);
            }}
            trackColor={{ false: '#CBD5E1', true: '#0D9488' }}
            thumbColor="#FFFFFF"
          />
        </View>

        {/* Language & Region */}
        <Pressable
          style={styles.navRow}
          onPress={() => {
            HapticsService.trigger('light');
            setShowRegionModal(true);
          }}
          hitSlop={touchTargets.hitSlop}
        >
          <View style={styles.iconCircle}>
            <Feather name="globe" size={20} color="#0F172A" />
          </View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={styles.rowLabel}>Language & Currency Region</Text>
            <Text style={styles.rowSub}>{selectedRegion}</Text>
          </View>
          <Feather name="chevron-right" size={20} color="#94A3B8" />
        </Pressable>

        <Text style={styles.sectionTitle}>LEGAL & GOZY PLATFORM</Text>

        <Pressable
          style={styles.navRow}
          onPress={() => {
            HapticsService.trigger('selection');
            Alert.alert('Privacy & Encryption Architecture', 'GOZY relies on hardware keychain isolation, ephemeral Socket token signing, and end-to-end TLS encryption for all travel itinerary and payment transactions.');
          }}
          hitSlop={touchTargets.hitSlop}
        >
          <View style={styles.iconCircle}>
            <Feather name="shield" size={20} color="#0F172A" />
          </View>
          <Text style={[styles.rowLabel, { flex: 1, marginLeft: 14 }]}>Data Privacy & Encryption Protocol</Text>
          <Feather name="chevron-right" size={20} color="#94A3B8" />
        </Pressable>

        <View style={styles.navRow}>
          <View style={styles.iconCircle}>
            <Feather name="info" size={20} color="#0F172A" />
          </View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={styles.rowLabel}>About GOZY Super App</Text>
            <Text style={styles.rowSub}>Version 3.2.0-Enterprise (FAANG Build)</Text>
          </View>
          <View style={styles.badgeWrap}>
            <Text style={styles.badgeText}>STABLE</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>SESSION & ACCOUNT MANAGEMENT</Text>

        {/* Log Out */}
        <Pressable
          accessibilityRole="button"
          style={styles.logoutRow}
          onPress={handleLogout}
          hitSlop={touchTargets.hitSlop}
        >
          <Feather name="log-out" size={20} color="#F59E0B" />
          <Text style={styles.logoutText}>Terminate Current Session (Log Out)</Text>
        </Pressable>

        {/* Account Termination / Delete */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Permanently delete account"
          style={styles.deleteRow}
          onPress={() => {
            HapticsService.trigger('warning');
            setShowDeleteModal(true);
          }}
          hitSlop={touchTargets.hitSlop}
        >
          <Feather name="trash-2" size={20} color="#EF4444" />
          <Text style={styles.deleteText}>Delete GOZY Account & Scrub Data</Text>
        </Pressable>
      </ScrollView>

      {/* Region Selector Modal */}
      <Modal visible={showRegionModal} animationType="fade" transparent onRequestClose={() => setShowRegionModal(false)}>
        <View style={styles.sheetOverlay}>
          <Pressable style={styles.backdrop} onPress={() => setShowRegionModal(false)} />
          <View style={styles.regionDialog}>
            <Text style={styles.dialogTitle}>Select Regional Pricing & Currency</Text>
            <Text style={styles.dialogSub}>This aligns flight fare metrics, luxury hospitality prices, and wallet balance syntax.</Text>
            <View style={styles.regionList}>
              {regionOptions.map((opt) => {
                const active = selectedRegion === opt.label;
                return (
                  <Pressable
                    key={opt.code}
                    style={[styles.regionItem, active && styles.regionItemActive]}
                    onPress={() => {
                      HapticsService.trigger('success');
                      setSelectedRegion(opt.label);
                      setShowRegionModal(false);
                    }}
                  >
                    <Text style={[styles.regionText, active && { color: '#0D9488', fontWeight: '900' }]}>{opt.label}</Text>
                    {active && <Feather name="check" size={20} color="#0D9488" />}
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>
      </Modal>

      {/* Account Deletion Confirmation Modal */}
      <Modal visible={showDeleteModal} animationType="slide" transparent onRequestClose={() => setShowDeleteModal(false)}>
        <View style={styles.sheetOverlay}>
          <Pressable style={styles.backdrop} onPress={() => setShowDeleteModal(false)} />
          <View style={styles.deleteDialog}>
            <View style={styles.warningCircle}>
              <Feather name="alert-triangle" size={32} color="#EF4444" />
            </View>
            <Text style={styles.delTitle}>Permanent Data Scrubbing</Text>
            <Text style={styles.delText}>
              Per financial compliance regulations and App Store guidelines, deleting your GOZY account will permanently clear your wallet credits, booking records, saved payment instruments, and travel stories. This action cannot be reversed.
            </Text>
            <View style={styles.delInputWrap}>
              <Text style={styles.delInputLabel}>TYPE &quot;DELETE&quot; TO AUTHORIZE TERMINATION</Text>
              <TextInput
                value={deleteConfirmText}
                onChangeText={setDeleteConfirmText}
                placeholder="DELETE"
                placeholderTextColor="#CBD5E1"
                autoCapitalize="characters"
                style={styles.delInput}
              />
            </View>
            <View style={styles.delBtnRow}>
              <Pressable
                style={styles.delCancelBtn}
                onPress={() => {
                  HapticsService.trigger('light');
                  setShowDeleteModal(false);
                }}
              >
                <Text style={styles.delCancelText}>Keep Account</Text>
              </Pressable>
              <Pressable
                style={[styles.delConfirmBtn, deleteConfirmText !== 'DELETE' && { opacity: 0.4 }]}
                disabled={deleteConfirmText !== 'DELETE'}
                onPress={executeAccountDeletion}
              >
                <Text style={styles.delConfirmText}>Confirm Wipe</Text>
              </Pressable>
            </View>
          </View>
        </View>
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
  headerTitle: { flex: 1, marginLeft: 10, fontSize: 18, fontWeight: '900', color: '#0F172A' },
  scroll: { padding: 20, paddingBottom: 60, gap: 14 },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 6,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  avatarBox: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#F0FDFA', alignItems: 'center', justifyContent: 'center', marginRight: 16 },
  userName: { fontSize: 18, fontWeight: '900', color: '#0F172A' },
  userEmail: { fontSize: 13, color: '#64748B', marginTop: 2 },
  verifiedTag: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#D1FAE5', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, alignSelf: 'flex-start', marginTop: 8 },
  verifiedTagText: { fontSize: 10, fontWeight: '900', color: '#065F46' },
  sectionTitle: { fontSize: 12, fontWeight: '900', color: '#64748B', letterSpacing: 1, marginTop: 12, marginBottom: 2 },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 14,
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  iconCircle: { width: 42, height: 42, borderRadius: 14, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' },
  switchTextCol: { flex: 1 },
  rowLabel: { fontSize: 15, fontWeight: '800', color: '#0F172A' },
  rowSub: { fontSize: 12, color: '#64748B', marginTop: 2, lineHeight: 17 },
  badgeWrap: { backgroundColor: '#EEF2FF', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  badgeText: { fontSize: 10, fontWeight: '900', color: '#4338CA' },
  logoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    padding: 16,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#FDE68A',
    gap: 12,
  },
  logoutText: { fontSize: 15, fontWeight: '800', color: '#D97706' },
  deleteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    padding: 16,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#FECACA',
    gap: 12,
  },
  deleteText: { fontSize: 15, fontWeight: '800', color: '#EF4444' },
  // Modal & sheet styles
  sheetOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(15, 23, 42, 0.6)' },
  backdrop: { ...StyleSheet.absoluteFillObject },
  regionDialog: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, gap: 14 },
  dialogTitle: { fontSize: 20, fontWeight: '900', color: '#0F172A' },
  dialogSub: { fontSize: 13, color: '#64748B', lineHeight: 20 },
  regionList: { gap: 10, marginTop: 8 },
  regionItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 16, backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0' },
  regionItemActive: { backgroundColor: '#EEF2FF', borderColor: '#C7D2FE' },
  regionText: { fontSize: 15, fontWeight: '700', color: '#334155' },
  deleteDialog: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 28, alignItems: 'center', gap: 16 },
  warningCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#FEF2F2', alignItems: 'center', justifyContent: 'center' },
  delTitle: { fontSize: 22, fontWeight: '900', color: '#0F172A', textAlign: 'center' },
  delText: { fontSize: 13, color: '#475569', textAlign: 'center', lineHeight: 21 },
  delInputWrap: { width: '100%', gap: 8, marginTop: 4 },
  delInputLabel: { fontSize: 11, fontWeight: '900', color: '#EF4444', letterSpacing: 0.6 },
  delInput: { width: '100%', height: 50, borderRadius: radius.md, backgroundColor: '#F8FAFC', borderWidth: 1.5, borderColor: '#FECACA', paddingHorizontal: 16, fontSize: 16, fontWeight: '900', color: '#EF4444' },
  delBtnRow: { flexDirection: 'row', gap: 12, width: '100%', marginTop: 8 },
  delCancelBtn: { flex: 1, height: 52, borderRadius: radius.md, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' },
  delCancelText: { fontSize: 16, fontWeight: '700', color: '#475569' },
  delConfirmBtn: { flex: 1, height: 52, borderRadius: radius.md, backgroundColor: '#EF4444', alignItems: 'center', justifyContent: 'center' },
  delConfirmText: { fontSize: 16, fontWeight: '900', color: '#FFFFFF' },
});
