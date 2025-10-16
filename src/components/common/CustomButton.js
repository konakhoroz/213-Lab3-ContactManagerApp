import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

// CustomButton component accepts 'title', 'onPress', and optional 'style' as props
const CustomButton = ({ title, onPress, style }) => {
  return (
    // TouchableOpacity is a wrapper that detects touches; style combines default and user-provided styles
    <TouchableOpacity 
      style={[styles.button, style]} // Array allows overriding default styles with passed 'style' prop
      onPress={onPress} // Executes the function provided in 'onPress' prop when button is tapped
    >
      {/* Text component displays the button's label */}
      <Text style={styles.text}>{title}</Text> 
    </TouchableOpacity>
  );
};

// Stylesheet defines reusable styling for the button and text
const styles = StyleSheet.create({
  button: {
    backgroundColor: '#3498db', // Default button background color
    padding: 12,                // Padding inside the button
    borderRadius: 8,            // Rounded corners
    alignItems: 'center',       // Center the text horizontally
    marginVertical: 5,          // Space between multiple buttons vertically
  },
  text: {
    color: 'white',             // Text color
    fontWeight: 'bold',         // Bold font for emphasis
  },
});

export default CustomButton; // Export the component to be used in other files
