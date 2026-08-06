import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, usePathname, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useState } from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppProvider, useApp } from '@/src/context/app-context';
import { HapticsService } from '@/src/services/secure-storage';
import { colors, touchTargets } from '@/src/theme/tokens';

function FloatingTara() {
  const pathname = usePathname();
  const [showTaraMenu, setShowTaraMenu] = useState(false);
  const { isChatbotVisible } = useApp();

  // Hide on chatbot page, auth pages, or if hidden via scroll
  const hiddenPaths = ['/chatbot', '/welcome', '/login', '/profile-setup', '/search'];
  if (!pathname || hiddenPaths.some((p) => pathname.includes(p)) || !isChatbotVisible) {
    return null;
  }

  const handleToggleMenu = () => {
    HapticsService.trigger('selection');
    setShowTaraMenu(!showTaraMenu);
  };

  const handleNavigate = (prompt: string) => {
    HapticsService.trigger('success');
    setShowTaraMenu(false);
    router.push({ pathname: '/(chatbot)/chatbot', params: { initialPrompt: prompt } } as any);
  };

  return (
    <>
      {/* Dismiss backdrop when popup menu is open */}
      {showTaraMenu && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dismiss Tara AI menu backdrop"
          style={[StyleSheet.absoluteFillObject, { zIndex: 998 }]}
          onPress={() => {
            HapticsService.trigger('light');
            setShowTaraMenu(false);
          }}
        />
      )}

      {/* Floating Tara AI chatbot button with quick-action popover */}
      {showTaraMenu && (
        <View style={styles.taraPopupContainer} accessibilityRole="menu">
          <View style={styles.taraPopupHeader}>
            <Text style={styles.taraPopupTitle}>Tara AI Executive 👋</Text>
          </View>
          <Pressable
            accessibilityRole="menuitem"
            accessibilityLabel="Plan a luxury trip with AI"
            style={styles.taraPopupItem}
            onPress={() => handleNavigate('Plan a Trip')}
            hitSlop={touchTargets.hitSlop}
          >
            <Text style={styles.taraPopupItemText}>✈️  Plan a Luxury Trip</Text>
            <MaterialCommunityIcons name="chevron-right" size={16} color="#667085" />
          </Pressable>
          <Pressable
            accessibilityRole="menuitem"
            accessibilityLabel="Find verified hotels with AI"
            style={styles.taraPopupItem}
            onPress={() => handleNavigate('Find Hotels')}
            hitSlop={touchTargets.hitSlop}
          >
            <Text style={styles.taraPopupItemText}>🏨  Find VIP Hotels</Text>
            <MaterialCommunityIcons name="chevron-right" size={16} color="#667085" />
          </Pressable>
          <Pressable
            accessibilityRole="menuitem"
            accessibilityLabel="Order gourmet food with AI"
            style={styles.taraPopupItem}
            onPress={() => handleNavigate('Order Food')}
            hitSlop={touchTargets.hitSlop}
          >
            <Text style={styles.taraPopupItemText}>🍔  Order Gourmet Dining</Text>
            <MaterialCommunityIcons name="chevron-right" size={16} color="#667085" />
          </Pressable>
          <Pressable
            accessibilityRole="menuitem"
            accessibilityLabel="Shop luxury products with AI"
            style={styles.taraPopupItem}
            onPress={() => handleNavigate('Shop Products')}
            hitSlop={touchTargets.hitSlop}
          >
            <Text style={styles.taraPopupItemText}>🛍️  Shop Curated Retail</Text>
            <MaterialCommunityIcons name="chevron-right" size={16} color="#667085" />
          </Pressable>
          <Pressable
            accessibilityRole="menuitem"
            accessibilityLabel="Track ongoing orders with AI"
            style={styles.taraPopupItem}
            onPress={() => handleNavigate('Track Orders')}
            hitSlop={touchTargets.hitSlop}
          >
            <Text style={styles.taraPopupItemText}>📦  Track Active Dispatches</Text>
            <MaterialCommunityIcons name="chevron-right" size={16} color="#667085" />
          </Pressable>
        </View>
      )}

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open Tara AI Assistant Smart Menu"
        onPress={handleToggleMenu}
        style={styles.floatingTaraBtn}
        hitSlop={touchTargets.hitSlop}
      >
        <View style={styles.floatingTaraInner}>
          <Image source={require('@/assets/images/tara-avatar.png')} style={styles.floatingTaraAvatar} />
        </View>
      </Pressable>
    </>
  );
}

export default function RootLayout() {
  const theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: colors.canvas,
      border: colors.line,
      card: colors.surface,
      primary: colors.sky,
      text: colors.text,
    },
  };

  return (
    <AppProvider>
      <ThemeProvider value={theme}>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.canvas } }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(explore)" />
          <Stack.Screen name="(chat)" />
          <Stack.Screen name="(chatbot)" />
          <Stack.Screen name="(reels)" />
          <Stack.Screen name="(bus-module)" />
          <Stack.Screen name="(travel)" />
          <Stack.Screen name="(movies)" />
          <Stack.Screen name="(shopping)" />
          <Stack.Screen name="(shopping-module)" options={{ presentation: 'modal' }} />
          <Stack.Screen name="(food-module)" />
          <Stack.Screen name="(hotels)" />
          <Stack.Screen name="(profile)" />
        </Stack>
        <FloatingTara />
        <StatusBar style="dark" />
      </ThemeProvider>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  floatingTaraBtn: {
    position: 'absolute',
    bottom: 96,
    right: 20,
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#7C3AED',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
    zIndex: 999,
  },
  floatingTaraInner: {
    width: '100%',
    height: '100%',
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 2.5,
    borderColor: '#FFFFFF',
    position: 'relative',
  },
  floatingTaraAvatar: {
    width: '100%',
    height: '100%',
  },
  taraPopupContainer: {
    position: 'absolute',
    bottom: 176,
    right: 20,
    width: 210,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 10,
    zIndex: 1000,
    paddingVertical: 8,
  },
  taraPopupHeader: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  taraPopupTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#6D28D9',
  },
  taraPopupItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 48, // Enforcing 48x48dp touch accessibility
  },
  taraPopupItemText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
  },
});
