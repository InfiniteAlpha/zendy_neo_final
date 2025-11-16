import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import StripeService, { PRICE_IDS } from '../../services/stripe.service';
import { supabase } from '../../lib/supabase';

type SubscriptionModalProps = {
  visible: boolean;
  onClose: () => void;
  userId: string;
};

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ visible, onClose, userId }) => {
  const [subscriptionStatus, setSubscriptionStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchSubscriptionStatus() {
      try {
        setLoading(true);
        const status = await StripeService.getSubscriptionStatus(userId);
        setSubscriptionStatus(status);
      } catch (error) {
        Alert.alert('Error', 'Failed to fetch subscription status.');
      } finally {
        setLoading(false);
      }
    }
    if (visible && userId) {
      fetchSubscriptionStatus();
    }
  }, [visible, userId]);

  async function handleSubscribe() {
    setLoading(true);
    try {
      if (!userId) {
        Alert.alert('Error', 'User not logged in.');
        return;
      }
      // Create customer if not exists
      const userResponse = await supabase.auth.getUser();
      const email = userResponse.data.user?.email;
      if (!email) {
        Alert.alert('Error', 'User email not found.');
        return;
      }
      await StripeService.createCustomer(userId, email);

      // Subscribe user to premium monthly plan
      const subscription = await StripeService.subscribe(userId, PRICE_IDS.PREMIUM_MONTHLY);

      // On success show confirmation
      Alert.alert('Success', 'Subscription successful! Enjoy premium features.');
      onClose();
    } catch (error: any) {
      Alert.alert('Subscription failed', error.message || 'Please try again later.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Upgrade to Premium</Text>
          {loading ? (
            <View style={styles.loading}>
              <ActivityIndicator size="large" color="#00aaff" />
              <Text>Processing...</Text>
            </View>
          ) : (
            <ScrollView>
              <Text style={styles.subtitle}>Feature Comparison</Text>
              <View style={styles.table}>
                <View style={[styles.tableRow, styles.tableHeader]}>
                  <Text style={styles.cell} />
                  <Text style={styles.cell}>Free</Text>
                  <Text style={styles.cell}>Premium</Text>
                </View>
                <View style={styles.tableRow}>
                  <Text style={styles.cell}>Habits Limit</Text>
                  <Text style={styles.cell}>3</Text>
                  <Text style={styles.cell}>Unlimited</Text>
                </View>
                <View style={styles.tableRow}>
                  <Text style={styles.cell}>Binaural Sessions/Week</Text>
                  <Text style={styles.cell}>5</Text>
                  <Text style={styles.cell}>Unlimited</Text>
                </View>
                <View style={styles.tableRow}>
                  <Text style={styles.cell}>Social Circles</Text>
                  <Text style={styles.cell}>Solo only</Text>
                  <Text style={styles.cell}>Full access</Text>
                </View>
                <View style={styles.tableRow}>
                  <Text style={styles.cell}>Apple Watch Timer</Text>
                  <Text style={styles.cell}>No</Text>
                  <Text style={styles.cell}>Yes</Text>
                </View>
              </View>
              {subscriptionStatus === 'active' ? (
                <Text style={styles.alreadyPremium}>You are already a premium subscriber.</Text>
              ) : (
                <TouchableOpacity style={styles.subscribeButton} onPress={handleSubscribe}>
                  <Text style={styles.subscribeButtonText}>Subscribe - $9.99 / month</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  subtitle: { fontSize: 18, fontWeight: '600', marginVertical: 12 },
  table: { borderWidth: 1, borderColor: '#ddd' },
  tableRow: { flexDirection: 'row' },
  tableHeader: { backgroundColor: '#00aaff' },
  cell: {
    flex: 1,
    padding: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    textAlign: 'center',
    color: '#333',
  },
  subscribeButton: {
    backgroundColor: '#0077cc',
    paddingVertical: 14,
    borderRadius: 10,
    marginVertical: 20,
  },
  subscribeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
  },
  closeButton: {
    paddingVertical: 12,
    borderRadius: 10,
    borderColor: '#0077cc',
    borderWidth: 1,
  },
  closeButtonText: {
    color: '#0077cc',
    fontWeight: '600',
    fontSize: 16,
    textAlign: 'center',
  },
  alreadyPremium: {
    color: '#009900',
    fontWeight: '600',
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 20,
  },
  loading: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SubscriptionModal;