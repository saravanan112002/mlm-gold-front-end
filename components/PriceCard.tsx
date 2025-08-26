import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { useTheme } from '@/contexts/ThemeContext';

interface PriceCardProps {
  metal: string;
  price: number;
  change: number;
  icon: keyof typeof Ionicons.glyphMap;
  gradientColors: string[];
}

export default function PriceCard({ metal, price, change, icon, gradientColors }: PriceCardProps) {
  const { colors } = useTheme();
  const animationRef = useRef<any>(null);

  useEffect(() => {
    if (animationRef.current) {
      animationRef.current.pulse(800);
    }
  }, [price]);

  const isPositive = change >= 0;

  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.8}>
      <LinearGradient colors={gradientColors} style={styles.card}>
        <Animatable.View ref={animationRef} style={styles.content}>
          <View style={styles.header}>
            <Ionicons name={icon} size={24} color="#fff" />
            <Text style={styles.metalName}>{metal}</Text>
          </View>
          
          <View style={styles.priceContainer}>
            <Text style={styles.price}>₹{price.toLocaleString('en-IN')}</Text>
            <Text style={styles.unit}>per gram</Text>
          </View>
          
          <View style={[styles.changeContainer, { backgroundColor: isPositive ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)' }]}>
            <Ionicons 
              name={isPositive ? "trending-up" : "trending-down"} 
              size={16} 
              color={isPositive ? "#10B981" : "#EF4444"} 
            />
            <Text style={[styles.change, { color: isPositive ? "#10B981" : "#EF4444" }]}>
              {isPositive ? '+' : ''}{change.toFixed(2)}%
            </Text>
          </View>
        </Animatable.View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  metalName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 8,
  },
  priceContainer: {
    marginBottom: 15,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  unit: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.8,
    marginTop: 2,
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  change: {
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 4,
  },
});