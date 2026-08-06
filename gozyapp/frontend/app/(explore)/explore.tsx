import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Image } from 'expo-image';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { HapticsService } from '@/src/services/secure-storage';
import {
  NewTripPostModal,
  CommentsBottomSheet,
  FeedFilterSheet,
  CommunityJoinModal,
} from '@/src/components/travel-connect-modals';
import { touchTargets } from '@/src/theme/tokens';

// ─── MOCK DATA ──────────────────────────────────────────────────────────────────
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

const FEED_POSTS_INITIAL = [
  {
    id: 'p1',
    user: { name: 'Vikram Singh', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=vikram', role: 'Explorer' },
    location: 'Kasol, Himachal Pradesh',
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&q=80',
    caption: 'Just wrapped up an incredible 5-day trek through the Parvati Valley. The views were absolutely surreal. If anyone needs an itinerary for the Kheerganga trek, let me know in the comments! ⛰️✨',
    likes: 1240,
    comments: 86,
    time: '2 hours ago',
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: 'p2',
    user: { name: 'Ananya Sharma', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ananya', role: 'Food Blogger' },
    location: 'Old Delhi, India',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',
    caption: 'Nothing beats the street food in Chandni Chowk! The parathas here are legendary. Highly recommend joining a local food tour if you visit. 🍲🤤',
    likes: 892,
    comments: 42,
    time: '5 hours ago',
    isLiked: true,
    isBookmarked: true,
  },
  {
    id: 'p3',
    user: { name: 'Rahul Desai', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rahul', role: 'Digital Nomad' },
    location: 'Ubud, Bali',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    caption: 'Working from this jungle cafe today. The Wi-Fi is surprisingly fast and the coffee is 10/10. Anyone else currently working from Bali? Let\'s connect! 💻☕️',
    likes: 3450,
    comments: 215,
    time: '1 day ago',
    isLiked: false,
    isBookmarked: false,
  },
];

export default function TravelConnectScreen() {
  const insets = useSafeAreaInsets();
  const [posts, setPosts] = useState(FEED_POSTS_INITIAL);
  const [activeFilter, setActiveFilter] = useState('Trending Today');
  const [joinedCommunities, setJoinedCommunities] = useState<string[]>(['Backpackers India']);

  // Modal control states
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [selectedPostAuthor, setSelectedPostAuthor] = useState('');
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [selectedCommunity, setSelectedCommunity] = useState<typeof COMMUNITIES[0] | null>(null);

  const toggleLike = (postId: string) => {
    HapticsService.trigger('selection');
    setPosts(posts.map((p) => {
      if (p.id === postId) {
        return { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 };
      }
      return p;
    }));
  };

  const toggleBookmark = (postId: string) => {
    HapticsService.trigger('light');
    setPosts(posts.map((p) => {
      if (p.id === postId) {
        const nextState = !p.isBookmarked;
        if (nextState) HapticsService.trigger('success');
        return { ...p, isBookmarked: nextState };
      }
      return p;
    }));
  };

  const handlePublishPost = (postData: { location: string; caption: string; image: string; tags: string }) => {
    const newPost = {
      id: `p-${Date.now()}`,
      user: { name: 'You (Explorer)', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=explorer_gozy', role: 'Verified GOZY Traveler' },
      location: postData.location,
      image: postData.image,
      caption: postData.caption,
      likes: 1,
      comments: 0,
      time: 'Just now',
      isLiked: true,
      isBookmarked: false,
    };
    setPosts([newPost, ...posts]);
  };

  const handleToggleJoinCommunity = (name: string) => {
    if (joinedCommunities.includes(name)) {
      setJoinedCommunities(joinedCommunities.filter((c) => c !== name));
    } else {
      setJoinedCommunities([...joinedCommunities, name]);
    }
  };

  const startDirectMessage = (buddyName: string) => {
    HapticsService.trigger('medium');
    router.push({ pathname: '/(chat)/chat', params: { initialTarget: buddyName } } as any);
  };

  const handleSearchClick = () => {
    HapticsService.trigger('light');
    router.push({ pathname: '/(chatbot)/chatbot', params: { initialPrompt: 'Find travel companions & itineraries' } } as any);
  };

  const renderHeader = () => (
    <View style={styles.header} accessibilityRole="header">
      <Text style={styles.headerTitle}>Travel Connect</Text>
      <View style={styles.headerRight}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Search travel communities"
          style={styles.iconBtn}
          onPress={handleSearchClick}
          hitSlop={touchTargets.hitSlop}
        >
          <Feather name="search" size={22} color="#0F172A" />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open Direct Messages"
          style={styles.iconBtn}
          onPress={() => { HapticsService.trigger('selection'); router.push('/(chat)/chat' as any); }}
          hitSlop={touchTargets.hitSlop}
        >
          <Feather name="message-circle" size={22} color="#0F172A" />
        </Pressable>
      </View>
    </View>
  );

  const renderBuddies = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Find Travel Buddies</Text>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Explore all travel buddies"
          style={styles.seeAllBadge}
          onPress={() => { HapticsService.trigger('light'); router.push('/(chat)/chat' as any); }}
          hitSlop={touchTargets.hitSlop}
        >
          <Text style={styles.seeAllText}>Explore All</Text>
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Post your trip to find travel buddies"
          style={styles.addBuddyCard}
          onPress={() => { HapticsService.trigger('selection'); setShowNewPostModal(true); }}
        >
          <View style={styles.addBuddyIconWrap}>
            <Feather name="plus" size={26} color="#FFFFFF" />
          </View>
          <Text style={styles.addBuddyText}>Post Your Trip</Text>
        </Pressable>
        {TRAVEL_BUDDIES.map((buddy) => (
          <Pressable
            key={buddy.id}
            accessibilityRole="button"
            accessibilityLabel={`Chat with travel buddy ${buddy.name}`}
            style={styles.buddyCard}
            onPress={() => startDirectMessage(buddy.name)}
          >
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
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Explore all trending communities"
          style={styles.seeAllBadge}
          onPress={() => { HapticsService.trigger('selection'); setShowFilterSheet(true); }}
          hitSlop={touchTargets.hitSlop}
        >
          <Text style={styles.seeAllText}>Filter</Text>
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll}>
        {COMMUNITIES.map((com, index) => {
          const isMember = joinedCommunities.includes(com.name);
          return (
            <Pressable
              key={com.id}
              accessibilityRole="button"
              accessibilityLabel={`View ${com.name} community details`}
              style={[styles.communityCard, { backgroundColor: COMMUNITY_COLORS[index % 4] }]}
              onPress={() => {
                HapticsService.trigger('light');
                setSelectedCommunity(com);
              }}
            >
              <View style={[styles.communityIconWrap, { backgroundColor: '#FFFFFF' }]}>
                <Feather name={com.icon as any} size={22} color={COMMUNITY_ICON_COLORS[index % 4]} />
              </View>
              <View style={{ flex: 1, paddingLeft: 4 }}>
                <Text style={styles.communityName}>{com.name}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={styles.communityMembers}>{com.members} members</Text>
                  {isMember && (
                    <View style={styles.memberTag}>
                      <Text style={styles.memberTagText}>JOINED</Text>
                    </View>
                  )}
                </View>
              </View>
            </Pressable>
          );
        })}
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
          <Text style={styles.sectionTitle}>Discover Feed ({activeFilter})</Text>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Filter discover feed posts"
            style={styles.filterBtn}
            onPress={() => { HapticsService.trigger('light'); setShowFilterSheet(true); }}
            hitSlop={touchTargets.hitSlop}
          >
            <Feather name="sliders" size={16} color="#64748B" />
            <Text style={styles.filterText}>Lens</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.feedContainer}>
          {posts.map((post) => (
            <View key={post.id} style={styles.postCard}>
              {/* Post Header */}
              <View style={styles.postHeader}>
                <Pressable onPress={() => startDirectMessage(post.user.name)} hitSlop={touchTargets.hitSlop}>
                  <Image source={{ uri: post.user.avatar }} style={styles.postAvatar} />
                </Pressable>
                <Pressable style={styles.postUserInfo} onPress={() => startDirectMessage(post.user.name)}>
                  <Text style={styles.postUserName}>{post.user.name}</Text>
                  <View style={styles.postLocationRow}>
                    <Feather name="map-pin" size={12} color="#00A699" />
                    <Text style={styles.postLocation}>{post.location}</Text>
                  </View>
                </Pressable>
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel="Post options"
                  style={[styles.postOptionsBtn, { zIndex: 10 }]}
                  onPress={() => {
                    HapticsService.trigger('selection');
                    Alert.alert('Post Options', `Share or report itinerary by ${post.user.name}`, [
                      { text: 'Copy Itinerary Link', onPress: () => { HapticsService.trigger('success'); } },
                      { text: 'Report Post', style: 'destructive' },
                      { text: 'Cancel', style: 'cancel' },
                    ]);
                  }}
                  hitSlop={touchTargets.hitSlop}
                >
                  <Feather name="more-horizontal" size={22} color="#94A3B8" />
                </TouchableOpacity>
              </View>

              {/* Post Image */}
              <Pressable style={styles.postImageContainer} onPress={() => toggleLike(post.id)}>
                <Image source={{ uri: post.image }} style={styles.postImage} contentFit="cover" />
              </Pressable>

              {/* Post Actions */}
              <View style={styles.postActionsRow}>
                <View style={styles.postActionsLeft}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Like travel post"
                    style={styles.actionBtn}
                    onPress={() => toggleLike(post.id)}
                    hitSlop={touchTargets.hitSlop}
                  >
                    <Feather name="heart" size={26} color={post.isLiked ? '#EF4444' : '#0F172A'} style={post.isLiked ? { fill: '#EF4444' } : undefined} />
                    <Text style={styles.actionText}>{post.likes}</Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="View post comments"
                    style={styles.actionBtn}
                    onPress={() => {
                      HapticsService.trigger('light');
                      setSelectedPostAuthor(post.user.name);
                      setShowComments(true);
                    }}
                    hitSlop={touchTargets.hitSlop}
                  >
                    <Feather name="message-circle" size={26} color="#0F172A" />
                    <Text style={styles.actionText}>{post.comments}</Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Share travel post"
                    style={styles.actionBtn}
                    onPress={() => {
                      HapticsService.trigger('success');
                      Alert.alert('Shared!', 'Travel itinerary link copied to your device clipboard.');
                    }}
                    hitSlop={touchTargets.hitSlop}
                  >
                    <Feather name="send" size={26} color="#0F172A" />
                  </Pressable>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Bookmark itinerary to trip board"
                  onPress={() => toggleBookmark(post.id)}
                  hitSlop={touchTargets.hitSlop}
                >
                  <Feather
                    name="bookmark"
                    size={26}
                    color={post.isBookmarked ? '#D97706' : '#0F172A'}
                    style={post.isBookmarked ? { fill: '#D97706' } : undefined}
                  />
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
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Create new travel post or story"
        style={styles.fab}
        onPress={() => {
          HapticsService.trigger('medium');
          setShowNewPostModal(true);
        }}
        hitSlop={touchTargets.hitSlop}
      >
        <Feather name="plus" size={30} color="#FFFFFF" />
      </Pressable>

      {/* Interactive Bottom Sheets & Modals */}
      <NewTripPostModal
        visible={showNewPostModal}
        onClose={() => setShowNewPostModal(false)}
        onPublish={handlePublishPost}
      />
      <CommentsBottomSheet
        visible={showComments}
        postAuthor={selectedPostAuthor}
        onClose={() => setShowComments(false)}
      />
      <FeedFilterSheet
        visible={showFilterSheet}
        activeFilter={activeFilter}
        onSelect={(filter) => { setActiveFilter(filter); }}
        onClose={() => setShowFilterSheet(false)}
      />
      <CommunityJoinModal
        visible={selectedCommunity !== null}
        community={selectedCommunity}
        onClose={() => setSelectedCommunity(null)}
        onToggleJoin={handleToggleJoinCommunity}
        isJoined={selectedCommunity ? joinedCommunities.includes(selectedCommunity.name) : false}
      />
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
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 3,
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
    borderColor: '#E2E8F0',
  },
  scrollContent: {
    paddingBottom: 110,
  },
  section: {
    paddingVertical: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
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
    height: 155,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderWidth: 1.5,
    borderColor: '#2DD4BF',
    padding: 12,
  },
  addBuddyIconWrap: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#0D9488',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#0D9488',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  addBuddyText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0D9488',
    textAlign: 'center',
  },
  buddyCard: {
    width: 125,
    height: 155,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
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
    color: '#0D9488',
  },
  buddyDates: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748B',
  },
  communityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 24,
    minWidth: 240,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  communityIconWrap: {
    width: 48,
    height: 48,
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
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 4,
  },
  communityMembers: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
  },
  memberTag: {
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  memberTagText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#065F46',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 4,
    marginHorizontal: 16,
  },
  feedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#EEF2FF',
    borderWidth: 1,
    borderColor: '#C7D2FE',
    gap: 6,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#4338CA',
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
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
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
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  postUserInfo: {
    flex: 1,
  },
  postUserName: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
  },
  postLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
    gap: 4,
  },
  postLocation: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0D9488',
  },
  postOptionsBtn: {
    padding: 8,
  },
  postImageContainer: {
    width: '100%',
    aspectRatio: 4 / 5,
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
    gap: 22,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 15,
    fontWeight: '800',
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
    fontWeight: '900',
    color: '#0F172A',
  },
  postTime: {
    fontSize: 12,
    fontWeight: '700',
    color: '#94A3B8',
    marginTop: 8,
  },
  fab: {
    position: 'absolute',
    bottom: 84,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#0D9488',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0D9488',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
    zIndex: 999,
  },
});
