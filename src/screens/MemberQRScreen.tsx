import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { FamilyMember } from './FamilyVaultScreen';

interface Props {
    member: FamilyMember;
    onClose: () => void;
    onOpenProfile: (member: FamilyMember) => void;
}

const MemberQRScreen: React.FC<Props> = ({ member, onClose, onOpenProfile }) => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={onClose} style={styles.backBtn}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.title}>QR कोड / QR Code</Text>
            </View>

            <View style={styles.content}>
                <Text style={styles.memberName}>{member.name}</Text>
                <View style={styles.qrWrapper}>
                    <QRCode value={member.qrCode} size={260} />
                </View>
                <Text style={styles.helper}>यह कोड डॉक्टर को दिखाएं / Show this code to doctor</Text>

                <TouchableOpacity style={styles.profileButton} onPress={() => onOpenProfile(member)}>
                    <Text style={styles.profileButtonText}>👤 Open Health Profile</Text>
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
    title: { fontSize: 20, color: 'white', fontWeight: 'bold' },
    content: { flex: 1, alignItems: 'center', padding: 30 },
    memberName: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#2c3e50', textAlign: 'center' },
    qrWrapper: { padding: 20, backgroundColor: 'white', borderRadius: 20, elevation: 6, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 10 },
    helper: { marginTop: 25, fontSize: 14, color: '#555', textAlign: 'center' },
    profileButton: { marginTop: 30, backgroundColor: '#27ae60', paddingVertical: 14, paddingHorizontal: 28, borderRadius: 12 },
    profileButtonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});

export default MemberQRScreen;
