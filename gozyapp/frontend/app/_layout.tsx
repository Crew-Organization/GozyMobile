import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, usePathname, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useState } from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppProvider, useApp } from '@/src/context/app-context';
import { colors } from '@/src/theme/tokens';

function FloatingTara() {
  const pathname = usePathname();
  const [showTaraMenu, setShowTaraMenu] = useState(false);
  const { isChatbotVisible } = useApp();

  // Hide on chatbot page, auth pages, or if hidden via scroll
  const hiddenPaths = ['/chatbot', '/welcome', '/login', '/profile-setup', '/search'];
  if (!pathname || hiddenPaths.some(p => pathname.includes(p)) || !isChatbotVisible) {
    return null;
  }

  return (
    <>
      {/* Dismiss backdrop when popup menu is open */}
      {showTaraMenu && (
        <Pressable
          style={[StyleSheet.absoluteFillObject, { zIndex: 998 }]}
          onPress={() => setShowTaraMenu(false)}
        />
      )}

      {/* Floating Tara AI chatbot button with quick-action popover */}
      {showTaraMenu && (
        <View style={styles.taraPopupContainer}>
          <View style={styles.taraPopupHeader}>
            <Text style={styles.taraPopupTitle}>Hi 👋</Text>
          </View>
          <Pressable style={styles.taraPopupItem} onPress={() => { setShowTaraMenu(false); router.push({ pathname: '/(chatbot)/chatbot', params: { initialPrompt: 'Plan a Trip' } }); }}>
            <Text style={styles.taraPopupItemText}>✈️  Plan a Trip</Text>
            <MaterialCommunityIcons name="chevron-right" size={16} color="#667085" />
          </Pressable>
          <Pressable style={styles.taraPopupItem} onPress={() => { setShowTaraMenu(false); router.push({ pathname: '/(chatbot)/chatbot', params: { initialPrompt: 'Find Hotels' } }); }}>
            <Text style={styles.taraPopupItemText}>🏨  Find Hotels</Text>
            <MaterialCommunityIcons name="chevron-right" size={16} color="#667085" />
          </Pressable>
          <Pressable style={styles.taraPopupItem} onPress={() => { setShowTaraMenu(false); router.push({ pathname: '/(chatbot)/chatbot', params: { initialPrompt: 'Order Food' } }); }}>
            <Text style={styles.taraPopupItemText}>🍔  Order Food</Text>
            <MaterialCommunityIcons name="chevron-right" size={16} color="#667085" />
          </Pressable>
          <Pressable style={styles.taraPopupItem} onPress={() => { setShowTaraMenu(false); router.push({ pathname: '/(chatbot)/chatbot', params: { initialPrompt: 'Shop Products' } }); }}>
            <Text style={styles.taraPopupItemText}>🛍️  Shop Products</Text>
            <MaterialCommunityIcons name="chevron-right" size={16} color="#667085" />
          </Pressable>
          <Pressable style={styles.taraPopupItem} onPress={() => { setShowTaraMenu(false); router.push({ pathname: '/(chatbot)/chatbot', params: { initialPrompt: 'Track Orders' } }); }}>
            <Text style={styles.taraPopupItemText}>📦  Track Orders</Text>
            <MaterialCommunityIcons name="chevron-right" size={16} color="#667085" />
          </Pressable>
        </View>
      )}

      <Pressable onPress={() => setShowTaraMenu(!showTaraMenu)} style={styles.floatingTaraBtn}>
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
          <Stack.Screen name="(chat)" />
          <Stack.Screen name="(chatbot)" />
          <Stack.Screen name="(reels)" />
          <Stack.Screen name="(bus-module)" />
          <Stack.Screen name="(travel)" />
          <Stack.Screen name="(movies)" />
          <Stack.Screen name="(shopping)" />
          <Stack.Screen name="(shopping-module)" />
          <Stack.Screen name="(food-module)" />
          <Stack.Screen name="(hotels)" />
          <Stack.Screen name="(profile)" />
          <Stack.Screen name="cart" />
          <Stack.Screen name="wishlist" />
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
    shadowOpacity: 0.3,
    shadowRadius: 10,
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
    borderWidth: 2,
    borderColor: '#FFFFFF',
    position: 'relative',
  },
  floatingTaraAvatar: {
    width: '100%',
    height: '100%',
  },
  floatingTaraLabel: {
    position: 'absolute',
    bottom: 2,
    backgroundColor: '#7C3AED',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 6,
    borderWidth: 0.5,
    borderColor: '#FFFFFF',
  },
  floatingTaraText: {
    color: '#FFFFFF',
    fontSize: 7.5,
    fontWeight: '900',
    textAlign: 'center',
  },
  taraPopupContainer: {
    position: 'absolute',
    bottom: 172,
    right: 20,
    width: 170,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#EEF2F6',
    shadowColor: '#1A1A1A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 10,
    zIndex: 1000,
    paddingVertical: 6,
  },
  taraPopupHeader: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },
  taraPopupTitle: {
    fontSize: 12.5,
    fontWeight: '900',
    color: '#6D28D9',
  },
  taraPopupItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  taraPopupItemText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#334155',
  },
});
