import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  ScrollView,
  Modal,
  TextInput,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { HapticsService } from '@/src/services/secure-storage';
import { radius, touchTargets } from '@/src/theme/tokens';

interface Address {
  id: string;
  tag: 'Home' | 'Work' | 'Hotel' | 'Other';
  street: string;
  landmark: string;
  phone: string;
  isDefault: boolean;
}

const INITIAL_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    tag: 'Home',
    street: '404 Gozy Towers, Knowledge City, Gachibowli, Hyderabad, IN 500032',
    landmark: 'Near Durgam Cheruvu Lake Front',
    phone: '+91 98765 43210',
    isDefault: true,
  },
  {
    id: 'addr-2',
    tag: 'Work',
    street: 'Level 9, Infinity Tech Park, Outer Ring Road, Bengaluru, IN 560103',
    landmark: 'Above Blue Bottle Coffee Lobby',
    phone: '+91 98765 43210',
    isDefault: false,
  },
  {
    id: 'addr-3',
    tag: 'Hotel',
    street: 'Villa 12, Anjuna Beach Resort & Palms, North Goa, IN 403509',
    landmark: 'Sunset Boulevard Gate 2',
    phone: '+91 91234 56789',
    isDefault: false,
  },
];

const TAG_ICONS: Record<string, string> = {
  Home: 'home',
  Work: 'briefcase',
  Hotel: 'bed',
  Other: 'map-pin',
};

