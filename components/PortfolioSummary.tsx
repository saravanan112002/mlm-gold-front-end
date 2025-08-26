import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';

interface PortfolioSummaryProps {
  goldQuantity: number;
  silverQuantity: number;
  goldPrice: number;
  silverPrice: number;
}

export default function PortfolioSummary({ 
  goldQuantity, 
  silverQuantity, 
  goldPrice, 
  silverPrice 
}: PortfolioSummaryProps) {
  const { colors } = useTheme();

  const goldValue = goldQuantity * goldPrice;
  const silverValue = silverQuantity * silverPrice;
  const totalValue = goldValue + silverValue;

  return (
    <TouchableOpacity 
      onPress={() => router.push('/(tabs)/portfolio')}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={colors.isDark ? ['#1f2937', '#374151'] : ['#f8fafc', '#f1f5f9']}
        style={[styles.container, { borderColor: colors.border }]}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>My Portfolio</Text>
          <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
        </View>

        <View style={styles.content}>
          {goldQuantity > 0 && (
            <View style={styles.holding}>
              <View style={styles.holdingLeft}>
                <LinearGradient
                  colors={['#FFD700', '#FFA500']}
                  style={styles.iconContainer}
                >
                  <Ionicons name="diamond" size={16} color="#fff" />
                </LinearGradient>
                <View>
                  <Text style={[styles.metalName, { color: colors.text }]}>Gold</Text>
                  <Text style={[styles.quantity, { color: colors.textSecondary }]}>
                    {goldQuantity.toFixed(3)} grams
                  </Text>
                </View>
              </View>
              <Text style={[styles.value, { color: colors.text }]}>
                ₹{goldValue.toLocaleString('en-IN')}
              </Text>
            </View>
          )}

          {silverQuantity > 0 && (
            <View style={styles.holding}>
              <View style={styles.holdingLeft}>
                <LinearGradient
                  colors={['#C0C0C0', '#A8A8A8']}
                  style={styles.iconContainer}
                >
                  <Ionicons name="medal" size={16} color="#fff" />
                </LinearGradient>
                <View>
                  <Text style={[styles.metalName, { color: colors.text }]}>Silver</Text>
                  <Text style={[styles.quantity, { color: colors.textSecondary }]}>
                    {silverQuantity.toFixed(3)} grams
                  </Text>
                </View>
              </View>
              <Text style={[styles.value, { color: colors.text }]}>
                ₹{silverValue.toLocaleString('en-IN')}
              </Text>
            </View>
          )}

          {totalValue === 0 && (
            <View style={styles.emptyState}>
              <Ionicons name="pie-chart-outline" size={48} color={colors.textSecondary} />
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                Start investing to see your portfolio
              </Text>
            </View>
          )}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 15,
    padding: 20,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    gap: 15,
  },
  holding: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  holdingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  metalName: {
    fontSize: 16,
    fontWeight: '600',
  },
  quantity: {
    fontSize: 14,
    marginTop: 2,
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 10,
    textAlign: 'center',
  },
});