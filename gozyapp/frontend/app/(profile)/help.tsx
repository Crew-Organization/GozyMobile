import React, { useState } from 'react';
import {
  StyleSheet, Text, View, ScrollView, Pressable, TextInput,
  Alert, Dimensions, Modal,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';

const { width: SW } = Dimensions.get('window');

// â”€â”€â”€ Data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const quickSupportCategories = [
  { icon: 'airplane', label: 'Flights', color: '#1565C0', bg: '#E3F2FD' },
  { icon: 'office-building', label: 'Hotels', color: '#7B1FA2', bg: '#F3E5F5' },
  { icon: 'train', label: 'Trains', color: '#1B5E20', bg: '#E8F5E9' },
  { icon: 'food-fork-drink', label: 'Food', color: '#BF360C', bg: '#FBE9E7' },
  { icon: 'shopping', label: 'Shopping', color: '#4A148C', bg: '#EDE7F6' },
  { icon: 'movie-open', label: 'Movies', color: '#B71C1C', bg: '#FFEBEE' },
];

const popularIssues = [
  {
    category: 'Travel Issues', icon: 'airplane', color: '#1565C0', bg: '#E3F2FD',
    items: ['Refund Status', 'Flight Cancellation', 'Seat Selection', 'Web Check-in'],
  },
  {
    category: 'Food Issues', icon: 'food-fork-drink', color: '#BF360C', bg: '#FBE9E7',
    items: ['Late Delivery', 'Wrong Order', 'Refund Related', 'Restaurant Issue'],
  },
  {
    category: 'Shopping Issues', icon: 'shopping', color: '#4A148C', bg: '#EDE7F6',
    items: ['Return Item', 'Exchange Product', 'Track Order', 'Payment Issue'],
  },
  {
    category: 'Movies Issues', icon: 'movie-open', color: '#B71C1C', bg: '#FFEBEE',
    items: ['Ticket Cancellation', 'Refund Status', 'Seat Change', 'Payment Failed'],
  },
];

const supportTickets = [
  { id: '#GOZY1234', title: 'Refund Request – Flight', status: 'In Progress', statusColor: '#F59E0B', bg: '#FFFBEB', icon: 'clock-outline' },
  { id: '#GOZY2345', title: 'Food Complaint – Wrong Order', status: 'Resolved', statusColor: '#10B981', bg: '#F0FDF4', icon: 'check-circle-outline' },
];

const bookingHelpItems = [
  { icon: 'airplane-takeoff', label: 'My Trips', color: '#1565C0', bg: '#E3F2FD' },
  { icon: 'bag-checked', label: 'My Orders', color: '#7B1FA2', bg: '#F3E5F5' },
  { icon: 'cash-refund', label: 'Refunds', color: '#BF360C', bg: '#FBE9E7' },
  { icon: 'file-document-outline', label: 'Invoices', color: '#1B5E20', bg: '#E8F5E9' },
  { icon: 'wallet-travel', label: 'Travel Credits', color: '#E65100', bg: '#FFF3E0' },
];

const selfServiceTools = [
  { icon: 'train', label: 'PNR Status' },
  { icon: 'airplane', label: 'Flight Status' },
  { icon: 'train-car', label: 'Train Running Status' },
  { icon: 'check-circle-outline', label: 'Web Check-in' },
  { icon: 'passport', label: 'Visa Status' },
  { icon: 'currency-usd', label: 'Forex Rates' },
];

const taraQuickOptions = [
  { icon: 'airplane', label: 'Flight Issue', color: '#1565C0' },
  { icon: 'food-fork-drink', label: 'Food Order', color: '#BF360C' },
  { icon: 'shopping', label: 'Shopping', color: '#4A148C' },
  { icon: 'wallet-outline', label: 'Wallet', color: '#1B5E20' },
  { icon: 'movie-open', label: 'Movies', color: '#B71C1C' },
  { icon: 'account-group', label: 'Travel Connect', color: '#E65100' },
];

