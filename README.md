# Healthcare App for Migrants and Low-Access Users

A low-literacy-friendly, icon-heavy, AI-powered healthcare app that provides:

- 🏠 **Family Health Management** - One device, multiple users
- 📱 **QR-based Medical Records** - Secure, portable health data
- 🧠 **Voice-based AI Symptom Checker** - Multilingual support (Hindi/English)
- 👁️ **Visual & Audio Prescriptions** - Icon-heavy interface
- 🧑‍⚕️ **Doctor Approval Flow** - Professional oversight

## Key Features

### 🧩 User Model (No Login Required)
- Permanent local user with family vault system
- SQLite/AsyncStorage for offline functionality
- Auto-generated QR codes for each family member

### 🏠 Home Screen (Family Vault)
- Main user card with family member management
- Quick access to health summaries and prescriptions
- Simple add family member flow

### 🧭 Navigation Features
- 🧠 AI Disease Detection (Voice-based)
- 🧑‍⚕️ Doctor Voice Prescriptions
- 💊 Visual Prescription Cards
- ➕ Family Member Management

## Tech Stack

- **Framework**: React Native
- **Local Storage**: SQLite + AsyncStorage
- **Voice Recognition**: Google STT / Whisper API
- **QR Codes**: react-native-qrcode-svg
- **AI Backend**: OpenAI GPT-4 / Infermedica API
- **Doctor Panel**: Web dashboard (React + Firebase/Supabase)

## Project Structure

```
src/
├── components/          # Reusable UI components
├── screens/            # Main app screens
├── services/           # API and external services
├── utils/              # Helper functions
├── models/             # Data models
└── assets/             # Images, icons, sounds
```

## Getting Started

1. Install dependencies: `npm install`
2. Run on Android: `npx react-native run-android`
3. Run on iOS: `npx react-native run-ios`

## Contributing

This project is part of the Smart India Hackathon initiative focusing on accessible healthcare solutions.