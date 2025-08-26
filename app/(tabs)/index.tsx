import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useInvestment } from '@/contexts/InvestmentContext';
import PriceCard from '@/components/PriceCard';
import QuickActions from '@/components/QuickActions';
import PortfolioSummary from '@/components/PortfolioSummary';
import RecentTransactions from '@/components/RecentTransactions';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const { colors, isDark } = useTheme();
  const { 
    goldPrice, 
    silverPrice, 
    priceChange, 
    portfolio, 
    transactions,
    updatePrices 
  } = useInvestment();

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    updatePrices();
    setTimeout(() => setRefreshing(false), 1000);
  }, [updatePrices]);

  if (!user) {
    router.replace('/(auth)/login');
    return null;
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <LinearGradient
        colors={isDark ? ['#1a1a1a', '#2d2d2d'] : ['#FFD700', '#FFA500']}
        style={styles.header}
      >
        <Animatable.View animation="fadeInDown" duration={1000} style={styles.headerContent}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>Welcome back,</Text>
              <Text style={styles.userName}>{user.name}</Text>
            </View>
            <TouchableOpacity style={styles.notificationButton}>
              <Ionicons name="notifications" size={24} color="#fff" />
              <View style={styles.notificationBadge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </TouchableOpacity>
          </View>
          
          <View style={styles.portfolioValueContainer}>
            <Text style={styles.portfolioLabel}>Total Portfolio Value</Text>
            <Text style={styles.portfolioValue}>
              ₹{portfolio.totalValue.toLocaleString('en-IN')}
            </Text>
          </View>
        </Animatable.View>
      </LinearGradient>

      {/* Live Prices */}
      <Animatable.View animation="fadeInUp" delay={200} duration={1000} style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Live Prices</Text>
        <View style={styles.pricesContainer}>
          <PriceCard
            metal="Gold"
            price={goldPrice}
            change={priceChange.gold}
            icon="diamond"
            gradientColors={['#FFD700', '#FFA500']}
          />
          <PriceCard
            metal="Silver"
            price={silverPrice}
            change={priceChange.silver}
            icon="medal"
            gradientColors={['#C0C0C0', '#A8A8A8']}
          />
        </View>
      </Animatable.View>

      {/* Quick Actions */}
      <Animatable.View animation="fadeInUp" delay={400} duration={1000} style={styles.section}>
        <QuickActions />
      </Animatable.View>

      {/* Portfolio Summary */}
      <Animatable.View animation="fadeInUp" delay={600} duration={1000} style={styles.section}>
        <PortfolioSummary 
          goldQuantity={portfolio.goldQuantity}
          silverQuantity={portfolio.silverQuantity}
          goldPrice={goldPrice}
          silverPrice={silverPrice}
        />
      </Animatable.View>

      {/* Recent Transactions */}
      <Animatable.View animation="fadeInUp" delay={800} duration={1000} style={styles.section}>
        <RecentTransactions transactions={transactions.slice(0, 5)} />
      </Animatable.View>

      {/* Market Insights */}
      <Animatable.View animation="fadeInUp" delay={1000} duration={1000} style={styles.section}>
        <View style={[styles.insightsCard, { backgroundColor: colors.surface }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Market Insights</Text>
          <View style={styles.insightItem}>
            <Ionicons name="trending-up" size={20} color={colors.success} />
            <Text style={[styles.insightText, { color: colors.text }]}>
              Gold prices have increased 12% this month
            </Text>
          </View>
          <View style={styles.insightItem}>
            <Ionicons name="analytics" size={20} color={colors.primary} />
            <Text style={[styles.insightText, { color: colors.text }]}>
              Perfect time to invest in precious metals
            </Text>
          </View>
        </View>
      </Animatable.View>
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
  headerContent: {
    flex: 1,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 5,
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  portfolioValueContainer: {
    alignItems: 'center',
  },
  portfolioLabel: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  portfolioValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 5,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  pricesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },
  insightsCard: {
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  insightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },
  insightText: {
    fontSize: 16,
    marginLeft: 10,
    flex: 1,
  },
});