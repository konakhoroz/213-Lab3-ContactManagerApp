import React, { memo } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors, Fonts, Spacing, GlobalStyles } from '../../styles/globalStyles';
import { formatContactName } from '../../data/contactsData';

const { width } = Dimensions.get('window'); // Get screen width for responsive design if needed

// Memoized component prevents unnecessary re-renders -> performance optimization
const ContactListItem = memo(({
  contact,           // object containing contact info: firstName, lastName, phone, company, avatar, favorite
  onPress,           // function to handle press on the entire contact item
  onFavoritePress,   // function to toggle favorite state
  onCallPress,       // function to initiate a call
  onMessagePress,    // function to initiate a message
}) => {
  const fullName = formatContactName(contact); // Helper function formats first + last name properly
  const initials = `${contact.firstName[0]}${contact.lastName[0]}`.toUpperCase(); // Fallback avatar initials

  return (
    <TouchableOpacity //minimizable opacity
      style={styles.container}
      onPress={() => onPress(contact)}
      accessible={true} // Accessibility: allows screen readers to focus
      accessibilityRole="button" // Accessibility: indicates it is a button
      accessibilityLabel={`Contact ${fullName}, ${contact.company}`} // Accessibility: description for screen readers
      accessibilityHint="Tap to view contact details"// Accessibility: informs user about the action
      > 

      {/* Avatar container */}
      <View style={styles.avatarContainer}>
        {contact.avatar ? ( // Conditional rendering: if avatar URL exists, show image
          <Image
            source={{ uri: contact.avatar }}
            style={styles.avatar}
            accessible={true}
            accessibilityRole="image"
            accessibilityLabel={`${fullName} profile picture`}
          />
        ) : ( // Otherwise, show initials placeholder
          <View style={[styles.avatar, styles.avatarPlaceholder]}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
        )}
        {contact.favorite && ( // If favorite, show a small star indicator
          <View style={styles.favoriteIndicator}>
            <Icon name="star" size={12} color={Colors.secondary} />
          </View>
        )}
      </View>

      {/* Contact information: name, company, phone */}
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={1} ellipsizeMode="tail">{fullName}</Text> 
        {/* numberOfLines prevents text overflow */}
        <Text style={styles.company} numberOfLines={1} ellipsizeMode="tail">{contact.company || 'No company'}</Text>
        {/* Shows 'No company' if company info is missing */}
        <Text style={styles.phone} numberOfLines={1} ellipsizeMode="tail">{contact.phone}</Text>
      </View>

      {/* Action buttons: favorite, call, message */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={[styles.actionButton, styles.favoriteButton]}
          onPress={() => onFavoritePress(contact.id)}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel={contact.favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Icon
            name={contact.favorite ? 'star' : 'star-border'} // Conditionally display filled or outlined star
            size={20}
            color={contact.favorite ? Colors.secondary : Colors.text.secondary}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => onCallPress(contact.phone)}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel={`Call ${fullName}`} // Label clearly indicates the action
        >
          <Icon name="phone" size={20} color={Colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => onMessagePress(contact.phone)}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel={`Message ${fullName}`} // Label clearly indicates the action
        >
          <Icon name="message" size={20} color={Colors.primary} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
});

// Styles organized with StyleSheet.create for performance
const styles = StyleSheet.create({
  container: {
    ...GlobalStyles.card, // Reuse global card styling
    flexDirection: 'row',  // Arrange avatar, info, and buttons horizontally
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  avatarContainer: {
    position: 'relative', // Allows favorite indicator to be absolutely positioned
    marginRight: Spacing.md,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25, // Circle avatar
  },
  avatarPlaceholder: {
    backgroundColor: Colors.primary, // Blue background if no avatar
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: Colors.text.light,
    fontSize: Fonts.medium,
    fontWeight: 'bold',
  },
  favoriteIndicator: {
    position: 'absolute', // Overlaps avatar
    bottom: -2,
    right: -2,
    backgroundColor: Colors.surface,
    borderRadius: 10,
    padding: 2,
    elevation: 2,
    shadowColor: '#000', // Shadow to stand out
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  infoContainer: {
    flex: 1, // Takes remaining horizontal space
    marginRight: Spacing.sm,
  },
  name: {
    fontSize: Fonts.medium,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 2,
  },
  company: {
    fontSize: Fonts.small,
    color: Colors.text.secondary,
    marginBottom: 2,
  },
  phone: {
    fontSize: Fonts.small,
    color: Colors.text.secondary,
  },
  actionsContainer: {
    flexDirection: 'row', // Arrange buttons horizontally
    alignItems: 'center',
  },
  actionButton: {
    padding: Spacing.sm,
    marginLeft: Spacing.xs,
  },
  favoriteButton: {
    marginRight: Spacing.xs,
  },
});

// Helps React DevTools identify memoized component
ContactListItem.displayName = 'ContactListItem';

export default ContactListItem;
