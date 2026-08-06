import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Modal,
  Pressable,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { HapticsService } from '@/src/services/secure-storage';
import { colors, radius, spacing, touchTargets } from '@/src/theme/tokens';

// ─── NEW TRIP POST MODAL ────────────────────────────────────────────────────────
interface NewTripPostModalProps {
  visible: boolean;
  onClose: () => void;
  onPublish: (postData: { location: string; caption: string; image: string; tags: string }) => void;
}

const SAMPLE_IMAGES = [
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', // Beach
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80', // Mountains
  'https://images.unsplash.com/photo-1477959858617-67f30bc4fc38?w=800&q=80', // City
  'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80', // Resort
];

export function NewTripPostModal({ visible, onClose, onPublish }: NewTripPostModalProps) {
  const [location, setLocation] = useState('Kyodao, Kyoto & Osaka');
  const [caption, setCaption] = useState('');
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [tags, setTags] = useState('Backpacking, Sakura season');

  const handleCreate = () => {
    if (!caption.trim()) {
      HapticsService.trigger('error');
      return;
    }
    HapticsService.trigger('success');
    onPublish({
      location,
      caption: caption.trim(),
      image: SAMPLE_IMAGES[selectedImageIdx],
      tags,
    });
    setCaption('');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalRoot}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => { HapticsService.trigger('light'); onClose(); }} style={styles.closeBtn} hitSlop={touchTargets.hitSlop}>
            <Feather name="x" size={24} color="#0F172A" />
          </Pressable>
          <Text style={styles.headerTitle}>Create Travel Story</Text>
          <Pressable
            disabled={!caption.trim()}
            onPress={handleCreate}
            style={[styles.publishBtn, !caption.trim() && { opacity: 0.5 }]}
            hitSlop={touchTargets.hitSlop}
          >
            <Text style={styles.publishText}>Post</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.bodyScroll}>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>DESTINATION OR ITINERARY TAG</Text>
            <View style={styles.inputBox}>
              <Feather name="map-pin" size={18} color="#0D9488" style={{ marginRight: 8 }} />
              <TextInput
                value={location}
                onChangeText={setLocation}
                placeholder="Where is your story happening?"
                style={styles.textInput}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>STORY CAPTION & TIPS</Text>
            <TextInput
              multiline
              numberOfLines={4}
              value={caption}
              onChangeText={setCaption}
              placeholder="Share your travel itinerary, cafe discovery, or hidden gem advice..."
              style={styles.textArea}
              autoFocus
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>CHOOSE TRAVEL COVER PHOTO</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.imagePickerScroll}>
              {SAMPLE_IMAGES.map((img, i) => (
                <Pressable
                  key={i}
                  onPress={() => { HapticsService.trigger('selection'); setSelectedImageIdx(i); }}
                  style={[styles.imageOption, selectedImageIdx === i && styles.imageOptionActive]}
                >
                  <Image source={{ uri: img }} style={styles.thumbImage} contentFit="cover" />
                  {selectedImageIdx === i && (
                    <View style={styles.checkBadge}>
                      <Feather name="check" size={16} color="#FFFFFF" />
                    </View>
                  )}
                </Pressable>
              ))}
            </ScrollView>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>COMMUNITY HASH TAGS</Text>
            <View style={styles.inputBox}>
              <Feather name="hash" size={18} color="#475569" style={{ marginRight: 8 }} />
              <TextInput value={tags} onChangeText={setTags} placeholder="Backpackers, Foodies, Luxury" style={styles.textInput} />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// ─── COMMENTS BOTTOM SHEET ────────────────────────────────────────────────────────
interface CommentsSheetProps {
  visible: boolean;
  postAuthor: string;
  onClose: () => void;
}

