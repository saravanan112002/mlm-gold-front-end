import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';

const { width } = Dimensions.get('window');

interface ActionButtonProps {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  colors: string[];
  onPress: () => void;
}

function ActionButton({ title, subtitle, icon, colors, onPress }: ActionButtonProps) {
  const { colors: themeColors } = useTheme();
  
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.actionButton}>
      <LinearGradient colors={colors} style={styles.actionGradient}>
        <Ionicons name={icon} size={28} color="#fff" />
        <Text style={styles.actionTitle}>{title}</Text>
        <Text style={styles.actionSubtitle}>{subtitle}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

export default function QuickActions() {
  const { colors } = useTheme();

  const actions = [
    {
      title: 'Buy Gold',
      subtitle: 'Start investing',
      icon: 'add-circle' as keyof typeof Ionicons.glyphMap,
      colors: ['#FFD700', '#FFA500'],
      onPress: () => router.push('/(tabs)/buy'),
    },
    {
      title: 'Auto Invest',
      subtitle: 'Set up SIP',
      icon: 'sync' as keyof typeof Ionicons.glyphMap,
      colors: ['#4A90E2', '#7B68EE'],
      onPress: () => router.push('/(tabs)/autoinvest'),
    },
    {
      title: 'Calculator',
      subtitle: 'Plan returns',
      icon: 'calculator' as keyof typeof Ionicons.glyphMap,
      colors: ['#10B981', '#059669'],
      onPress: () => router.push('/calculator'),
    },
    {
      title: 'Redeem',
      subtitle: 'Physical gold',
      icon: 'gift' as keyof typeof Ionicons.glyphMap,
      colors: ['#8B5CF6', '#7C3AED'],
      onPress: () => router.push('/redemption'),
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>Quick Actions</Text>
      <View style={styles.actionsGrid}>
        {actions.map((action, index) => (
          <ActionButton key={index} {...action} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 15,
  },
  actionButton: {
    width: (width - 55) / 2, // 20px padding on each side + 15px gap
  },
  actionGradient: {
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 8,
  },
  actionSubtitle: {
    fontSize: 12,
    color: '#fff',
    opacity: 0.8,
    marginTop: 4,
  },
});