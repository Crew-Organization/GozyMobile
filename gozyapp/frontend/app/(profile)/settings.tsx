import React from 'react';
import { StyleSheet, Text, View, Pressable, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.headerBack}>
          <Feather name="arrow-left" size={24} color="#0F172A" />
        </Pressable>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        {[
          { icon: 'bell', label: 'Push Notifications' },
          { icon: 'globe', label: 'Language & Region' },
          { icon: 'shield', label: 'Privacy & Security' },
          { icon: 'info', label: 'About Gozy' },
          { icon: 'log-out', label: 'Log Out', color: '#EF4444' }
        ].map((item, index) => (
          <Pressable key={index} style={styles.settingItem}>
            <Feather name={item.icon as any} size={20} color={item.color || '#0F172A'} />
            <Text style={[styles.settingLabel, { color: item.color || '#1E293B' }]}>{item.label}</Text>
            <Feather name="chevron-right" size={20} color="#CBD5E1" />
          </Pressable>
        ))}
      </ScrollView>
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
  scroll: { padding: 16, gap: 12 },
  settingItem: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF',
    padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#E2E8F0',
    gap: 12,
  },
  settingLabel: { flex: 1, fontSize: 14, fontWeight: '700' },
});
