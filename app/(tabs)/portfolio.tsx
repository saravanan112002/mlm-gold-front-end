import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { LineChart } from 'react-native-chart-kit';
import { useTheme } from '@/contexts/ThemeContext';
import { useInvestment } from '@/contexts/InvestmentContext';

const { width } = Dimensions.get('window');

export default function PortfolioScreen() {
  const { colors, isDark } = useTheme();
  const { 
    portfolio, 
    transactions, 
    goldPrice, 
    silverPrice,
    updatePrices 
  } = useInvestment();
  
  const [selectedPeriod, setSelectedPeriod] = useState('1M');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    updatePrices();
    setTimeout(() => setRefreshing(false), 1000);
  }, [updatePrices]);

  const goldValue = portfolio.goldQuantity * goldPrice;
  const silverValue = portfolio.silverQuantity * silverPrice;
  const totalValue = goldValue + silverValue;

  const periods = ['1W', '1M', '3M', '6M', '1Y'];

  // Mock chart data
  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        data: [20000, 25000, 22000, 28000, 32000, totalValue || 35000],
        strokeWidth: 3,
      },
    ],
  };

  const chartConfig = {
    backgroundColor: colors.surface,
    backgroundGradientFrom: isDark ? '#1f2937' : '#ffffff',
    backgroundGradientTo: isDark ? '#374151' : '#f8fafc',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(74, 144, 226, ${opacity})`,
    labelColor: (opacity = 1) => isDark ? `rgba(255, 255, 255, ${opacity})` : `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#4A90E2',
    },
  };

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
        colors={isDark ? ['#1a1a1a', '#2d2d2d'] : ['#4A90E2', '#7B68EE']}
        style={styles.header}
      >
        <Animatable.View animation="fadeInDown" duration={1000}>
          <Text style={styles.headerTitle}>My Portfolio</Text>
          <Text style={styles.totalValue}>
            ₹{totalValue.toLocaleString('en-IN')}
          </Text>
          <View style={styles.gainContainer}>
            <Ionicons name="trending-up" size={16} color="#10B981" />
            <Text style={styles.gainText}>+12.5% (+₹3,240)</Text>
          </View>
        </Animatable.View>
      </LinearGradient>

      {/* Holdings */}
      <Animatable.View animation="fadeInUp" delay={200} duration={1000} style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Holdings</Text>
        
        {portfolio.goldQuantity > 0 && (
          <View style={[styles.holdingCard, { backgroundColor: colors.surface }]}>
            <LinearGradient
              colors={['#FFD700', '#FFA500']}
              style={styles.holdingIcon}
            >
              <Ionicons name="diamond" size={24} color="#fff" />
            </LinearGradient>
            <View style={styles.holdingDetails}>
              <Text style={[styles.holdingTitle, { color: colors.text }]}>Gold</Text>
              <Text style={[styles.holdingQuantity, { color: colors.textSecondary }]}>
                {portfolio.goldQuantity.toFixed(3)} grams
              </Text>
              <Text style={[styles.holdingRate, { color: colors.textSecondary }]}>
                @ ₹{goldPrice.toLocaleString('en-IN')}/gram
              </Text>
            </View>
            <View style={styles.holdingValue}>
              <Text style={[styles.holdingAmount, { color: colors.text }]}>
                ₹{goldValue.toLocaleString('en-IN')}
              </Text>
              <View style={styles.holdingGain}>
                <Ionicons name="trending-up" size={12} color="#10B981" />
                <Text style={styles.holdingGainText}>+8.2%</Text>
              </View>
            </View>
          </View>
        )}

        {portfolio.silverQuantity > 0 && (
          <View style={[styles.holdingCard, { backgroundColor: colors.surface }]}>
            <LinearGradient
              colors={['#C0C0C0', '#A8A8A8']}
              style={styles.holdingIcon}
            >
              <Ionicons name="medal" size={24} color="#fff" />
            </LinearGradient>
            <View style={styles.holdingDetails}>
              <Text style={[styles.holdingTitle, { color: colors.text }]}>Silver</Text>
              <Text style={[styles.holdingQuantity, { color: colors.textSecondary }]}>
                {portfolio.silverQuantity.toFixed(3)} grams
              </Text>
              <Text style={[styles.holdingRate, { color: colors.textSecondary }]}>
                @ ₹{silverPrice.toLocaleString('en-IN')}/gram
              </Text>
            </View>
            <View style={styles.holdingValue}>
              <Text style={[styles.holdingAmount, { color: colors.text }]}>
                ₹{silverValue.toLocaleString('en-IN')}
              </Text>
              <View style={styles.holdingGain}>
                <Ionicons name="trending-down" size={12} color="#EF4444" />
                <Text style={[styles.holdingGainText, { color: '#EF4444' }]}>-2.1%</Text>
              </View>
            </View>
          </View>
        )}

        {totalValue === 0 && (
          <View style={styles.emptyPortfolio}>
            <Ionicons name="pie-chart-outline" size={64} color={colors.textSecondary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No investments yet</Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              Start investing in gold and silver to build your portfolio
            </Text>
          </View>
        )}
      </Animatable.View>

      {/* Performance Chart */}
      {totalValue > 0 && (
        <Animatable.View animation="fadeInUp" delay={400} duration={1000} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Performance</Text>
          
          <View style={styles.periodSelector}>
            {periods.map((period) => (
              <TouchableOpacity
                key={period}
                onPress={() => setSelectedPeriod(period)}
                style={[
                  styles.periodButton,
                  selectedPeriod === period && { backgroundColor: colors.primary }
                ]}
              >
                <Text
                  style={[
                    styles.periodText,
                    { color: selectedPeriod === period ? '#fff' : colors.textSecondary }
                  ]}
                >
                  {period}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.chartContainer}>
            <LineChart
              data={chartData}
              width={width - 40}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </View>
        </Animatable.View>
      )}

      {/* Transaction History */}
      <Animatable.View animation="fadeInUp" delay={600} duration={1000} style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Transaction History</Text>
        
        {transactions.length > 0 ? (
          <View style={styles.transactionsList}>
            {transactions.map((transaction, index) => (
              <View
                key={transaction.id}
                style={[styles.transactionItem, { backgroundColor: colors.surface }]}
              >
                <LinearGradient
                  colors={transaction.metal === 'gold' ? ['#FFD700', '#FFA500'] : ['#C0C0C0', '#A8A8A8']}
                  style={styles.transactionIcon}
                >
                  <Ionicons
                    name={
                      transaction.type === 'buy' ? 'add-circle' :
                      transaction.type === 'sell' ? 'remove-circle' : 'sync'
                    }
                    size={20}
                    color="#fff"
                  />
                </LinearGradient>
                
                <View style={styles.transactionDetails}>
                  <Text style={[styles.transactionTitle, { color: colors.text }]}>
                    {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)} {transaction.metal.charAt(0).toUpperCase() + transaction.metal.slice(1)}
                  </Text>
                  <Text style={[styles.transactionDate, { color: colors.textSecondary }]}>
                    {new Date(transaction.date).toLocaleDateString('en-IN')}
                  </Text>
                  <Text style={[styles.transactionQuantity, { color: colors.textSecondary }]}>
                    {transaction.quantity.toFixed(3)} grams @ ₹{transaction.price.toLocaleString('en-IN')}
                  </Text>
                </View>
                
                <Text style={[styles.transactionAmount, { color: colors.text }]}>
                  ₹{transaction.amount.toLocaleString('en-IN')}
                </Text>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyTransactions}>
            <Ionicons name="receipt-outline" size={48} color={colors.textSecondary} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No transactions yet
            </Text>
          </View>
        )}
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
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  totalValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 10,
    textAlign: 'center',
  },
  gainContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  gainText: {
    fontSize: 16,
    color: '#10B981',
    marginLeft: 4,
    fontWeight: '600',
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
  holdingCard: {
    flexDirection: 'row',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  holdingIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  holdingDetails: {
    flex: 1,
  },
  holdingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  holdingQuantity: {
    fontSize: 14,
    marginTop: 2,
  },
  holdingRate: {
    fontSize: 14,
    marginTop: 2,
  },
  holdingValue: {
    alignItems: 'flex-end',
  },
  holdingAmount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  holdingGain: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  holdingGainText: {
    fontSize: 14,
    color: '#10B981',
    marginLeft: 2,
    fontWeight: '600',
  },
  emptyPortfolio: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 15,
  },
  emptySubtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 24,
  },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: 'rgba(74, 144, 226, 0.1)',
    borderRadius: 25,
    padding: 4,
    marginBottom: 20,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 20,
  },
  periodText: {
    fontSize: 14,
    fontWeight: '600',
  },
  chartContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  chart: {
    borderRadius: 16,
  },
  transactionsList: {
    gap: 12,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  transactionDate: {
    fontSize: 14,
    marginTop: 2,
  },
  transactionQuantity: {
    fontSize: 12,
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyTransactions: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 10,
    textAlign: 'center',
  },
});