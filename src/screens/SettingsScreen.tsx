import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import SubscriptionModal from '../components/SubscriptionModal';
import { supabase } from '../lib/supabase';

const SettingsScreen: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [userId, setUserId] = React.useState<string | null>(null);

  React.useEffect(() => {
    async function fetchUser() {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        setUserId(data.user.id);
      }
    }
    fetchUser();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <TouchableOpacity style={styles.subscribeButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.subscribeButtonText}>Subscribe</Text>
      </TouchableOpacity>
      {userId && (
        <SubscriptionModal visible={modalVisible} onClose={() => setModalVisible(false)} userId={userId} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f0f8ff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  subscribeButton: {
    backgroundColor: '#0077cc',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
  },
  subscribeButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});

export default SettingsScreen;