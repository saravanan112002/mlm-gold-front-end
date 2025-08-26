import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import Modal from 'react-native-modal';
import { useTheme } from '@/contexts/ThemeContext';
import { useInvestment } from '@/contexts/InvestmentContext';

export default function BuyScreen() {
  const { colors, isDark } = useTheme();
  const { goldPrice, silverPrice, priceChange, buyGold, buySilver } = useInvestment();
  
  const [selectedMetal, setSelectedMetal] = useState<'gold' | 'silver'>('gold');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const currentPrice = selectedMetal === 'gold' ? goldPrice : silverPrice;
  const currentChange = selectedMetal === 'gold' ? priceChange.gold : priceChange.silver;
  const quantity = amount ? parseFloat(amount) / currentPrice : 0;

  const handleAmountChange = (text: string) => {
    // Only allow numbers and decimal point
    const numericValue = text.replace(/[^0-9.]/g, '');
    setAmount(numericValue);
  };

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString());
  };

  const handleBuy = () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }
    
    if (parseFloat(amount) < 100) {
      Alert.alert('Error', 'Minimum investment amount is ₹100');
      return;
    }
    
    setShowConfirmModal(true);
  };

  const confirmPurchase = async () => {
    setShowConfirmModal(false);
    setLoading(true);
    
    const success = selectedMetal === 'gold' 
      ? await buyGold(parseFloat(amount))
      : await buySilver(parseFloat(amount));
    
    setLoading(false);
    
    if (success) {
      setAmount('');
      setShowSuccessModal(true);
    } else {
      Alert.alert('Error', 'Purchase failed. Please try again.');
    }
  };

  const quickAmounts = [500, 1000, 2500, 5000, 10000];

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={isDark ? ['#1a1a1a', '#2d2d2d'] : ['#FFD700', '#FFA500']}
          style={styles.header}
        >
          <Animatable.View animation="fadeInDown" duration={1000}>
            <Text style={styles.headerTitle}>Buy Precious Metals</Text>
            <Text style={styles.headerSubtitle}>Invest in digital gold and silver</Text>
          </Animatable.View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Metal Selection */}
          <Animatable.View animation="fadeInUp" delay={200} duration={1000} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Select Metal</Text>
            <View style={styles.metalSelector}>
              <TouchableOpacity
                onPress={() => setSelectedMetal('gold')}
                style={[
                  styles.metalOption,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                  selectedMetal === 'gold' && styles.selectedMetal
                ]}
              >
                <LinearGradient
                  colors={['#FFD700', '#FFA500']}
                  style={[styles.metalIcon, selectedMetal === 'gold' && styles.selectedMetalIcon]}
                >
                  <Ionicons name="diamond" size={24} color="#fff" />
                </LinearGradient>
                <Text style={[styles.metalName, { color: colors.text }]}>Gold</Text>
                <Text style={[styles.metalPrice, { color: colors.text }]}>
                  ₹{goldPrice.toLocaleString('en-IN')}/g
                </Text>
                <View style={[styles.priceChange, { backgroundColor: priceChange.gold >= 0 ? '#10B981' : '#EF4444' }]}>
                  <Ionicons 
                    name={priceChange.gold >= 0 ? "trending-up" : "trending-down"} 
                    size={12} 
                    color="#fff" 
                  />
                  <Text style={styles.changeText}>
                    {priceChange.gold >= 0 ? '+' : ''}{priceChange.gold.toFixed(2)}%
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setSelectedMetal('silver')}
                style={[
                  styles.metalOption,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                  selectedMetal === 'silver' && styles.selectedMetal
                ]}
              >
                <LinearGradient
                  colors={['#C0C0C0', '#A8A8A8']}
                  style={[styles.metalIcon, selectedMetal === 'silver' && styles.selectedMetalIcon]}
                >
                  <Ionicons name="medal" size={24} color="#fff" />
                </LinearGradient>
                <Text style={[styles.metalName, { color: colors.text }]}>Silver</Text>
                <Text style={[styles.metalPrice, { color: colors.text }]}>
                  ₹{silverPrice.toLocaleString('en-IN')}/g
                </Text>
                <View style={[styles.priceChange, { backgroundColor: priceChange.silver >= 0 ? '#10B981' : '#EF4444' }]}>
                  <Ionicons 
                    name={priceChange.silver >= 0 ? "trending-up" : "trending-down"} 
                    size={12} 
                    color="#fff" 
                  />
                  <Text style={styles.changeText}>
                    {priceChange.silver >= 0 ? '+' : ''}{priceChange.silver.toFixed(2)}%
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </Animatable.View>

          {/* Amount Input */}
          <Animatable.View animation="fadeInUp" delay={400} duration={1000} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Investment Amount</Text>
            <View style={[styles.amountInput, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.currencySymbol, { color: colors.text }]}>₹</Text>
              <TextInput
                style={[styles.amountField, { color: colors.text }]}
                placeholder="0"
                placeholderTextColor={colors.textSecondary}
                value={amount}
                onChangeText={handleAmountChange}
                keyboardType="numeric"
                fontSize={24}
              />
            </View>
            
            <Text style={[styles.quantityText, { color: colors.textSecondary }]}>
              You'll get approximately {quantity.toFixed(3)} grams of {selectedMetal}
            </Text>

            <View style={styles.quickAmounts}>
              {quickAmounts.map((value) => (
                <TouchableOpacity
                  key={value}
                  onPress={() => handleQuickAmount(value)}
                  style={[styles.quickAmountButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <Text style={[styles.quickAmountText, { color: colors.text }]}>
                    ₹{value.toLocaleString('en-IN')}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animatable.View>

          {/* Investment Summary */}
          {amount && parseFloat(amount) > 0 && (
            <Animatable.View animation="fadeInUp" delay={600} duration={1000} style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Investment Summary</Text>
              <View style={[styles.summaryCard, { backgroundColor: colors.surface }]}>
                <View style={styles.summaryRow}>
                  <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Metal</Text>
                  <Text style={[styles.summaryValue, { color: colors.text }]}>
                    {selectedMetal.charAt(0).toUpperCase() + selectedMetal.slice(1)}
                  </Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Amount</Text>
                  <Text style={[styles.summaryValue, { color: colors.text }]}>
                    ₹{parseFloat(amount).toLocaleString('en-IN')}
                  </Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Price per gram</Text>
                  <Text style={[styles.summaryValue, { color: colors.text }]}>
                    ₹{currentPrice.toLocaleString('en-IN')}
                  </Text>
                </View>
                <View style={[styles.summaryRow, styles.summaryTotal]}>
                  <Text style={[styles.summaryLabel, { color: colors.text }]}>Quantity</Text>
                  <Text style={[styles.summaryValue, styles.totalValue, { color: colors.text }]}>
                    {quantity.toFixed(3)} grams
                  </Text>
                </View>
              </View>
            </Animatable.View>
          )}
        </View>
      </ScrollView>

      {/* Buy Button */}
      <View style={[styles.footer, { backgroundColor: colors.background }]}>
        <TouchableOpacity
          onPress={handleBuy}
          disabled={!amount || parseFloat(amount) <= 0 || loading}
          style={[styles.buyButton, (!amount || parseFloat(amount) <= 0) && styles.disabledButton]}
        >
          <LinearGradient
            colors={selectedMetal === 'gold' ? ['#FFD700', '#FFA500'] : ['#C0C0C0', '#A8A8A8']}
            style={styles.buyButtonGradient}
          >
            <Text style={styles.buyButtonText}>
              {loading ? 'Processing...' : `Buy ${selectedMetal.charAt(0).toUpperCase() + selectedMetal.slice(1)}`}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Confirmation Modal */}
      <Modal
        isVisible={showConfirmModal}
        onBackdropPress={() => setShowConfirmModal(false)}
        style={styles.modal}
      >
        <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
          <Text style={[styles.modalTitle, { color: colors.text }]}>Confirm Purchase</Text>
          <Text style={[styles.modalText, { color: colors.textSecondary }]}>
            You are about to buy {quantity.toFixed(3)} grams of {selectedMetal} for ₹{parseFloat(amount).toLocaleString('en-IN')}
          </Text>
          
          <View style={styles.modalButtons}>
            <TouchableOpacity
              onPress={() => setShowConfirmModal(false)}
              style={[styles.modalButton, styles.cancelButton, { borderColor: colors.border }]}
            >
              <Text style={[styles.modalButtonText, { color: colors.textSecondary }]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={confirmPurchase}
              style={styles.modalButton}
            >
              <LinearGradient
                colors={selectedMetal === 'gold' ? ['#FFD700', '#FFA500'] : ['#C0C0C0', '#A8A8A8']}
                style={styles.confirmButton}
              >
                <Text style={styles.confirmButtonText}>Confirm</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Success Modal */}
      <Modal
        isVisible={showSuccessModal}
        onBackdropPress={() => setShowSuccessModal(false)}
        style={styles.modal}
      >
        <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
          <Animatable.View animation="bounceIn" duration={1000}>
            <Ionicons name="checkmark-circle" size={80} color="#10B981" />
          </Animatable.View>
          <Text style={[styles.modalTitle, { color: colors.text }]}>Purchase Successful!</Text>
          <Text style={[styles.modalText, { color: colors.textSecondary }]}>
            You have successfully purchased {quantity.toFixed(3)} grams of {selectedMetal}
          </Text>
          
          <TouchableOpacity
            onPress={() => setShowSuccessModal(false)}
            style={styles.modalButton}
          >
            <LinearGradient
              colors={['#10B981', '#059669']}
              style={styles.confirmButton}
            >
              <Text style={styles.confirmButtonText}>Done</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </Modal>
    </KeyboardAvoidingView>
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
  headerSubtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
    marginTop: 5,
    textAlign: 'center',
  },
  content: {
    flex: 1,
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
  metalSelector: {
    flexDirection: 'row',
    gap: 15,
  },
  metalOption: {
    flex: 1,
    padding: 20,
    borderRadius: 15,
    borderWidth: 2,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  selectedMetal: {
    borderColor: '#4A90E2',
  },
  metalIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  selectedMetalIcon: {
    transform: [{ scale: 1.1 }],
  },
  metalName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  metalPrice: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  priceChange: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  changeText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 2,
  },
  amountInput: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  currencySymbol: {
    fontSize: 24,
    fontWeight: 'bold',
    marginRight: 10,
  },
  amountField: {
    flex: 1,
    fontSize: 24,
    fontWeight: 'bold',
  },
  quantityText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  quickAmounts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
  },
  quickAmountButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
  },
  quickAmountText: {
    fontSize: 14,
    fontWeight: '600',
  },
  summaryCard: {
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryTotal: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
    paddingTop: 12,
    marginTop: 8,
  },
  summaryLabel: {
    fontSize: 16,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  footer: {
    padding: 20,
    paddingBottom: 30,
  },
  buyButton: {
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  disabledButton: {
    opacity: 0.5,
  },
  buyButtonGradient: {
    paddingVertical: 18,
    alignItems: 'center',
    borderRadius: 15,
  },
  buyButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  modal: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0,
  },
  modalContent: {
    width: '90%',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 15,
    width: '100%',
  },
  modalButton: {
    flex: 1,
    borderRadius: 10,
  },
  cancelButton: {
    borderWidth: 1,
    paddingVertical: 15,
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  confirmButton: {
    paddingVertical: 15,
    alignItems: 'center',
    borderRadius: 10,
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});