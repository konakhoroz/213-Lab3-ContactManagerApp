# Contact Manager App

A React Native application for managing contacts with features like adding, updating, deleting, and favoriting contacts. Includes search, sorting, and persistent storage using AsyncStorage.

# Features

Add, edit, and delete contacts

Mark contacts as favorites

Search contacts by name, email, or company

Sort contacts by name, company, or recently added

Persistent storage using AsyncStorage

Fully responsive UI with accessibility considerations

Tech Stack

React Native

React Navigation (Stack Navigator)

AsyncStorage for local persistence

Functional components with hooks (useState, useEffect, useCallback, useMemo)

Custom components: CustomInput, CustomButton, ContactListItem

# Prerequisites

Node.js (>= 18.x recommended)

npm or Yarn

React Native CLI

Android Studio (for Android) or Xcode (for iOS)

Emulator or physical device for testing

Getting Started
1. Clone the repository
git clone <repository-url>
cd contact-manager-app

2. Install dependencies

Using npm:

npm install


Or using Yarn:

yarn install

3. Start Metro bundler
npx react-native start

4. Run on Android
npx react-native run-android

5. Run on iOS
npx react-native run-ios


Make sure you have the iOS simulator running or a device connected.

# Folder Structure
src/
├─ components/
│  └─ common/           # Reusable components (CustomInput, CustomButton, etc.)
├─ screens/
│  ├─ AddContact/
│  ├─ ContactDetails/
│  └─ ContactList/
├─ styles/              # Global colors, fonts, spacing
└─ utils/               # ContactContext, helper functions, sample data

# Accessibility & Performance

Accessible labels for all buttons and inputs

Keyboard-aware inputs for better usability

Memoization and useCallback to optimize rendering for lists

Pull-to-refresh and FlatList optimizations