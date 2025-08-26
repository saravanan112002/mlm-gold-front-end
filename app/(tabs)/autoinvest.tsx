import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import Modal from 'react-native-modal';
import { useTheme } from '@/contexts/ThemeContext';
import { useInvestment } from '@/contexts/InvestmentContext';

export default function AutoInvestScreen() {
  const { colors, isDark } = useTheme();
  const { autoInvestPlans, createAutoInvestPlan, toggleAutoInvestPlan } = useInvestment();
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedMetal, setSelectedMetal] = useState<'gold' | 'silver'>('gold');
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'monthly'>('monthly');
  const [loading, setLoading] = useState(false);

  const handleCreatePlan = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }
    
    if (parseFloat(amount) < 100) {
      Alert.alert('Error', 'Minimum auto-invest amount is ₹100');
      return;
    }

    setLoading(true);
    
    const nextDate = new Date();
    switch (frequency) {
      case 'daily':
        nextDate.setDate(nextDate.getDate() + 1);
        break;
      case 'weekly':
        nextDate.setDate(nextDate.getDate() + 7);
        break;
      case 'monthly':
        nextDate.setMonth(nextDate.getMonth() + 1);
        break;
    }

    await createAutoInvestPlan({
      amount: parseFloat(amount),
      frequency,
      metal: selectedMetal,
      isActive: true,
      nextDate: nextDate.toISOString(),
    });

    setLoading(false);
    setAmount('');
    setShowCreateModal(false);
    Alert.alert('Success', 'Auto-invest plan created successfully!');
  };

  const frequencies = [
    { value: 'daily', label: 'Daily', icon: 'calendar' },
    { value: 'weekly', label: 'Weekly', icon: 'calendar-outline' },
    { value: 'monthly', label: 'Monthly', icon: 'calendar-sharp' },
  ] as const;

  const quickAmounts = [500, 1000, 2500, 5000];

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
        <Animatable.View animation="fadeInDown" duration={1000}>
          <Text style={styles.headerTitle}>Auto Invest</Text>
          <Text style={styles.headerSubtitle}>Set up systematic investment plans</Text>
        </Animatable.View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Create New Plan */}
        <Animatable.View animation="fadeInUp" delay={200} duration={1000} style={styles.section}>
          <TouchableOpacity
            onPress={() => setShowCreateModal(true)}
            style={styles.createPlanButton}
          >
            <LinearGradient
              colors={['#10B981', '#059669']}
              style={styles.createPlanGradient}
            >
              <Ionicons name="add-circle" size={28} color="#fff" />
              <Text style={styles.createPlanText}>Create New Plan</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animatable.View>

        {/* Active Plans */}
        <Animatable.View animation="fadeInUp" delay={400} duration={1000} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Your Auto-Invest Plans</Text>
          
          {autoInvestPlans.length > 0 ? (
            <View style={styles.plansList}>
              {autoInvestPlans.map((plan) => (
                <View key={plan.id} style={[styles.planCard, { backgroundColor: colors.surface }]}>
                  <View style={styles.planHeader}>
                    <LinearGradient
                      colors={plan.metal === 'gold' ? ['#FFD700', '#FFA500'] : ['#C0C0C0', '#A8A8A8']}
                      style={styles.planIcon}
                    >
                      <Ionicons 
                        name={plan.metal === 'gold' ? 'diamond' : 'medal'} 
                        size={20} 
                        color="#fff" 
                      />
                    </LinearGradient>
                    <View style={styles.planDetails}>
                      <Text style={[styles.planTitle, { color: colors.text }]}>
                        {plan.metal.charAt(0).toUpperCase() + plan.metal.slice(1)} SIP
                      </Text>
                      <Text style={[styles.planFrequency, { color: colors.textSecondary }]}>
                        {plan.frequency.charAt(0).toUpperCase() + plan.frequency.slice(1)} • ₹{plan.amount.toLocaleString('en-IN')}
                      </Text>
                    </View>
                    <Switch
                      value={plan.isActive}
                      onValueChange={() => toggleAutoInvestPlan(plan.id)}
                      trackColor={{ false: colors.border, true: '#4A90E2' }}
                      thumbColor={plan.isActive ? '#fff' : '#f4f3f4'}
                    />
                  </View>
                  
                  <View style={styles.planInfo}>
                    <View style={styles.planInfoRow}>
                      <Text style={[styles.planInfoLabel, { color: colors.textSecondary }]}>Next Investment</Text>
                      <Text style={[styles.planInfoValue, { color: colors.text }]}>
                        {new Date(plan.nextDate).toLocaleDateString('en-IN')}
                      </Text>
                    </View>
                    <View style={styles.planInfoRow}>
                      <Text style={[styles.planInfoLabel, { color: colors.textSecondary }]}>Status</Text>
                      <Text style={[
                        styles.planInfoValue, 
                        { color: plan.isActive ? colors.success : colors.textSecondary }
                      ]}>
                        {plan.isActive ? 'Active' : 'Paused'}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="sync-outline" size={64} color={colors.textSecondary} />
              <Text style={[styles.emptyTitle, { color: colors.text }]}>No Auto-Invest Plans</Text>
              <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
                Create your first systematic investment plan to start regular investing
              </Text>
            </View>
          )}
        </Animatable.View>

        {/* Benefits */}
        <Animatable.View animation="fadeInUp" delay={600} duration={1000} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Why Auto-Invest?</Text>
          <View style={styles.benefitsList}>
            <View style={styles.benefitItem}>
              <LinearGradient
                colors={['#4A90E2', '#7B68EE']}
                style={styles.benefitIcon}
              >
                <Ionicons name="trending-up" size={20} color="#fff" />
              </LinearGradient>
              <View style={styles.benefitContent}>
                <Text style={[styles.benefitTitle, { color: colors.text }]}>Rupee Cost Averaging</Text>
                <Text style={[styles.benefitDescription, { color: colors.textSecondary }]}>
                  Reduce market volatility impact by investing regularly
                </Text>
              </View>
            </View>

            <View style={styles.benefitItem}>
              <LinearGradient
                colors={['#10B981', '#059669']}
                style={styles.benefitIcon}
              >
                <Ionicons name="time" size={20} color="#fff" />
              </LinearGradient>
              <View style={styles.benefitContent}>
                <Text style={[styles.benefitTitle, { color: colors.text }]}>Disciplined Investing</Text>
                <Text style={[styles.benefitDescription, { color: colors.textSecondary }]}>
                  Build wealth systematically without timing the market
                </Text>
              </View>
            </View>

            <View style={styles.benefitItem}>
              <LinearGradient
                colors={['#8B5CF6', '#7C3AED']}
                style={styles.benefitIcon}
              >
                <Ionicons name="settings" size={20} color="#fff" />
              </LinearGradient>
              <View style={styles.benefitContent}>
                <Text style={[styles.benefitTitle, { color: colors.text }]}>Automated</Text>
                <Text style={[styles.benefitDescription, { color: colors.textSecondary }]}>
                  Set it once and forget - we handle the rest
                </Text>
              </View>
            </View>
          </View>
        </Animatable.View>
      </View>

      {/* Create Plan Modal */}
      <Modal
        isVisible={showCreateModal}
        onBackdropPress={() => setShowCreateModal(false)}
        style={styles.modal}
      >
        <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
          <Text style={[styles.modalTitle, { color: colors.text }]}>Create Auto-Invest Plan</Text>
          
          {/* Metal Selection */}
          <View style={styles.modalSection}>
            <Text style={[styles.modalLabel, { color: colors.text }]}>Select Metal</Text>
            <View style={styles.metalSelector}>
              <TouchableOpacity
                onPress={() => setSelectedMetal('gold')}
                style={[
                  styles.metalButton,
                  { borderColor: colors.border },
                  selectedMetal === 'gold' && { borderColor: '#FFD700', backgroundColor: 'rgba(255, 215, 0, 0.1)' }
                ]}
              >
                <Ionicons name="diamond" size={20} color="#FFD700" />
                <Text style={[styles.metalButtonText, { color: colors.text }]}>Gold</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setSelectedMetal('silver')}
                style={[
                  styles.metalButton,
                  { borderColor: colors.border },
                  selectedMetal === 'silver' && { borderColor: '#C0C0C0', backgroundColor: 'rgba(192, 192, 192, 0.1)' }
                ]}
              >
                <Ionicons name="medal" size={20} color="#C0C0C0" />
                <Text style={[styles.metalButtonText, { color: colors.text }]}>Silver</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Amount Input */}
          <View style={styles.modalSection}>
            <Text style={[styles.modalLabel, { color: colors.text }]}>Investment Amount</Text>
            <View style={[styles.amountInput, { backgroundColor: colors.background, borderColor: colors.border }]}>
              <Text style={[styles.currencySymbol, { color: colors.text }]}>₹</Text>
              <TextInput
                style={[styles.amountField, { color: colors.text }]}
                placeholder="0"
                placeholderTextColor={colors.textSecondary}
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.quickAmounts}>
              {quickAmounts.map((value) => (
                <TouchableOpacity
                  key={value}
                  onPress={() => setAmount(value.toString())}
                  style={[styles.quickAmountButton, { backgroundColor: colors.background, borderColor: colors.border }]}
                >
                  <Text style={[styles.quickAmountText, { color: colors.text }]}>
                    ₹{value.toLocaleString('en-IN')}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Frequency Selection */}
          <View style={styles.modalSection}>
            <Text style={[styles.modalLabel, { color: colors.text }]}>Frequency</Text>
            <View style={styles.frequencySelector}>
              {frequencies.map((freq) => (
                <TouchableOpacity
                  key={freq.value}
                  onPress={() => setFrequency(freq.value)}
                  style={[
                    styles.frequencyButton,
                    { backgroundColor: colors.background, borderColor: colors.border },
                    frequency === freq.value && { borderColor: '#4A90E2', backgroundColor: 'rgba(74, 144, 226, 0.1)' }
                  ]}
                >
                  <Ionicons name={freq.icon} size={20} color={frequency === freq.value ? '#4A90E2' : colors.textSecondary} />
                  <Text style={[
                    styles.frequencyButtonText, 
                    { color: frequency === freq.value ? '#4A90E2' : colors.text }
                  ]}>
                    {freq.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Modal Buttons */}
          <View style={styles.modalButtons}>
            <TouchableOpacity
              onPress={() => setShowCreateModal(false)}
              style={[styles.modalButton, styles.cancelButton, { borderColor: colors.border }]}
            >
              <Text style={[styles.modalButtonText, { color: colors.textSecondary }]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleCreatePlan}
              disabled={!amount || parseFloat(amount) <= 0 || loading}
              style={[styles.modalButton, (!amount || parseFloat(amount) <= 0) && styles.disabledButton]}
            >
              <LinearGradient
                colors={['#10B981', '#059669']}
                style={styles.confirmButton}
              >
                <Text style={styles.confirmButtonText}>
                  {loading ? 'Creating...' : 'Create Plan'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  headerSubtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
    marginTop: 5,
    textAlign: 'center',
  },
  content: {
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  createPlanButton: {
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  createPlanGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 15,
  },
  createPlanText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 10,
  },
  plansList: {
    gap: 15,
  },
  planCard: {
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  planIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  planDetails: {
    flex: 1,
  },
  planTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  planFrequency: {
    fontSize: 14,
    marginTop: 2,
  },
  planInfo: {
    gap: 8,
  },
  planInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planInfoLabel: {
    fontSize: 14,
  },
  planInfoValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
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
  benefitsList: {
    gap: 20,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  benefitIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  benefitContent: {
    flex: 1,
  },
  benefitTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  benefitDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  modal: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0,
  },
  modalContent: {
    width: '90%',
    maxHeight: '80%',
    padding: 20,
    borderRadius: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  modalSection: {
    marginBottom: 20,
  },
  modalLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  metalSelector: {
    flexDirection: 'row',
    gap: 10,
  },
  metalButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 2,
  },
  metalButtonText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  amountInput: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 10,
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
  amountField: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
  },
  quickAmounts: {
    flexDirection: 'row',
    gap: 8,
  },
  quickAmountButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  quickAmountText: {
    fontSize: 12,
    fontWeight: '600',
  },
  frequencySelector: {
    flexDirection: 'row',
    gap: 10,
  },
  frequencyButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 2,
  },
  frequencyButtonText: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 15,
    marginTop: 20,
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
  disabledButton: {
    opacity: 0.5,
  },
});