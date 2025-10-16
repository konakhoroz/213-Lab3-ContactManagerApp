import React, { useState, useRef, useCallback } from 'react'; 
import {
  View,
  ScrollView,
  Alert,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useContacts } from '../../utils/ContactContext';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import { validateContact } from '../../data/contactsData';
import { Colors, Spacing, GlobalStyles } from '../../styles/globalStyles';

// Screen for adding or editing a contact
const AddContactScreen = ({ navigation, route }) => {
  const { addContact, updateContact } = useContacts();

  // Determine if editing an existing contact
  const isEdit = route?.params?.contact;
  const existingContact = route?.params?.contact;

  // Form state initialized with existing contact values if editing
  const [formData, setFormData] = useState({
    firstName: existingContact?.firstName || '',
    lastName: existingContact?.lastName || '',
    email: existingContact?.email || '',
    phone: existingContact?.phone || '',
    company: existingContact?.company || '',
    notes: existingContact?.notes || '',
  });

  // State to hold validation errors
  const [errors, setErrors] = useState({});

  // Loading state for async submit actions
  const [loading, setLoading] = useState(false);

  // Refs to enable navigating between input fields
  const lastNameRef = useRef();
  const emailRef = useRef();
  const phoneRef = useRef();
  const companyRef = useRef();
  const notesRef = useRef();

  // Handle changes to input fields
  const handleFieldChange = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    // Clear any existing error for this field when user types
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  }, [errors]);

  // Handle form submission (add or update contact)
  const handleSubmit = useCallback(async () => {
    const { isValid, errors: validationErrors } = validateContact(formData);

    // If validation fails, set errors and stop submission
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      if (isEdit) {
        // Update existing contact
        await updateContact(existingContact.id, formData);
        Alert.alert('Success', 'Contact updated successfully');
      } else {
        // Add new contact
        await addContact(formData);
        Alert.alert('Success', 'Contact added successfully');
      }
      navigation.goBack(); // Return to previous screen
    } catch (error) {
      Alert.alert('Error', 'Failed to save contact. Please try again.');
    } finally {
      setLoading(false); // Stop loading spinner
    }
  }, [formData, isEdit, existingContact, addContact, updateContact, navigation]);

  return (
    <SafeAreaView style={styles.container}>
      {/* KeyboardAvoidingView adjusts layout when keyboard appears */}
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        
        {/* ScrollView allows form to be scrollable if content is taller than screen */}
        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.formContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"> {/* Ensures taps register while keyboard open */}

          {/* First Name input */}
          <CustomInput
            label="First Name"
            value={formData.firstName}
            onChangeText={(value) => handleFieldChange('firstName', value)}
            error={errors.firstName}
            leftIcon="person"
            returnKeyType="next"
            onSubmitEditing={() => lastNameRef.current?.focus()}
            blurOnSubmit={false}
          />

          {/* Last Name input */}
          <CustomInput
            ref={lastNameRef}
            label="Last Name"
            value={formData.lastName}
            onChangeText={(value) => handleFieldChange('lastName', value)}
            error={errors.lastName}
            leftIcon="person-outline"
            returnKeyType="next"
            onSubmitEditing={() => emailRef.current?.focus()}
            blurOnSubmit={false}
          />

          {/* Email input */}
          <CustomInput
            ref={emailRef}
            label="Email"
            value={formData.email}
            onChangeText={(value) => handleFieldChange('email', value)}
            error={errors.email}
            leftIcon="email"
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => phoneRef.current?.focus()}
            blurOnSubmit={false}
          />

          {/* Phone input */}
          <CustomInput
            ref={phoneRef}
            label="Phone"
            value={formData.phone}
            onChangeText={(value) => handleFieldChange('phone', value)}
            error={errors.phone}
            leftIcon="phone"
            keyboardType="phone-pad"
            returnKeyType="next"
            onSubmitEditing={() => companyRef.current?.focus()}
            blurOnSubmit={false}
          />

          {/* Company input */}
          <CustomInput
            ref={companyRef}
            label="Company"
            value={formData.company}
            onChangeText={(value) => handleFieldChange('company', value)}
            leftIcon="business"
            returnKeyType="next"
            onSubmitEditing={() => notesRef.current?.focus()}
            blurOnSubmit={false}
          />

          {/* Notes input (multiline) */}
          <CustomInput
            ref={notesRef}
            label="Notes"
            value={formData.notes}
            onChangeText={(value) => handleFieldChange('notes', value)}
            leftIcon="notes"
            multiline={true}
            numberOfLines={4}
            returnKeyType="done"
          />
        </ScrollView>

        {/* Submit button */}
        <View style={styles.buttonContainer}>
          <CustomButton
            title={isEdit ? 'Update Contact' : 'Add Contact'}
            onPress={handleSubmit}
            loading={loading} // Show spinner if submitting
            disabled={loading} // Disable button while submitting
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

// Styles for layout and spacing
const styles = StyleSheet.create({
  container: {
    ...GlobalStyles.container, // Base container styles
  },
  keyboardContainer: {
    flex: 1, // Expand to fill screen
  },
  scrollContainer: {
    flex: 1, // Expand to fill space inside KeyboardAvoidingView
  },
  formContainer: {
    padding: Spacing.md,      // Padding around the form
    paddingBottom: Spacing.xl,// Extra bottom padding for scroll
  },
  buttonContainer: {
    padding: Spacing.md,
    paddingTop: Spacing.sm,
    backgroundColor: Colors.surface, // Button area background
    elevation: 4,                     // Android shadow
    shadowColor: '#000',              // iOS shadow
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});

export default AddContactScreen; // Export for use in navigation
