import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
  Alert,
  FlatList,
} from 'react-native';
import { Image } from 'expo-image';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// â”€â”€ MOCK DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const TRAVEL_BUDDIES = [
  { id: 'b1', name: 'Arjun M.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=arjun', destination: 'Bali', dates: 'Oct 12-20' },
  { id: 'b2', name: 'Priya S.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya', destination: 'Paris', dates: 'Nov 1-10' },
  { id: 'b3', name: 'Rohan K.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rohan', destination: 'Goa', dates: 'This Weekend' },
  { id: 'b4', name: 'Neha V.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=neha', destination: 'Vietnam', dates: 'Dec 15-25' },
  { id: 'b5', name: 'Kabir D.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kabir', destination: 'Dubai', dates: 'Jan 5-12' },
];

const COMMUNITIES = [
  { id: 'c1', name: 'Backpackers India', members: '12K', icon: 'map' },
  { id: 'c2', name: 'Luxury Escapes', members: '8.5K', icon: 'star' },
  { id: 'c3', name: 'Solo Female Travelers', members: '24K', icon: 'users' },
  { id: 'c4', name: 'Foodie Trails', members: '18K', icon: 'coffee' },
];

const FEED_POSTS = [
  {
    id: 'p1',
    user: { name: 'Vikram Singh', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=vikram', role: 'Explorer' },
    location: 'Kasol, Himachal Pradesh',
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&q=80',
    caption: 'Just wrapped up an incredible 5-day trek through the Parvati Valley. The views were absolutely surreal. If anyone needs an itinerary for the Kheerganga trek, let me know in the comments! â›°ï¸âœ¨',
    likes: 1240,
    comments: 86,
    time: '2 hours ago',
    isLiked: false,
  },
  {
    id: 'p2',
    user: { name: 'Ananya Sharma', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ananya', role: 'Food Blogger' },
    location: 'Old Delhi, India',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',
    caption: 'Nothing beats the street food in Chandni Chowk! The parathas here are legendary. Highly recommend joining a local food tour if you visit. ðŸ²ðŸ¤¤',
    likes: 892,
    comments: 42,
    time: '5 hours ago',
    isLiked: true,
  },
  {
    id: 'p3',
    user: { name: 'Rahul Desai', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rahul', role: 'Digital Nomad' },
    location: 'Ubud, Bali',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    caption: 'Working from this jungle cafe today. The Wi-Fi is surprisingly fast and the coffee is 10/10. Anyone else currently working from Bali? Let\'s connect! ðŸ’»â˜•ï¸',
    likes: 3450,
    comments: 215,
    time: '1 day ago',
    isLiked: false,
  },
];

export default function TravelConnectScreen() {
  const insets = useSafeAreaInsets();
  const [posts, setPosts] = useState(FEED_POSTS);

  const toggleLike = (postId: string) => {
    setPosts(posts.map(p => {
      if (p.id === postId) {
        return { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 };
      }
      return p;
    }));
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Travel Connect</Text>
      <View style={styles.headerRight}>
        <Pressable style={styles.iconBtn} onPress={() => Alert.alert('Search', 'Search posts and users')}>
          <Feather name="search" size={22} color="#0F172A" />
        </Pressable>
        <Pressable style={styles.iconBtn} onPress={() => Alert.alert('Messages', 'View direct messages')}>
          <Feather name="message-circle" size={22} color="#0F172A" />
        </Pressable>
      </View>
    </View>
  );

  const renderBuddies = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Find Travel Buddies</Text>
        <Pressable><Text style={styles.seeAllText}>See all</Text></Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll}>
        <Pressable style={styles.addBuddyCard} onPress={() => Alert.alert('Post Trip', 'Post your upcoming trip to find buddies!')}>
          <View style={styles.addBuddyIconWrap}>
            <Feather name="plus" size={24} color="#0F172A" />
          </View>
          <Text style={styles.addBuddyText}>Post Trip</Text>
        </Pressable>
        {TRAVEL_BUDDIES.map(buddy => (
          <View key={buddy.id} style={styles.buddyCard}>
            <Image source={{ uri: buddy.avatar }} style={styles.buddyAvatar} />
            <Text style={styles.buddyName} numberOfLines={1}>{buddy.name}</Text>
            <Text style={styles.buddyDest} numberOfLines={1}>{buddy.destination}</Text>
            <Text style={styles.buddyDates} numberOfLines={1}>{buddy.dates}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  const renderCommunities = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Trending Communities</Text>
        <Pressable><Text style={styles.seeAllText}>Explore</Text></Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll}>
        {COMMUNITIES.map(com => (
          <Pressable key={com.id} style={styles.communityCard}>
            <View style={styles.communityIconWrap}>
              <Feather name={com.icon as any} size={20} color="#00A699" />
            </View>
            <View>
              <Text style={styles.communityName}>{com.name}</Text>
              <Text style={styles.communityMembers}>{com.members} members</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {renderHeader()}
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {renderBuddies()}
        <View style={styles.divider} />
        {renderCommunities()}
        <View style={styles.divider} />
        
        {/* Feed Posts */}
        <View style={styles.feedHeader}>
          <Text style={styles.sectionTitle}>Discover Feed</Text>
          <Pressable style={styles.filterBtn}>
            <Feather name="sliders" size={16} color="#64748B" />
            <Text style={styles.filterText}>Filter</Text>
          </Pressable>
        </View>

        {posts.map(post => (
          <View key={post.id} style={styles.postCard}>
            {/* Post Header */}
            <View style={styles.postHeader}>
              <Image source={{ uri: post.user.avatar }} style={styles.postAvatar} />
              <View style={styles.postUserInfo}>
                <Text style={styles.postUserName}>{post.user.name}</Text>
                <View style={styles.postLocationRow}>
                  <Feather name="map-pin" size={12} color="#64748B" />
                  <Text style={styles.postLocation}>{post.location}</Text>
                </View>
              </View>
              <Pressable style={styles.postOptionsBtn}>
                <Feather name="more-horizontal" size={20} color="#64748B" />
              </Pressable>
            </View>

            {/* Post Image */}
            <Image source={{ uri: post.image }} style={styles.postImage} contentFit="cover" />

            {/* Post Actions */}
            <View style={styles.postActionsRow}>
              <View style={styles.postActionsLeft}>
                <Pressable style={styles.actionBtn} onPress={() => toggleLike(post.id)}>
                  <Feather name="heart" size={24} color={post.isLiked ? '#EF4444' : '#0F172A'} style={post.isLiked && { fill: '#EF4444' }} />
                  <Text style={styles.actionText}>{post.likes}</Text>
                </Pressable>
                <Pressable style={styles.actionBtn}>
                  <Feather name="message-circle" size={24} color="#0F172A" />
                  <Text style={styles.actionText}>{post.comments}</Text>
                </Pressable>
                <Pressable style={styles.actionBtn}>
                  <Feather name="send" size={24} color="#0F172A" />
                </Pressable>
              </View>
              <Pressable>
                <Feather name="bookmark" size={24} color="#0F172A" />
              </Pressable>
            </View>

            {/* Post Caption */}
            <View style={styles.postCaptionContainer}>
              <Text style={styles.postCaption}>
                <Text style={styles.captionUsername}>{post.user.name} </Text>
                {post.caption}
              </Text>
              <Text style={styles.postTime}>{post.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Floating Action Button */}
      <Pressable style={styles.fab} onPress={() => Alert.alert('New Post', 'Share your itinerary or travel photo!')}>
        <Feather name="plus" size={28} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  section: {
    paddingVertical: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#00A699',
  },
  hScroll: {
    paddingHorizontal: 16,
    gap: 12,
  },
  addBuddyCard: {
    width: 100,
    height: 140,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  addBuddyIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  addBuddyText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },
  buddyCard: {
    width: 100,
    height: 140,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  buddyAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F1F5F9',
    marginBottom: 8,
  },
  buddyName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },
  buddyDest: {
    fontSize: 11,
    fontWeight: '600',
    color: '#00A699',
    marginBottom: 2,
  },
  buddyDates: {
    fontSize: 10,
    color: '#64748B',
  },
  communityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    minWidth: 180,
  },
  communityIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F0FDF4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  communityName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },
  communityMembers: {
    fontSize: 12,
    color: '#64748B',
  },
  divider: {
    height: 8,
    backgroundColor: '#F8FAFC',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
  },
  feedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 6,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },
  postCard: {
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    paddingBottom: 16,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    marginRight: 10,
  },
  postUserInfo: {
    flex: 1,
  },
  postUserName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  postLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    gap: 4,
  },
  postLocation: {
    fontSize: 12,
    color: '#64748B',
  },
  postOptionsBtn: {
    padding: 8,
  },
  postImage: {
    width: width,
    height: width * 1.1,
    backgroundColor: '#F1F5F9',
  },
  postActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  postActionsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  postCaptionContainer: {
    paddingHorizontal: 16,
  },
  postCaption: {
    fontSize: 14,
    color: '#0F172A',
    lineHeight: 20,
  },
  captionUsername: {
    fontWeight: '700',
  },
  postTime: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 6,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#00A699',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00A699',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
});
