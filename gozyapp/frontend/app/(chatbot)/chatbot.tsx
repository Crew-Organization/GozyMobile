import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  TextInput,
  ScrollView,
  Dimensions,
  Modal,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/src/context/app-context';
import { colors, radius, spacing, typography, shadow } from '@/src/theme/tokens';
import { ScreenShell } from '@/src/components/screen-shell';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface ChatBotMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  type?: 'text' | 'travel' | 'food' | 'shopping' | 'movies' | 'wallet' | 'life';
  data?: any;
  createdAt: string;
}

export default function ChatbotScreen() {
  const insets = useSafeAreaInsets();
  const { walletBalance, setWalletBalance } = useApp();
  const { initialPrompt } = useLocalSearchParams<{ initialPrompt?: string }>();
  const scrollViewRef = useRef<ScrollView>(null);
  
  // Chat State
  const [messages, setMessages] = useState<ChatBotMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [typingMessage, setTypingMessage] = useState('Assistant is typing...');
  
  // Action Modals State
  const [activeActionModal, setActiveActionModal] = useState<'success' | 'voice' | 'scan' | 'nearby' | null>(null);
  const [modalTitle, setModalTitle] = useState('');
  const [modalMessage, setModalMessage] = useState('');
  const [modalSubmessage, setModalSubmessage] = useState('');
  const [deductedAmount, setDeductedAmount] = useState(0);

  // Sub-feature simulation states
  const [voiceWaveforms, setVoiceWaveforms] = useState<number[]>([15, 25, 40, 10, 30, 20, 45, 12, 28, 35]);
  const [scanStatus, setScanStatus] = useState<'scanning' | 'success'>('scanning');
  const [nearbyDeals, setNearbyDeals] = useState([
    { id: 'n1', title: 'Paradise Biryani', distance: '0.8 km', deal: 'Flat 15% OFF' },
    { id: 'n2', title: 'Croma Tech Store', distance: '1.2 km', deal: 'Free Boat Earbud Case' },
    { id: 'n3', title: 'PVR IMAX', distance: '2.5 km', deal: 'Upto ₹100 Cashback on UPI' },
  ]);

  // Wallet add money input
  const [addMoneyValue, setAddMoneyValue] = useState('');

  // Auto scroll to bottom
  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages, isTyping]);

  // Handle initial prompt from router params on mount
  useEffect(() => {
    if (initialPrompt) {
      const timer = setTimeout(() => {
        handleSendPrompt(initialPrompt);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [initialPrompt]);

  // Voice wave animation simulator
  useEffect(() => {
    let interval: any;
    if (activeActionModal === 'voice') {
      interval = setInterval(() => {
        setVoiceWaveforms(
          Array.from({ length: 12 }, () => Math.floor(Math.random() * 45) + 5)
        );
      }, 120);
    }
    return () => clearInterval(interval);
  }, [activeActionModal]);

  // Voice speech simulation trigger
  const triggerVoiceInput = () => {
    setActiveActionModal('voice');
    setTimeout(() => {
      setActiveActionModal(null);
      // Simulate input voice prompt
      const mockPrompts = [
        'Plan a Goa trip under ₹25,000',
        'Find me wireless earbuds under ₹3000',
        'Order me the best biryani nearby',
      ];
      const selected = mockPrompts[Math.floor(Math.random() * mockPrompts.length)];
      handleSendPrompt(selected);
    }, 3200);
  };

  // QR Scan simulation trigger
  const triggerScanInput = () => {
    setScanStatus('scanning');
    setActiveActionModal('scan');
    setTimeout(() => {
      setScanStatus('success');
      setTimeout(() => {
        setActiveActionModal(null);
        handleSendPrompt('Check ticket details from boarding pass');
      }, 1000);
    }, 2500);
  };

  // Process query mapping
  const handleSendPrompt = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatBotMessage = {
      id: `m-user-${Date.now()}`,
      role: 'user',
      text: text.trim(),
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);
    setTypingMessage('Analyzing your request...');

    setTimeout(() => {
      setTypingMessage('Searching best options...');
    }, 800);

    setTimeout(() => {
      setTypingMessage('Fetching details...');
    }, 1800);

    setTimeout(() => {
      const lower = text.toLowerCase();
      let assistantMsg: ChatBotMessage = {
        id: `m-assistant-${Date.now()}`,
        role: 'assistant',
        text: '',
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      if (lower.includes('goa') || lower.includes('trip') || lower.includes('travel')) {
        assistantMsg.type = 'travel';
        assistantMsg.text = 'I have structured a complete budget package for 4 people to Goa. Here is the best action-enabled deal matching your profile:';
        assistantMsg.data = {
          title: 'Epic Goa Getaway 🌴',
          duration: '5 Nights / 6 Days',
          flight: {
            route: 'BLR → GOI',
            detail: 'IndiGo 6E 421 • Direct flight',
            price: '₹3,450 / person',
          },
          hotel: {
            name: 'Taj Holiday Village Resort',
            details: 'Candolim, Goa • Luxury Stays',
            price: '₹8,500 / night',
          },
          totalPrice: 23400,
        };
      } else if (lower.includes('biryani') || lower.includes('food') || lower.includes('pizza') || lower.includes('order')) {
        assistantMsg.type = 'food';
        assistantMsg.text = 'Here are the top-rated dining venues with lightning-fast delivery nearby. Tap [Order Now] to trigger a direct Gozy Food order:';
        assistantMsg.data = {
          dish: 'Hyderabadi Butter Biryani Combo',
          restaurants: [
            { name: 'Paradise Biryani', rating: '4.4 ★', price: '₹349', eta: '25 mins' },
            { name: 'Mehfil Restaurant', rating: '4.2 ★', price: '₹299', eta: '32 mins' },
            { name: 'Bawarchi Grill', rating: '4.3 ★', price: '₹380', eta: '20 mins' },
          ],
          totalPrice: 349,
        };
      } else if (lower.includes('earbuds') || lower.includes('shopping') || lower.includes('buds')) {
        assistantMsg.type = 'shopping';
        assistantMsg.text = 'I found top-rated wireless noise-cancelling earbuds under ₹3,000 in Gozy Shopping. Here is the direct comparison:';
        assistantMsg.data = {
          title: 'Wireless Earbuds deals',
          products: [
            { name: 'boAt Airdopes 131', price: '₹1,299', discount: '60% OFF', rating: '4.2 ★' },
            { name: 'Noise Buds VS104', price: '₹1,599', discount: '55% OFF', rating: '4.3 ★' },
            { name: 'Realme Buds Air 3 Neo', price: '₹1,999', discount: '40% OFF', rating: '4.4 ★' },
          ],
        };
      } else if (lower.includes('movie') || lower.includes('ticket') || lower.includes('coolie') || lower.includes('theater')) {
        assistantMsg.type = 'movies';
        assistantMsg.text = 'PVR INOX has these blockbuster screenings starting soon. Select tickets directly from the list:';
        assistantMsg.data = {
          theater: 'PVR Forum Mall, IMAX',
          movies: [
            { name: 'Coolie (Action/Drama)', rating: '4.8 ★', price: '₹450', times: ['3:00 PM', '7:00 PM', '10:15 PM'] },
            { name: 'War 2 (Spy Thriller)', rating: '4.9 ★', price: '₹550', times: ['4:30 PM', '8:15 PM', '11:00 PM'] },
            { name: 'Housefull 5 (Comedy)', rating: '4.1 ★', price: '₹350', times: ['1:15 PM', '6:00 PM', '9:30 PM'] },
          ],
          ticketPrice: 450,
        };
      } else if (lower.includes('wallet') || lower.includes('balance') || lower.includes('money') || lower.includes('finance')) {
        assistantMsg.type = 'wallet';
        assistantMsg.text = 'Your current Gozy Wallet is connected. You can monitor or top up your balance instantly:';
        assistantMsg.data = {
          balance: walletBalance,
          lastTransaction: 'Refund from Cab Booking #828 • +₹250',
        };
      } else if (lower.includes('weather') || lower.includes('life') || lower.includes('schedule') || lower.includes('boarding')) {
        assistantMsg.type = 'life';
        assistantMsg.text = 'Parsed details from your Gozy itinerary. Here is your upcoming event status:';
        assistantMsg.data = {
          event: 'Boarding Pass Verified ✈️',
          detail: 'Air India AI-502 • Seat 14A',
          time: 'Gate Closes in 1h 45m',
          weather: 'Goa: 29°C Sunny ☀️',
        };
      } else {
        assistantMsg.type = 'text';
        assistantMsg.text = `Hi! I can help you complete actions inside Gozy. Try typing:
• "Plan a Goa trip under ₹25k"
• "Order biryani nearby"
• "Wireless earbuds under 3000"
• "What movies are playing"
• "Check wallet balance"`;
      }

      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
      setTypingMessage('Assistant is typing...');
    }, 2800);
  };

  // Action: Book / Buy items from chat card
  const handlePerformAction = (type: string, cost: number, title: string) => {
    if (walletBalance < cost) {
      Alert.alert(
        'Insufficient Balance',
        `This action costs ₹${cost.toLocaleString('en-IN')}, but your Gozy Wallet has only ₹${walletBalance.toLocaleString('en-IN')}. Please top up first.`,
        [
          { text: 'Add ₹500', onPress: () => handleAddMoney(500) },
          { text: 'Add ₹5,000', onPress: () => handleAddMoney(5000) },
          { text: 'Cancel', style: 'cancel' }
        ]
      );
      return;
    }

    // Deduct balance
    const newBal = walletBalance - cost;
    setWalletBalance(newBal);
    setDeductedAmount(cost);

    // Show custom success screen modal
    if (type === 'travel') {
      setModalTitle('Booking Confirmed! ✈️');
      setModalMessage(`Your Goa getaway trip has been successfully reserved!`);
      setModalSubmessage(`flights & hotels checked in via Gozy Travel.`);
    } else if (type === 'food') {
      setModalTitle('Order Placed! 🍔');
      setModalMessage(`Your Hyderabadi Butter Biryani Combo is being prepared!`);
      setModalSubmessage(`Delivering to your location in approx. 25 minutes.`);
    } else if (type === 'movies') {
      setModalTitle('Tickets Booked! 🎟️');
      setModalMessage(`We have reserved 2 tickets at PVR Forum Mall, IMAX!`);
      setModalSubmessage(`Scan the PVR barcode at gate entry.`);
    }

    setActiveActionModal('success');
  };

  const handleAddMoney = (amt: number) => {
    setWalletBalance(walletBalance + amt);
    Alert.alert('Success', `₹${amt} added to your Gozy Wallet. New Balance: ₹${(walletBalance + amt).toLocaleString('en-IN')}`);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 16) + 12 }]}>
        <View style={styles.headerLeft}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
          </Pressable>
          <View style={styles.avatarContainer}>
            <Image
              source={require('@/assets/images/tara-avatar.png')}
              style={styles.avatar}
            />
            <View style={styles.activeDot} />
          </View>
          <View>
            <Text style={styles.headerTitle}>AI Assistant</Text>
            <Text style={styles.headerStatus}>online assistant</Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <Pressable 
            onPress={() => handleSendPrompt('Check my wallet balance')} 
            style={styles.walletDisplay}
          >
            <MaterialCommunityIcons name="wallet" size={18} color="#0EA5E9" />
            <Text style={styles.walletText}>₹{walletBalance.toLocaleString('en-IN')}</Text>
          </Pressable>
        </View>
      </View>

      {messages.length === 0 ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.welcomeScroll}
        >
          {/* Welcome Info */}
          <Text style={styles.welcomeTitle}>Hi, I'm your AI Assistant 👋</Text>
          <Text style={styles.welcomeSubtitle}>
            Your AI assistant for{'\n'}
            <Text style={styles.welcomeHighlight}>Travel • Food • Shopping • Movies • Finance • Life</Text>
          </Text>

          {/* Large Hero Card */}
          <LinearGradient
            colors={['#FFFFFF', '#FFFFFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
            <Text style={styles.heroTitle}>AI Assistant</Text>
            <Text style={styles.heroSubtitle}>What can I help with today?</Text>
            
            <Pressable 
              style={styles.heroSearch}
              onPress={() => handleSendPrompt('Plan a Goa trip for 4 people under ₹25,000')}
            >
              <MaterialCommunityIcons name="magnify" size={20} color="#64748B" />
              <Text style={styles.heroSearchText}>Try "Plan a Goa trip..."</Text>
            </Pressable>

            {/* Quick Actions Shortcuts */}
            <View style={styles.shortcutGrid}>
              <Pressable onPress={triggerVoiceInput} style={styles.shortcutBtn}>
                <View style={[styles.shortcutIconWrap, { backgroundColor: '#3b82f6' }]}>
                  <MaterialCommunityIcons name="microphone" size={22} color="#FFFFFF" />
                </View>
                <Text style={styles.shortcutText}>Voice</Text>
              </Pressable>

              <Pressable onPress={() => handleSendPrompt('')} style={styles.shortcutBtn}>
                <View style={[styles.shortcutIconWrap, { backgroundColor: '#10b981' }]}>
                  <MaterialCommunityIcons name="keyboard-outline" size={22} color="#FFFFFF" />
                </View>
                <Text style={styles.shortcutText}>Chat</Text>
              </Pressable>

              <Pressable onPress={triggerScanInput} style={styles.shortcutBtn}>
                <View style={[styles.shortcutIconWrap, { backgroundColor: '#8b5cf6' }]}>
                  <MaterialCommunityIcons name="qrcode-scan" size={22} color="#FFFFFF" />
                </View>
                <Text style={styles.shortcutText}>Scan</Text>
              </Pressable>

              <Pressable onPress={() => setActiveActionModal('nearby')} style={styles.shortcutBtn}>
                <View style={[styles.shortcutIconWrap, { backgroundColor: '#f59e0b' }]}>
                  <MaterialCommunityIcons name="map-marker-radius-outline" size={22} color="#FFFFFF" />
                </View>
                <Text style={styles.shortcutText}>Nearby</Text>
              </Pressable>
            </View>
          </LinearGradient>

          {/* Quick suggestions */}
          <Text style={styles.sectionHeader}>Try asking</Text>
          <View style={styles.suggestionsList}>
            {[
              { text: 'Plan a Goa trip under ₹25,000', icon: 'airplane' },
              { text: 'Order the best biryani nearby', icon: 'silverware-fork-knife' },
              { text: 'Wireless earbuds under ₹3000', icon: 'headphones' },
              { text: 'What movies are running nearby?', icon: 'movie-open-outline' },
              { text: 'Check my wallet balance', icon: 'wallet-outline' },
            ].map((s, idx) => (
              <Pressable
                key={idx}
                onPress={() => handleSendPrompt(s.text)}
                style={styles.suggestionCard}
              >
                <View style={styles.suggestionIcon}>
                  <MaterialCommunityIcons name={s.icon as any} size={20} color="#0284C7" />
                </View>
                <Text style={styles.suggestionText}>{s.text}</Text>
                <MaterialCommunityIcons name="chevron-right" size={18} color="#94A3B8" />
              </Pressable>
            ))}
          </View>
        </ScrollView>
      ) : (
        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.messagesScroll}
        >
          {messages.map((message) => {
            const isUser = message.role === 'user';
            return (
              <View
                key={message.id}
                style={[
                  styles.msgRow,
                  isUser ? styles.msgRowUser : styles.msgRowAssistant,
                ]}
              >
                {!isUser && (
                  <View style={styles.msgAvatarContainer}>
                    <Image
                      source={require('@/assets/images/tara-avatar.png')}
                      style={styles.msgAvatar}
                    />
                  </View>
                )}
                
                <View style={{ flex: 1, alignItems: isUser ? 'flex-end' : 'flex-start' }}>
                  <View
                    style={[
                      styles.msgBubble,
                      isUser ? styles.msgBubbleUser : styles.msgBubbleAssistant,
                    ]}
                  >
                    <Text style={[styles.msgText, isUser ? styles.msgTextUser : styles.msgTextAssistant]}>
                      {message.text}
                    </Text>

                    {/* RENDER TRAVEL ACTIONS */}
                    {message.type === 'travel' && message.data && (
                      <View style={styles.actionCard}>
                        <LinearGradient
                          colors={['#0F172A', '#1E293B']}
                          style={styles.actionCardHeader}
                        >
                          <Text style={styles.actionCardTitle}>{message.data.title}</Text>
                          <Text style={styles.actionCardSub}>{message.data.duration}</Text>
                        </LinearGradient>
                        <View style={styles.actionCardBody}>
                          <View style={styles.actionCardItem}>
                            <MaterialCommunityIcons name="airplane" size={16} color="#3B82F6" />
                            <View style={styles.actionCardItemDetails}>
                              <Text style={styles.actionItemMain}>{message.data.flight.route}</Text>
                              <Text style={styles.actionItemSub}>{message.data.flight.detail} • {message.data.flight.price}</Text>
                            </View>
                          </View>
                          <View style={styles.actionCardItem}>
                            <MaterialCommunityIcons name="office-building" size={16} color="#10B981" />
                            <View style={styles.actionCardItemDetails}>
                              <Text style={styles.actionItemMain}>{message.data.hotel.name}</Text>
                              <Text style={styles.actionItemSub}>{message.data.hotel.details} • {message.data.hotel.price}</Text>
                            </View>
                          </View>
                          <View style={styles.actionCardDivider} />
                          <View style={styles.actionCardTotalRow}>
                            <Text style={styles.totalLabel}>Estimated Cost:</Text>
                            <Text style={styles.totalVal}>₹{message.data.totalPrice.toLocaleString('en-IN')}</Text>
                          </View>
                          <Pressable
                            onPress={() => handlePerformAction('travel', message.data.totalPrice, message.data.title)}
                            style={({ pressed }) => [styles.actionButton, pressed && styles.actionButtonPressed]}
                          >
                            <Text style={styles.actionButtonText}>Book Now</Text>
                          </Pressable>
                        </View>
                      </View>
                    )}

                    {/* RENDER FOOD ORDER */}
                    {message.type === 'food' && message.data && (
                      <View style={styles.actionCard}>
                        <View style={[styles.actionCardHeader, { backgroundColor: '#F97316' }]}>
                          <Text style={styles.actionCardTitle}>{message.data.dish}</Text>
                          <Text style={styles.actionCardSub}>Top Local Options</Text>
                        </View>
                        <View style={styles.actionCardBody}>
                          {message.data.restaurants.map((r: any, idx: number) => (
                            <View key={idx} style={[styles.actionCardItem, { marginBottom: 12 }]}>
                              <MaterialCommunityIcons name="silverware-fork-knife" size={16} color="#F97316" />
                              <View style={styles.actionCardItemDetails}>
                                <Text style={styles.actionItemMain}>{r.name} • {r.rating}</Text>
                                <Text style={styles.actionItemSub}>{r.price} • Delivery in {r.eta}</Text>
                              </View>
                              <Pressable
                                onPress={() => handlePerformAction('food', message.data.totalPrice, r.name)}
                                style={styles.smallActionBtn}
                              >
                                <Text style={styles.smallActionBtnText}>Order</Text>
                              </Pressable>
                            </View>
                          ))}
                        </View>
                      </View>
                    )}

                    {/* RENDER SHOPPING COMPARISON */}
                    {message.type === 'shopping' && message.data && (
                      <View style={styles.actionCard}>
                        <View style={[styles.actionCardHeader, { backgroundColor: '#A855F7' }]}>
                          <Text style={styles.actionCardTitle}>{message.data.title}</Text>
                        </View>
                        <View style={styles.actionCardBody}>
                          {message.data.products.map((p: any, idx: number) => (
                            <View key={idx} style={styles.comparisonRow}>
                              <View style={{ flex: 2 }}>
                                <Text style={styles.comparisonProduct}>{p.name}</Text>
                                <Text style={styles.comparisonSub}>{p.discount} • {p.rating}</Text>
                              </View>
                              <View style={{ flex: 1, alignItems: 'flex-end' }}>
                                <Text style={styles.comparisonPrice}>{p.price}</Text>
                                <Pressable
                                  onPress={() => router.push('/shopping')}
                                  style={styles.compareBtnLink}
                                >
                                  <Text style={styles.compareBtnLinkText}>Buy</Text>
                                </Pressable>
                              </View>
                            </View>
                          ))}
                          <Pressable
                            onPress={() => router.push('/shopping')}
                            style={[styles.actionButton, { backgroundColor: '#A855F7', marginTop: 12 }]}
                          >
                            <Text style={styles.actionButtonText}>Compare Products →</Text>
                          </Pressable>
                        </View>
                      </View>
                    )}

                    {/* RENDER MOVIE TICKETS */}
                    {message.type === 'movies' && message.data && (
                      <View style={styles.actionCard}>
                        <View style={[styles.actionCardHeader, { backgroundColor: '#E11D48' }]}>
                          <Text style={styles.actionCardTitle}>{message.data.theater}</Text>
                          <Text style={styles.actionCardSub}>IMAX Experience</Text>
                        </View>
                        <View style={styles.actionCardBody}>
                          {message.data.movies.map((m: any, idx: number) => (
                            <View key={idx} style={[styles.movieRow, idx < message.data.movies.length - 1 && styles.borderBottom]}>
                              <Text style={styles.movieName}>{m.name}</Text>
                              <Text style={styles.movieRating}>{m.rating}</Text>
                              <View style={styles.timeRow}>
                                {m.times.map((t: string, tIdx: number) => (
                                  <Pressable
                                    key={tIdx}
                                    onPress={() => handlePerformAction('movies', message.data.ticketPrice, `${m.name} (${t})`)}
                                    style={styles.timeChip}
                                  >
                                    <Text style={styles.timeChipText}>{t}</Text>
                                  </Pressable>
                                ))}
                              </View>
                            </View>
                          ))}
                        </View>
                      </View>
                    )}

                    {/* RENDER WALLET DISPLAY */}
                    {message.type === 'wallet' && message.data && (
                      <View style={styles.actionCard}>
                        <LinearGradient
                          colors={['#0EA5E9', '#0284C7']}
                          style={styles.actionCardHeader}
                        >
                          <Text style={styles.actionCardTitle}>Gozy Wallet</Text>
                          <Text style={styles.actionCardSub}>Connected Account</Text>
                        </LinearGradient>
                        <View style={styles.actionCardBody}>
                          <View style={styles.walletBalanceContainer}>
                            <Text style={styles.walletBalanceLabel}>Available Balance</Text>
                            <Text style={styles.walletBalanceVal}>₹{walletBalance.toLocaleString('en-IN')}</Text>
                          </View>
                          
                          <View style={styles.walletInputRow}>
                            <TextInput
                              keyboardType="numeric"
                              placeholder="Amount to add (e.g. 500)"
                              placeholderTextColor="#94A3B8"
                              style={styles.walletInput}
                              value={addMoneyValue}
                              onChangeText={setAddMoneyValue}
                            />
                            <Pressable
                              onPress={() => {
                                const val = parseFloat(addMoneyValue);
                                if (!isNaN(val) && val > 0) {
                                  handleAddMoney(val);
                                  setAddMoneyValue('');
                                }
                              }}
                              style={styles.walletAddBtn}
                            >
                              <Text style={styles.walletAddBtnText}>Add</Text>
                            </Pressable>
                          </View>

                          <View style={styles.actionCardDivider} />
                          <Text style={styles.walletHistoryTitle}>Recent Activity</Text>
                          <Text style={styles.walletHistoryText}>{message.data.lastTransaction}</Text>
                        </View>
                      </View>
                    )}

                    {/* RENDER LIFE/WEATHER CARD */}
                    {message.type === 'life' && message.data && (
                      <View style={styles.actionCard}>
                        <View style={[styles.actionCardHeader, { backgroundColor: '#10B981' }]}>
                          <Text style={styles.actionCardTitle}>{message.data.event}</Text>
                        </View>
                        <View style={styles.actionCardBody}>
                          <Text style={styles.lifeMainText}>{message.data.detail}</Text>
                          <Text style={styles.lifeSubText}>{message.data.time}</Text>
                          <View style={styles.actionCardDivider} />
                          <View style={styles.weatherRow}>
                            <MaterialCommunityIcons name="weather-sunny" size={24} color="#F59E0B" />
                            <Text style={styles.weatherText}>{message.data.weather}</Text>
                          </View>
                        </View>
                      </View>
                    )}
                  </View>

                  <Text style={styles.msgTime}>{message.createdAt}</Text>
                </View>
              </View>
            );
          })}

          {isTyping && (
            <View style={[styles.msgRow, styles.msgRowAssistant]}>
              <View style={styles.msgAvatarContainer}>
                <Image
                  source={require('@/assets/images/tara-avatar.png')}
                  style={styles.msgAvatar}
                />
              </View>
              <View style={styles.typingBubble}>
                <ActivityIndicator size="small" color="#0EA5E9" />
                <Text style={styles.typingText}>{typingMessage}</Text>
              </View>
            </View>
          )}
        </ScrollView>
      )}

      {/* FOOTER INPUT */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) + 12 }]}>
        <View style={styles.footerRow}>
          <Pressable onPress={triggerVoiceInput} style={styles.footerIconBtn}>
            <MaterialCommunityIcons name="microphone" size={24} color="#0284C7" />
          </Pressable>

          <TextInput
            placeholder="Search Anything or Ask Assistant..."
            placeholderTextColor="#98A2B3"
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={() => handleSendPrompt(inputText)}
            style={styles.textInput}
          />

          <Pressable onPress={triggerScanInput} style={styles.footerIconBtn}>
            <MaterialCommunityIcons name="qrcode-scan" size={22} color="#64748B" />
          </Pressable>

          <Pressable
            onPress={() => handleSendPrompt(inputText)}
            style={[
              styles.sendBtn,
              { backgroundColor: inputText.trim() ? '#0284C7' : '#E2E8F0' },
            ]}
            disabled={!inputText.trim()}
          >
            <MaterialCommunityIcons
              name="send"
              size={20}
              color={inputText.trim() ? '#FFFFFF' : '#94A3B8'}
            />
          </Pressable>
        </View>
      </View>

      {/* ALL ACTION / SIMULATOR MODALS */}
      <Modal
        visible={activeActionModal !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setActiveActionModal(null)}
      >
        <View style={styles.modalOverlay}>
          {activeActionModal === 'success' && (
            <View style={styles.successModalCard}>
              <View style={styles.successIconWrapper}>
                <MaterialCommunityIcons name="check-circle" size={64} color="#10B981" />
              </View>
              <Text style={styles.successTitle}>{modalTitle}</Text>
              <Text style={styles.successMessage}>{modalMessage}</Text>
              <Text style={styles.successSub}>{modalSubmessage}</Text>
              
              <View style={styles.deductBox}>
                <Text style={styles.deductLabel}>Deducted from Gozy Wallet:</Text>
                <Text style={styles.deductVal}>-₹{deductedAmount.toLocaleString('en-IN')}</Text>
              </View>

              <Pressable
                onPress={() => setActiveActionModal(null)}
                style={styles.closeModalBtn}
              >
                <Text style={styles.closeModalBtnText}>Done</Text>
              </Pressable>
            </View>
          )}

          {activeActionModal === 'voice' && (
            <View style={styles.voiceModalCard}>
              <Text style={styles.voiceTitle}>Listening...</Text>
              <Text style={styles.voiceSub}>Ask anything in Gozy</Text>
              
              <View style={styles.waveformContainer}>
                {voiceWaveforms.map((w, idx) => (
                  <View
                    key={idx}
                    style={[
                      styles.waveformBar,
                      { height: w, backgroundColor: '#3b82f6' },
                    ]}
                  />
                ))}
              </View>
              
              <Pressable
                onPress={() => setActiveActionModal(null)}
                style={[styles.closeModalBtn, { backgroundColor: '#EF4444' }]}
              >
                <Text style={styles.closeModalBtnText}>Cancel</Text>
              </Pressable>
            </View>
          )}

          {activeActionModal === 'scan' && (
            <View style={styles.scanModalCard}>
              <Text style={styles.scanTitle}>Boarding Pass Scanner</Text>
              <View style={styles.cameraBoxMock}>
                {scanStatus === 'scanning' ? (
                  <>
                    <View style={styles.laserLine} />
                    <MaterialCommunityIcons name="qrcode" size={72} color="#94A3B8" />
                    <Text style={styles.cameraText}>Align boarding pass ticket...</Text>
                  </>
                ) : (
                  <>
                    <MaterialCommunityIcons name="check-circle" size={72} color="#10B981" />
                    <Text style={[styles.cameraText, { color: '#10B981', fontWeight: '800' }]}>Ticket Scanned Successfully!</Text>
                  </>
                )}
              </View>
              <Pressable
                onPress={() => setActiveActionModal(null)}
                style={[styles.closeModalBtn, { backgroundColor: '#64748B' }]}
              >
                <Text style={styles.closeModalBtnText}>Close</Text>
              </Pressable>
            </View>
          )}

          {activeActionModal === 'nearby' && (
            <View style={styles.nearbyModalCard}>
              <View style={styles.nearbyHeader}>
                <MaterialCommunityIcons name="map-marker" size={24} color="#F59E0B" />
                <Text style={styles.nearbyTitle}>Nearby Deals</Text>
              </View>
              <Text style={styles.nearbySub}>Exclusive partner highlights near you:</Text>

              {nearbyDeals.map((deal) => (
                <Pressable
                  key={deal.id}
                  onPress={() => {
                    setActiveActionModal(null);
                    handleSendPrompt(`Show me ${deal.title} details`);
                  }}
                  style={styles.nearbyItem}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={styles.nearbyItemTitle}>{deal.title}</Text>
                    <Text style={styles.nearbyItemDist}>{deal.distance}</Text>
                  </View>
                  <View style={styles.nearbyItemBadge}>
                    <Text style={styles.nearbyItemBadgeText}>{deal.deal}</Text>
                  </View>
                </Pressable>
              ))}

              <Pressable
                onPress={() => setActiveActionModal(null)}
                style={styles.closeModalBtn}
              >
                <Text style={styles.closeModalBtnText}>Close</Text>
              </Pressable>
            </View>
          )}
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E7ECF2',
    ...shadow.sm,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    padding: 4,
    marginRight: 8,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EEF2F7',
  },
  activeDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
  },
  headerStatus: {
    fontSize: 11,
    color: '#10B981',
    fontWeight: '600',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  walletDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    borderWidth: 1,
    borderColor: '#BAE6FD',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },
  walletText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0369A1',
  },
  welcomeScroll: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 100,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#172B4D',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#667085',
    lineHeight: 20,
    marginBottom: 24,
  },
  welcomeHighlight: {
    fontWeight: '700',
    color: '#405B84',
  },
  heroCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 28,
    ...shadow.md,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1E293B',
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 16,
  },
  heroSearch: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 20,
  },
  heroSearchText: {
    color: '#64748B',
    fontSize: 13,
    marginLeft: 8,
  },
  shortcutGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  shortcutBtn: {
    alignItems: 'center',
    flex: 1,
  },
  shortcutIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    ...shadow.sm,
  },
  shortcutText: {
    color: '#475569',
    fontSize: 11,
    fontWeight: '700',
  },
  sectionHeader: {
    fontSize: 15,
    fontWeight: '800',
    color: '#172B4D',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  suggestionsList: {
    gap: 12,
  },
  suggestionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E7ECF2',
    ...shadow.sm,
  },
  suggestionIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  suggestionText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: '#172B4D',
  },
  messagesScroll: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100,
  },
  msgRow: {
    flexDirection: 'row',
    marginBottom: 16,
    width: '100%',
  },
  msgRowUser: {
    justifyContent: 'flex-end',
  },
  msgRowAssistant: {
    justifyContent: 'flex-start',
  },
  msgAvatarContainer: {
    marginRight: 8,
    alignSelf: 'flex-end',
  },
  msgAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#EEF2F7',
  },
  msgBubble: {
    maxWidth: screenWidth * 0.76,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    ...shadow.sm,
  },
  msgBubbleUser: {
    backgroundColor: '#172B4D',
    borderBottomRightRadius: 4,
  },
  msgBubbleAssistant: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7ECF2',
    borderBottomLeftRadius: 4,
  },
  msgText: {
    fontSize: 14,
    lineHeight: 20,
  },
  msgTextUser: {
    color: '#FFFFFF',
  },
  msgTextAssistant: {
    color: '#111827',
  },
  msgTime: {
    fontSize: 10,
    color: '#98A2B3',
    marginTop: 4,
    marginHorizontal: 4,
  },
  typingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7ECF2',
    borderRadius: 20,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
    ...shadow.sm,
  },
  typingText: {
    fontSize: 13,
    color: '#667085',
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E7ECF2',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  footerIconBtn: {
    padding: 8,
  },
  textInput: {
    flex: 1,
    height: 44,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 22,
    paddingHorizontal: 16,
    fontSize: 13,
    color: '#111827',
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // DYNAMIC ACTION CARDS
  actionCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginTop: 12,
    overflow: 'hidden',
  },
  actionCardHeader: {
    padding: 12,
  },
  actionCardTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  actionCardSub: {
    fontSize: 11,
    color: '#CBD5E1',
    marginTop: 2,
  },
  actionCardBody: {
    padding: 12,
  },
  actionCardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionCardItemDetails: {
    marginLeft: 8,
    flex: 1,
  },
  actionItemMain: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
  },
  actionItemSub: {
    fontSize: 10,
    color: '#64748B',
  },
  actionCardDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 10,
  },
  actionCardTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  totalLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  totalVal: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
  },
  actionButton: {
    backgroundColor: '#1E3A8A',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonPressed: {
    opacity: 0.8,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  smallActionBtn: {
    backgroundColor: '#F97316',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  smallActionBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  
  // TECH / SHOPPING
  comparisonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingVertical: 8,
  },
  comparisonProduct: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
  },
  comparisonSub: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
  },
  comparisonPrice: {
    fontSize: 12,
    fontWeight: '800',
    color: '#A855F7',
  },
  compareBtnLink: {
    marginTop: 2,
  },
  compareBtnLinkText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#3B82F6',
  },

  // MOVIES
  movieRow: {
    paddingVertical: 8,
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  movieName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
  },
  movieRating: {
    fontSize: 10,
    color: '#E11D48',
    fontWeight: '700',
    marginTop: 2,
  },
  timeRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 6,
  },
  timeChip: {
    backgroundColor: '#FFE4E6',
    borderWidth: 1,
    borderColor: '#FDA4AF',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  timeChipText: {
    fontSize: 10,
    color: '#E11D48',
    fontWeight: '800',
  },

  // WALLET
  walletBalanceContainer: {
    alignItems: 'center',
    marginVertical: 6,
  },
  walletBalanceLabel: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
  },
  walletBalanceVal: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0284C7',
  },
  walletInputRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  walletInput: {
    flex: 1,
    height: 36,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 12,
    color: '#0F172A',
  },
  walletAddBtn: {
    backgroundColor: '#0EA5E9',
    borderRadius: 8,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  walletAddBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  walletHistoryTitle: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  walletHistoryText: {
    fontSize: 11,
    color: '#0F172A',
  },

  // LIFE
  lifeMainText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  lifeSubText: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  weatherRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  weatherText: {
    fontSize: 12,
    color: '#0F172A',
    fontWeight: '600',
  },

  // MODALS
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  successModalCard: {
    width: screenWidth * 0.85,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    ...shadow.lg,
  },
  successIconWrapper: {
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0F172A',
    textAlign: 'center',
  },
  successMessage: {
    fontSize: 13,
    color: '#475569',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 18,
  },
  successSub: {
    fontSize: 11,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 4,
  },
  deductBox: {
    width: '100%',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 12,
    marginTop: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  deductLabel: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
  },
  deductVal: {
    fontSize: 16,
    fontWeight: '900',
    color: '#EF4444',
    marginTop: 4,
  },
  closeModalBtn: {
    backgroundColor: '#1E3A8A',
    borderRadius: 12,
    width: '100%',
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  closeModalBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  // VOICE MODAL
  voiceModalCard: {
    width: screenWidth * 0.85,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    ...shadow.lg,
  },
  voiceTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#1E3A8A',
  },
  voiceSub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  waveformContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 80,
    gap: 4,
    marginVertical: 20,
    width: '100%',
  },
  waveformBar: {
    width: 6,
    borderRadius: 3,
  },

  // SCAN MODAL
  scanModalCard: {
    width: screenWidth * 0.85,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    ...shadow.lg,
  },
  scanTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 16,
  },
  cameraBoxMock: {
    width: '100%',
    height: 200,
    backgroundColor: '#F1F5F9',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  laserLine: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#EF4444',
  },
  cameraText: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 12,
  },

  // NEARBY MODAL
  nearbyModalCard: {
    width: screenWidth * 0.85,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    ...shadow.lg,
  },
  nearbyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  nearbyTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0F172A',
  },
  nearbySub: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 16,
  },
  nearbyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  nearbyItemTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  nearbyItemDist: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
  },
  nearbyItemBadge: {
    backgroundColor: '#FEF3C7',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  nearbyItemBadgeText: {
    fontSize: 10,
    color: '#D97706',
    fontWeight: '800',
  },
});
