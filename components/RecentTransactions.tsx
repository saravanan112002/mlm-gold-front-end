import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';

interface Transaction {
  id: string;
  type: 'buy' | 'sell' | 'auto-invest';
  amount: number;
  quantity: number;
  price: number;
  metal: 'gold' | 'silver';
  date: string;
}

interface RecentTransactionsProps {
  transactions: Transaction[];
}

function TransactionItem({ item }: { item: Transaction }) {
  const { colors } = useTheme();
  const date = new Date(item.date);
  
  const getIconName = () => {
    switch (item.type) {
      case 'buy': return 'add-circle';
      case 'sell': return 'remove-circle';
      case 'auto-invest': return 'sync';
      default: return 'swap-horizontal';
    }
  };

  const getIconColors = () => {
    if (item.metal === 'gold') {
      return ['#FFD700', '#FFA500'];
    }
    return ['#C0C0C0', '#A8A8A8'];
  };

  return (
    <View style={[styles.transactionItem, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <LinearGradient
        colors={getIconColors()}
        style={styles.transactionIcon}
      >
        <Ionicons name={getIconName()} size={20} color="#fff" />
      </LinearGradient>
      
      <View style={styles.transactionDetails}>
        <Text style={[styles.transactionType, { color: colors.text }]}>
          {item.type === 'auto-invest' ? 'Auto Invest' : item.type.charAt(0).toUpperCase() + item.type.slice(1)} {item.metal.charAt(0).toUpperCase() + item.metal.slice(1)}
        </Text>
        <Text style={[styles.transactionDate, { color: colors.textSecondary }]}>
          {date.toLocaleDateString('en-IN')} • {item.quantity.toFixed(3)}g
        </Text>
      </View>
      
      <Text style={[styles.transactionAmount, { color: colors.text }]}>
        ₹{item.amount.toLocaleString('en-IN')}
      </Text>
    </View>
  );
}

export default function RecentTransactions({ transactions }: RecentTransactionsProps) {
  const { colors } = useTheme();

  if (transactions.length === 0) {
    return (
      <View style={[styles.container, styles.emptyContainer]}>
        <Text style={[styles.title, { color: colors.text }]}>Recent Transactions</Text>
        <View style={styles.emptyState}>
          <Ionicons name="receipt-outline" size={48} color={colors.textSecondary} />
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            No transactions yet
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Recent Transactions</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/portfolio')}>
          <Text style={[styles.viewAll, { color: colors.primary }]}>View All</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.transactionsList}>
        {transactions.map((transaction) => (
          <TransactionItem key={transaction.id} item={transaction} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  emptyContainer: {
    marginBottom: 0,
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
  viewAll: {
    fontSize: 16,
    fontWeight: '600',
  },
  transactionsList: {
    gap: 12,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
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
  transactionType: {
    fontSize: 16,
    fontWeight: '600',
  },
  transactionDate: {
    fontSize: 14,
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 10,
    textAlign: 'center',
  },
});