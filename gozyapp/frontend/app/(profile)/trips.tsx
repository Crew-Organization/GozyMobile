import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type CategoryType = 'Flights' | 'Hotels' | 'Trains' | 'Buses' | 'Cabs';
type TripStatus = 'Upcoming' | 'Completed' | 'Cancelled';

export default function MyTripsScreen() {
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = useState<CategoryType>('Flights');

  const categories: CategoryType[] = ['Flights', 'Hotels', 'Trains', 'Buses', 'Cabs'];

  const trips = [
    {
      id: 'T-101',
      category: 'Flights',
      destination: 'BLR → GOI',
      date: '24 Aug, 10:30 AM',
      status: 'Upcoming' as TripStatus,
      amount: '₹4,500',
      icon: 'send',
    },
    {
      id: 'T-102',
      category: 'Hotels',
      destination: 'Taj Holiday Village',
      date: '24 Aug - 28 Aug',
      status: 'Upcoming' as TripStatus,
      amount: '₹22,000',
      icon: 'home',
    },
    {
      id: 'T-103',
      category: 'Flights',
      destination: 'BOM → PNQ',
      date: '10 Jul, 06:00 AM',
      status: 'Completed' as TripStatus,
      amount: '₹3,200',
      icon: 'send',
    },
    {
      id: 'T-104',
      category: 'Trains',
      destination: 'NDLS → CNB',
      date: '12 Sep, 20:00 PM',
      status: 'Cancelled' as TripStatus,
      amount: '₹1,500',
      icon: 'briefcase',
    },
  ];

  const filteredTrips = trips.filter(trip => trip.category === activeCategory);

  const getStatusColor = (status: TripStatus) => {
    switch (status) {
      case 'Upcoming': return { bg: '#FEF3C7', text: '#D97706' };
      case 'Completed': return { bg: '#F0FDF4', text: '#16A34A' };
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
        <Text style={styles.headerTitle}>My Trips</Text>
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
        {filteredTrips.length === 0 ? (
          <View style={styles.emptyState}>
            <Feather name="map" size={48} color="#CBD5E1" />
            <Text style={styles.emptyText}>No {activeCategory.toLowerCase()} found.</Text>
          </View>
        ) : (
          filteredTrips.map((trip) => {
            const statusStyle = getStatusColor(trip.status);
            return (
              <View key={trip.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.iconBox}>
                    <Feather name={trip.icon as any} size={20} color="#2563EB" />
                  </View>
                  <View style={styles.cardHeaderInfo}>
                    <Text style={styles.destinationTitle}>{trip.destination}</Text>
                    <Text style={styles.tripDate}>{trip.date}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
                    <Text style={[styles.statusText, { color: statusStyle.text }]}>{trip.status}</Text>
                  </View>
                </View>
                
                <View style={styles.cardDetails}>
                  <Text style={styles.amountText}>{trip.amount}</Text>
                  <Text style={styles.bookingId}>ID: {trip.id}</Text>
                </View>

                <View style={styles.cardActions}>
                  <Pressable style={styles.actionBtn} onPress={() => Alert.alert('View Details', `Viewing details for ${trip.id}`)}>
                    <Feather name="file-text" size={16} color="#475569" />
                    <Text style={styles.actionText}>Details</Text>
                  </Pressable>
                  <Pressable style={styles.actionBtn} onPress={() => Alert.alert('Download', `Downloading ticket for ${trip.id}`)}>
                    <Feather name="download" size={16} color="#475569" />
                    <Text style={styles.actionText}>Ticket</Text>
                  </Pressable>
                  <Pressable style={styles.actionBtn} onPress={() => Alert.alert('Share', `Sharing ${trip.id}`)}>
                    <Feather name="share-2" size={16} color="#475569" />
                    <Text style={styles.actionText}>Share</Text>
                  </Pressable>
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
  destinationTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  tripDate: {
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
  amountText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  bookingId: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
  },

  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    backgroundColor: '#F8FAFC',
  },
  actionText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
  },
});
