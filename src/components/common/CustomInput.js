import React, { useState, forwardRef } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors, Fonts, Spacing, GlobalStyles } from '../../styles/globalStyles';

// forwardRef allows parent components to directly access the TextInput ref
const CustomInput = forwardRef(({
  label,
  value,
  onChangeText,
  error,
  leftIcon,
  rightIcon,
  onRightIconPress,
  secureTextEntry = false,
  multiline = false,
  numberOfLines = 1,
  ...props
}, ref) => {

  // Focus state triggers style changes & label animation
  const [focused, setFocused] = useState(false);

  // Controls visibility of password field
  const [showPassword, setShowPassword] = useState(!secureTextEntry);

  // Animated.Value initialized based on whether there's an existing value
  const animatedValue = new Animated.Value(value ? 1 : 0);

  // Function to handle input focus
  const handleFocus = () => {
    setFocused(true);
    // Animate label upwards when input is focused
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false, // Can't animate layout positions with native driver
    }).start();
  };

  // Function to handle input blur
  const handleBlur = () => {
    setFocused(false);
    if (!value) { // Only animate back if the field is empty
      Animated.timing(animatedValue, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
  };

  // Animated label styles
  const labelStyle = {
    position: 'absolute',
    left: leftIcon ? 45 : 15, // Offset if left icon exists
    top: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [18, -8], // Moves label up when focused or filled
    }),
    fontSize: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 12], // Shrinks label font size
    }),
    color: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [Colors.text.secondary, focused ? Colors.primary : Colors.text.secondary],
    }),
    backgroundColor: Colors.background, // Prevent label overlap with border
    paddingHorizontal: 4,
    zIndex: 1,
  };

  return (
    <View style={styles.container}>
      <View style={[
        styles.inputContainer,
        focused && styles.inputContainerFocused, // Highlight border when focused
        error && styles.inputContainerError,     // Show error border if error exists
      ]}>
        {leftIcon && (
          <Icon
            name={leftIcon}
            size={24}
            color={focused ? Colors.primary : Colors.text.secondary}
            style={styles.leftIcon} // Absolutely positioned icon
          />
        )}
        <Animated.Text style={labelStyle}>
          {label}
        </Animated.Text>

        <TextInput
          ref={ref}
          style={[
            styles.input,
            leftIcon && styles.inputWithLeftIcon, // Add padding if left icon exists
            (rightIcon || secureTextEntry) && styles.inputWithRightIcon, // Add padding for right icons
            multiline && styles.multilineInput,
          ]}
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          secureTextEntry={secureTextEntry && !showPassword} // Conditionally hide password
          multiline={multiline}
          numberOfLines={numberOfLines}
          textAlignVertical={multiline ? 'top' : 'center'}
          accessible={true} // Accessibility: allows screen readers to detect input
          accessibilityLabel={label}
          accessibilityHint={error ? `${label} field has an error: ${error}` : `${label} input field`}
          {...props} // Spread any additional props
        />

        {/* Show/hide password icon */}
        {secureTextEntry && (
          <TouchableOpacity
            style={styles.rightIcon}
            onPress={() => setShowPassword(!showPassword)}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}>
            <Icon
              name={showPassword ? 'visibility' : 'visibility-off'}
              size={24}
              color={Colors.text.secondary}
            />
          </TouchableOpacity>
        )}

        {/* Custom right icon button */}
        {rightIcon && !secureTextEntry && (
          <TouchableOpacity
            style={styles.rightIcon}
            onPress={onRightIconPress}
            accessible={true}
            accessibilityRole="button">
            <Icon
              name={rightIcon}
              size={24}
              color={focused ? Colors.primary : Colors.text.secondary}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Display error message */}
      {error && (
        <Text style={styles.errorText} accessible={true} accessibilityRole="alert">
          {error}
        </Text>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  inputContainer: {
    position: 'relative',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    minHeight: 56,
  },
  inputContainerFocused: {
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  inputContainerError: {
    borderColor: Colors.accent,
  },
  input: {
    fontSize: Fonts.medium,
    color: Colors.text.primary,
    paddingHorizontal: 15,
    paddingTop: 20,
    paddingBottom: 12,
    minHeight: 56,
  },
  inputWithLeftIcon: {
    paddingLeft: 50,
  },
  inputWithRightIcon: {
    paddingRight: 50,
  },
  multilineInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  leftIcon: {
    position: 'absolute',
    left: 15,
    top: 16,
    zIndex: 2,
  },
  rightIcon: {
    position: 'absolute',
    right: 15,
    top: 16,
    zIndex: 2,
  },
  errorText: {
    ...GlobalStyles.errorText,
    marginTop: Spacing.xs,
  },
});

export default CustomInput;
