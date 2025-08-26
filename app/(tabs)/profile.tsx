import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import * as LocalAuthentication from 'expo-local-authentication';


interface MenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  showArrow?: boolean;
  rightComponent?: React.ReactNode;
}

function MenuItem({ icon, title, subtitle, onPress, showArrow = true, rightComponent }: MenuItemProps) {
  const { colors } = useTheme();
  
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.menuItem, { backgroundColor: colors.surface }]}
      activeOpacity={0.7}
    >
      <View style={styles.menuItemLeft}>
        <LinearGradient
          colors={['#4A90E2', '#7B68EE']}
          style={styles.menuIcon}
        >
          <Ionicons name={icon} size={20} color="#fff" />
        </LinearGradient>
        <View>
          <Text style={[styles.menuTitle, { color: colors.text }]}>{title}</Text>
          {subtitle && <Text style={[styles.menuSubtitle, { color: colors.textSecondary }]}>{subtitle}</Text>}
        </View>
      </View>
      
      <View style={styles.menuItemRight}>
        {rightComponent}
        {showArrow && <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />}
      </View>
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { colors, isDark, toggleTheme } = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(false);


  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/(auth)/login');
          }
        }
      ]
    );
  };

  const menuSections = [
    {
      title: 'Investment',
      items: [
        {
          icon: 'calculator' as keyof typeof Ionicons.glyphMap,
          title: 'Investment Calculator',
          subtitle: 'Plan your future returns',
          onPress: () => router.push('/calculator'),
        },
        {
          icon: 'gift' as keyof typeof Ionicons.glyphMap,
          title: 'Physical Redemption',
          subtitle: 'Convert to physical gold',
          onPress: () => router.push('/redemption'),
        },
        {
          icon: 'notifications' as keyof typeof Ionicons.glyphMap,
          title: 'Price Alerts',
          subtitle: 'Get notified on price changes',
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Account',
      items: [
        {
          icon: 'person' as keyof typeof Ionicons.glyphMap,
          title: 'Personal Information',
          subtitle: 'Update your profile details',
          onPress: () => {},
        },
        {
          icon: 'card' as keyof typeof Ionicons.glyphMap,
          title: 'Payment Methods',
          subtitle: 'Manage your payment options',
          onPress: () => {},
        },
        {
          icon: 'shield-checkmark' as keyof typeof Ionicons.glyphMap,
          title: 'Security',
          subtitle: 'Password and 2FA settings',
          onPress: () => {},
        },
      ],
    },
    {
      title: 'App Settings',
      items: [
        {
          icon: 'moon' as keyof typeof Ionicons.glyphMap,
          title: 'Dark Mode',
          subtitle: isDark ? 'Switch to light theme' : 'Switch to dark theme',
          onPress: () => {},
          showArrow: false,
          rightComponent: (
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: '#4A90E2' }}
              thumbColor={isDark ? '#fff' : '#f4f3f4'}
            />
          ),
        },
        {
          icon: 'finger-print' as keyof typeof Ionicons.glyphMap,
          title: 'Biometric Authentication',
          subtitle: biometricEnabled ? 'Enabled' : 'Disabled',
          onPress: () => {},
          showArrow: false,
          rightComponent: (
            <Switch
              value={biometricEnabled}
              onValueChange={handleToggleBiometric}
              trackColor={{ false: colors.border, true: '#4A90E2' }}
              thumbColor={biometricEnabled ? '#fff' : '#f4f3f4'}
            />
          ),
        },
        {
          icon: 'notifications' as keyof typeof Ionicons.glyphMap,
          title: 'Notifications',
          subtitle: 'Push notification settings',
          onPress: () => {},
          showArrow: false,
          rightComponent: (
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: colors.border, true: '#4A90E2' }}
              thumbColor={notificationsEnabled ? '#fff' : '#f4f3f4'}
            />
          ),
        },
        {
          icon: 'language' as keyof typeof Ionicons.glyphMap,
          title: 'Language',
          subtitle: 'English (India)',
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: 'help-circle' as keyof typeof Ionicons.glyphMap,
          title: 'FAQ',
          subtitle: 'Frequently asked questions',
          onPress: () => router.push('/faq'),
        },
        {
          icon: 'chatbubble-ellipses' as keyof typeof Ionicons.glyphMap,
          title: 'Contact Support',
          subtitle: 'Get help from our team',
          onPress: () => router.push('/contact'),
        },
        {
          icon: 'information-circle' as keyof typeof Ionicons.glyphMap,
          title: 'About Us',
          subtitle: 'Learn more about Aura Gold',
          onPress: () => router.push('/about'),
        },
        {
          icon: 'star' as keyof typeof Ionicons.glyphMap,
          title: 'Rate Us',
          subtitle: 'Share your feedback',
          onPress: () => {},
        },
      ],
    },
  ];

  const handleToggleBiometric = async (value: boolean) => {
  const compatible = await LocalAuthentication.hasHardwareAsync();
  const enrolled = await LocalAuthentication.isEnrolledAsync();

  if (!compatible) {
    Alert.alert("Unsupported", "Your device does not support biometric authentication.");
    return;
  }

  if (!enrolled) {
    Alert.alert("Not Set Up", "No biometric authentication is set up on this device.");
    return;
  }

  if (value) {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Enable Biometric Authentication",
      fallbackLabel: "Use Passcode",
    });
    if (result.success) {
      setBiometricEnabled(true);
    } else {
      Alert.alert("Failed", "Biometric authentication failed.");
    }
  } else {
    setBiometricEnabled(false);
  }
};

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <LinearGradient
        colors={isDark ? ['#1a1a1a', '#2d2d2d'] : ['#4A90E2', '#7B68EE']}
        style={styles.header}
      >
        <Animatable.View animation="fadeInDown" duration={1000} style={styles.profileSection}>
          <LinearGradient
            colors={['#fff', '#f3f4f6']}
            style={styles.avatar}
          >
            <Text style={styles.avatarText}>{user?.name?.charAt(0).toUpperCase()}</Text>
          </LinearGradient>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </Animatable.View>
      </LinearGradient>

      <View style={styles.content}>
        {menuSections.map((section, sectionIndex) => (
          <Animatable.View 
            key={section.title}
            animation="fadeInUp" 
            delay={200 * (sectionIndex + 1)} 
            duration={1000} 
            style={styles.section}
          >
            <Text style={[styles.sectionTitle, { color: colors.text }]}>{section.title}</Text>
            <View style={styles.menuItems}>
              {section.items.map((item, itemIndex) => (
                <MenuItem key={itemIndex} {...item} />
              ))}
            </View>
          </Animatable.View>
        ))}

        {/* Logout Button */}
        <Animatable.View 
          animation="fadeInUp" 
          delay={1000} 
          duration={1000} 
          style={styles.section}
        >
          <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
            <LinearGradient
              colors={['#EF4444', '#DC2626']}
              style={styles.logoutGradient}
            >
              <Ionicons name="log-out" size={20} color="#fff" />
              <Text style={styles.logoutText}>Logout</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animatable.View>

        {/* App Version */}
        <View style={styles.footer}>
          <Text style={[styles.versionText, { color: colors.textSecondary }]}>
            Aura Gold v1.0.0
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  profileSection: {
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.8,
  },
  content: {
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  menuItems: {
    gap: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  menuSubtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoutButton: {
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  logoutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 12,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 8,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  versionText: {
    fontSize: 14,
  },
});