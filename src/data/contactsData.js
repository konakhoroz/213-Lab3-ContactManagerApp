// Sample contact data used for demonstration, testing, or initial state
// Each contact object includes standard fields plus metadata like 'createdAt' and 'favorite'
export const sampleContacts = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1-555-123-4567',
    company: 'Tech Corp',
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg', // URL for profile picture
    notes: 'Met at tech conference 2025', // Notes for internal reference
    favorite: true, // Boolean flag for marking favorite contacts
    createdAt: new Date('2025-09-01').toISOString(), // ISO string ensures consistent date format
  },
  {
    id: '2',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@example.com',
    phone: '+1-555-987-6543',
    company: 'Design Studio',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    notes: 'Graphic designer, potential collaboration',
    favorite: false,
    createdAt: new Date('2025-09-05').toISOString(),
  },
  {
    id: '3',
    firstName: 'Mike',
    lastName: 'Johnson',
    email: 'mike.johnson@example.com',
    phone: '+1-555-456-7890',
    company: 'Startup Inc',
    avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    notes: 'Entrepreneur, interesting ideas',
    favorite: false,
    createdAt: new Date('2025-09-10').toISOString(),
  },
];

// Validation function for contact objects
// Returns an object with 'isValid' boolean and 'errors' object detailing each invalid field
export const validateContact = (contact) => {
  const errors = {};

  // Check for required first name
  if (!contact.firstName?.trim()) {
    errors.firstName = 'First name is required';
  }

  // Check for required last name
  if (!contact.lastName?.trim()) {
    errors.lastName = 'Last name is required';
  }

  // Check for required and valid email format
  if (!contact.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(contact.email)) {
    errors.email = 'Email format is invalid';
  }

  // Check for required and valid phone number format
  if (!contact.phone?.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!/^\+?[\d\s\-\(\)]+$/.test(contact.phone)) {
    errors.phone = 'Phone number format is invalid';
  }

  return {
    isValid: Object.keys(errors).length === 0, // True if no errors
    errors, // Return the detailed error messages
  };
};

// Utility function to format a contact's full name
export const formatContactName = (contact) => {
  // Combines first and last names, trimming any extra spaces
  return `${contact.firstName} ${contact.lastName}`.trim();
};

// Utility function to search contacts by name, email, or company
export const searchContacts = (contacts, searchTerm) => {
  if (!searchTerm.trim()) return contacts; // If search term is empty, return all contacts

  const term = searchTerm.toLowerCase(); // Normalize for case-insensitive search

  // Filter contacts where any of the fields include the search term
  return contacts.filter(contact =>
    contact.firstName.toLowerCase().includes(term) ||
    contact.lastName.toLowerCase().includes(term) ||
    contact.email.toLowerCase().includes(term) ||
    contact.company.toLowerCase().includes(term)
  );
};