export default function AddressesScreen() {
  const insets = useSafeAreaInsets();
  const [addresses, setAddresses] = useState<Address[]>(INITIAL_ADDRESSES);
  const [showModal, setShowModal] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

  // Form State
  const [tag, setTag] = useState<'Home' | 'Work' | 'Hotel' | 'Other'>('Home');
  const [street, setStreet] = useState('');
  const [landmark, setLandmark] = useState('');
  const [phone, setPhone] = useState('');

  const setDefault = (id: string) => {
    HapticsService.trigger('success');
    setAddresses(
      addresses.map((a) => ({
        ...a,
        isDefault: a.id === id,
      }))
    );
  };

  const deleteAddress = (id: string, label: string) => {
    HapticsService.trigger('warning');
    Alert.alert('Remove Address', `Are you sure you want to remove your ${label} address?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          HapticsService.trigger('medium');
          setAddresses(addresses.filter((a) => a.id !== id));
        },
      },
    ]);
  };

  const simulateGpsLocate = () => {
    HapticsService.trigger('light');
    setIsLocating(true);
    setTimeout(() => {
      setStreet('Plot 42, Jubilee Hills Road No. 36, Opposite Heritage Mall, Hyderabad 500033');
      setLandmark('Beside Blue Olive Restaurant');
      setPhone('+91 98765 43210');
      setIsLocating(false);
      HapticsService.trigger('success');
    }, 1000);
  };

  const handleSave = () => {
    if (!street.trim()) {
      HapticsService.trigger('error');
      Alert.alert('Validation Error', 'Please enter a valid street address or use GPS locate.');
      return;
    }
    HapticsService.trigger('success');
    const newAddr: Address = {
      id: `addr-${Date.now()}`,
      tag,
      street: street.trim(),
      landmark: landmark.trim(),
      phone: phone.trim() || '+91 98765 43210',
      isDefault: addresses.length === 0,
    };
    setAddresses([newAddr, ...addresses]);
    setStreet('');
    setLandmark('');
    setPhone('');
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
        <Text style={styles.headerTitle}>Saved Addresses</Text>
      </View>

      {/* Address List */}
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionSubtitle}>
          Manage your verified delivery, hotel pick-up, and ride-hailing waypoints.
        </Text>

        {addresses.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Feather name="map-pin" size={48} color="#CBD5E1" />
            <Text style={styles.emptyTitle}>No Addresses Saved</Text>
            <Text style={styles.emptySub}>Add your home or work destination for AI instant booking and chauffeur dispatches.</Text>
          </View>
        ) : (
          addresses.map((item) => (
            <View key={item.id} style={styles.addressCard}>
              <View style={styles.cardHeader}>
                <View style={styles.tagBox}>
                  <Feather name={TAG_ICONS[item.tag] as any} size={16} color="#0D9488" style={{ marginRight: 6 }} />
                  <Text style={styles.tagText}>{item.tag.toUpperCase()}</Text>
                </View>
                {item.isDefault && (
                  <View style={styles.defaultBadge}>
                    <Feather name="check-circle" size={12} color="#065F46" style={{ marginRight: 4 }} />
                    <Text style={styles.defaultBadgeText}>DEFAULT</Text>
                  </View>
                )}
              </View>

              <Text style={styles.streetText}>{item.street}</Text>
              {item.landmark ? (
                <Text style={styles.landmarkText}>Landmark: {item.landmark}</Text>
              ) : null}
              <View style={styles.phoneRow}>
                <Feather name="phone" size={12} color="#64748B" style={{ marginRight: 4 }} />
                <Text style={styles.phoneText}>{item.phone}</Text>
              </View>

              <View style={styles.cardActions}>
                {!item.isDefault && (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Set ${item.tag} as default address`}
                    style={styles.setDefaultBtn}
                    onPress={() => setDefault(item.id)}
                    hitSlop={touchTargets.hitSlop}
                  >
                    <Text style={styles.setDefaultText}>Set as Default</Text>
                  </Pressable>
                )}
                <View style={{ flex: 1 }} />
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Delete ${item.tag} address`}
                  style={styles.deleteBtn}
                  onPress={() => deleteAddress(item.id, item.tag)}
                  hitSlop={touchTargets.hitSlop}
                >
                  <Feather name="trash-2" size={18} color="#EF4444" />
                </Pressable>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {/* Floating Add Button */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add a new address"
          style={styles.addBtn}
          onPress={() => {
            HapticsService.trigger('medium');
            setShowModal(true);
          }}
          hitSlop={touchTargets.hitSlop}
        >
          <Feather name="plus" size={20} color="#FFFFFF" />
          <Text style={styles.addBtnText}>Add New Address</Text>
        </Pressable>
      </View>

      {/* Add Address Modal */}
      <Modal visible={showModal} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setShowModal(false)}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalRoot}>
          <View style={styles.modalHeader}>
            <Pressable
              onPress={() => {
                HapticsService.trigger('light');
                setShowModal(false);
              }}
              style={{ padding: 4 }}
              hitSlop={touchTargets.hitSlop}
            >
              <Feather name="x" size={24} color="#0F172A" />
            </Pressable>
            <Text style={styles.modalTitle}>Add Waypoint Address</Text>
            <Pressable onPress={handleSave} style={styles.saveHeaderBtn} hitSlop={touchTargets.hitSlop}>
              <Text style={styles.saveHeaderText}>Save</Text>
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.modalBody} showsVerticalScrollIndicator={false}>
            {/* GPS Auto Locate Banner */}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Locate via high accuracy GPS"
              disabled={isLocating}
              style={styles.gpsBanner}
              onPress={simulateGpsLocate}
            >
              {isLocating ? (
                <ActivityIndicator color="#0D9488" style={{ marginRight: 8 }} />
              ) : (
                <MaterialCommunityIcons name="crosshairs-gps" size={24} color="#0D9488" style={{ marginRight: 10 }} />
              )}
              <View style={{ flex: 1 }}>
                <Text style={styles.gpsTitle}>{isLocating ? 'Locating via satellite...' : 'Locate Me via High-Accuracy GPS'}</Text>
                <Text style={styles.gpsSub}>Auto-fill exact latitude coordinates and postal routing</Text>
              </View>
              <Feather name="chevron-right" size={20} color="#0D9488" />
            </Pressable>

            {/* Tag Selection */}
            <View style={styles.formGroup}>
              <Text style={styles.fieldLabel}>CATEGORY TAG</Text>
              <View style={styles.tagRow}>
                {(['Home', 'Work', 'Hotel', 'Other'] as const).map((t) => {
                  const active = tag === t;
                  return (
                    <Pressable
                      key={t}
                      style={[styles.tagOption, active && styles.tagOptionActive]}
                      onPress={() => {
                        HapticsService.trigger('selection');
                        setTag(t);
                      }}
                      hitSlop={touchTargets.hitSlop}
                    >
                      <Feather
                        name={TAG_ICONS[t] as any}
                        size={14}
                        color={active ? '#FFFFFF' : '#475569'}
                        style={{ marginRight: 6 }}
                      />
                      <Text style={[styles.tagOptionText, active && styles.tagOptionTextActive]}>{t}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Street input */}
            <View style={styles.formGroup}>
              <Text style={styles.fieldLabel}>FULL STREET ADDRESS & APARTMENT</Text>
              <TextInput
                multiline
                numberOfLines={3}
                value={street}
                onChangeText={setStreet}
                placeholder="e.g., Flat 204, Sunset Tower, Hitec City Road..."
                style={styles.textArea}
              />
            </View>

            {/* Landmark */}
            <View style={styles.formGroup}>
              <Text style={styles.fieldLabel}>NEARBY LANDMARK (OPTIONAL)</Text>
              <TextInput
                value={landmark}
                onChangeText={setLandmark}
                placeholder="e.g., Opposite Metro Gate 3"
                style={styles.input}
              />
            </View>

            {/* Phone */}
            <View style={styles.formGroup}>
              <Text style={styles.fieldLabel}>RECIPIENT CONTACT PHONE</Text>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="+91 98765 43210"
                keyboardType="phone-pad"
                style={styles.input}
              />
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Confirm and save address"
              style={styles.fullSaveBtn}
              onPress={handleSave}
            >
              <Text style={styles.fullSaveBtnText}>Confirm & Store Address</Text>
            </Pressable>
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
  scroll: { padding: 20, paddingBottom: 120, gap: 16 },
  sectionSubtitle: { fontSize: 13, color: '#64748B', lineHeight: 19, marginBottom: 4 },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, marginTop: 80 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: '#1E293B', marginTop: 16 },
  emptySub: { fontSize: 13, color: '#64748B', textAlign: 'center', marginTop: 8, lineHeight: 20 },
  addressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  tagBox: { flexDirection: 'row', alignItems: 'center' },
  tagText: { fontSize: 13, fontWeight: '900', color: '#0D9488', letterSpacing: 0.5 },
  defaultBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#D1FAE5', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  defaultBadgeText: { fontSize: 10, fontWeight: '900', color: '#065F46' },
  streetText: { fontSize: 15, fontWeight: '700', color: '#0F172A', lineHeight: 22 },
  landmarkText: { fontSize: 13, color: '#475569', marginTop: 6 },
  phoneRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  phoneText: { fontSize: 13, color: '#64748B', fontWeight: '600' },
  cardActions: { flexDirection: 'row', alignItems: 'center', marginTop: 16, paddingTop: 14, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  setDefaultBtn: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 12, backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#CBD5E1' },
  setDefaultText: { fontSize: 13, fontWeight: '700', color: '#334155' },
  deleteBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#FEF2F2', alignItems: 'center', justifyContent: 'center' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 20, paddingTop: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E2E8F0' },
  addBtn: { flexDirection: 'row', height: 54, backgroundColor: '#0F172A', borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', gap: 8 },
  addBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  // Modal
  modalRoot: { flex: 1, backgroundColor: '#FFFFFF' },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  modalTitle: { fontSize: 17, fontWeight: '800', color: '#0F172A' },
  saveHeaderBtn: { paddingHorizontal: 16, paddingVertical: 8, backgroundColor: '#0D9488', borderRadius: radius.pill },
  saveHeaderText: { color: '#FFFFFF', fontWeight: '800', fontSize: 14 },
  modalBody: { padding: 20, gap: 22 },
  gpsBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0FDFA', borderWidth: 1.5, borderColor: '#2DD4BF', borderRadius: 18, padding: 16 },
  gpsTitle: { fontSize: 14, fontWeight: '800', color: '#0F172A' },
  gpsSub: { fontSize: 12, color: '#0D9488', marginTop: 2 },
  formGroup: { gap: 8 },
  fieldLabel: { fontSize: 11, fontWeight: '900', color: '#64748B', letterSpacing: 0.8 },
  tagRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  tagOption: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, borderRadius: radius.pill, backgroundColor: '#F1F5F9' },
  tagOptionActive: { backgroundColor: '#0F172A' },
  tagOptionText: { fontSize: 13, fontWeight: '700', color: '#475569' },
  tagOptionTextActive: { color: '#FFFFFF' },
  textArea: { backgroundColor: '#F8FAFC', borderWidth: 1.5, borderColor: '#CBD5E1', borderRadius: radius.md, padding: 14, fontSize: 15, color: '#0F172A', height: 90, textAlignVertical: 'top' },
  input: { backgroundColor: '#F8FAFC', borderWidth: 1.5, borderColor: '#CBD5E1', borderRadius: radius.md, paddingHorizontal: 14, height: 50, fontSize: 15, color: '#0F172A', fontWeight: '600' },
  fullSaveBtn: { height: 54, backgroundColor: '#0D9488', borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  fullSaveBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
});
