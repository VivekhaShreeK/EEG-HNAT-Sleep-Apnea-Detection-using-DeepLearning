import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const SESSION_KEY = 'eeg_hnat_user';
const USERS_KEY = 'eeg_hnat_registered_users';

// Default seeded demo accounts
const DEFAULT_USERS = [
  {
    name: 'Dr. Alex Vance',
    email: 'researcher@institute.org',
    password: 'password123',
    institution: 'Sleep Research Center / University Lab'
  },
  {
    name: 'Demo User',
    email: 'demo@eeg.org',
    password: 'demo123',
    institution: 'Academic Medical Institute'
  }
];

export const AuthProvider = ({ children }) => {
  // Initialize registered users database from localStorage
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    try {
      const saved = localStorage.getItem(USERS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn("Failed to load registered users database", e);
    }
    // Default seed users
    localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
  });

  // Active logged-in user state
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem(SESSION_KEY);
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const isAuthenticated = !!user;

  // Sign In function with email lookup & password validation
  const signIn = (email, password) => {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPassword = String(password || '');

    if (!cleanEmail || !cleanPassword) {
      return { success: false, error: 'Please enter both email address and password.' };
    }

    // Lookup user by email in registeredUsers database
    const existingUser = registeredUsers.find(
      u => u.email.toLowerCase() === cleanEmail
    );

    if (!existingUser) {
      return {
        success: false,
        error: 'No account found with this email address. Please sign up to create an account.'
      };
    }

    // Verify entered password matches registered password
    if (existingUser.password !== cleanPassword) {
      return {
        success: false,
        error: 'Incorrect password. Please check your credentials and try again.'
      };
    }

    // Create session user payload (omit password from active session object)
    const sessionPayload = {
      name: existingUser.name,
      email: existingUser.email,
      institution: existingUser.institution || 'Sleep Research Center'
    };

    setUser(sessionPayload);
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionPayload));

    return { success: true };
  };

  // Sign Up function with duplicate email checking
  const signUp = (fullName, email, password, institution) => {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPassword = String(password || '');
    const cleanName = String(fullName || '').trim();

    if (!cleanName || !cleanEmail || !cleanPassword) {
      return { success: false, error: 'Please provide all required registration fields.' };
    }

    // Check if account with this email already exists
    const duplicateUser = registeredUsers.find(
      u => u.email.toLowerCase() === cleanEmail
    );

    if (duplicateUser) {
      return {
        success: false,
        error: 'An account with this email address already exists. Please sign in.'
      };
    }

    // Construct new user record
    const newUser = {
      name: cleanName,
      email: cleanEmail,
      password: cleanPassword,
      institution: institution || 'Academic Medical Institute'
    };

    const updatedUsers = [...registeredUsers, newUser];
    setRegisteredUsers(updatedUsers);
    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));

    // Automatically sign in newly registered user
    const sessionPayload = {
      name: newUser.name,
      email: newUser.email,
      institution: newUser.institution
    };

    setUser(sessionPayload);
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionPayload));

    return { success: true };
  };

  // Sign Out function
  const signOut = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