// â”€â”€â”€ Component â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export default function HelpCenterScreen() {
  const insets = useSafeAreaInsets();
  const [searchText, setSearchText] = useState('');
  const [showTaraModal, setShowTaraModal] = useState(false);

  const handleQuickAction = (action: string) => {
    Alert.alert(action, `${action} support is being connected...`);
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* â”€â”€ Header â”€â”€ */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.headerBack}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#1E293B" />
        </Pressable>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Help Center</Text>
          <View style={styles.headerBadge}>
            <MaterialCommunityIcons name="shield-check" size={11} color="#10B981" />
            <Text style={styles.headerBadgeText}>We're here to help you 24x7</Text>
          </View>
        </View>
        <Pressable onPress={() => router.push('/(profile)/premium')} style={styles.premiumHeaderBtn}>
          <MaterialCommunityIcons name="crown" size={14} color="#F59E0B" />
          <Text style={styles.premiumHeaderBtnText}>Premium</Text>
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* â”€â”€ Hero Banner â”€â”€ */}
        <LinearGradient colors={['#0D47A1', '#1976D2', '#42A5F5']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.heroBanner}>
          <View style={styles.heroLeft}>
            <Text style={styles.heroTitle}>Need Help?</Text>
            <Text style={styles.heroSubtitle}>Hi 👋 How can we help you today?</Text>

            {/* Search */}
            <View style={styles.heroSearchBar}>
              <MaterialCommunityIcons name="magnify" size={18} color="#64748B" />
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
                { icon: 'cash-refund', label: 'Track Refund', color: '#93C5FD' },
                { icon: 'calendar-remove', label: 'Cancel Booking', color: '#FCA5A5' },
                { icon: 'alert-circle-outline', label: 'Report Problem', color: '#FCD34D' },
                { icon: 'robot', label: 'Talk To Tara', color: '#6EE7B7' },
              ].map((q) => (
                <Pressable key={q.label} style={styles.heroQuickBtn} onPress={() => handleQuickAction(q.label)}>
                  <MaterialCommunityIcons name={q.icon as any} size={14} color={q.color} />
                  <Text style={styles.heroQuickBtnText}>{q.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Right side AI indicator */}
          <View style={styles.heroRight}>
            <View style={styles.heroBotBubble}>
              <MaterialCommunityIcons name="robot" size={32} color="#60A5FA" />
              <View style={styles.heroBotDot} />
            </View>
            <Text style={styles.heroBotText}>How can I{'\n'}assist you{'\n'}today?</Text>
            <Text style={styles.heroBotBrand}>GOZY</Text>
          </View>
        </LinearGradient>

        {/* â”€â”€ Quick Support â”€â”€ */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Quick Support</Text>
            <Pressable onPress={() => Alert.alert('All Categories', 'Viewing all support categories...')}><Text style={styles.viewAll}>View All →</Text></Pressable>
          </View>
          <View style={styles.categoryGrid}>
            {quickSupportCategories.map((cat) => (
              <Pressable key={cat.label} style={styles.categoryItem} onPress={() => Alert.alert(cat.label, `${cat.label} support center`)}>
                <View style={[styles.categoryIconBg, { backgroundColor: cat.bg }]}>
                  <MaterialCommunityIcons name={cat.icon as any} size={22} color={cat.color} />
                </View>
                <Text style={styles.categoryLabel}>{cat.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* â”€â”€ Tara AI Support â”€â”€ */}
        <View style={[styles.taraCard]}>
          <LinearGradient colors={['#0D47A1', '#1565C0']} style={styles.taraGradient}>
            <View style={styles.taraTopRow}>
              <View style={styles.taraAvatarWrap}>
                <MaterialCommunityIcons name="robot" size={36} color="#60A5FA" />
                <View style={styles.taraOnlineDot} />
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.taraNameRow}>
                  <Text style={styles.taraName}>Tara AI Support</Text>
                  <View style={styles.taraVerifiedBadge}>
                    <MaterialCommunityIcons name="check-decagram" size={12} color="#60A5FA" />
                  </View>
                </View>
                <Text style={styles.taraDesc}>Ask Tara anything related to travel, food, shopping, wallet & more</Text>
              </View>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 12 }} contentContainerStyle={{ gap: 8 }}>
              {['"Where is my refund?"', '"My train ticket is not confirmed"', '"How do I cancel my booking?"'].map((q) => (
                <Pressable key={q} style={styles.taraSuggestionChip} onPress={() => Alert.alert('Tara AI', q)}>
                  <Text style={styles.taraSuggestionText}>{q}</Text>
                </Pressable>
              ))}
            </ScrollView>

            <View style={styles.taraButtonsRow}>
              <Pressable style={styles.taraChatBtn} onPress={() => router.push('/(chatbot)/chatbot')}>
                <MaterialCommunityIcons name="chat" size={14} color="#1565C0" />
                <Text style={styles.taraChatBtnText}>Chat Now</Text>
              </Pressable>
              <Pressable style={styles.taraSpeakBtn} onPress={() => Alert.alert('Voice Support', 'Connecting to voice support...')}>
                <MaterialCommunityIcons name="microphone" size={14} color="#93C5FD" />
                <Text style={styles.taraSpeakBtnText}>Speak Now</Text>
              </Pressable>
            </View>
          </LinearGradient>
        </View>

        {/* â”€â”€ Popular Issues â”€â”€ */}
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
                    <MaterialCommunityIcons name={group.icon as any} size={16} color={group.color} />
                  </View>
                  <Text style={styles.issueGroupTitle}>{group.category}</Text>
                </View>
                {group.items.map((item) => (
                  <Pressable key={item} style={styles.issueRow} onPress={() => Alert.alert(item, `Help with: ${item}`)}>
                    <Text style={styles.issueRowText}>{item}</Text>
                    <MaterialCommunityIcons name="chevron-right" size={14} color="#94A3B8" />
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
                <MaterialCommunityIcons name={ticket.icon as any} size={16} color={ticket.statusColor} />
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
              { icon: 'chat', label: 'Live Chat', sub: 'Chat with agent', color: '#1565C0', bg: '#E3F2FD' },
              { icon: 'phone', label: 'Call Support', sub: 'Talk to us', color: '#10B981', bg: '#F0FDF4' },
              { icon: 'email-outline', label: 'Email', sub: 'Drop us a mail', color: '#7B1FA2', bg: '#F3E5F5' },
            ].map((a) => (
              <Pressable key={a.label} style={styles.supportActionItem} onPress={() => Alert.alert(a.label, a.sub)}>
                <View style={[styles.supportActionIcon, { backgroundColor: a.bg }]}>
                  <MaterialCommunityIcons name={a.icon as any} size={18} color={a.color} />
                </View>
                <Text style={styles.supportActionLabel}>{a.label}</Text>
                <Text style={styles.supportActionSub}>{a.sub}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={styles.whatsappBtn} onPress={() => Alert.alert('WhatsApp', 'Opening WhatsApp support...')}>
            <MaterialCommunityIcons name="whatsapp" size={16} color="#10B981" />
            <Text style={styles.whatsappBtnText}>WhatsApp Support</Text>
          </Pressable>
        </View>

        {/* â”€â”€ Help with Bookings â”€â”€ */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Help with your bookings</Text>
          </View>
          <View style={styles.bookingHelpRow}>
            {bookingHelpItems.map((item) => (
              <Pressable key={item.label} style={styles.bookingHelpItem} onPress={() => Alert.alert(item.label, `View ${item.label}`)}>
                <View style={[styles.bookingHelpIcon, { backgroundColor: item.bg }]}>
                  <MaterialCommunityIcons name={item.icon as any} size={20} color={item.color} />
                </View>
                <Text style={styles.bookingHelpLabel}>{item.label}</Text>
              </Pressable>
            ))}
          </View>
          {/* Premium Support Banner */}
          <LinearGradient colors={['#FFF8E1', '#FFFDE7']} style={styles.premiumSupportBanner}>
            <MaterialCommunityIcons name="crown" size={20} color="#F59E0B" />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.premiumSupportTitle}>Gozy Premium Support</Text>
              <Text style={styles.premiumSupportDesc}>Premium members get priority support</Text>
              {['Priority response', 'Dedicated support', 'Faster resolution'].map((f) => (
                <View key={f} style={styles.premiumSupportFeature}>
                  <MaterialCommunityIcons name="check" size={12} color="#F59E0B" />
                  <Text style={styles.premiumSupportFeatureText}>{f}</Text>
                </View>
              ))}
            </View>
            <Pressable style={styles.explorePremiumBtn} onPress={() => router.push('/(profile)/premium')}>
              <Text style={styles.explorePremiumBtnText}>Explore Premium</Text>
            </Pressable>
          </LinearGradient>
        </View>

        {/* â”€â”€ 4-column link sections â”€â”€ */}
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
                <MaterialCommunityIcons name={tool.icon as any} size={14} color="#1565C0" />
                <Text style={styles.selfServiceLabel}>{tool.label}</Text>
                <MaterialCommunityIcons name="chevron-right" size={14} color="#CBD5E1" />
              </Pressable>
            ))}
          </View>
        </View>

        {/* â”€â”€ Community & Guides â”€â”€ */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>Community & Guides</Text>
          <Text style={styles.communityDesc}>Help from other travelers and explore helpful travel tips</Text>
          <View style={styles.communityGrid}>
            {[
              { icon: 'frequently-asked-questions', label: 'FAQs', sub: 'Frequently asked questions', color: '#1565C0', bg: '#E3F2FD' },
              { icon: 'map-marker-path', label: 'Travel Guides', sub: 'Tips & destination guides', color: '#7B1FA2', bg: '#F3E5F5' },
              { icon: 'play-circle-outline', label: 'Video Tutorials', sub: 'Step-by-step videos', color: '#BF360C', bg: '#FBE9E7' },
              { icon: 'post-outline', label: 'Gozy Blog', sub: 'Latest updates & news', color: '#1B5E20', bg: '#E8F5E9' },
            ].map((item) => (
              <Pressable key={item.label} style={styles.communityItem} onPress={() => Alert.alert(item.label, item.sub)}>
                <View style={[styles.communityIcon, { backgroundColor: item.bg }]}>
                  <MaterialCommunityIcons name={item.icon as any} size={20} color={item.color} />
                </View>
                <Text style={styles.communityLabel}>{item.label}</Text>
                <Text style={styles.communitySub}>{item.sub}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={styles.communityBtn} onPress={() => Alert.alert('Community', 'Join the Gozy travel community!')}>
            <MaterialCommunityIcons name="account-group" size={16} color="#1565C0" />
            <Text style={styles.communityBtnText}>Go to Community</Text>
          </Pressable>
        </View>

        {/* â”€â”€ Emergency Section â”€â”€ */}
        <LinearGradient colors={['#7F1D1D', '#B91C1C', '#EF4444']} style={styles.emergencyCard}>
          <View style={styles.emergencyLeft}>
            <View style={styles.emergencyIconCircle}>
              <Text style={{ fontSize: 20 }}>🆘</Text>
            </View>
            <View>
              <Text style={styles.emergencyTitle}>Emergency Help</Text>
              <Text style={styles.emergencyDesc}>Facing an urgent issue during your trip? We're here to help you immediately.</Text>
            </View>
          </View>
          <View style={styles.emergencyServices}>
            {[
              { icon: 'map-marker-alert', label: 'Travel Assistance' },
              { icon: 'hospital-box-outline', label: 'Medical Emergency' },
              { icon: 'account-search', label: 'Lost During Trip' },
            ].map((s) => (
              <View key={s.label} style={styles.emergencyService}>
                <MaterialCommunityIcons name={s.icon as any} size={18} color="rgba(255,255,255,0.85)" />
                <Text style={styles.emergencyServiceText}>{s.label}</Text>
              </View>
            ))}
          </View>
          <Pressable style={styles.emergencyBtn} onPress={() => Alert.alert('🚨 Emergency', 'Connecting you to emergency support now...')}>
            <Text style={styles.emergencyBtnText}>Get Immediate Help</Text>
          </Pressable>
        </LinearGradient>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* â”€â”€ Floating Tara Button â”€â”€ */}
      <Pressable style={styles.floatingTara} onPress={() => setShowTaraModal(true)}>
        <LinearGradient colors={['#1565C0', '#1976D2']} style={styles.floatingTaraGradient}>
          <MaterialCommunityIcons name="robot" size={22} color="#93C5FD" />
          <Text style={styles.floatingTaraText}>Ask Tara</Text>
        </LinearGradient>
      </Pressable>

      {/* â”€â”€ Tara Modal â”€â”€ */}
      <Modal visible={showTaraModal} transparent animationType="slide" onRequestClose={() => setShowTaraModal(false)}>
        <Pressable style={styles.taraModalOverlay} onPress={() => setShowTaraModal(false)}>
          <View style={styles.taraModalCard} onStartShouldSetResponder={() => true}>
            <LinearGradient colors={['#0D47A1', '#1565C0']} style={styles.taraModalHeader}>
              <MaterialCommunityIcons name="robot" size={28} color="#93C5FD" />
              <View>
                <Text style={styles.taraModalTitle}>Hi 👋</Text>
                <Text style={styles.taraModalSub}>What can I help you with?</Text>
              </View>
              <Pressable onPress={() => setShowTaraModal(false)} style={{ marginLeft: 'auto' }}>
                <MaterialCommunityIcons name="close" size={22} color="rgba(255,255,255,0.8)" />
              </Pressable>
            </LinearGradient>
            <View style={styles.taraModalBody}>
              {taraQuickOptions.map((opt) => (
                <Pressable key={opt.label} style={styles.taraModalOption} onPress={() => { setShowTaraModal(false); router.push('/(chatbot)/chatbot'); }}>
                  <MaterialCommunityIcons name={opt.icon as any} size={20} color={opt.color} />
                  <Text style={styles.taraModalOptionText}>{opt.label}</Text>
                  <MaterialCommunityIcons name="chevron-right" size={18} color="#CBD5E1" style={{ marginLeft: 'auto' }} />
                </Pressable>
              ))}
              <Pressable style={styles.taraFullChatBtn} onPress={() => { setShowTaraModal(false); router.push('/(chatbot)/chatbot'); }}>
                <Text style={styles.taraFullChatBtnText}>Open Full Chat →</Text>
              </Pressable>
            </View>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

// â”€â”€â”€ Styles â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F8FAFC' },

  header: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12,
    backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#F1F5F9',
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 3,
  },
  headerBack: { padding: 4 },
  headerTitleWrap: { flex: 1, marginLeft: 10 },
  headerTitle: { fontSize: 17, fontWeight: '900', color: '#0F172A' },
  headerBadge: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 1 },
  headerBadgeText: { fontSize: 9, color: '#10B981', fontWeight: '700' },
  premiumHeaderBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#FFF8E1', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 14 },
  premiumHeaderBtnText: { fontSize: 11, fontWeight: '800', color: '#92400E' },

  scrollContent: { paddingBottom: 40 },

  heroBanner: {
    marginHorizontal: 16, marginTop: 16, borderRadius: 20, padding: 18,
    flexDirection: 'row', gap: 12,
    shadowColor: '#1565C0', shadowOpacity: 0.25, shadowRadius: 12, elevation: 6,
  },
  heroLeft: { flex: 1.4 },
  heroTitle: { fontSize: 22, fontWeight: '900', color: '#FFFFFF', marginBottom: 4 },
  heroSubtitle: { fontSize: 12, color: 'rgba(255,255,255,0.8)', marginBottom: 12, fontWeight: '600' },
  heroSearchBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 12,
    paddingHorizontal: 12, paddingVertical: 10, gap: 8, marginBottom: 12,
  },
  heroSearchInput: { flex: 1, fontSize: 12, color: '#1E293B', fontWeight: '600' },
  heroQuickRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  heroQuickBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 8, paddingVertical: 5, borderRadius: 10,
  },
  heroQuickBtnText: { color: '#FFFFFF', fontSize: 9, fontWeight: '700' },
  heroRight: { flex: 0.8, alignItems: 'center', justifyContent: 'center', gap: 6 },
  heroBotBubble: {
    width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center', position: 'relative',
  },
  heroBotDot: {
    position: 'absolute', top: 4, right: 4, width: 10, height: 10, borderRadius: 5,
    backgroundColor: '#10B981', borderWidth: 2, borderColor: '#FFFFFF',
  },
  heroBotText: { fontSize: 9.5, color: 'rgba(255,255,255,0.9)', textAlign: 'center', fontWeight: '700', lineHeight: 14 },
  heroBotBrand: { fontSize: 8, color: 'rgba(255,255,255,0.6)', fontWeight: '900', letterSpacing: 1 },

  section: { backgroundColor: '#FFFFFF', borderRadius: 20, marginHorizontal: 16, marginTop: 16, padding: 16, borderWidth: 1, borderColor: '#F1F5F9', shadowColor: '#000', shadowOpacity: 0.03, elevation: 1 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { fontSize: 14, fontWeight: '900', color: '#0F172A' },
  viewAll: { fontSize: 11, fontWeight: '800', color: '#1565C0' },

  categoryGrid: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  categoryItem: { width: '15%', alignItems: 'center', gap: 6 },
  categoryIconBg: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  categoryLabel: { fontSize: 9, fontWeight: '700', color: '#475569', textAlign: 'center' },

  taraCard: { marginHorizontal: 16, marginTop: 16, borderRadius: 20, overflow: 'hidden', shadowColor: '#1565C0', shadowOpacity: 0.2, shadowRadius: 8, elevation: 4 },
  taraGradient: { padding: 16 },
  taraTopRow: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  taraAvatarWrap: { position: 'relative' },
  taraOnlineDot: { position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderRadius: 5, backgroundColor: '#10B981', borderWidth: 2, borderColor: '#FFFFFF' },
  taraNameRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 2 },
  taraName: { fontSize: 13, fontWeight: '900', color: '#FFFFFF' },
  taraVerifiedBadge: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 8, padding: 2 },
  taraDesc: { fontSize: 10, color: 'rgba(255,255,255,0.8)', fontWeight: '600', lineHeight: 14 },
  taraSuggestionChip: { backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  taraSuggestionText: { fontSize: 9.5, color: '#93C5FD', fontWeight: '700' },
  taraButtonsRow: { flexDirection: 'row', gap: 12, marginTop: 14 },
  taraChatBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, backgroundColor: '#FFFFFF', paddingVertical: 10, borderRadius: 12 },
  taraChatBtnText: { fontSize: 11, fontWeight: '900', color: '#1565C0' },
  taraSpeakBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, backgroundColor: 'rgba(255,255,255,0.15)', paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' },
  taraSpeakBtnText: { fontSize: 11, fontWeight: '800', color: '#FFFFFF' },

  popularIssuesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  issueGroupCard: { width: '48%', borderWidth: 1, borderColor: '#F1F5F9', borderRadius: 14, padding: 12, gap: 6 },
  issueGroupHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  issueGroupIconBg: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  issueGroupTitle: { fontSize: 11, fontWeight: '900', color: '#0F172A', flex: 1 },
  issueRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 3 },
  issueRowText: { fontSize: 10, color: '#475569', fontWeight: '600' },

  twoColumnRow: { flexDirection: 'row', gap: 12, marginHorizontal: 16, marginTop: 16 },
  halfCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 14, borderWidth: 1, borderColor: '#F1F5F9', shadowColor: '#000', shadowOpacity: 0.03, elevation: 1 },

  ticketRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: 10, padding: 10, marginBottom: 8 },
  ticketLeft: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  ticketId: { fontSize: 9, fontWeight: '900', color: '#1565C0' },
  ticketTitle: { fontSize: 10, fontWeight: '700', color: '#334155', flex: 1 },
  ticketStatusBadge: { borderWidth: 1, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8, alignSelf: 'center' },
  ticketStatusText: { fontSize: 8.5, fontWeight: '800' },
  raiseTicketBtn: { borderWidth: 1.5, borderColor: '#1565C0', paddingVertical: 8, borderRadius: 10, alignItems: 'center', marginTop: 4 },
  raiseTicketText: { fontSize: 11, fontWeight: '800', color: '#1565C0' },

  supportTeamDesc: { fontSize: 10, color: '#64748B', fontWeight: '600', marginBottom: 8 },
  waitBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#DCFCE7', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10, alignSelf: 'flex-start', marginBottom: 12 },
  waitDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#10B981' },
  waitText: { fontSize: 9, fontWeight: '800', color: '#166534' },
  supportActionsRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  supportActionItem: { flex: 1, alignItems: 'center', gap: 4 },
  supportActionIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  supportActionLabel: { fontSize: 9, fontWeight: '900', color: '#1E293B', textAlign: 'center' },
  supportActionSub: { fontSize: 8, color: '#94A3B8', fontWeight: '600', textAlign: 'center' },
  whatsappBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1.5, borderColor: '#10B981', paddingVertical: 8, borderRadius: 10, justifyContent: 'center' },
  whatsappBtnText: { fontSize: 11, fontWeight: '800', color: '#10B981' },

  bookingHelpRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 14 },
  bookingHelpItem: { alignItems: 'center', gap: 6 },
  bookingHelpIcon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  bookingHelpLabel: { fontSize: 9, fontWeight: '700', color: '#475569', textAlign: 'center' },

  premiumSupportBanner: { borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'flex-start', gap: 10, borderWidth: 1, borderColor: '#FDE68A' },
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
  communityItem: { width: (SW - 80) / 2, borderWidth: 1, borderColor: '#F1F5F9', borderRadius: 12, padding: 12, gap: 6 },
  communityIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  communityLabel: { fontSize: 12, fontWeight: '900', color: '#0F172A' },
  communitySub: { fontSize: 9.5, color: '#64748B', fontWeight: '600' },
  communityBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, borderWidth: 1.5, borderColor: '#1565C0', paddingVertical: 10, borderRadius: 12 },
  communityBtnText: { fontSize: 12, fontWeight: '800', color: '#1565C0' },

  emergencyCard: {
    marginHorizontal: 16, marginTop: 16, borderRadius: 20, padding: 18,
    shadowColor: '#EF4444', shadowOpacity: 0.3, shadowRadius: 10, elevation: 5,
  },
  emergencyLeft: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 16 },
  emergencyIconCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  emergencyTitle: { fontSize: 16, fontWeight: '900', color: '#FFFFFF', marginBottom: 4 },
  emergencyDesc: { fontSize: 10, color: 'rgba(255,255,255,0.85)', fontWeight: '600', lineHeight: 14 },
  emergencyServices: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 14 },
  emergencyService: { alignItems: 'center', gap: 4 },
  emergencyServiceText: { fontSize: 9, color: 'rgba(255,255,255,0.85)', fontWeight: '700', textAlign: 'center' },
  emergencyBtn: { backgroundColor: '#FFFFFF', paddingVertical: 12, borderRadius: 14, alignItems: 'center' },
  emergencyBtnText: { fontSize: 13, fontWeight: '900', color: '#B91C1C' },

  floatingTara: {
    position: 'absolute', bottom: 24, right: 20,
    borderRadius: 28, overflow: 'hidden',
    shadowColor: '#1565C0', shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
  },
  floatingTaraGradient: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 16, paddingVertical: 12 },
  floatingTaraText: { fontSize: 12, fontWeight: '900', color: '#FFFFFF' },

  taraModalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  taraModalCard: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, overflow: 'hidden' },
  taraModalHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 20 },
  taraModalTitle: { fontSize: 18, fontWeight: '900', color: '#FFFFFF' },
  taraModalSub: { fontSize: 12, color: 'rgba(255,255,255,0.8)', fontWeight: '600' },
  taraModalBody: { padding: 20, gap: 4 },
  taraModalOption: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, borderBottomWidth: 0.5, borderBottomColor: '#F1F5F9' },
  taraModalOptionText: { fontSize: 13, fontWeight: '700', color: '#1E293B', flex: 1 },
  taraFullChatBtn: { backgroundColor: '#1565C0', paddingVertical: 14, borderRadius: 14, alignItems: 'center', marginTop: 12 },
  taraFullChatBtnText: { fontSize: 14, fontWeight: '900', color: '#FFFFFF' },
});

