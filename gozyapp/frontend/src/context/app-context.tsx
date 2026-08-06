import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';
import { io, type Socket } from 'socket.io-client';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { api } from '@/src/lib/api';
import { mockBootstrap } from '@/src/lib/mock-data';
import { configureNotifications, sendLocalNotification } from '@/src/lib/notifications';
import { useInitializeAppData } from '@/src/hooks/useInitializeAppData';
import { SecureStorageService, BiometricService, HapticsService, type HapticType } from '@/src/services/secure-storage';
import { lightColors, darkColors, type ColorPalette } from '@/src/theme/tokens';

import type {
  AppNotification,
  AssistantMessage,
  AuthChannel,
  AuthProvider,
  Booking,
  BootstrapPayload,
  Category,
  Conversation,
  DashboardMetrics,
  EventListing,
  Experience,
  LifestyleSection,
  MatchProfile,
  Product,
  Restaurant,
  Session,
  SwipeDirection,
  TravelBookingConfirmation,
  TravelBookingPayload,
  TravelItem,
  UserProfile,
  WalletTransaction,
  HotelBookingConfirmation,
  HotelBookingPayload,
} from '@/src/types';

type ProfileInput = {
  name: string;
  city: string;
  budget: string;
  interests: string[];
  preferredCategories: Category[];
};

export type ThemeMode = 'light' | 'dark' | 'system';

type AppContextValue = {
  isHydrating: boolean;
  session: Session | null;
  onboarded: boolean;
  otpRequestedFor: string | null;
  otpChannel: AuthChannel | null;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  activeTheme: ColorPalette;
  isBiometricsEnabled: boolean;
  toggleBiometrics: (enabled: boolean) => Promise<boolean>;
  triggerHaptic: (type?: HapticType) => void;
  restoreSession: () => Promise<boolean>;
  feed: Experience[];
  matches: MatchProfile[];
  conversations: Conversation[];
  walletBalance: number;
  transactions: WalletTransaction[];
  bookings: Booking[];
  dashboard: DashboardMetrics;
  notifications: AppNotification[];
  recommendations: string[];
  sections: LifestyleSection[];
  travel: TravelItem[];
  restaurants: Restaurant[];
  products: Product[];
  events: EventListing[];
  assistantMessages: AssistantMessage[];
  requestOtp: (identifier: string, channel: AuthChannel) => Promise<string>;
  verifyOtp: (code: string) => Promise<Session>;
  continueWithProvider: (provider: AuthProvider, mode: 'signin' | 'signup') => Promise<Session>;
  continueAsDemo: () => Promise<Session>;
  completeProfile: (profile: ProfileInput) => Promise<void>;
  handleFeedSwipe: (experienceId: string, direction: SwipeDirection) => Promise<void>;
  likeMatch: (matchId: string) => Promise<void>;
  sendChatMessage: (conversationId: string, text: string) => Promise<void>;
  addMoney: (amount: number) => Promise<void>;
  bookExperience: (experience: Experience) => Promise<void>;
  createTravelBooking: (payload: TravelBookingPayload) => Promise<TravelBookingConfirmation>;
  createHotelBooking: (payload: HotelBookingPayload) => Promise<HotelBookingConfirmation>;
  refreshApp: () => Promise<void>;
  markNotificationRead: (notificationId: string) => Promise<void>;
  markConversationRead: (conversationId: string) => void;
  askAssistant: (prompt: string) => Promise<void>;
  logout: () => void;
  setWalletBalance: (value: number | ((prev: number) => number)) => void;
  isChatbotVisible: boolean;
  setIsChatbotVisible: (visible: boolean) => void;
};

const initialDashboard = mockBootstrap.dashboard;
const OFFLINE_CACHE_KEY = 'gozy_enterprise_offline_cache_v1';
const THEME_MODE_KEY = 'gozy_theme_mode_pref';

const AppContext = createContext<AppContextValue | null>(null);

