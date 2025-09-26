import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';

interface Props {
  onBack: () => void;
  onMockScan: (data: string) => void;
}

// Placeholder screen – real implementation would use camera + barcode scanner library
const QRScannerScreen: React.FC<Props> = ({ onBack, onMockScan }) => {
  const samplePayload = 'HEALTH_APP_USER_SAMPLE:demo-member-id';
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>QR स्कैन / Scan QR</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.icon}>📷</Text>
        <Text style={styles.helper}>Point camera at family member QR code</Text>
        <TouchableOpacity style={styles.mockBtn} onPress={() => onMockScan(samplePayload)}>
          <Text style={styles.mockText}>🔍 Mock Scan (Demo)</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: '#4A90E2' },
  backBtn: { marginRight: 10 },
  backText: { fontSize: 24, color: 'white' },
  title: { fontSize: 18, color: 'white', fontWeight: 'bold' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 },
  icon: { fontSize: 100, marginBottom: 20 },
  helper: { fontSize: 16, color: '#555', textAlign: 'center', marginBottom: 30 },
  mockBtn: { backgroundColor: '#27ae60', paddingVertical: 14, paddingHorizontal: 28, borderRadius: 12 },
  mockText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});

export default QRScannerScreen;
