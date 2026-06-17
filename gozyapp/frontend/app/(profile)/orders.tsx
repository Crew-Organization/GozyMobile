import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type CategoryType = 'Food' | 'Shopping' | 'Movies' | 'Events';
type OrderStatus = 'Delivered' | 'In Transit' | 'Cancelled' | 'Confirmed';

export default function MyOrdersScreen() {
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = useState<CategoryType>('Food');

  const categories: CategoryType[] = ['Food', 'Shopping', 'Movies', 'Events'];

  const orders = [
    {
      id: 'ORD-9921',
      category: 'Food',
      title: 'Paradise Biryani',
      subtitle: '2 Items • ₹540',
      date: '15 Aug 2026',
      status: 'Delivered' as OrderStatus,
      icon: 'coffee',
    },
    {
      id: 'ORD-9922',
      category: 'Shopping',
      title: 'Sony WH-1000XM5',
      subtitle: 'Electronics • ₹29,990',
      date: '10 Aug 2026',
      status: 'In Transit' as OrderStatus,
      icon: 'shopping-bag',
    },
    {
      id: 'ORD-9923',
      category: 'Movies',
      title: 'Oppenheimer',
      subtitle: 'PVR IMAX • 2 Tickets',
      date: '21 Jul 2026',
      status: 'Confirmed' as OrderStatus,
      icon: 'film',
    },
    {
      id: 'ORD-9924',
      category: 'Food',
      title: 'Burger King',
      subtitle: '3 Items • ₹320',
      date: '12 Aug 2026',
      status: 'Cancelled' as OrderStatus,
      icon: 'coffee',
    },
  ];

  const filteredOrders = orders.filter(order => order.category === activeCategory);

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'In Transit': return { bg: '#FEF3C7', text: '#D97706' };
      case 'Delivered': return { bg: '#F0FDF4', text: '#16A34A' };
      case 'Confirmed': return { bg: '#EFF6FF', text: '#2563EB' };
      case 'Cancelled': return { bg: '#FEE2E2', text: '#DC2626' };
      default: return { bg: '#F1F5F9', text: '#64748B' };
    }
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={24} color="#0F172A" />
        </Pressable>
        <Text style={styles.headerTitle}>My Orders</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.categoryScrollWrap}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryList}>
          {categories.map((cat) => (
            <Pressable
              key={cat}
              style={[styles.categoryPill, activeCategory === cat && styles.categoryPillActive]}
              onPress={() => setActiveCategory(cat)}
            >
              <Text style={[styles.categoryText, activeCategory === cat && styles.categoryTextActive]}>
                {cat}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.scrollList} showsVerticalScrollIndicator={false}>
        {filteredOrders.length === 0 ? (
          <View style={styles.emptyState}>
            <Feather name="shopping-cart" size={48} color="#CBD5E1" />
            <Text style={styles.emptyText}>No {activeCategory.toLowerCase()} orders found.</Text>
          </View>
        ) : (
          filteredOrders.map((order) => {
            const statusStyle = getStatusColor(order.status);
            return (
              <View key={order.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.iconBox}>
                    <Feather name={order.icon as any} size={20} color="#2563EB" />
                  </View>
                  <View style={styles.cardHeaderInfo}>
                    <Text style={styles.orderTitle}>{order.title}</Text>
                    <Text style={styles.orderSubtitle}>{order.subtitle}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
                    <Text style={[styles.statusText, { color: statusStyle.text }]}>{order.status}</Text>
                  </View>
                </View>
                
                <View style={styles.cardDetails}>
                  <Text style={styles.orderDate}>Ordered: {order.date}</Text>
                  <Text style={styles.orderId}>ID: {order.id}</Text>
                </View>

                <View style={styles.cardActions}>
                  {order.status === 'Delivered' && (
                    <Pressable style={styles.actionBtnPrimary} onPress={() => Alert.alert('Reorder', `Reordering ${order.title}`)}>
                      <Feather name="refresh-ccw" size={14} color="#FFFFFF" />
                      <Text style={styles.actionTextPrimary}>Reorder</Text>
                    </Pressable>
                  )}
                  {order.status === 'In Transit' && (
                    <Pressable style={styles.actionBtnPrimary} onPress={() => Alert.alert('Track', `Tracking ${order.id}`)}>
                      <Feather name="map-pin" size={14} color="#FFFFFF" />
                      <Text style={styles.actionTextPrimary}>Track</Text>
                    </Pressable>
                  )}
                  <Pressable style={styles.actionBtn} onPress={() => Alert.alert('Invoice', `Downloading invoice for ${order.id}`)}>
                    <Feather name="download" size={14} color="#475569" />
                    <Text style={styles.actionText}>Invoice</Text>
                  </Pressable>
                  {order.status === 'Confirmed' && (
                    <Pressable style={styles.actionBtnDanger} onPress={() => Alert.alert('Cancel', `Cancel order ${order.id}?`)}>
                      <Feather name="x-circle" size={14} color="#DC2626" />
                      <Text style={styles.actionTextDanger}>Cancel</Text>
                    </Pressable>
                  )}
                </View>
              </View>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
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
  categoryPillActive: {
    backgroundColor: '#2563EB',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  categoryTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },

  scrollList: {
    padding: 16,
    gap: 16,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyText: {
    marginTop: 12,
    fontSize: 16,
    color: '#94A3B8',
    fontWeight: '600',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F8FAFC',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHeaderInfo: {
    flex: 1,
    marginLeft: 12,
  },
  orderTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  orderSubtitle: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  
  cardDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingLeft: 52,
  },
  orderDate: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  orderId: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
  },

  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 12,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
  },
  actionText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
  },
  actionBtnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#2563EB',
  },
  actionTextPrimary: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  actionBtnDanger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#FEF2F2',
  },
  actionTextDanger: {
    fontSize: 13,
    fontWeight: '700',
    color: '#DC2626',
  },
});
