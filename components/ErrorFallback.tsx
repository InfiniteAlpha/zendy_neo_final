import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface Props {
  errorMsg: string;
  onRetry?: () => void;
}
const ErrorFallback: React.FC<Props> = ({ errorMsg, onRetry }) => (
  <View style={styles.container}>
    <Text style={styles.errTxt}>{errorMsg}</Text>
    {onRetry && (
      <TouchableOpacity style={styles.btn} onPress={onRetry}>
        <Text style={styles.btnTxt}>Retry</Text>
      </TouchableOpacity>
    )}
  </View>
);

const styles = StyleSheet.create({
  container: { marginTop: 16, alignItems: 'center' },
  errTxt: { color: '#DD2C00', fontSize: 16, marginBottom: 8 },
  btn: { backgroundColor: '#EEE', padding: 8, borderRadius: 4 },
  btnTxt: { color: '#444', fontWeight: 'bold' },
});
export default ErrorFallback;