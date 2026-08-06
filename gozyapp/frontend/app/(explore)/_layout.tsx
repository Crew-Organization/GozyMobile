import { Tabs, router } from 'expo-router';
import React from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { colors } from '@/src/theme/tokens';
import { HapticsService } from '@/src/services/secure-storage';

export default function TabLayout() {
  const triggerTabHaptic = () => {
    HapticsService.trigger('selection');
  };

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.textMuted,
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 16,
          left: 16,
          right: 16,
          backgroundColor: colors.canvas,
          borderTopWidth: 0,
          elevation: 12,
          shadowColor: '#0F172A',
          shadowOpacity: 0.12,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 6 },
          height: 66,
          paddingBottom: 8,
          paddingTop: 8,
          borderRadius: 33,
        },
        tabBarLabelStyle: {
          fontWeight: '800',
          fontSize: 11,
        },
        tabBarItemStyle: {
          minHeight: 48, // WCAG 2.1 AA minimum accessible touch target height
        },
      }}>
      <Tabs.Screen
        name="index"
        listeners={{ tabPress: triggerTabHaptic }}
        options={{
          title: 'Home',
          tabBarAccessibilityLabel: 'GOZY Home Tab',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons color={color} name="home-outline" size={24} />,
        }}
      />
      <Tabs.Screen
        name="reels"
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            triggerTabHaptic();
            router.push('/(reels)/reels');
          },
        }}
        options={{
          title: 'Reels',
          tabBarAccessibilityLabel: 'GOZY Video Reels Tab',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons color={color} name="play-circle-outline" size={24} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        listeners={{ tabPress: triggerTabHaptic }}
        options={{
          title: 'Community',
          tabBarAccessibilityLabel: 'GOZY Travel Connect Community Tab',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons color={color} name="account-group-outline" size={24} />,
        }}
      />
      <Tabs.Screen
        name="chat"
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            triggerTabHaptic();
            router.push('/(chat)/chat');
          },
        }}
        options={{
          title: 'Chat',
          tabBarAccessibilityLabel: 'GOZY Direct Messaging & AI Concierge Tab',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons color={color} name="chat-outline" size={24} />,
        }}
      />
      <Tabs.Screen
        name="chatbot"
        options={{
          href: null,
          title: 'Tara AI',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons color={color} name="robot-outline" size={24} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen name="notifications" options={{ href: null }} />
      <Tabs.Screen name="sections" options={{ href: null }} />
    </Tabs>
  );
}
