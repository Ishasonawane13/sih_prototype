import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { FamilyMember } from './FamilyVaultScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface MedicalRecordEntry {
    id: string;
    date: string; // ISO date
    notes: string;
    type: 'visit' | 'prescription' | 'lab';
}

interface ProfileData {
    memberId: string;
    name: string;
    age?: number;
    history: MedicalRecordEntry[];
}

interface Props {
    member: FamilyMember;
    onBack: () => void;
}

const PROFILE_PREFIX = 'health_profile_';

const MemberProfileScreen: React.FC<Props> = ({ member, onBack }) => {
    const [profile, setProfile] = useState<ProfileData | null>(null);

    useEffect(() => {
        loadProfile();
    }, [member.id]);

    const loadProfile = async () => {
        const key = PROFILE_PREFIX + member.id;
        const stored = await AsyncStorage.getItem(key);
        if (stored) {
            setProfile(JSON.parse(stored));
        } else {
            const newProfile: ProfileData = {
                memberId: member.id,
                name: member.name,
                history: [],
            };
            await AsyncStorage.setItem(key, JSON.stringify(newProfile));
            setProfile(newProfile);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={onBack} style={styles.backBtn}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.title}>स्वास्थ्य प्रोफ़ाइल / Health Profile</Text>
            </View>
            <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
                <Text style={styles.name}>{member.name}</Text>
                <Text style={styles.meta}>Relation: {member.relation}</Text>
                <Text style={styles.meta}>Member ID: {member.id}</Text>
                <Text style={styles.sectionTitle}>Medical History</Text>
                {profile && profile.history.length === 0 && (
                    <View style={styles.emptyBox}>
                        <Text style={styles.emptyText}>No records yet. (history: [])</Text>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: { flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: '#4A90E2' },
    backBtn: { marginRight: 10 },
    backText: { fontSize: 24, color: 'white' },
    title: { fontSize: 18, color: 'white', fontWeight: 'bold' },
    name: { fontSize: 24, fontWeight: 'bold', color: '#2c3e50', marginBottom: 10 },
    meta: { fontSize: 14, color: '#555', marginBottom: 4 },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 25, marginBottom: 10, color: '#2c3e50' },
    emptyBox: { padding: 20, backgroundColor: '#f8f9fa', borderRadius: 12, borderWidth: 1, borderColor: '#e0e0e0' },
    emptyText: { textAlign: 'center', color: '#666' },
});

export default MemberProfileScreen;
