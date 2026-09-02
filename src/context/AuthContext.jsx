import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('eeg_hnat_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const isAuthenticated = !!user;

  const signIn = (email, password) => {
    // Frontend mock authentication system
    const nameFromEmail = email.split('@')[0];
    const formattedName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
    const userData = {
      name: formattedName || 'Research User',
      email: email,
      institution: 'Sleep Research Center / University Lab'
    };
    setUser(userData);
    localStorage.setItem('eeg_hnat_user', JSON.stringify(userData));
    return { success: true };
  };

  const signUp = (fullName, email, password, institution) => {
    const userData = {
      name: fullName,
      email: email,
      institution: institution || 'Academic Medical Institute'
    };
    setUser(userData);
    localStorage.setItem('eeg_hnat_user', JSON.stringify(userData));
    return { success: true };
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('eeg_hnat_user');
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
