import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'react-native-uuid';

// User data structure
export interface User {
    id: string;
    name: string;
    mobile: string;
    gender: 'male' | 'female' | 'other';
    relation?: string; // For family members
    qrCode: string;
    createdAt: string;
    isMainUser: boolean;
}

class LocalStorageService {
    private static instance: LocalStorageService;
    private readonly USERS_KEY = 'healthcare_users';
    private readonly MAIN_USER_KEY = 'main_user_id';

    static getInstance(): LocalStorageService {
        if (!LocalStorageService.instance) {
            LocalStorageService.instance = new LocalStorageService();
        }
        return LocalStorageService.instance;
    }

    // Generate unique QR code data for user
    private generateQRCode(userId: string): string {
        return `HEALTH_APP_USER:${userId}:${Date.now()}`;
    }

    // Save main user (first time setup)
    async saveMainUser(userData: {
        name: string;
        mobile: string;
        gender: 'male' | 'female' | 'other';
    }): Promise<User> {
        try {
            const userId = uuidv4();
            const user: User = {
                id: userId,
                name: userData.name,
                mobile: userData.mobile,
                gender: userData.gender,
                qrCode: this.generateQRCode(userId),
                createdAt: new Date().toISOString(),
                isMainUser: true,
            };

            // Save main user
            await AsyncStorage.setItem(this.MAIN_USER_KEY, userId);

            // Save to users list
            const users = await this.getAllUsers();
            users.push(user);
            await AsyncStorage.setItem(this.USERS_KEY, JSON.stringify(users));

            return user;
        } catch (error) {
            console.error('Error saving main user:', error);
            throw error;
        }
    }

    // Add family member
    async addFamilyMember(userData: {
        name: string;
        gender: 'male' | 'female' | 'other';
        relation: string;
    }): Promise<User> {
        try {
            const userId = uuidv4();
            const user: User = {
                id: userId,
                name: userData.name,
                mobile: '', // Family members don't need mobile
                gender: userData.gender,
                relation: userData.relation,
                qrCode: this.generateQRCode(userId),
                createdAt: new Date().toISOString(),
                isMainUser: false,
            };

            const users = await this.getAllUsers();
            users.push(user);
            await AsyncStorage.setItem(this.USERS_KEY, JSON.stringify(users));

            return user;
        } catch (error) {
            console.error('Error adding family member:', error);
            throw error;
        }
    }

    // Get all users
    async getAllUsers(): Promise<User[]> {
        try {
            const usersData = await AsyncStorage.getItem(this.USERS_KEY);
            return usersData ? JSON.parse(usersData) : [];
        } catch (error) {
            console.error('Error getting users:', error);
            return [];
        }
    }

    // Get main user
    async getMainUser(): Promise<User | null> {
        try {
            const mainUserId = await AsyncStorage.getItem(this.MAIN_USER_KEY);
            if (!mainUserId) return null;

            const users = await this.getAllUsers();
            return users.find(user => user.id === mainUserId) || null;
        } catch (error) {
            console.error('Error getting main user:', error);
            return null;
        }
    }

    // Check if app is first time opened
    async isFirstTimeUser(): Promise<boolean> {
        try {
            const mainUser = await this.getMainUser();
            return !mainUser;
        } catch (error) {
            console.error('Error checking first time user:', error);
            return true;
        }
    }

    // Get user by ID
    async getUserById(userId: string): Promise<User | null> {
        try {
            const users = await this.getAllUsers();
            return users.find(user => user.id === userId) || null;
        } catch (error) {
            console.error('Error getting user by ID:', error);
            return null;
        }
    }

    // Update user
    async updateUser(userId: string, updates: Partial<User>): Promise<User | null> {
        try {
            const users = await this.getAllUsers();
            const userIndex = users.findIndex(user => user.id === userId);

            if (userIndex === -1) return null;

            users[userIndex] = { ...users[userIndex], ...updates };
            await AsyncStorage.setItem(this.USERS_KEY, JSON.stringify(users));

            return users[userIndex];
        } catch (error) {
            console.error('Error updating user:', error);
            return null;
        }
    }

    // Clear all data (for testing)
    async clearAllData(): Promise<void> {
        try {
            await AsyncStorage.removeItem(this.USERS_KEY);
            await AsyncStorage.removeItem(this.MAIN_USER_KEY);
        } catch (error) {
            console.error('Error clearing data:', error);
        }
    }
}

export default LocalStorageService;