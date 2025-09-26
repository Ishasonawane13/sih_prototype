import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LocalStorageService, { User } from '../services/LocalStorageService';

interface OnboardingScreenProps {
    onComplete: (user: User) => void;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
    const [name, setName] = useState('');
    const [mobile, setMobile] = useState('');
    const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');
    const [isLoading, setIsLoading] = useState(false);

    const storageService = LocalStorageService.getInstance();

    // Gender options with icons
    const genderOptions = [
        {
            key: 'male' as const,
            icon: 'man',
            label: 'पुरुष / Male',
            color: '#4A90E2',
        },
        {
            key: 'female' as const,
            icon: 'woman',
            label: 'महिला / Female',
            color: '#F5A623',
        },
        {
            key: 'other' as const,
            icon: 'people',
            label: 'अन्य / Other',
            color: '#7ED321',
        },
    ];

    const handleSave = async () => {
        // Validation
        if (!name.trim()) {
            Alert.alert(
                'नाम आवश्यक / Name Required',
                'कृपया अपना नाम डालें / Please enter your name',
            );
            return;
        }

        if (!mobile.trim()) {
            Alert.alert(
                'मोबाइल नंबर आवश्यक / Mobile Required',
                'कृपया मोबाइल नंबर डालें / Please enter mobile number',
            );
            return;
        }

        // Basic mobile validation (10 digits)
        if (!/^\d{10}$/.test(mobile.trim())) {
            Alert.alert(
                'गलत मोबाइल नंबर / Invalid Mobile',
                'कृपया 10 अंकों का मोबाइल नंबर डालें / Please enter 10 digit mobile number',
            );
            return;
        }

        setIsLoading(true);

        try {
            const user = await storageService.saveMainUser({
                name: name.trim(),
                mobile: mobile.trim(),
                gender,
            });

            Alert.alert(
                'सफल / Success',
                'आपकी जानकारी सेव हो गई / Your information has been saved',
                [
                    {
                        text: 'ठीक है / OK',
                        onPress: () => onComplete(user),
                    },
                ],
            );
        } catch (error) {
            console.error('Error saving user:', error);
            Alert.alert(
                'त्रुटि / Error',
                'कुछ गलत हुआ, कृपया दोबारा कोशिश करें / Something went wrong, please try again',
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}>
                <ScrollView contentContainerStyle={styles.scrollContainer}>
                    {/* Header */}
                    <View style={styles.header}>
                        <Icon name="health-and-safety" size={80} color="#4A90E2" />
                        <Text style={styles.title}>स्वास्थ्य सहायक</Text>
                        <Text style={styles.subtitle}>Health Assistant</Text>
                        <Text style={styles.description}>
                            अपनी जानकारी डालें / Enter your information
                        </Text>
                    </View>

                    {/* Form */}
                    <View style={styles.form}>
                        {/* Name Input */}
                        <View style={styles.inputContainer}>
                            <View style={styles.inputHeader}>
                                <Icon name="person" size={24} color="#4A90E2" />
                                <Text style={styles.inputLabel}>नाम / Name *</Text>
                            </View>
                            <TextInput
                                style={styles.textInput}
                                value={name}
                                onChangeText={setName}
                                placeholder="अपना नाम डालें / Enter your name"
                                placeholderTextColor="#999"
                                autoCapitalize="words"
                            />
                        </View>

                        {/* Mobile Input */}
                        <View style={styles.inputContainer}>
                            <View style={styles.inputHeader}>
                                <Icon name="phone" size={24} color="#4A90E2" />
                                <Text style={styles.inputLabel}>मोबाइल / Mobile *</Text>
                            </View>
                            <TextInput
                                style={styles.textInput}
                                value={mobile}
                                onChangeText={setMobile}
                                placeholder="मोबाइल नंबर / Mobile number"
                                placeholderTextColor="#999"
                                keyboardType="numeric"
                                maxLength={10}
                            />
                        </View>

                        {/* Gender Selection */}
                        <View style={styles.inputContainer}>
                            <View style={styles.inputHeader}>
                                <Icon name="wc" size={24} color="#4A90E2" />
                                <Text style={styles.inputLabel}>लिंग / Gender *</Text>
                            </View>
                            <View style={styles.genderContainer}>
                                {genderOptions.map(option => (
                                    <TouchableOpacity
                                        key={option.key}
                                        style={[
                                            styles.genderOption,
                                            {
                                                backgroundColor:
                                                    gender === option.key ? option.color : '#f5f5f5',
                                                borderColor: gender === option.key ? option.color : '#ddd',
                                            },
                                        ]}
                                        onPress={() => setGender(option.key)}>
                                        <Icon
                                            name={option.icon}
                                            size={32}
                                            color={gender === option.key ? 'white' : option.color}
                                        />
                                        <Text
                                            style={[
                                                styles.genderText,
                                                { color: gender === option.key ? 'white' : '#333' },
                                            ]}>
                                            {option.label}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    </View>

                    {/* Save Button */}
                    <TouchableOpacity
                        style={[styles.saveButton, isLoading && styles.saveButtonDisabled]}
                        onPress={handleSave}
                        disabled={isLoading}>
                        <Icon name="save" size={24} color="white" />
                        <Text style={styles.saveButtonText}>
                            {isLoading ? 'सेव हो रहा है...' : 'सेव करें / Save'}
                        </Text>
                    </TouchableOpacity>

                    {/* Info Text */}
                    <Text style={styles.infoText}>
                        * आवश्यक फील्ड / Required fields
                    </Text>
                    <Text style={styles.infoText}>
                        आपकी जानकारी सुरक्षित रूप से आपके फोन में सेव होगी
                    </Text>
                    <Text style={styles.infoTextEn}>
                        Your information will be saved securely on your phone
                    </Text>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    keyboardView: {
        flex: 1,
    },
    scrollContainer: {
        flexGrow: 1,
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
        paddingTop: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginTop: 10,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 20,
        color: '#4A90E2',
        fontWeight: '600',
        marginTop: 5,
    },
    description: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginTop: 10,
        lineHeight: 22,
    },
    form: {
        flex: 1,
    },
    inputContainer: {
        marginBottom: 25,
    },
    inputHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    inputLabel: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2c3e50',
        marginLeft: 10,
    },
    textInput: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 15,
        fontSize: 16,
        borderWidth: 2,
        borderColor: '#e0e0e0',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    genderContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
    },
    genderOption: {
        flex: 1,
        alignItems: 'center',
        padding: 15,
        borderRadius: 12,
        borderWidth: 2,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    genderText: {
        fontSize: 14,
        fontWeight: '600',
        marginTop: 8,
        textAlign: 'center',
    },
    saveButton: {
        backgroundColor: '#27ae60',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 18,
        borderRadius: 12,
        marginTop: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    saveButtonDisabled: {
        backgroundColor: '#95a5a6',
    },
    saveButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    infoText: {
        fontSize: 12,
        color: '#666',
        textAlign: 'center',
        marginTop: 10,
        lineHeight: 16,
    },
    infoTextEn: {
        fontSize: 12,
        color: '#666',
        textAlign: 'center',
        marginTop: 5,
        lineHeight: 16,
        fontStyle: 'italic',
    },
});

export default OnboardingScreen;