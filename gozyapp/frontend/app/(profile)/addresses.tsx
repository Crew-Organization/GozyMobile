import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';

export default function AddressesScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.headerBack}>
          <Feather name="arrow-left" size={24} color="#0F172A" />
        </Pressable>
        <Text style={styles.headerTitle}>Saved Addresses</Text>
      </View>
      <View style={styles.emptyContainer}>
        <Feather name="map-pin" size={48} color="#CBD5E1" />
        <Text style={styles.emptyTitle}>No Addresses Saved</Text>
        <Text style={styles.emptySub}>Add your home or work address for faster bookings.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12,
    backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#F1F5F9',
  },
  headerBack: { padding: 4 },
  headerTitle: { flex: 1, marginLeft: 10, fontSize: 17, fontWeight: '900', color: '#0F172A' },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: '#1E293B', marginTop: 16 },
  emptySub: { fontSize: 13, color: '#64748B', textAlign: 'center', marginTop: 8 },
});