export function CommentsBottomSheet({ visible, postAuthor, onClose }: CommentsSheetProps) {
  const [comments, setComments] = useState([
    { id: 'c1', user: 'Priya Verma', text: 'Would love an itinerary breakdown! Did you book tickets in advance?', time: '1h ago' },
    { id: 'c2', user: 'Samir Ghosh', text: 'This looks divine. Adding this cafe to my bucket list immediately! 🔥', time: '40m ago' },
  ]);
  const [newReply, setNewReply] = useState('');

  const addComment = () => {
    if (!newReply.trim()) return;
    HapticsService.trigger('success');
    setComments([
      ...comments,
      { id: `c-${Date.now()}`, user: 'You (Traveler)', text: newReply.trim(), time: 'Just now' },
    ]);
    setNewReply('');
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.sheetOverlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.sheetContainer}>
          <View style={styles.sheetHandle} />
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>{postAuthor}&apos;s Community Thread</Text>
            <Pressable onPress={() => { HapticsService.trigger('light'); onClose(); }} hitSlop={touchTargets.hitSlop}>
              <Feather name="x-circle" size={22} color="#64748B" />
            </Pressable>
          </View>

          <ScrollView style={styles.commentsList}>
            {comments.map((item) => (
              <View key={item.id} style={styles.commentItem}>
                <View style={styles.commentAvatar}>
                  <Text style={styles.avatarLetter}>{item.user[0]}</Text>
                </View>
                <View style={styles.commentContent}>
                  <View style={styles.commentTopRow}>
                    <Text style={styles.commentAuthor}>{item.user}</Text>
                    <Text style={styles.commentTime}>{item.time}</Text>
                  </View>
                  <Text style={styles.commentText}>{item.text}</Text>
                </View>
              </View>
            ))}
          </ScrollView>

          <View style={styles.replyBar}>
            <TextInput
              value={newReply}
              onChangeText={setNewReply}
              placeholder="Join the travel discussion..."
              placeholderTextColor="#94A3B8"
              style={styles.replyInput}
            />
            <Pressable
              disabled={!newReply.trim()}
              onPress={addComment}
              style={[styles.sendBtn, !newReply.trim() && { opacity: 0.4 }]}
              hitSlop={touchTargets.hitSlop}
            >
              <Feather name="send" size={18} color="#FFFFFF" />
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

// ─── FEED FILTER BOTTOM SHEET ────────────────────────────────────────────────────────
interface FilterSheetProps {
  visible: boolean;
  activeFilter: string;
  onSelect: (filter: string) => void;
  onClose: () => void;
}

export function FeedFilterSheet({ visible, activeFilter, onSelect, onClose }: FilterSheetProps) {
  const filterOptions = [
    { id: 'Trending', icon: 'trending-up', desc: 'Most liked itineraries and photos today' },
    { id: 'Solo Travelers', icon: 'user-check', desc: 'Stories from verified solo backpacking adventurers' },
    { id: 'Luxury Escapes', icon: 'award', desc: '5-star boutique stays and first-class lounge tours' },
    { id: 'Foodie Discoveries', icon: 'coffee', desc: 'Street food secrets and Michelin star evaluations' },
    { id: 'Nearby City', icon: 'map-pin', desc: 'Recommendations within 100km of your current GPS' },
  ];

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={styles.sheetOverlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.filterSheetContainer}>
          <Text style={styles.filterHeaderTitle}>Customize Discover Feed</Text>
          <Text style={styles.filterSub}>Select a travel lens to filter community itineraries:</Text>

          <View style={styles.filterList}>
            {filterOptions.map((opt) => {
              const isSelected = activeFilter === opt.id;
              return (
                <Pressable
                  key={opt.id}
                  style={[styles.filterRow, isSelected && styles.filterRowSelected]}
                  onPress={() => {
                    HapticsService.trigger('selection');
                    onSelect(opt.id);
                    onClose();
                  }}
                  hitSlop={touchTargets.hitSlop}
                >
                  <View style={[styles.filterIconBox, isSelected && styles.filterIconBoxActive]}>
                    <Feather name={opt.icon as any} size={20} color={isSelected ? '#FFFFFF' : '#0F172A'} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.filterOptTitle, isSelected && { color: '#0F172A' }]}>{opt.id}</Text>
                    <Text style={styles.filterOptDesc}>{opt.desc}</Text>
                  </View>
                  {isSelected && <Feather name="check-circle" size={22} color="#0D9488" />}
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
}

// ─── COMMUNITY DETAIL & JOIN MODAL ────────────────────────────────────────────────────────
interface CommunityModalProps {
  visible: boolean;
  community: { name: string; members: string; icon: string } | null;
  onClose: () => void;
  onToggleJoin: (name: string) => void;
  isJoined?: boolean;
}

export function CommunityJoinModal({ visible, community, onClose, onToggleJoin, isJoined = false }: CommunityModalProps) {
  if (!community) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.sheetOverlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.communityCardBox}>
          <View style={styles.communityBanner}>
            <View style={styles.communityBigIcon}>
              <Feather name={community.icon as any} size={40} color="#0F172A" />
            </View>
          </View>
          <Text style={styles.commTitle}>{community.name}</Text>
          <View style={styles.commMetaRow}>
            <Feather name="users" size={14} color="#0D9488" style={{ marginRight: 4 }} />
            <Text style={styles.commMembersText}>{community.members} Active Explorers</Text>
          </View>
          <Text style={styles.commDesc}>
            Join {community.name} to exchange verified hotel discounts, share live GPS tracking for group treks, and attend member-only GOZY meetups in your city.
          </Text>

          <View style={styles.commBtnRow}>
            <Pressable style={styles.commCancelBtn} onPress={onClose} hitSlop={touchTargets.hitSlop}>
              <Text style={styles.commCancelText}>Dismiss</Text>
            </Pressable>
            <Pressable
              style={[styles.commJoinBtn, isJoined && styles.commJoinedBtn]}
              onPress={() => {
                HapticsService.trigger('success');
                onToggleJoin(community.name);
                onClose();
              }}
              hitSlop={touchTargets.hitSlop}
            >
              <Text style={styles.commJoinText}>{isJoined ? 'Leave Community' : 'Join & Activate Alerts'}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalRoot: { flex: 1, backgroundColor: '#FFFFFF' },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  closeBtn: { padding: 4 },
  headerTitle: { fontSize: 17, fontWeight: '800', color: '#0F172A' },
  publishBtn: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: radius.pill,
  },
  publishText: { color: '#FFFFFF', fontWeight: '800', fontSize: 14 },
  bodyScroll: { padding: 20, gap: 20 },
  fieldGroup: { gap: 8 },
  fieldLabel: { fontSize: 12, fontWeight: '800', color: '#64748B', letterSpacing: 0.8 },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: radius.md,
    paddingHorizontal: 12,
    height: 50,
  },
  textInput: { flex: 1, fontSize: 15, color: '#0F172A', fontWeight: '600' },
  textArea: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: radius.md,
    padding: 12,
    fontSize: 15,
    color: '#0F172A',
    height: 110,
    textAlignVertical: 'top',
  },
  imagePickerScroll: { gap: 12 },
  imageOption: {
    width: 120,
    height: 90,
    borderRadius: radius.md,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  imageOptionActive: { borderColor: '#0D9488' },
  thumbImage: { width: '100%', height: '100%' },
  checkBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#0D9488',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Sheet Styles
  sheetOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(15,23,42,0.6)' },
  backdrop: { ...StyleSheet.absoluteFillObject },
  sheetContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: '75%',
    paddingBottom: 20,
  },
  sheetHandle: { width: 40, height: 5, backgroundColor: '#CBD5E1', borderRadius: 3, alignSelf: 'center', marginTop: 12 },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  sheetTitle: { fontSize: 16, fontWeight: '800', color: '#0F172A' },
  commentsList: { paddingHorizontal: 20, paddingVertical: 10 },
  commentItem: { flexDirection: 'row', gap: 12, marginBottom: 18 },
  commentAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#1E293B', alignItems: 'center', justifyContent: 'center' },
  avatarLetter: { color: '#FFFFFF', fontWeight: '800', fontSize: 16 },
  commentContent: { flex: 1, backgroundColor: '#F8FAFC', padding: 12, borderRadius: 14, borderWidth: 1, borderColor: '#EEF2F6' },
  commentTopRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  commentAuthor: { fontSize: 13, fontWeight: '800', color: '#0F172A' },
  commentTime: { fontSize: 11, color: '#94A3B8' },
  commentText: { fontSize: 14, color: '#334155', lineHeight: 20 },
  replyBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#EEF2F6',
    gap: 10,
  },
  replyInput: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    borderRadius: radius.pill,
    paddingHorizontal: 18,
    height: 44,
    fontSize: 14,
    color: '#0F172A',
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Filter sheet
  filterSheetContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
  },
  filterHeaderTitle: { fontSize: 20, fontWeight: '900', color: '#0F172A', marginBottom: 4 },
  filterSub: { fontSize: 13, color: '#64748B', marginBottom: 16 },
  filterList: { gap: 10 },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    gap: 14,
  },
  filterRowSelected: { backgroundColor: '#EEF2FF', borderColor: '#818CF8' },
  filterIconBox: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center' },
  filterIconBoxActive: { backgroundColor: '#4F46E5' },
  filterOptTitle: { fontSize: 15, fontWeight: '800', color: '#334155' },
  filterOptDesc: { fontSize: 12, color: '#64748B', marginTop: 2 },
  // Community Card modal
  communityCardBox: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    alignItems: 'center',
  },
  communityBanner: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  communityBigIcon: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center' },
  commTitle: { fontSize: 24, fontWeight: '900', color: '#0F172A', textAlign: 'center' },
  commMetaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6, marginBottom: 12 },
  commMembersText: { fontSize: 14, fontWeight: '800', color: '#0D9488' },
  commDesc: { fontSize: 14, color: '#475569', textAlign: 'center', lineHeight: 22, marginBottom: 24, paddingHorizontal: 8 },
  commBtnRow: { flexDirection: 'row', gap: 12, width: '100%' },
  commCancelBtn: { flex: 1, height: 50, borderRadius: radius.md, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' },
  commCancelText: { fontSize: 15, fontWeight: '700', color: '#475569' },
  commJoinBtn: { flex: 2, height: 50, borderRadius: radius.md, backgroundColor: '#0F172A', alignItems: 'center', justifyContent: 'center' },
  commJoinedBtn: { backgroundColor: '#E11D48' },
  commJoinText: { fontSize: 15, fontWeight: '800', color: '#FFFFFF' },
});
