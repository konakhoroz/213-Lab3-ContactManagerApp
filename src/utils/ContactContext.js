import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { sampleContacts } from '../data/contactsData';

// Create a context to share contacts data globally
const ContactContext = createContext();

// Custom hook for consuming the contact context
export const useContacts = () => {
  const context = useContext(ContactContext);
  if (!context) {
    throw new Error('useContacts must be used within ContactProvider'); // Ensure proper usage
  }
  return context;
};

// Provider component to wrap the app and provide contacts state
export const ContactProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]); // Main contacts state
  const [loading, setLoading] = useState(true); // Loading state for async operations

  // Load contacts from AsyncStorage on app start
  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      const stored = await AsyncStorage.getItem('contacts');
      if (stored) {
        setContacts(JSON.parse(stored)); // Parse stored contacts if exist
      } else {
        // Initialize with sample data if storage is empty
        setContacts(sampleContacts);
        await AsyncStorage.setItem('contacts', JSON.stringify(sampleContacts));
      }
    } catch (error) {
      console.error('Failed to load contacts:', error);
      setContacts(sampleContacts); // Fallback to sample data
    } finally {
      setLoading(false); // Hide loading spinner
    }
  };

  // Save contacts to AsyncStorage for persistence
  const saveContacts = async (newContacts) => {
    try {
      await AsyncStorage.setItem('contacts', JSON.stringify(newContacts));
    } catch (error) {
      console.error('Failed to save contacts:', error);
    }
  };

  // Add a new contact
  const addContact = async (contactData) => {
    const newContact = {
      ...contactData,
      id: Date.now().toString(),           // Unique ID based on timestamp
      createdAt: new Date().toISOString(), // Track creation time
      favorite: false,                     // Default favorite status
    };
    const updatedContacts = [...contacts, newContact];
    setContacts(updatedContacts);          // Update local state
    await saveContacts(updatedContacts);   // Persist data
    return newContact;
  };

  // Update an existing contact
  const updateContact = async (contactId, contactData) => {
    const updatedContacts = contacts.map(contact =>
      contact.id === contactId ? { ...contact, ...contactData } : contact
    );
    setContacts(updatedContacts);
    await saveContacts(updatedContacts);
  };

  // Delete a contact by ID
  const deleteContact = async (contactId) => {
    const updatedContacts = contacts.filter(contact => contact.id !== contactId);
    setContacts(updatedContacts);
    await saveContacts(updatedContacts);
  };

  // Toggle the favorite status of a contact
  const toggleFavorite = async (contactId) => {
    const updatedContacts = contacts.map(contact =>
      contact.id === contactId ? { ...contact, favorite: !contact.favorite } : contact
    );
    setContacts(updatedContacts);
    await saveContacts(updatedContacts);
  };

  // Value object shared via context
  const value = {
    contacts,
    loading,
    addContact,
    updateContact,
    deleteContact,
    toggleFavorite,
    refreshContacts: loadContacts, // Expose reload function
  };

  return (
    <ContactContext.Provider value={value}>
      {children}
    </ContactContext.Provider>
  );
};