const makeId = (prefix: string) => `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

function applyBootstrap(
  payload: BootstrapPayload,
  setters: {
    setFeed: (value: Experience[]) => void;
    setMatches: (value: MatchProfile[]) => void;
    setConversations: (value: Conversation[]) => void;
    setWalletBalance: (value: number) => void;
    setTransactions: (value: WalletTransaction[]) => void;
    setBookings: (value: Booking[]) => void;
    setDashboard: (value: DashboardMetrics) => void;
    setNotifications: (value: AppNotification[]) => void;
    setRecommendations: (value: string[]) => void;
    setSections: (value: LifestyleSection[]) => void;
    setTravel: (value: TravelItem[]) => void;
    setRestaurants: (value: Restaurant[]) => void;
    setProducts: (value: Product[]) => void;
    setEvents: (value: EventListing[]) => void;
    setAssistantMessages: (value: AssistantMessage[]) => void;
  },
) {
  startTransition(() => {
    setters.setFeed(payload.feed);
    setters.setMatches(payload.matches);
    setters.setConversations(payload.conversations);
    setters.setWalletBalance(payload.walletBalance);
    setters.setTransactions(payload.transactions);
    setters.setBookings(payload.bookings);
    setters.setDashboard(payload.dashboard);
    setters.setNotifications(payload.notifications);
    setters.setRecommendations(payload.recommendations);
    setters.setSections(payload.sections);
    setters.setTravel(payload.travel);
    setters.setRestaurants(payload.restaurants);
    setters.setProducts(payload.products);
    setters.setEvents(payload.events);
    setters.setAssistantMessages(payload.assistantMessages);
  });
}

export function AppProvider({ children }: PropsWithChildren) {
  const [isHydrating, setIsHydrating] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [onboarded, setOnboarded] = useState(false);
  const [isChatbotVisible, setIsChatbotVisible] = useState(true);
  const [otpRequestedFor, setOtpRequestedFor] = useState<string | null>(null);
  const [otpChannel, setOtpChannel] = useState<AuthChannel | null>(null);
  
  // Theme & Security states
  const [themeMode, setThemeModeState] = useState<ThemeMode>('light');
  const [isBiometricsEnabled, setIsBiometricsEnabled] = useState(false);
  const activeTheme = themeMode === 'dark' ? darkColors : lightColors;

  const [feed, setFeed] = useState<Experience[]>(mockBootstrap.feed);
  const [matches, setMatches] = useState<MatchProfile[]>(mockBootstrap.matches);
  const [conversations, setConversations] = useState<Conversation[]>(mockBootstrap.conversations);
  const [walletBalance, setWalletBalance] = useState(mockBootstrap.walletBalance);
  const [transactions, setTransactions] = useState<WalletTransaction[]>(mockBootstrap.transactions);
  const [bookings, setBookings] = useState<Booking[]>(mockBootstrap.bookings);
  const [dashboard, setDashboard] = useState<DashboardMetrics>(initialDashboard);
  const [notifications, setNotifications] = useState<AppNotification[]>(mockBootstrap.notifications);
  const [recommendations, setRecommendations] = useState<string[]>(mockBootstrap.recommendations);
  const [sections, setSections] = useState<LifestyleSection[]>(mockBootstrap.sections);
  const [travel, setTravel] = useState<TravelItem[]>(mockBootstrap.travel);
  const [restaurants, setRestaurants] = useState<Restaurant[]>(mockBootstrap.restaurants);
  const [products, setProducts] = useState<Product[]>(mockBootstrap.products);
  const [events, setEvents] = useState<EventListing[]>(mockBootstrap.events);
  const [assistantMessages, setAssistantMessages] = useState<AssistantMessage[]>(
    mockBootstrap.assistantMessages,
  );
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    configureNotifications();
    initializeEnterprisePreferences();
  }, []);

  // Initialize chat and reels data
  useInitializeAppData();

  const initializeEnterprisePreferences = async () => {
    try {
      const storedTheme = await AsyncStorage.getItem(THEME_MODE_KEY);
      if (storedTheme === 'dark' || storedTheme === 'light' || storedTheme === 'system') {
        setThemeModeState(storedTheme as ThemeMode);
      }
      const bioEnabled = await SecureStorageService.isBiometricsEnabled();
      setIsBiometricsEnabled(bioEnabled);

      // Attempt restoring offline cached session
      await restoreSession();
    } catch (err) {
      console.warn('Failed initializing preferences:', err);
    }
  };

  const setThemeMode = async (mode: ThemeMode) => {
    HapticsService.trigger('selection');
    setThemeModeState(mode);
    await AsyncStorage.setItem(THEME_MODE_KEY, mode).catch(() => {});
  };

  const toggleBiometrics = async (enabled: boolean): Promise<boolean> => {
    if (enabled) {
      const avail = await BiometricService.isAvailable();
      if (!avail.available) {
        HapticsService.trigger('error');
        return false;
      }
      const authenticated = await BiometricService.authenticate('Verify identity to enable Biometric Fast-Login');
      if (!authenticated) return false;
    }
    await SecureStorageService.setBiometricsEnabled(enabled);
    setIsBiometricsEnabled(enabled);
    HapticsService.trigger('success');
    return true;
  };

  const restoreSession = async (): Promise<boolean> => {
    try {
      const { sessionToken } = await SecureStorageService.getToken();
      if (!sessionToken) return false;

      const cached = await AsyncStorage.getItem(OFFLINE_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.session) {
          setSession(parsed.session);
          setOnboarded(Boolean(parsed.onboarded ?? parsed.session.user.name));
          if (parsed.walletBalance !== undefined) setWalletBalance(parsed.walletBalance);
          if (parsed.bookings) setBookings(parsed.bookings);
          return true;
        }
      }
    } catch (e) {
      console.warn('Session restore error:', e);
    }
    return false;
  };

  const cacheOfflineState = async (nextSession: Session | null, isOnboarded: boolean) => {
    try {
      if (!nextSession) {
        await AsyncStorage.removeItem(OFFLINE_CACHE_KEY);
        return;
      }
      await AsyncStorage.setItem(
        OFFLINE_CACHE_KEY,
        JSON.stringify({
          session: nextSession,
          onboarded: isOnboarded,
          walletBalance,
          bookings,
        }),
      );
      await SecureStorageService.setToken(nextSession.token ?? 'enterprise_jwt_token', 'refresh_token_v1');
    } catch (err) {
      console.warn('Failed saving offline cache:', err);
    }
  };

  useEffect(() => {
    if (!session) {
      socketRef.current?.disconnect();
      socketRef.current = null;
      return;
    }

    const socket = io(api.socketBaseUrl, {
      autoConnect: true,
      transports: ['websocket'],
      timeout: 2500,
    });

    socket.on('connect', () => {
      socket.emit('user:join', { userId: session.user.id });
    });

    socket.on('chat:new', (payload: { conversationId: string; message: string; senderName: string }) => {
      HapticsService.trigger('light');
      setConversations((current) =>
        current.map((conversation) => {
          if (conversation.id !== payload.conversationId) {
            return conversation;
          }

          return {
            ...conversation,
            unreadCount: conversation.unreadCount + 1,
            lastMessage: payload.message,
            messages: [
              ...conversation.messages,
              {
                id: makeId('socket'),
                senderId: conversation.participantId,
                text: payload.message,
                kind: 'text',
                createdAt: new Date().toISOString(),
              },
            ],
          };
        }),
      );

      const notification: AppNotification = {
        id: makeId('notif'),
        title: `${payload.senderName} sent a message`,
        body: payload.message,
        kind: 'chat',
        createdAt: new Date().toISOString(),
        read: false,
      };
      setNotifications((current) => [notification, ...current]);
      sendLocalNotification(notification.title, notification.body);
    });

    socketRef.current = socket;
    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [session]);

  const hydrateApp = async () => {
    setIsHydrating(true);
    try {
      const payload = await api.getBootstrap();
      applyBootstrap(payload, {
        setFeed,
        setMatches,
        setConversations,
        setWalletBalance,
        setTransactions,
        setBookings,
        setDashboard,
        setNotifications,
        setRecommendations,
        setSections,
        setTravel,
        setRestaurants,
        setProducts,
        setEvents,
        setAssistantMessages,
      });
    } catch (e) {
      console.warn('Network hydration fallback - using local offline cache');
    } finally {
      setIsHydrating(false);
    }
  };

  const requestOtp = async (identifier: string, channel: AuthChannel) => {
    HapticsService.trigger('light');
    const response = await api.requestOtp(identifier, channel);
    setOtpRequestedFor(identifier);
    setOtpChannel(channel);
    return response.otpHint;
  };

  const verifyOtp = async (code: string) => {
    if (!otpRequestedFor) {
      HapticsService.trigger('error');
      throw new Error('OTP requested email/phone missing');
    }

    const nextSession = await api.verifyOtp(otpRequestedFor, otpChannel ?? 'email', code);
    HapticsService.trigger('success');
    setSession(nextSession);
    const onboardStatus = Boolean(nextSession.user.name);
    setOnboarded(onboardStatus);
    await cacheOfflineState(nextSession, onboardStatus);
    await hydrateApp();
    return nextSession;
  };

  const continueWithProvider = async (
    provider: AuthProvider,
    mode: 'signin' | 'signup',
  ) => {
    HapticsService.trigger('medium');
    const nextSession = await api.continueWithProvider(provider, mode);
    setSession(nextSession);
    const onboardStatus = Boolean(nextSession.user.name);
    setOnboarded(onboardStatus);
    await cacheOfflineState(nextSession, onboardStatus);
    await hydrateApp();
    return nextSession;
  };

  const continueAsDemo = async () => {
    HapticsService.trigger('success');
    const nextSession = await api.continueAsDemo();
    setSession(nextSession);
    setOnboarded(true);
    await cacheOfflineState(nextSession, true);
    await hydrateApp();
    return nextSession;
  };

  const completeProfile = async (profile: ProfileInput) => {
    if (!session) {
      return;
    }

    const updatedUser = await api.updateProfile(profile as Partial<UserProfile>);
    const newSession = {
      ...session,
      user: {
        ...session.user,
        ...updatedUser,
      },
    };
    setSession(newSession);
    setOnboarded(true);
    await cacheOfflineState(newSession, true);
    HapticsService.trigger('success');
  };

  const handleFeedSwipe = async (experienceId: string, direction: SwipeDirection) => {
    HapticsService.trigger('selection');
    await api.swipeExperience(experienceId, direction);
    const swiped = feed.find((item) => item.id === experienceId);
    if (!swiped) {
      return;
    }

    if (direction === 'right') {
      const notification: AppNotification = {
        id: makeId('notif'),
        title: `Saved ${swiped.title}`,
        body: `${swiped.category} has been added to your Gozy board.`,
        kind: 'recommendation',
        createdAt: new Date().toISOString(),
        read: false,
      };

      setNotifications((current) => [notification, ...current]);
      setDashboard((current) => ({
        ...current,
        savedCount: current.savedCount + 1,
        recentActivity: [`Saved ${swiped.title}`, ...current.recentActivity].slice(0, 3),
      }));
      setRecommendations((current) => [
        `Because you saved ${swiped.title}, Gozy is surfacing more ${swiped.category.toLowerCase()} picks nearby.`,
        ...current,
      ].slice(0, 3));
    }
  };

  const likeMatch = async (matchId: string) => {
    HapticsService.trigger('success');
    await api.likeMatch(matchId);
    const currentMatch = matches.find((match) => match.id === matchId);
    if (!currentMatch) {
      return;
    }

    const notification: AppNotification = {
      id: makeId('notif'),
      title: `You matched with ${currentMatch.name}`,
      body: `Shared interests: ${currentMatch.interests.slice(0, 2).join(', ')}.`,
      kind: 'match',
      createdAt: new Date().toISOString(),
      read: false,
    };

    setNotifications((current) => [notification, ...current]);
    sendLocalNotification(notification.title, notification.body);
  };

  const sendChatMessage = async (conversationId: string, text: string) => {
    if (!session || !text.trim()) {
      return;
    }

    HapticsService.trigger('light');
    const optimisticId = makeId('msg');
    setConversations((current) =>
      current.map((conversation) => {
        if (conversation.id !== conversationId) {
          return conversation;
        }

        return {
          ...conversation,
          lastMessage: text,
          messages: [
            ...conversation.messages,
            {
              id: optimisticId,
              senderId: session.user.id,
              text,
              kind: 'text',
              createdAt: new Date().toISOString(),
              pending: true,
            },
          ],
        };
      }),
    );

    socketRef.current?.emit('chat:send', {
      conversationId,
      senderId: session.user.id,
      text,
    });

    await api.sendMessage(conversationId, text);

    setConversations((current) =>
      current.map((conversation) => {
        if (conversation.id !== conversationId) {
          return conversation;
        }

        return {
          ...conversation,
          messages: conversation.messages.map((message) =>
            message.id === optimisticId ? { ...message, pending: false } : message,
          ),
        };
      }),
    );
  };

  const addMoney = async (amount: number) => {
    HapticsService.trigger('success');
    await api.addMoney(amount);

    const transaction: WalletTransaction = {
      id: makeId('txn'),
      title: 'Added via Mock Enterprise UPI/Card',
      amount,
      createdAt: new Date().toISOString(),
      status: 'completed',
      type: 'credit',
      category: 'wallet',
    };

    setWalletBalance((current) => current + amount);
    setTransactions((current) => [transaction, ...current]);
    setDashboard((current) => ({
      ...current,
      walletBalance: current.walletBalance + amount,
    }));
  };

  const bookExperience = async (experience: Experience) => {
    HapticsService.trigger('success');
    await api.createBooking(experience);

    const booking: Booking = {
      id: makeId('booking'),
      experienceId: experience.id,
      title: experience.title,
      category: experience.category,
      location: experience.location,
      date: 'Friday, 8:00 PM',
      guests: 2,
      total: Math.max(399, Math.round(experience.rating * 400)),
      status: 'upcoming',
    };

    setBookings((current) => [booking, ...current]);

    const notification: AppNotification = {
      id: makeId('notif'),
      title: 'Booking confirmed',
      body: `${experience.title} has been added to your plans.`,
      kind: 'booking',
      createdAt: new Date().toISOString(),
      read: false,
    };

    setNotifications((current) => [notification, ...current]);
    sendLocalNotification(notification.title, notification.body);
  };

  const createTravelBooking = async (payload: TravelBookingPayload) => {
    HapticsService.trigger('success');
    const confirmation = await api.createTravelBooking(payload);
    await hydrateApp();
    sendLocalNotification(
      'Flight booking confirmed',
      `${confirmation.route} is now available in your Gozy bookings.`,
    );
    return confirmation;
  };

  const createHotelBooking = async (payload: HotelBookingPayload) => {
    HapticsService.trigger('success');
    const confirmation = await api.createHotelBooking(payload);
    await hydrateApp();
    sendLocalNotification(
      'Hotel booking confirmed',
      `${confirmation.hotelName} is now available in your Gozy bookings.`,
    );
    return confirmation;
  };

  const markNotificationRead = async (notificationId: string) => {
    HapticsService.trigger('selection');
    await api.markNotificationRead(notificationId);
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === notificationId ? { ...notification, read: true } : notification,
      ),
    );
  };

  const markConversationRead = (conversationId: string) => {
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === conversationId ? { ...conversation, unreadCount: 0 } : conversation,
      ),
    );
  };

  const askAssistant = async (prompt: string) => {
    HapticsService.trigger('light');
    const userMessage: AssistantMessage = {
      id: makeId('assistant-user'),
      role: 'user',
      text: prompt,
      createdAt: new Date().toISOString(),
    };

    setAssistantMessages((current) => [...current, userMessage]);

    const response = await api.askAssistant(prompt);

    const assistantMessage: AssistantMessage = {
      id: makeId('assistant-reply'),
      role: 'assistant',
      text: response.reply,
      chips: response.chips,
      createdAt: new Date().toISOString(),
    };

    setAssistantMessages((current) => [...current, assistantMessage]);
    HapticsService.trigger('selection');
  };

  const logout = () => {
    HapticsService.trigger('warning');
    setSession(null);
    setOnboarded(false);
    setOtpRequestedFor(null);
    setOtpChannel(null);
    SecureStorageService.clearTokens();
    AsyncStorage.removeItem(OFFLINE_CACHE_KEY).catch(() => {});
    applyBootstrap(mockBootstrap, {
      setFeed,
      setMatches,
      setConversations,
      setWalletBalance,
      setTransactions,
      setBookings,
      setDashboard,
      setNotifications,
      setRecommendations,
      setSections,
      setTravel,
      setRestaurants,
      setProducts,
      setEvents,
      setAssistantMessages,
    });
  };

  const refreshApp = async () => {
    HapticsService.trigger('selection');
    await hydrateApp();
  };

  const value: AppContextValue = {
    isHydrating,
    session,
    onboarded,
    otpRequestedFor,
    otpChannel,
    themeMode,
    setThemeMode,
    activeTheme,
    isBiometricsEnabled,
    toggleBiometrics,
    triggerHaptic: HapticsService.trigger,
    restoreSession,
    feed,
    matches,
    conversations,
    walletBalance,
    setWalletBalance,
    transactions,
    bookings,
    dashboard,
    notifications,
    recommendations,
    sections,
    travel,
    restaurants,
    products,
    events,
    assistantMessages,
    requestOtp,
    verifyOtp,
    continueWithProvider,
    continueAsDemo,
    completeProfile,
    handleFeedSwipe,
    likeMatch,
    sendChatMessage,
    addMoney,
    bookExperience,
    createTravelBooking,
    createHotelBooking,
    refreshApp,
    markNotificationRead,
    markConversationRead,
    askAssistant,
    logout,
    isChatbotVisible,
    setIsChatbotVisible,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used inside AppProvider');
  }

  return context;
}
