import { StyleSheet, Dimensions } from 'react-native';

// Get device screen dimensions for responsive layouts
const { width, height } = Dimensions.get('window');

// Define global color palette for consistent theming
export const Colors = {
  primary: '#3498db',    // Main brand color
  secondary: '#2ecc71',  // Accent/secondary color
  accent: '#e74c3c',     // Error or alert color
  background: '#f8f9fa', // App background color
  surface: '#ffffff',    // Card or surface backgrounds
  card: '#ffffff',       // Card-specific backgrounds
  text: {
    primary: '#2c3e50',   // Main text color
    secondary: '#7f8c8d', // Secondary or muted text
    light: '#ecf0f1',     // Light text on dark backgrounds
  },
  border: '#dee2e6',      // Standard border color
};

// Standard font sizes
export const Fonts = {
  small: 12,
  medium: 16,
  large: 20,
  xlarge: 24,
};

// Consistent spacing values for margins/padding
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

// Global styles used across the app
export const GlobalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background, // Default background
  },
  centered: {
    justifyContent: 'center',  // Center vertically
    alignItems: 'center',      // Center horizontally
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: Spacing.md,
    marginVertical: Spacing.sm,
    marginHorizontal: Spacing.md,
    elevation: 2,               // Android shadow
    shadowColor: '#000',        // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: 8,
    alignItems: 'center', // Center button text horizontally
  },
  buttonText: {
    color: Colors.text.light,
    fontSize: Fonts.medium,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    fontSize: Fonts.medium,
    backgroundColor: Colors.surface,
  },
  inputFocused: {
    borderColor: Colors.primary, // Highlight input when focused
    borderWidth: 2,
  },
  inputError: {
    borderColor: Colors.accent, // Red border for errors
  },
  errorText: {
    color: Colors.accent,
    fontSize: Fonts.small,
    marginTop: Spacing.xs,
    marginLeft: Spacing.sm,
  },
});
