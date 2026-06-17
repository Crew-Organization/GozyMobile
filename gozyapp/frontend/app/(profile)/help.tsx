import React, { useState } from 'react';
import {
  StyleSheet, Text, View, ScrollView, Pressable, TextInput,
  Alert, Dimensions,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';

const { width: SW } = Dimensions.get('window');

// ─── Data ────────────────────────────────────────────────────────────
const quickSupportCategories = [
  { icon: 'navigation', label: 'Flights', color: '#1565C0', bg: '#F8FAFC' },
  { icon: 'home', label: 'Hotels', color: '#7B1FA2', bg: '#F8FAFC' },
  { icon: 'briefcase', label: 'Trains', color: '#1B5E20', bg: '#F8FAFC' },
  { icon: 'coffee', label: 'Food', color: '#BF360C', bg: '#F8FAFC' },
  { icon: 'shopping-bag', label: 'Shopping', color: '#4A148C', bg: '#F8FAFC' },
  { icon: 'film', label: 'Movies', color: '#B71C1C', bg: '#F8FAFC' },
];

const popularIssues = [
  {
    category: 'Travel Issues', icon: 'navigation', color: '#1565C0', bg: '#F8FAFC',
    items: ['Refund Status', 'Flight Cancellation', 'Seat Selection', 'Web Check-in'],
  },
  {
    category: 'Food Issues', icon: 'coffee', color: '#BF360C', bg: '#F8FAFC',
    items: ['Late Delivery', 'Wrong Order', 'Refund Related', 'Restaurant Issue'],
  },
  {
    category: 'Shopping Issues', icon: 'shopping-bag', color: '#4A148C', bg: '#F8FAFC',
    items: ['Return Item', 'Exchange Product', 'Track Order', 'Payment Issue'],
  },
  {
    category: 'Movies Issues', icon: 'film', color: '#B71C1C', bg: '#F8FAFC',
    items: ['Ticket Cancellation', 'Refund Status', 'Seat Change', 'Payment Failed'],
  },
];

const supportTickets = [
  { id: '#GOZY1234', title: 'Refund Request – Flight', status: 'In Progress', statusColor: '#F59E0B', bg: '#FFFBEB', icon: 'clock' },
  { id: '#GOZY2345', title: 'Food Complaint – Wrong Order', status: 'Resolved', statusColor: '#10B981', bg: '#F0FDF4', icon: 'check-circle' },
];

const bookingHelpItems = [
  { icon: 'map', label: 'My Trips', color: '#1565C0', bg: '#F8FAFC' },
  { icon: 'shopping-cart', label: 'My Orders', color: '#7B1FA2', bg: '#F8FAFC' },
  { icon: 'refresh-ccw', label: 'Refunds', color: '#BF360C', bg: '#F8FAFC' },
  { icon: 'file-text', label: 'Invoices', color: '#1B5E20', bg: '#F8FAFC' },
  { icon: 'credit-card', label: 'Travel Credits', color: '#E65100', bg: '#F8FAFC' },
];

const selfServiceTools = [
  { icon: 'list', label: 'PNR Status' },
  { icon: 'navigation', label: 'Flight Status' },
  { icon: 'briefcase', label: 'Train Running Status' },
  { icon: 'check-circle', label: 'Web Check-in' },
  { icon: 'file', label: 'Visa Status' },
  { icon: 'dollar-sign', label: 'Forex Rates' },
];

// ─── Component ─────────────────────────────────────────────────────────
export default function HelpCenterScreen() {
  const insets = useSafeAreaInsets();
  const [searchText, setSearchText] = useState('');

  const handleQuickAction = (action: string) => {
    Alert.alert(action, `${action} support is being connected...`);
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.headerBack}>
          <Feather name="arrow-left" size={24} color="#0F172A" />
        </Pressable>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Help Center</Text>
          <View style={styles.headerBadge}>
            <Feather name="shield" size={11} color="#10B981" />
            <Text style={styles.headerBadgeText}>We're here to help you 24x7</Text>
          </View>
        </View>
        <Pressable onPress={() => router.push('/(profile)/premium')} style={styles.premiumHeaderBtn}>
          <Feather name="star" size={14} color="#F59E0B" />
          <Text style={styles.premiumHeaderBtnText}>Premium</Text>
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* ── Hero Search Section ── */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>Need Help?</Text>
          <Text style={styles.heroSubtitle}>Hi 👋 How can we help you today?</Text>

          {/* Search */}
          <View style={styles.heroSearchBar}>
            <Feather name="search" size={18} color="#64748B" />
            <TextInput
              style={styles.heroSearchInput}
              placeholder="Search issues, bookings, refunds..."
              placeholderTextColor="#94A3B8"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>

          {/* Quick Actions */}
          <View style={styles.heroQuickRow}>
            {[
              { icon: 'refresh-cw', label: 'Track Refund', color: '#3B82F6' },
              { icon: 'x-circle', label: 'Cancel Booking', color: '#EF4444' },
              { icon: 'alert-circle', label: 'Report Problem', color: '#F59E0B' },
            ].map((q) => (
              <Pressable key={q.label} style={styles.heroQuickBtn} onPress={() => handleQuickAction(q.label)}>
                <Feather name={q.icon as any} size={14} color={q.color} />
                <Text style={styles.heroQuickBtnText}>{q.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* ── Quick Support ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Quick Support</Text>
            <Pressable onPress={() => Alert.alert('All Categories', 'Viewing all support categories...')}><Text style={styles.viewAll}>View All →</Text></Pressable>
          </View>
          <View style={styles.categoryGrid}>
            {quickSupportCategories.map((cat) => (
              <Pressable key={cat.label} style={styles.categoryItem} onPress={() => Alert.alert(cat.label, `${cat.label} support center`)}>
                <View style={[styles.categoryIconBg, { backgroundColor: cat.bg }]}>
                  <Feather name={cat.icon as any} size={22} color={cat.color} />
                </View>
                <Text style={styles.categoryLabel}>{cat.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* ── Popular Issues ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Popular Issues</Text>
            <Pressable onPress={() => Alert.alert('All Issues', 'View all support topics')}><Text style={styles.viewAll}>View All →</Text></Pressable>
          </View>
          <View style={styles.popularIssuesGrid}>
            {popularIssues.map((group) => (
              <View key={group.category} style={styles.issueGroupCard}>
                <View style={styles.issueGroupHeader}>
                  <View style={[styles.issueGroupIconBg, { backgroundColor: group.bg }]}>
                    <Feather name={group.icon as any} size={16} color={group.color} />
                  </View>
                  <Text style={styles.issueGroupTitle}>{group.category}</Text>
                </View>
                {group.items.map((item) => (
                  <Pressable key={item} style={styles.issueRow} onPress={() => Alert.alert(item, `Help with: ${item}`)}>
                    <Text style={styles.issueRowText}>{item}</Text>
                    <Feather name="chevron-right" size={14} color="#94A3B8" />
                  </Pressable>
                ))}
              </View>
            ))}
          </View>
        </View>

        {/* ── Track Requests ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Track Requests</Text>
            <Pressable onPress={() => Alert.alert('All Requests', 'Viewing all support requests...')}><Text style={styles.viewAll}>View All →</Text></Pressable>
          </View>
          {supportTickets.map((ticket) => (
            <Pressable key={ticket.id} style={[styles.ticketRow, { backgroundColor: ticket.bg }]} onPress={() => Alert.alert(ticket.id, ticket.title)}>
              <View style={styles.ticketLeft}>
                <Feather name={ticket.icon as any} size={16} color={ticket.statusColor} />
                <View style={{ flex: 1, marginLeft: 8 }}>
                  <Text style={styles.ticketId}>{ticket.id}</Text>
                  <Text style={styles.ticketTitle} numberOfLines={1}>{ticket.title}</Text>
                </View>
              </View>
              <View style={[styles.ticketStatusBadge, { borderColor: ticket.statusColor }]}>
                <Text style={[styles.ticketStatusText, { color: ticket.statusColor }]}>{ticket.status}</Text>
              </View>
            </Pressable>
          ))}
          <Pressable style={styles.raiseTicketBtn} onPress={() => Alert.alert('New Request', 'Raise a new support request')}>
            <Text style={styles.raiseTicketText}>Raise a New Request</Text>
          </Pressable>
        </View>

        {/* ── Talk to Support ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Talk To Support</Text>
          </View>
          <Text style={styles.supportTeamDesc}>Our support team is available 24x7</Text>
          <View style={styles.waitBadge}>
            <View style={styles.waitDot} />
            <Text style={styles.waitText}>Avg wait time 2 mins</Text>
          </View>
          <View style={styles.supportActionsRow}>
            {[
              { icon: 'message-square', label: 'Live Chat', sub: 'Chat with agent', color: '#1565C0', bg: '#F8FAFC' },
              { icon: 'phone', label: 'Call Support', sub: 'Talk to us', color: '#10B981', bg: '#F8FAFC' },
              { icon: 'mail', label: 'Email', sub: 'Drop us a mail', color: '#7B1FA2', bg: '#F8FAFC' },
            ].map((a) => (
              <Pressable key={a.label} style={styles.supportActionItem} onPress={() => Alert.alert(a.label, a.sub)}>
                <View style={[styles.supportActionIcon, { backgroundColor: a.bg }]}>
                  <Feather name={a.icon as any} size={18} color={a.color} />
                </View>
                <Text style={styles.supportActionLabel}>{a.label}</Text>
                <Text style={styles.supportActionSub}>{a.sub}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* ── Help with Bookings ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Help with your bookings</Text>
          </View>
          <View style={styles.bookingHelpRow}>
            {bookingHelpItems.map((item) => (
              <Pressable key={item.label} style={styles.bookingHelpItem} onPress={() => Alert.alert(item.label, `View ${item.label}`)}>
                <View style={[styles.bookingHelpIcon, { backgroundColor: item.bg }]}>
                  <Feather name={item.icon as any} size={20} color={item.color} />
                </View>
                <Text style={styles.bookingHelpLabel}>{item.label}</Text>
              </Pressable>
            ))}
          </View>
          {/* Premium Support Banner */}
          <View style={styles.premiumSupportBanner}>
            <Feather name="star" size={20} color="#F59E0B" />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.premiumSupportTitle}>Gozy Premium Support</Text>
              <Text style={styles.premiumSupportDesc}>Premium members get priority support</Text>
              {['Priority response', 'Dedicated support', 'Faster resolution'].map((f) => (
                <View key={f} style={styles.premiumSupportFeature}>
                  <Feather name="check" size={12} color="#F59E0B" />
                  <Text style={styles.premiumSupportFeatureText}>{f}</Text>
                </View>
              ))}
            </View>
            <Pressable style={styles.explorePremiumBtn} onPress={() => router.push('/(profile)/premium')}>
              <Text style={styles.explorePremiumBtnText}>Explore Premium</Text>
            </Pressable>
          </View>
        </View>

        {/* ── 4-column link sections ── */}
        <View style={styles.twoColumnRow}>
          {/* Wallet & Payments */}
          <View style={[styles.halfCard, { flex: 1 }]}>
          <Text style={[styles.sectionTitle, { marginBottom: 10, fontSize: 12 }]}>Wallet & Payments</Text>
            {['Wallet Balance', 'Add Money Issues', 'Forex & Travel Card', 'Gift Cards', 'Cashback & Coins'].map((item) => (
              <Pressable key={item} onPress={() => Alert.alert(item, `Help with ${item}`)}>
                <Text style={styles.linkItem}>{item}</Text>
              </Pressable>
            ))}
            <Pressable onPress={() => Alert.alert('Wallet & Payments', 'Viewing all...')}>
              <Text style={styles.viewAll}>View All →</Text>
            </Pressable>
          </View>

          {/* Travel Connect Help */}
          <View style={[styles.halfCard, { flex: 1 }]}>
            <Text style={[styles.sectionTitle, { marginBottom: 10, fontSize: 12 }]}>Travel Connect Help</Text>
            {['Group Trip Issues', 'Traveler Verification', 'Expense Split Problems', 'Report a User', 'Community Guidelines'].map((item) => (
              <Pressable key={item} onPress={() => Alert.alert(item, `Help with ${item}`)}>
                <Text style={styles.linkItem}>{item}</Text>
              </Pressable>
            ))}
            <Pressable onPress={() => Alert.alert('Travel Connect Help', 'Viewing all...')}>
              <Text style={styles.viewAll}>View All →</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.twoColumnRow}>
          {/* Safety Center */}
          <View style={[styles.halfCard, { flex: 1 }]}>
            <Text style={[styles.sectionTitle, { marginBottom: 10, fontSize: 12 }]}>Safety Center</Text>
            {['Report User', 'Report Scam', 'Emergency Support', 'Blocked Users', 'Safety Guidelines'].map((item) => (
              <Pressable key={item} onPress={() => Alert.alert(item, `Safety: ${item}`)}>
                <Text style={styles.linkItem}>{item}</Text>
              </Pressable>
            ))}
            <Pressable onPress={() => Alert.alert('Safety Center', 'Viewing all...')}>
              <Text style={styles.viewAll}>View All →</Text>
            </Pressable>
          </View>

          {/* Self Service Tools */}
          <View style={[styles.halfCard, { flex: 1 }]}>
            <Text style={[styles.sectionTitle, { marginBottom: 10, fontSize: 12 }]}>Self Service Tools</Text>
            {selfServiceTools.map((tool) => (
              <Pressable key={tool.label} style={styles.selfServiceRow} onPress={() => Alert.alert(tool.label, `Checking ${tool.label}...`)}>
                <Feather name={tool.icon as any} size={14} color="#1565C0" />
                <Text style={styles.selfServiceLabel}>{tool.label}</Text>
                <Feather name="chevron-right" size={14} color="#CBD5E1" />
              </Pressable>
            ))}
          </View>
        </View>

        {/* ── Community & Guides ── */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>Community & Guides</Text>
          <Text style={styles.communityDesc}>Help from other travelers and explore helpful travel tips</Text>
          <View style={styles.communityGrid}>
            {[
              { icon: 'help-circle', label: 'FAQs', sub: 'Frequently asked questions', color: '#1565C0', bg: '#F8FAFC' },
              { icon: 'map', label: 'Travel Guides', sub: 'Tips & destination guides', color: '#7B1FA2', bg: '#F8FAFC' },
              { icon: 'play-circle', label: 'Video Tutorials', sub: 'Step-by-step videos', color: '#BF360C', bg: '#F8FAFC' },
              { icon: 'file-text', label: 'Gozy Blog', sub: 'Latest updates & news', color: '#1B5E20', bg: '#F8FAFC' },
            ].map((item) => (
              <Pressable key={item.label} style={styles.communityItem} onPress={() => Alert.alert(item.label, item.sub)}>
                <View style={[styles.communityIcon, { backgroundColor: item.bg }]}>
                  <Feather name={item.icon as any} size={20} color={item.color} />
                </View>
                <Text style={styles.communityLabel}>{item.label}</Text>
                <Text style={styles.communitySub}>{item.sub}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* ── Emergency Section ── */}
        <View style={styles.emergencyCard}>
          <View style={styles.emergencyLeft}>
            <View style={styles.emergencyIconCircle}>
              <Text style={{ fontSize: 20 }}>🆘</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.emergencyTitle}>Emergency Help</Text>
              <Text style={styles.emergencyDesc}>Facing an urgent issue during your trip? We're here to help you immediately.</Text>
            </View>
          </View>
          <View style={styles.emergencyServices}>
            {[
              { icon: 'map-pin', label: 'Travel Assistance' },
              { icon: 'activity', label: 'Medical Emergency' },
              { icon: 'users', label: 'Lost During Trip' },
            ].map((s) => (
              <View key={s.label} style={styles.emergencyService}>
                <Feather name={s.icon as any} size={18} color="#EF4444" />
                <Text style={styles.emergencyServiceText}>{s.label}</Text>
              </View>
            ))}
          </View>
          <Pressable style={styles.emergencyBtn} onPress={() => Alert.alert('🚨 Emergency', 'Connecting you to emergency support now...')}>
            <Text style={styles.emergencyBtnText}>Get Immediate Help</Text>
          </Pressable>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

// ─── Styles ─────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#FFFFFF' },

  header: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12,
    backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#F1F5F9',
  },
  headerBack: { padding: 4 },
  headerTitleWrap: { flex: 1, marginLeft: 10 },
  headerTitle: { fontSize: 17, fontWeight: '900', color: '#0F172A' },
  headerBadge: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 1 },
  headerBadgeText: { fontSize: 9, color: '#10B981', fontWeight: '700' },
  premiumHeaderBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#FFF8E1', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 14 },
  premiumHeaderBtnText: { fontSize: 11, fontWeight: '800', color: '#92400E' },

  scrollContent: { paddingBottom: 40 },

  heroSection: {
    marginHorizontal: 16, marginTop: 16, borderRadius: 20, padding: 18,
    backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0',
  },
  heroTitle: { fontSize: 22, fontWeight: '900', color: '#0F172A', marginBottom: 4 },
  heroSubtitle: { fontSize: 12, color: '#64748B', marginBottom: 12, fontWeight: '600' },
  heroSearchBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8FAFC', borderRadius: 12,
    paddingHorizontal: 12, paddingVertical: 10, gap: 8, marginBottom: 12, borderWidth: 1, borderColor: '#F1F5F9'
  },
  heroSearchInput: { flex: 1, fontSize: 12, color: '#1E293B', fontWeight: '600' },
  heroQuickRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  heroQuickBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: '#F8FAFC', paddingHorizontal: 8, paddingVertical: 5, borderRadius: 10,
    borderWidth: 1, borderColor: '#E2E8F0',
  },
  heroQuickBtnText: { color: '#0F172A', fontSize: 9, fontWeight: '700' },

  section: { backgroundColor: '#FFFFFF', borderRadius: 20, marginHorizontal: 16, marginTop: 16, padding: 16, borderWidth: 1, borderColor: '#E2E8F0' },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { fontSize: 14, fontWeight: '900', color: '#0F172A' },
  viewAll: { fontSize: 11, fontWeight: '800', color: '#2563EB' },

  categoryGrid: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  categoryItem: { width: '15%', alignItems: 'center', gap: 6 },
  categoryIconBg: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
  categoryLabel: { fontSize: 9, fontWeight: '700', color: '#475569', textAlign: 'center' },

  popularIssuesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  issueGroupCard: { width: '48%', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 14, padding: 12, gap: 6 },
  issueGroupHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  issueGroupIconBg: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
  issueGroupTitle: { fontSize: 11, fontWeight: '900', color: '#0F172A', flex: 1 },
  issueRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 3 },
  issueRowText: { fontSize: 10, color: '#475569', fontWeight: '600' },

  twoColumnRow: { flexDirection: 'row', gap: 12, marginHorizontal: 16, marginTop: 16 },
  halfCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 14, borderWidth: 1, borderColor: '#E2E8F0' },

  ticketRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: 10, padding: 10, marginBottom: 8, borderWidth: 1, borderColor: '#E2E8F0' },
  ticketLeft: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  ticketId: { fontSize: 9, fontWeight: '900', color: '#2563EB' },
  ticketTitle: { fontSize: 10, fontWeight: '700', color: '#334155', flex: 1 },
  ticketStatusBadge: { borderWidth: 1, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8, alignSelf: 'center' },
  ticketStatusText: { fontSize: 8.5, fontWeight: '800' },
  raiseTicketBtn: { borderWidth: 1.5, borderColor: '#2563EB', paddingVertical: 8, borderRadius: 10, alignItems: 'center', marginTop: 4 },
  raiseTicketText: { fontSize: 11, fontWeight: '800', color: '#2563EB' },

  supportTeamDesc: { fontSize: 10, color: '#64748B', fontWeight: '600', marginBottom: 8 },
  waitBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#DCFCE7', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10, alignSelf: 'flex-start', marginBottom: 12 },
  waitDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#10B981' },
  waitText: { fontSize: 9, fontWeight: '800', color: '#166534' },
  supportActionsRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  supportActionItem: { flex: 1, alignItems: 'center', gap: 4 },
  supportActionIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
  supportActionLabel: { fontSize: 9, fontWeight: '900', color: '#1E293B', textAlign: 'center' },
  supportActionSub: { fontSize: 8, color: '#94A3B8', fontWeight: '600', textAlign: 'center' },

  bookingHelpRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 14 },
  bookingHelpItem: { alignItems: 'center', gap: 6 },
  bookingHelpIcon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
  bookingHelpLabel: { fontSize: 9, fontWeight: '700', color: '#475569', textAlign: 'center' },

  premiumSupportBanner: { borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'flex-start', gap: 10, borderWidth: 1, borderColor: '#FDE68A', backgroundColor: '#FFFBEB' },
  premiumSupportTitle: { fontSize: 12, fontWeight: '900', color: '#92400E', marginBottom: 2 },
  premiumSupportDesc: { fontSize: 10, color: '#B45309', fontWeight: '600', marginBottom: 6 },
  premiumSupportFeature: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 2 },
  premiumSupportFeatureText: { fontSize: 10, color: '#92400E', fontWeight: '600' },
  explorePremiumBtn: { backgroundColor: '#F59E0B', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 10, alignSelf: 'center' },
  explorePremiumBtnText: { fontSize: 10, fontWeight: '900', color: '#FFFFFF' },

  linkItem: { fontSize: 11, color: '#334155', fontWeight: '600', paddingVertical: 5, borderBottomWidth: 0.5, borderBottomColor: '#F1F5F9' },

  selfServiceRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 6, borderBottomWidth: 0.5, borderBottomColor: '#F1F5F9' },
  selfServiceLabel: { flex: 1, fontSize: 10.5, color: '#334155', fontWeight: '700' },

  communityDesc: { fontSize: 11, color: '#64748B', fontWeight: '600', marginBottom: 14 },
  communityGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 14 },
  communityItem: { width: (SW - 80) / 2, borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, padding: 12, gap: 6, backgroundColor: '#FFFFFF' },
  communityIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginBottom: 4, borderWidth: 1, borderColor: '#E2E8F0' },
  communityLabel: { fontSize: 12, fontWeight: '900', color: '#0F172A' },
  communitySub: { fontSize: 9.5, color: '#64748B', fontWeight: '600' },

  emergencyCard: {
    marginHorizontal: 16, marginTop: 16, borderRadius: 20, padding: 18,
    backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FECACA',
  },
  emergencyLeft: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 16 },
  emergencyIconCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FEE2E2', alignItems: 'center', justifyContent: 'center' },
  emergencyTitle: { fontSize: 16, fontWeight: '900', color: '#991B1B', marginBottom: 4 },
  emergencyDesc: { fontSize: 10, color: '#B91C1C', fontWeight: '600', lineHeight: 14 },
  emergencyServices: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 14 },
  emergencyService: { alignItems: 'center', gap: 4 },
  emergencyServiceText: { fontSize: 9, color: '#991B1B', fontWeight: '700', textAlign: 'center' },
  emergencyBtn: { backgroundColor: '#EF4444', paddingVertical: 12, borderRadius: 14, alignItems: 'center' },
  emergencyBtnText: { fontSize: 13, fontWeight: '900', color: '#FFFFFF' },
});
