import React from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';

// LoadingSpinner is a simple reusable component that displays a loading indicator
// Props allow customization of size and color, with defaults provided
const LoadingSpinner = ({ size = 'large', color = '#3498db' }) => {
  return (
    // Container centers the spinner both vertically and horizontally
    <View style={styles.container}>
      {/* ActivityIndicator is the built-in React Native component for showing a loading spinner */}
      {/* 'size' can be 'small', 'large', or a number for custom size */}
      {/* 'color' sets the spinner's color */}
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};

// Stylesheet defines reusable styles
const styles = StyleSheet.create({
  container: {
    justifyContent: 'center', // Vertically centers content
    alignItems: 'center',     // Horizontally centers content
    paddingVertical: 20,      // Adds vertical spacing around the spinner
  },
});

export default LoadingSpinner; // Export for use in other components
