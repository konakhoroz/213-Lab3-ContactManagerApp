import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  Text,
  RefreshControl,
  TouchableOpacity,
  Alert,
  Linking,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useContacts } from '../../utils/ContactContext';
import ContactListItem from '../../components/common/ContactListItem';
import CustomInput from '../../components/common/CustomInput';
import LoadingSpinner from '../../components/common/CustomButton';
import { searchContacts } from '../../data/contactsData';
import { Colors, Fonts, Spacing, GlobalStyles } from '../../styles/globalStyles';

// Main screen showing a list of contacts with search, sort, and actions
const ContactListScreen = ({ navigation }) => {
  const {
    contacts,
    loading,
    toggleFavorite,
    deleteContact,
    refreshContacts,
  } = useContacts();

  // Search term state
  const [searchTerm, setSearchTerm] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  // Sort option state: 'name', 'company', or 'recent'
  const [sortBy, setSortBy] = useState('name');

  // Memoized filtered and sorted contacts for performance
  const displayContacts = useMemo(() => {
    let filtered = searchContacts(contacts, searchTerm);

    // Sort contacts based on selected option
    filtered.sort((a, b) => {
      if (sortBy === 'name') {
        const nameA = `${a.firstName} ${a.lastName}`.toLowerCase();
        const nameB = `${b.firstName} ${b.lastName}`.toLowerCase();
        return nameA.localeCompare(nameB);
      } else if (sortBy === 'company') {
        const companyA = (a.company || '').toLowerCase();
        const companyB = (b.company || '').toLowerCase();
        return companyA.localeCompare(companyB);
      } else if (sortBy === 'recent') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return 0;
    });

    // Move favorite contacts to the top
    return filtered.sort((a, b) => {
      if (a.favorite && !b.favorite) return -1;
      if (!a.favorite && b.favorite) return 1;
      return 0;
    });
  }, [contacts, searchTerm, sortBy]);

  // Pull-to-refresh handler
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await refreshContacts();
    setRefreshing(false);
  }, [refreshContacts]);

  // Navigate to contact details
  const handleContactPress = useCallback((contact) => {
    navigation.navigate('ContactDetails', { contactId: contact.id });
  }, [navigation]);

  // Toggle favorite state
  const handleFavoritePress = useCallback(async (contactId) => {
    await toggleFavorite(contactId);
  }, [toggleFavorite]);

  // Initiate phone call
  const handleCallPress = useCallback((phoneNumber) => {
    const url = `tel:${phoneNumber}`;
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Phone calls are not supported on this device');
      }
    });
  }, []);

  // Initiate SMS
  const handleMessagePress = useCallback((phoneNumber) => {
    const url = `sms:${phoneNumber}`;
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Error', 'SMS is not supported on this device');
      }
    });
  }, []);

  // Render a single contact item
  const renderContactItem = useCallback(({ item }) => (
    <ContactListItem
      contact={item}
      onPress={handleContactPress}
      onFavoritePress={handleFavoritePress}
      onCallPress={handleCallPress}
      onMessagePress={handleMessagePress}
    />
  ), [handleContactPress, handleFavoritePress, handleCallPress, handleMessagePress]);

  // Render empty state when no contacts match search
  const renderEmptyState = useCallback(() => (
    <View style={styles.emptyContainer}>
      <Icon name="contacts" size={80} color={Colors.text.secondary} />
      <Text style={styles.emptyTitle}>No Contacts Found</Text>
      <Text style={styles.emptyText}>
        {searchTerm
          ? `No contacts match "${searchTerm}"`
          : 'Add your first contact to get started'}
      </Text>
    </View>
  ), [searchTerm]);

  // Show loading spinner while fetching data
  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Search bar for filtering contacts */}
      <View style={styles.searchContainer}>
        <CustomInput
          label="Search contacts"
          value={searchTerm}
          onChangeText={setSearchTerm}
          leftIcon="search"
          rightIcon={searchTerm ? "clear" : null}
          onRightIconPress={() => setSearchTerm('')}
          placeholder="Search by name, company, or email"
        />
      </View>

      {/* Contact count and search term info */}
      <View style={styles.statsContainer}>
        <Text style={styles.statsText}>
          {displayContacts.length} contact{displayContacts.length !== 1 ? 's' : ''}
          {searchTerm && ` for "${searchTerm}"`}
        </Text>
      </View>

      {/* List of contacts */}
      <FlatList
        data={displayContacts}
        renderItem={renderContactItem}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={renderEmptyState}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[Colors.primary]}
            tintColor={Colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContainer,
          displayContacts.length === 0 && styles.emptyListContainer,
        ]}
        getItemLayout={(data, index) => ({
          length: 90, // Approximate height of each item for virtualization
          offset: 90 * index,
          index,
        })}
        removeClippedSubviews={true} // Performance optimization
        maxToRenderPerBatch={10}     // Batch rendering for smoother scrolling
        windowSize={10}              // Number of items kept in memory outside viewport
        initialNumToRender={10}      // Initial render optimization
      />

      {/* Floating button to add new contact */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.navigate('AddContact')}
        accessible={true} // Accessibility for screen readers
        accessibilityRole="button"
        accessibilityLabel="Add new contact"
      >
        <Icon name="add" size={24} color={Colors.text.light} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

// Styles for layout, spacing, and floating button
const styles = StyleSheet.create({
  container: {
    ...GlobalStyles.container,
  },
  searchContainer: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.surface,
    elevation: 2, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statsContainer: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  statsText: {
    fontSize: Fonts.small,
    color: Colors.text.secondary,
  },
  listContainer: {
    paddingBottom: 80, // Space for floating button
  },
  emptyListContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyContainer: {
    ...GlobalStyles.centered,
    paddingHorizontal: Spacing.xl,
  },
  emptyTitle: {
    fontSize: Fonts.large,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  emptyText: {
    fontSize: Fonts.medium,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    ...GlobalStyles.centered,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
});

export default ContactListScreen;
