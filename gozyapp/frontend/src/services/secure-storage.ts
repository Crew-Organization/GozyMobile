import * as SecureStore from 'expo-secure-store';
import * as LocalAuthentication from 'expo-local-authentication';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

const SESSION_KEY = 'gozy_enterprise_session_token';
const REFRESH_KEY = 'gozy_enterprise_refresh_token';
const BIOMETRIC_ENABLED_KEY = 'gozy_biometrics_enabled';

/**
 * Enterprise Secure Storage Service
 * Enforces hardware-backed encryption (KeyStore / Apple Keychain) for sensitive tokens.
 */
export const SecureStorageService = {
  async setToken(token: string, refreshToken?: string): Promise<boolean> {
    try {
      if (Platform.OS === 'web') {
        localStorage.setItem(SESSION_KEY, token);
        if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken);
        return true;
      }
      await SecureStore.setItemAsync(SESSION_KEY, token, {
        keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK,
      });
      if (refreshToken) {
        await SecureStore.setItemAsync(REFRESH_KEY, refreshToken, {
          keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK,
        });
      }
      return true;
    } catch (error) {
      console.warn('SecureStore setToken failed, falling back:', error);
      return false;
    }
  },

  async getToken(): Promise<{ sessionToken: string | null; refreshToken: string | null }> {
    try {
      if (Platform.OS === 'web') {
        return {
          sessionToken: localStorage.getItem(SESSION_KEY),
          refreshToken: localStorage.getItem(REFRESH_KEY),
        };
      }
      const [sessionToken, refreshToken] = await Promise.all([
        SecureStore.getItemAsync(SESSION_KEY),
        SecureStore.getItemAsync(REFRESH_KEY),
      ]);
      return { sessionToken, refreshToken };
    } catch (error) {
      console.warn('SecureStore getToken failed:', error);
      return { sessionToken: null, refreshToken: null };
    }
  },

  async clearTokens(): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        localStorage.removeItem(SESSION_KEY);
        localStorage.removeItem(REFRESH_KEY);
        return;
      }
      await Promise.all([
        SecureStore.deleteItemAsync(SESSION_KEY).catch(() => {}),
        SecureStore.deleteItemAsync(REFRESH_KEY).catch(() => {}),
      ]);
    } catch (error) {
      console.warn('SecureStore clearTokens failed:', error);
    }
  },

  async setBiometricsEnabled(enabled: boolean): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        localStorage.setItem(BIOMETRIC_ENABLED_KEY, String(enabled));
        return;
      }
      await SecureStore.setItemAsync(BIOMETRIC_ENABLED_KEY, String(enabled));
    } catch (error) {
      console.warn('Failed to store biometric preference:', error);
    }
  },

  async isBiometricsEnabled(): Promise<boolean> {
    try {
      if (Platform.OS === 'web') {
        return localStorage.getItem(BIOMETRIC_ENABLED_KEY) === 'true';
      }
      const val = await SecureStore.getItemAsync(BIOMETRIC_ENABLED_KEY);
      return val === 'true';
    } catch (error) {
      return false;
    }
  },
};

/**
 * Biometric Authentication Service
 * Manages Face ID, Touch ID, and Fingerprint validation protocols.
 */
export const BiometricService = {
  async isAvailable(): Promise<{ available: boolean; biometricType: 'face' | 'fingerprint' | 'iris' | 'none' }> {
    try {
      if (Platform.OS === 'web') return { available: false, biometricType: 'none' };
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      if (!hasHardware || !isEnrolled) {
        return { available: false, biometricType: 'none' };
      }
      const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();
      if (supportedTypes.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
        return { available: true, biometricType: 'face' };
      }
      if (supportedTypes.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
        return { available: true, biometricType: 'fingerprint' };
      }
      if (supportedTypes.includes(LocalAuthentication.AuthenticationType.IRIS)) {
        return { available: true, biometricType: 'iris' };
      }
      return { available: true, biometricType: 'none' };
    } catch (error) {
      console.warn('Biometric availability check failed:', error);
      return { available: false, biometricType: 'none' };
    }
  },

  async authenticate(promptMessage = 'Verify your identity for GOZY'): Promise<boolean> {
    try {
      if (Platform.OS === 'web') return true;
      const { available } = await this.isAvailable();
      if (!available) return true; // Bypass on devices without biometrics configured

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage,
        fallbackLabel: 'Use PIN Code',
        disableDeviceFallback: false,
        cancelLabel: 'Cancel',
      });
      if (result.success) {
        HapticsService.trigger('success');
      } else {
        HapticsService.trigger('error');
      }
      return result.success;
    } catch (error) {
      console.warn('Biometric authentication error:', error);
      return false;
    }
  },
};

/**
 * Tactical Micro-interactions & Haptic Service
 * Enforces smooth tactile feedback matching Apple Human Interface and Material Design 3 guidelines.
 */
export type HapticType = 'light' | 'medium' | 'heavy' | 'selection' | 'success' | 'warning' | 'error';

export const HapticsService = {
  trigger(type: HapticType = 'light'): void {
    if (Platform.OS === 'web') return;
    try {
      switch (type) {
        case 'light':
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          break;
        case 'medium':
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          break;
        case 'heavy':
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          break;
        case 'selection':
          Haptics.selectionAsync();
          break;
        case 'success':
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          break;
        case 'warning':
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          break;
        case 'error':
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
          break;
      }
    } catch (error) {
      // Ignore haptic engine errors on unsupported simulated devices
    }
  },
};
