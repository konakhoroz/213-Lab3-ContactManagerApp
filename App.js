import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Context provider for managing contacts globally
import { ContactProvider } from './src/utils/ContactContext';

// Import screens
import ContactListScreen from './src/screens/ContactList/ContactListScreen';
import ContactDetailsScreen from './src/screens/ContactDetails/ContactDetailsScreen';
import AddContactScreen from './src/screens/AddContact/AddContactScreen';

// Global colors for consistent theming
import { Colors } from './src/styles/globalStyles';

const Stack = createStackNavigator();

// Custom theme for React Navigation to match app colors
const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: Colors.primary,           // Main color for navigation elements
    background: Colors.background,     // Background for screens
    card: Colors.surface,              // Header/card background color
    text: Colors.text.primary,         // Header text color
    border: Colors.border,             // Border color for navigation elements
  },
};

const App = () => {
  return (
    // Wrap the entire app in ContactProvider to make contacts accessible globally
    <ContactProvider>
      {/* SafeAreaView ensures UI fits notches/status bars */}
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
        {/* StatusBar color and style configuration */}
        <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
        <NavigationContainer theme={MyTheme}>
          <Stack.Navigator
            initialRouteName="ContactList" // Start at the contact list screen
            screenOptions={{
              headerStyle: { backgroundColor: Colors.primary }, // Header background
              headerTintColor: Colors.text.light,              // Header text color
              headerTitleStyle: { fontWeight: 'bold' },        // Bold header title
            }}
          >
            {/* Screen definitions */}
            <Stack.Screen
              name="ContactList"
              component={ContactListScreen}
              options={{ title: 'Contacts' }} // Displayed in the header
            />
            <Stack.Screen
              name="ContactDetails"
              component={ContactDetailsScreen}
              options={{ title: 'Contact Details' }}
            />
            <Stack.Screen
              name="AddContact"
              component={AddContactScreen}
              options={{ title: 'Add Contact' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </ContactProvider>
  );
};

export default App;
