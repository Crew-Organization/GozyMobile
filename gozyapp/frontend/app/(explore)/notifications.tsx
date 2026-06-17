import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Swipeable } from 'react-native-gesture-handler';

import { useApp } from '@/src/context/app-context';

type NotifCategory = 'All' | 'Travel' | 'Food' | 'Shopping' | 'Movies' | 'System';

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const { notifications, markNotificationRead } = useApp();
  const [activeCategory, setActiveCategory] = useState<NotifCategory>('All');

  // Add dummy local state for deletion feature since context doesn't have it
  const [localNotifs, setLocalNotifs] = useState(notifications.map(n => ({ ...n, category: assignCategory(n.title) })));

  function assignCategory(title: string): NotifCategory {
    const lower = title.toLowerCase();
    if (lower.includes('booking') || lower.includes('flight')) return 'Travel';
    if (lower.includes('order') || lower.includes('food')) return 'Food';
    if (lower.includes('purchase') || lower.includes('shopping')) return 'Shopping';
    if (lower.includes('movie') || lower.includes('ticket')) return 'Movies';
    return 'System';
  }

  const getIconForCategory = (cat: NotifCategory) => {
    switch (cat) {
      case 'Travel': return 'map';
      case 'Food': return 'coffee';
      case 'Shopping': return 'shopping-bag';
      case 'Movies': return 'film';
      case 'System': return 'info';
      default: return 'bell';
    }
  };

  const filtered = activeCategory === 'All' 
    ? localNotifs 
    : localNotifs.filter(n => n.category === activeCategory);

  const handleDelete = (id: string) => {
    setLocalNotifs(prev => prev.filter(n => n.id !== id));
  };

  const markAllRead = () => {
    localNotifs.forEach(n => markNotificationRead(n.id));
    setLocalNotifs(prev => prev.map(n => ({ ...n, read: true })));
  };

  const renderRightActions = (id: string) => (
    <Pressable style={styles.deleteAction} onPress={() => handleDelete(id)}>
      <Feather name="trash-2" size={20} color="#FFFFFF" />
      <Text style={styles.actionText}>Delete</Text>
    </Pressable>
  );

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={24} color="#0F172A" />
        </Pressable>
        <Text style={styles.headerTitle}>Notifications</Text>
        <Pressable onPress={markAllRead} style={styles.markAllBtn}>
          <Feather name="check-square" size={20} color="#2563EB" />
        </Pressable>
      </View>

      <View style={styles.categoryScrollWrap}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryList}>
          {['All', 'Travel', 'Food', 'Shopping', 'Movies', 'System'].map((cat) => (
            <Pressable
              key={cat}
              style={[styles.categoryPill, activeCategory === cat && styles.categoryPillActive]}
              onPress={() => setActiveCategory(cat as NotifCategory)}
            >
              <Text style={[styles.categoryText, activeCategory === cat && styles.categoryTextActive]}>
                {cat}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.scrollList} showsVerticalScrollIndicator={false}>
        {filtered.length === 0 ? (
          <View style={styles.emptyState}>
            <Feather name="bell-off" size={48} color="#CBD5E1" />
            <Text style={styles.emptyText}>You're all caught up!</Text>
          </View>
        ) : (
          filtered.map((notification) => (
            <Swipeable key={notification.id} renderRightActions={() => renderRightActions(notification.id)}>
              <Pressable
                onPress={() => {
                  markNotificationRead(notification.id);
                  setLocalNotifs(prev => prev.map(n => n.id === notification.id ? { ...n, read: true } : n));
                }}
                style={[styles.card, notification.read ? styles.readCard : styles.unreadCard]}
              >
                <View style={[styles.iconWrap, notification.read ? { backgroundColor: '#F1F5F9' } : { backgroundColor: '#EFF6FF' }]}>
                  <Feather 
                    name={getIconForCategory(notification.category)} 
                    size={20} 
                    color={notification.read ? '#64748B' : '#2563EB'} 
                  />
                </View>
                <View style={styles.contentWrap}>
                  <View style={styles.row}>
                    <Text style={[styles.title, notification.read ? styles.titleRead : styles.titleUnread]} numberOfLines={1}>
                      {notification.title}
                    </Text>
                    <Text style={styles.time}>{notification.createdAt.slice(11, 16)}</Text>
                  </View>
                  <Text style={styles.body}>{notification.body}</Text>
                </View>
                {!notification.read && <View style={styles.unreadDot} />}
              </Pressable>
            </Swipeable>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  markAllBtn: { padding: 4 },
  
  categoryScrollWrap: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  categoryList: {
    paddingHorizontal: 16,
    gap: 12,
  },
  categoryPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
  },
  categoryPillActive: { backgroundColor: '#2563EB' },
  categoryText: { fontSize: 14, fontWeight: '600', color: '#64748B' },
  categoryTextActive: { color: '#FFFFFF', fontWeight: '800' },

  scrollList: { padding: 16, gap: 16 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingTop: 80 },
  emptyText: { marginTop: 12, fontSize: 16, color: '#94A3B8', fontWeight: '600' },

  card: {
    flexDirection: 'row',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    padding: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  readCard: { opacity: 0.7, borderColor: '#F1F5F9' },
  unreadCard: { borderLeftWidth: 4, borderLeftColor: '#2563EB' },
  iconWrap: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  contentWrap: { flex: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 4 },
  title: { flex: 1, fontSize: 15, fontWeight: '800' },
  titleRead: { color: '#64748B' },
  titleUnread: { color: '#0F172A' },
  time: { color: '#94A3B8', fontSize: 12, fontWeight: '600' },
  body: { color: '#475569', fontSize: 13, lineHeight: 20 },
  unreadDot: { position: 'absolute', top: 16, right: 16, width: 8, height: 8, borderRadius: 4, backgroundColor: '#2563EB' },

  deleteAction: {
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    borderRadius: 16,
    marginVertical: 1,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },
});
