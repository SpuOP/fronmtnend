import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../services';

// Create the authentication context
const AuthContext = createContext();

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Provider component that wraps the app and makes auth object available to any child component that calls useAuth()
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to load user data from API
  const loadUser = async () => {
    try {
      if (authService.isAuthenticated()) {
        const userData = await authService.getCurrentUser();
        setCurrentUser(userData);
      }
    } catch (err) {
      console.error('Failed to load user:', err);
      setError('Failed to authenticate user');
      // Clear any invalid tokens
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  // Load user data on initial render
  useEffect(() => {
    loadUser();
  }, []);

  // Login function
  const login = async (credentials) => {
    setLoading(true);
    try {
      const data = await authService.login(credentials);
      setCurrentUser(data.user);
      return data;
    } catch (err) {
      setError(err.message || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Register function
  const register = async (userData) => {
    setLoading(true);
    try {
      const data = await authService.register(userData);
      return data;
    } catch (err) {
      setError(err.message || 'Registration failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = async () => {
    setLoading(true);
    try {
      await authService.logout();
      setCurrentUser(null);
    } catch (err) {
      setError(err.message || 'Logout failed');
      // Still clear user data even if API call fails
      setCurrentUser(null);
    } finally {
      setLoading(false);
    }
  };

  // Update user function
  const updateUser = (userData) => {
    setCurrentUser(userData);
  };

  // Value object that will be passed to consumers of this context
  const value = {
    currentUser,
    loading,
    error,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated: !!currentUser,
    isAdmin: currentUser?.role === 'admin',
    isModerator: currentUser?.role === 'moderator' || currentUser?.role === 'admin',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;