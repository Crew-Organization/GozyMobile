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
  TouchableOpacity,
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

const COMMUNITY_COLORS = ['#EEF2FF', '#FFFBEB', '#FDF2F8', '#F0FDF4'];
const COMMUNITY_ICON_COLORS = ['#4F46E5', '#D97706', '#DB2777', '#16A34A'];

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
        <TouchableOpacity style={styles.seeAllBadge} onPress={() => Alert.alert('Travel Buddies', 'View all travel buddies')} hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}><Text style={styles.seeAllText}>Explore All</Text></TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll}>
        <Pressable style={styles.addBuddyCard} onPress={() => Alert.alert('Post Trip', 'Post your upcoming trip to find buddies!')}>
          <View style={styles.addBuddyIconWrap}>
            <Feather name="plus" size={26} color="#FFFFFF" />
          </View>
          <Text style={styles.addBuddyText}>Post Your Trip</Text>
        </Pressable>
        {TRAVEL_BUDDIES.map(buddy => (
          <Pressable key={buddy.id} style={styles.buddyCard} onPress={() => Alert.alert('Buddy Profile', `View ${buddy.name}'s profile`)}>
            <View style={styles.buddyAvatarContainer}>
              <Image source={{ uri: buddy.avatar }} style={styles.buddyAvatar} />
              <View style={styles.onlineIndicator} />
            </View>
            <Text style={styles.buddyName} numberOfLines={1}>{buddy.name}</Text>
            <View style={styles.destBadge}>
              <Feather name="map-pin" size={10} color="#00A699" />
              <Text style={styles.buddyDest} numberOfLines={1}>{buddy.destination}</Text>
            </View>
            <Text style={styles.buddyDates} numberOfLines={1}>{buddy.dates}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );

  const renderCommunities = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Trending Communities</Text>
        <TouchableOpacity style={styles.seeAllBadge} onPress={() => Alert.alert('Communities', 'Explore all trending communities')} hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}><Text style={styles.seeAllText}>Explore</Text></TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll}>
        {COMMUNITIES.map((com, index) => (
          <Pressable key={com.id} style={[styles.communityCard, { backgroundColor: COMMUNITY_COLORS[index % 4] }]} onPress={() => Alert.alert('Community', `Join ${com.name} community`)}>
            <View style={[styles.communityIconWrap, { backgroundColor: '#FFFFFF' }]}>
              <Feather name={com.icon as any} size={22} color={COMMUNITY_ICON_COLORS[index % 4]} />
            </View>
            <View style={{ flex: 1, paddingLeft: 4 }}>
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
          <TouchableOpacity style={styles.filterBtn} onPress={() => Alert.alert('Filter', 'Filter feed posts')} hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}>
            <Feather name="sliders" size={16} color="#64748B" />
            <Text style={styles.filterText}>Filter</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.feedContainer}>
          {posts.map(post => (
            <View key={post.id} style={styles.postCard}>
              {/* Post Header */}
              <View style={styles.postHeader}>
                <Pressable onPress={() => Alert.alert('Profile', `View ${post.user.name}'s profile`)}>
                  <Image source={{ uri: post.user.avatar }} style={styles.postAvatar} />
                </Pressable>
                <Pressable style={styles.postUserInfo} onPress={() => Alert.alert('Profile', `View ${post.user.name}'s profile`)}>
                  <Text style={styles.postUserName}>{post.user.name}</Text>
                  <View style={styles.postLocationRow}>
                    <Feather name="map-pin" size={12} color="#00A699" />
                    <Text style={styles.postLocation}>{post.location}</Text>
                  </View>
                </Pressable>
                <TouchableOpacity style={[styles.postOptionsBtn, { zIndex: 10 }]} onPress={() => Alert.alert('Options', 'Post options menu')} hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}>
                  <Feather name="more-horizontal" size={22} color="#94A3B8" />
                </TouchableOpacity>
              </View>

              {/* Post Image */}
              <Pressable style={styles.postImageContainer} onPress={() => Alert.alert('Image', 'View full image')}>
                <Image source={{ uri: post.image }} style={styles.postImage} contentFit="cover" />
              </Pressable>

              {/* Post Actions */}
              <View style={styles.postActionsRow}>
                <View style={styles.postActionsLeft}>
                  <Pressable style={styles.actionBtn} onPress={() => toggleLike(post.id)}>
                    <Feather name="heart" size={26} color={post.isLiked ? '#EF4444' : '#0F172A'} style={post.isLiked && { fill: '#EF4444' }} />
                    <Text style={styles.actionText}>{post.likes}</Text>
                  </Pressable>
                  <Pressable style={styles.actionBtn} onPress={() => Alert.alert('Comments', 'View comments')}>
                    <Feather name="message-circle" size={26} color="#0F172A" />
                    <Text style={styles.actionText}>{post.comments}</Text>
                  </Pressable>
                  <Pressable style={styles.actionBtn} onPress={() => Alert.alert('Share', 'Share this post')}>
                    <Feather name="send" size={26} color="#0F172A" />
                  </Pressable>
                </View>
                <Pressable onPress={() => Alert.alert('Bookmark', 'Post saved to bookmarks!')}>
                  <Feather name="bookmark" size={26} color="#0F172A" />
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
        </View>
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
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 4,
    zIndex: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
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
  seeAllBadge: {
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  seeAllText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#00A699',
  },
  hScroll: {
    paddingHorizontal: 16,
    gap: 12,
  },
  addBuddyCard: {
    width: 110,
    height: 150,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E6F6F5',
    padding: 12,
  },
  addBuddyIconWrap: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#00A699',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#00A699',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  addBuddyText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#00A699',
    textAlign: 'center',
  },
  buddyCard: {
    width: 120,
    height: 150,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    backgroundColor: '#FFFFFF',
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  buddyAvatarContainer: {
    position: 'relative',
    marginBottom: 10,
  },
  buddyAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F8FAFC',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  buddyName: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 6,
  },
  destBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
    marginBottom: 6,
  },
  buddyDest: {
    fontSize: 10,
    fontWeight: '800',
    color: '#00A699',
  },
  buddyDates: {
    fontSize: 9,
    fontWeight: '600',
    color: '#64748B',
  },
  communityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 24,
    minWidth: 220,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  communityIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  communityName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  communityMembers: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 10,
    marginHorizontal: 16,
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
  feedContainer: {
    paddingHorizontal: 16,
    gap: 24,
  },
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 4,
    paddingBottom: 20,
    overflow: 'hidden',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  postAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  postUserInfo: {
    flex: 1,
  },
  postUserName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  postLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  postLocation: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  postOptionsBtn: {
    padding: 8,
  },
  postImageContainer: {
    width: '100%',
    aspectRatio: 4/5,
  },
  postImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F1F5F9',
  },
  postActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  postActionsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  postCaptionContainer: {
    paddingHorizontal: 16,
  },
  postCaption: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 22,
  },
  captionUsername: {
    fontWeight: '800',
    color: '#0F172A',
  },
  postTime: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94A3B8',
    marginTop: 8,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#00A699',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00A699',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
});
