import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Modal,
    TextInput,
    Alert,
    SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// QR Code generator (simplified for demo)
const generateQRCode = (userId: string): string => {
    return `HEALTH_APP_USER:${userId}:${Date.now()}`;
};

const generateUniqueId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export interface FamilyMember {
    id: string;
    name: string;
    gender: 'male' | 'female' | 'other';
    relation: string;
    qrCode: string;
    isMainUser: boolean;
}

const STORAGE_KEY = 'healthcare_family_members';

interface Props {
    onShowQR?: (member: FamilyMember) => void;
    onOpenProfile?: (member: FamilyMember) => void;
}

const FamilyVaultScreen: React.FC<Props> = ({ onShowQR, onOpenProfile }) => {
    const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newMemberName, setNewMemberName] = useState('');
    const [newMemberGender, setNewMemberGender] = useState<'male' | 'female' | 'other'>('male');
    const [newMemberRelation, setNewMemberRelation] = useState('');

    // Predefined relations for easy selection
    const relations = [
        { key: 'spouse', label: 'पति/पत्नी / Spouse', icon: '💑' },
        { key: 'son', label: 'बेटा / Son', icon: '👦' },
        { key: 'daughter', label: 'बेटी / Daughter', icon: '👧' },
        { key: 'father', label: 'पिता / Father', icon: '👨' },
        { key: 'mother', label: 'माता / Mother', icon: '👩' },
        { key: 'brother', label: 'भाई / Brother', icon: '👨‍🦱' },
        { key: 'sister', label: 'बहन / Sister', icon: '👩‍🦱' },
        { key: 'other', label: 'अन्य / Other', icon: '👤' },
    ];

    const genderOptions = [
        { key: 'male' as const, icon: '👨', label: 'पुरुष / Male', color: '#4A90E2' },
        { key: 'female' as const, icon: '👩', label: 'महिला / Female', color: '#F5A623' },
        { key: 'other' as const, icon: '👤', label: 'अन्य / Other', color: '#7ED321' },
    ];

    // Load family data on component mount
    useEffect(() => {
        loadFamilyData();
    }, []);

    const loadFamilyData = async () => {
        try {
            const stored = await AsyncStorage.getItem(STORAGE_KEY);
            if (stored) {
                setFamilyMembers(JSON.parse(stored));
            } else {
                // Create main user if none exists
                const mainUser: FamilyMember = {
                    id: generateUniqueId(),
                    name: 'मुख्य उपयोगकर्ता / Main User',
                    gender: 'male',
                    relation: 'self',
                    qrCode: generateQRCode('main_user'),
                    isMainUser: true,
                };
                const initialFamily = [mainUser];
                setFamilyMembers(initialFamily);
                await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(initialFamily));
            }
        } catch (error) {
            console.error('Error loading family data:', error);
        }
    };

    const saveFamilyData = async (members: FamilyMember[]) => {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(members));
        } catch (error) {
            console.error('Error saving family data:', error);
        }
    };

    const addFamilyMember = async () => {
        if (!newMemberName.trim()) {
            Alert.alert('नाम आवश्यक / Name Required', 'कृपया नाम डालें / Please enter name');
            return;
        }

        if (!newMemberRelation) {
            Alert.alert('रिश्ता आवश्यक / Relation Required', 'कृपया रिश्ता चुनें / Please select relation');
            return;
        }

        const newMember: FamilyMember = {
            id: generateUniqueId(),
            name: newMemberName.trim(),
            gender: newMemberGender,
            relation: newMemberRelation,
            qrCode: generateQRCode(generateUniqueId()),
            isMainUser: false,
        };

        const updatedFamily = [...familyMembers, newMember];
        setFamilyMembers(updatedFamily);
        await saveFamilyData(updatedFamily);

        // Reset form
        setNewMemberName('');
        setNewMemberGender('male');
        setNewMemberRelation('');
        setShowAddModal(false);

        Alert.alert(
            'सफल / Success!',
            `${newMember.name} को परिवार में जोड़ा गया / ${newMember.name} added to family!`,
        );
    };

    const showQRCode = (member: FamilyMember) => {
        if (onShowQR) {
            onShowQR(member);
            return;
        }
        Alert.alert(
            `${member.name} का QR कोड / QR Code`,
            `QR Data: ${member.qrCode}\n\nयह QR कोड डॉक्टर को स्कैन करने के लिए दिखाएं\nShow this QR code to doctor for scanning`,
            [{ text: 'ठीक है / OK', style: 'default' }],
        );
    };

    const getGenderIcon = (gender: string) => {
        switch (gender) {
            case 'male': return '👨';
            case 'female': return '👩';
            default: return '👤';
        }
    };

    const getRelationIcon = (relation: string) => {
        const relationMap: { [key: string]: string } = {
            self: '🏠',
            spouse: '💑',
            son: '👦',
            daughter: '👧',
            father: '👨',
            mother: '👩',
            brother: '👨‍🦱',
            sister: '👩‍🦱',
            other: '👤',
        };
        return relationMap[relation] || '👤';
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerIcon}>👨‍👩‍👧‍👦</Text>
                <Text style={styles.headerTitle}>पारिवारिक स्वास्थ्य तिजोरी</Text>
                <Text style={styles.headerSubtitle}>Family Health Vault</Text>
            </View>

            {/* Family Members List */}
            <ScrollView style={styles.familyList} showsVerticalScrollIndicator={false}>
                {familyMembers.map(member => (
                    <View key={member.id} style={[
                        styles.memberCard,
                        member.isMainUser && styles.mainUserCard
                    ]}>
                        <View style={styles.memberInfo}>
                            <View style={styles.memberIconContainer}>
                                <Text style={styles.memberGenderIcon}>{getGenderIcon(member.gender)}</Text>
                                <Text style={styles.memberRelationIcon}>{getRelationIcon(member.relation)}</Text>
                            </View>

                            <View style={styles.memberDetails}>
                                <Text style={styles.memberName}>{member.name}</Text>
                                <Text style={styles.memberRelation}>
                                    {member.isMainUser ? 'मुख्य उपयोगकर्ता / Main User' : member.relation}
                                </Text>
                            </View>
                        </View>

                        <View style={{ flexDirection: 'row' }}>
                            <TouchableOpacity
                                style={styles.qrButton}
                                onPress={() => showQRCode(member)}>
                                <Text style={styles.qrIcon}>📱</Text>
                                <Text style={styles.qrText}>QR</Text>
                            </TouchableOpacity>
                            {onOpenProfile && (
                                <TouchableOpacity
                                    style={[styles.qrButton, { backgroundColor: '#8e44ad', marginLeft: 8 }]}
                                    onPress={() => onOpenProfile(member)}>
                                    <Text style={styles.qrIcon}>📂</Text>
                                    <Text style={styles.qrText}>INFO</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                ))}
            </ScrollView>

            {/* Add Family Member Button */}
            <TouchableOpacity
                style={styles.addButton}
                onPress={() => setShowAddModal(true)}>
                <Text style={styles.addButtonIcon}>➕</Text>
                <Text style={styles.addButtonText}>परिवार का सदस्य जोड़ें / Add Family Member</Text>
            </TouchableOpacity>

            {/* Add Member Modal */}
            <Modal
                visible={showAddModal}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setShowAddModal(false)}>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>नया सदस्य जोड़ें / Add New Member</Text>

                        {/* Name Input */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>👤 नाम / Name *</Text>
                            <TextInput
                                style={styles.textInput}
                                value={newMemberName}
                                onChangeText={setNewMemberName}
                                placeholder="नाम डालें / Enter name"
                                placeholderTextColor="#999"
                            />
                        </View>

                        {/* Gender Selection */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>⚧ लिंग / Gender *</Text>
                            <View style={styles.optionsContainer}>
                                {genderOptions.map(option => (
                                    <TouchableOpacity
                                        key={option.key}
                                        style={[
                                            styles.optionButton,
                                            newMemberGender === option.key && { backgroundColor: option.color }
                                        ]}
                                        onPress={() => setNewMemberGender(option.key)}>
                                        <Text style={styles.optionIcon}>{option.icon}</Text>
                                        <Text style={[
                                            styles.optionText,
                                            newMemberGender === option.key && { color: 'white' }
                                        ]}>
                                            {option.key}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Relation Selection */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>👪 रिश्ता / Relation *</Text>
                            <ScrollView style={styles.relationsScroll} showsVerticalScrollIndicator={false}>
                                {relations.map(relation => (
                                    <TouchableOpacity
                                        key={relation.key}
                                        style={[
                                            styles.relationButton,
                                            newMemberRelation === relation.key && styles.selectedRelation
                                        ]}
                                        onPress={() => setNewMemberRelation(relation.key)}>
                                        <Text style={styles.relationIcon}>{relation.icon}</Text>
                                        <Text style={[
                                            styles.relationText,
                                            newMemberRelation === relation.key && styles.selectedRelationText
                                        ]}>
                                            {relation.label}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        {/* Modal Buttons */}
                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => setShowAddModal(false)}>
                                <Text style={styles.cancelButtonText}>रद्द करें / Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.saveButton}
                                onPress={addFamilyMember}>
                                <Text style={styles.saveButtonText}>सेव करें / Save</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        alignItems: 'center',
        padding: 20,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    headerIcon: {
        fontSize: 60,
        marginBottom: 10,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2c3e50',
        textAlign: 'center',
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#666',
        marginTop: 5,
    },
    familyList: {
        flex: 1,
        padding: 15,
    },
    memberCard: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    mainUserCard: {
        borderWidth: 2,
        borderColor: '#4A90E2',
        backgroundColor: '#f0f7ff',
    },
    memberInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    memberIconContainer: {
        alignItems: 'center',
        marginRight: 15,
    },
    memberGenderIcon: {
        fontSize: 32,
    },
    memberRelationIcon: {
        fontSize: 16,
        marginTop: 5,
    },
    memberDetails: {
        flex: 1,
    },
    memberName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 5,
    },
    memberRelation: {
        fontSize: 14,
        color: '#666',
    },
    qrButton: {
        alignItems: 'center',
        backgroundColor: '#27ae60',
        borderRadius: 10,
        padding: 10,
        minWidth: 50,
    },
    qrIcon: {
        fontSize: 20,
    },
    qrText: {
        fontSize: 12,
        color: 'white',
        fontWeight: 'bold',
        marginTop: 2,
    },
    addButton: {
        backgroundColor: '#4A90E2',
        margin: 15,
        padding: 18,
        borderRadius: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    addButtonIcon: {
        fontSize: 24,
        marginRight: 10,
    },
    addButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 20,
        maxHeight: '80%',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2c3e50',
        textAlign: 'center',
        marginBottom: 20,
    },
    inputContainer: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 10,
    },
    textInput: {
        backgroundColor: '#f8f9fa',
        borderRadius: 10,
        padding: 15,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    optionsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    optionButton: {
        flex: 1,
        alignItems: 'center',
        padding: 12,
        borderRadius: 10,
        backgroundColor: '#f8f9fa',
        marginHorizontal: 5,
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    optionIcon: {
        fontSize: 24,
        marginBottom: 5,
    },
    optionText: {
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'capitalize',
    },
    relationsScroll: {
        maxHeight: 200,
    },
    relationButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 10,
        backgroundColor: '#f8f9fa',
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    selectedRelation: {
        backgroundColor: '#4A90E2',
        borderColor: '#4A90E2',
    },
    relationIcon: {
        fontSize: 20,
        marginRight: 12,
    },
    relationText: {
        fontSize: 14,
        color: '#2c3e50',
    },
    selectedRelationText: {
        color: 'white',
        fontWeight: 'bold',
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
    },
    cancelButton: {
        flex: 1,
        padding: 15,
        borderRadius: 10,
        backgroundColor: '#e74c3c',
        marginRight: 10,
    },
    cancelButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    saveButton: {
        flex: 1,
        padding: 15,
        borderRadius: 10,
        backgroundColor: '#27ae60',
        marginLeft: 10,
    },
    saveButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});

export default FamilyVaultScreen;