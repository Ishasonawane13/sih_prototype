import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    Alert,
} from 'react-native';
import FamilyVaultScreen, { FamilyMember } from './src/screens/FamilyVaultScreen';
import MemberQRScreen from './src/screens/MemberQRScreen';
import MemberProfileScreen from './src/screens/MemberProfileScreen';
import QRScannerScreen from './src/screens/QRScannerScreen';

function App(): React.JSX.Element {
    const [currentScreen, setCurrentScreen] = useState<'home' | 'familyVault' | 'memberQR' | 'profile' | 'scanner'>('home');
    const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);

    const showFeature = (feature: string) => {
        Alert.alert(
            'Healthcare Feature',
            `${feature} is now available for migrants and low-literacy users!`,
        );
    };

    const navigateToFamilyVault = () => {
        setCurrentScreen('familyVault');
    };

    const openMemberQR = (member: FamilyMember) => {
        setSelectedMember(member);
        setCurrentScreen('memberQR');
    };

    const openMemberProfile = (member: FamilyMember) => {
        setSelectedMember(member);
        setCurrentScreen('profile');
    };

    const openScanner = () => {
        setCurrentScreen('scanner');
    };

    const navigateToHome = () => {
        setCurrentScreen('home');
    };

    if (currentScreen === 'familyVault') {
        return (
            <SafeAreaView style={styles.container}>
                <StatusBar backgroundColor="#4A90E2" barStyle="light-content" />

                {/* Back Button */}
                <TouchableOpacity style={styles.backButton} onPress={navigateToHome}>
                    <Text style={styles.backIcon}>←</Text>
                    <Text style={styles.backText}>वापस / Back</Text>
                </TouchableOpacity>

                <FamilyVaultScreen onShowQR={openMemberQR} onOpenProfile={openMemberProfile} />
            </SafeAreaView>
        );
    }

    if (currentScreen === 'memberQR' && selectedMember) {
        return (
            <MemberQRScreen
                member={selectedMember}
                onClose={() => setCurrentScreen('familyVault')}
                onOpenProfile={openMemberProfile}
            />
        );
    }

    if (currentScreen === 'profile' && selectedMember) {
        return (
            <MemberProfileScreen
                member={selectedMember}
                onBack={() => setCurrentScreen('familyVault')}
            />
        );
    }

    if (currentScreen === 'scanner') {
        return (
            <QRScannerScreen
                onBack={() => setCurrentScreen('home')}
                onMockScan={(data) => {
                    // Basic parse: expecting pattern HEALTH_APP_USER: or similar
                    Alert.alert('Scan Received', data, [{ text: 'OK', onPress: () => setCurrentScreen('home') }]);
                }}
            />
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor="#4A90E2" barStyle="light-content" />

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerIcon}>🏥</Text>
                <Text style={styles.headerTitle}>स्वास्थ्य सहायक</Text>
                <Text style={styles.headerSubtitle}>Healthcare Assistant</Text>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Main Features */}
                <View style={styles.featuresContainer}>
                    <Text style={styles.sectionTitle}>🌟 मुख्य सुविधाएं / Main Features</Text>

                    <TouchableOpacity style={styles.featureCard} onPress={() => showFeature('Voice AI Doctor')}>
                        <Text style={styles.featureIcon}>🗣️</Text>
                        <View style={styles.featureText}>
                            <Text style={styles.featureTitle}>आवाज़ चिकित्सक / Voice AI Doctor</Text>
                            <Text style={styles.featureDesc}>Speak your symptoms in Hindi/English</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.featureCard} onPress={() => showFeature('QR Medical Records')}>
                        <Text style={styles.featureIcon}>📱</Text>
                        <View style={styles.featureText}>
                            <Text style={styles.featureTitle}>QR मेडिकल रिकॉर्ड / QR Medical Records</Text>
                            <Text style={styles.featureDesc}>Instant access to health history</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.featureCard} onPress={() => showFeature('Visual Prescriptions')}>
                        <Text style={styles.featureIcon}>💊</Text>
                        <View style={styles.featureText}>
                            <Text style={styles.featureTitle}>चित्रित दवाएं / Visual Prescriptions</Text>
                            <Text style={styles.featureDesc}>Picture-based medicine guidance</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.featureCard, styles.highlightedCard]}
                        onPress={navigateToFamilyVault}>
                        <Text style={styles.featureIcon}>👨‍👩‍👧‍👦</Text>
                        <View style={styles.featureText}>
                            <Text style={styles.featureTitle}>पारिवारिक स्वास्थ्य / Family Health Vault</Text>
                            <Text style={styles.featureDesc}>✨ NEW! Manage entire family's health</Text>
                        </View>
                        <Text style={styles.arrowIcon}>→</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.featureCard} onPress={openScanner}>
                        <Text style={styles.featureIcon}>🔍</Text>
                        <View style={styles.featureText}>
                            <Text style={styles.featureTitle}>QR स्कैन / Scan QR</Text>
                            <Text style={styles.featureDesc}>Open a member profile from QR</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* STEP 2 Completion Badge */}
                <View style={styles.stepCard}>
                    <Text style={styles.stepIcon}>🎉</Text>
                    <Text style={styles.stepTitle}>STEP 2 COMPLETE!</Text>
                    <Text style={styles.stepSubtitle}>Family Vault System Ready</Text>
                    <Text style={styles.stepDesc}>
                        ✅ Family member cards with icons{'\n'}
                        ✅ Add family member modal{'\n'}
                        ✅ Unique QR codes per member{'\n'}
                        ✅ Local storage persistence{'\n'}
                        ✅ Bilingual Hindi/English support{'\n'}
                        🚧 STEP 3 IN PROGRESS: QR display + profile linkage
                    </Text>
                </View>

                {/* Success Message */}
                <View style={styles.successCard}>
                    <Text style={styles.successIcon}>✅</Text>
                    <Text style={styles.successTitle}>सफलतापूर्वक कॉन्फ़िगर किया गया!</Text>
                    <Text style={styles.successSubtitle}>Successfully Configured!</Text>
                    <Text style={styles.successDesc}>
                        Healthcare app ready for migrants and low-literacy users with offline support.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#4A90E2',
    },
    backIcon: {
        fontSize: 20,
        color: 'white',
        marginRight: 10,
    },
    backText: {
        fontSize: 16,
        color: 'white',
        fontWeight: '600',
    },
    header: {
        backgroundColor: '#4A90E2',
        alignItems: 'center',
        paddingVertical: 20,
        paddingHorizontal: 15,
    },
    headerIcon: {
        fontSize: 50,
        marginBottom: 10,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center',
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#E8F4FD',
        marginTop: 5,
    },
    content: {
        flex: 1,
        padding: 15,
    },
    featuresContainer: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 15,
        textAlign: 'center',
    },
    featureCard: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 20,
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    highlightedCard: {
        borderWidth: 2,
        borderColor: '#27ae60',
        backgroundColor: '#f0fff4',
    },
    featureIcon: {
        fontSize: 40,
        marginRight: 15,
    },
    featureText: {
        flex: 1,
    },
    featureTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 5,
    },
    featureDesc: {
        fontSize: 14,
        color: '#666',
    },
    arrowIcon: {
        fontSize: 24,
        color: '#27ae60',
        fontWeight: 'bold',
    },
    stepCard: {
        backgroundColor: '#fff3cd',
        borderRadius: 15,
        padding: 20,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#ffc107',
        marginBottom: 20,
    },
    stepIcon: {
        fontSize: 50,
        marginBottom: 10,
    },
    stepTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#856404',
        marginBottom: 5,
    },
    stepSubtitle: {
        fontSize: 16,
        color: '#856404',
        marginBottom: 15,
    },
    stepDesc: {
        fontSize: 14,
        color: '#856404',
        textAlign: 'center',
        lineHeight: 22,
    },
    successCard: {
        backgroundColor: '#d4edda',
        borderRadius: 15,
        padding: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#c3e6cb',
    },
    successIcon: {
        fontSize: 50,
        marginBottom: 10,
    },
    successTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#155724',
        marginBottom: 5,
    },
    successSubtitle: {
        fontSize: 16,
        color: '#155724',
        marginBottom: 10,
    },
    successDesc: {
        fontSize: 14,
        color: '#155724',
        textAlign: 'center',
        lineHeight: 20,
    },
});

export default App;