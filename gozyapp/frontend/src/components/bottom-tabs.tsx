import { View, Pressable, useColorScheme, StyleSheet, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { usePathname, router } from 'expo-router';
import { colors } from '@/src/theme/tokens';

export function BottomTabs() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const pathname = usePathname();

  const isTabActive = (tab: 'home' | 'reels' | 'explore' | 'chat') => {
    if (tab === 'home') {
      return pathname === '/' || pathname === '/(explore)' || pathname === '/index';
    }
    if (tab === 'reels') {
      return pathname.startsWith('/reels') || pathname.startsWith('/(reels)');
    }
    if (tab === 'explore') {
      return pathname === '/explore' || pathname === '/(explore)/explore';
    }
    if (tab === 'chat') {
      return pathname.startsWith('/chat') || pathname.startsWith('/(chat)');
    }
    return false;
  };

  const activeColor = isDark ? '#ffffff' : colors.text;
  const inactiveColor = colors.textMuted;

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* Home Tab */}
      <Pressable
        style={styles.tab}
        onPress={() => router.push('/(explore)')}
      >
        <MaterialCommunityIcons
          name="home-outline"
          size={24}
          color={isTabActive('home') ? activeColor : inactiveColor}
        />
        <Text style={[styles.label, { color: isTabActive('home') ? activeColor : inactiveColor }]}>
          Home
        </Text>
      </Pressable>

      {/* Reels Tab */}
      <Pressable
        style={styles.tab}
        onPress={() => router.push('/(reels)/reels')}
      >
        <MaterialCommunityIcons
          name="play-circle-outline"
          size={24}
          color={isTabActive('reels') ? activeColor : inactiveColor}
        />
        <Text style={[styles.label, { color: isTabActive('reels') ? activeColor : inactiveColor }]}>
          Reels
        </Text>
      </Pressable>

      {/* Explore Tab */}
      <Pressable
        style={styles.tab}
        onPress={() => router.push('/(explore)/explore')}
      >
        <MaterialCommunityIcons
          name="compass-outline"
          size={24}
          color={isTabActive('explore') ? activeColor : inactiveColor}
        />
        <Text style={[styles.label, { color: isTabActive('explore') ? activeColor : inactiveColor }]}>
          Explore
        </Text>
      </Pressable>

      {/* Chat Tab */}
      <Pressable
        style={styles.tab}
        onPress={() => router.push('/(chat)/chat')}
      >
        <MaterialCommunityIcons
          name="chat-outline"
          size={24}
          color={isTabActive('chat') ? activeColor : inactiveColor}
        />
        <Text style={[styles.label, { color: isTabActive('chat') ? activeColor : inactiveColor }]}>
          Chat
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: '#ffffff',
    borderRadius: 32,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    height: 64,
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
  containerDark: {
    backgroundColor: '#1a1a1a',
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    height: '100%',
    paddingTop: 4,
  },
  label: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
});
