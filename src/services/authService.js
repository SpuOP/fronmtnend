import api from './api';

const authService = {
  /**
   * Register a new user
   * @param {Object} userData - User registration data
   * @returns {Promise} - API response
   */
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Registration failed' };
    }
  },

  /**
   * Login user
   * @param {Object} credentials - User login credentials
   * @returns {Promise} - API response with user data and token
   */
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);
      // Store token if returned by the API
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Login failed' };
    }
  },

  /**
   * Logout user
   * @returns {Promise} - API response
   */
  logout: async () => {
    try {
      const response = await api.post('/auth/logout');
      // Clear stored token
      localStorage.removeItem('token');
      return response.data;
    } catch (error) {
      // Still clear token on error
      localStorage.removeItem('token');
      throw error.response?.data || { message: 'Logout failed' };
    }
  },

  /**
   * Get current user profile
   * @returns {Promise} - API response with user data
   */
  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch user profile' };
    }
  },

  /**
   * Verify email with token
   * @param {string} token - Email verification token
   * @returns {Promise} - API response
   */
  verifyEmail: async (token) => {
    try {
      const response = await api.post(`/auth/verify-email/${token}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Email verification failed' };
    }
  },

  /**
   * Request password reset
   * @param {Object} data - Contains email address
   * @returns {Promise} - API response
   */
  forgotPassword: async (data) => {
    try {
      const response = await api.post('/auth/forgot-password', data);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Password reset request failed' };
    }
  },

  /**
   * Reset password with token
   * @param {string} token - Password reset token
   * @param {Object} data - Contains new password
   * @returns {Promise} - API response
   */
  resetPassword: async (token, data) => {
    try {
      const response = await api.post(`/auth/reset-password/${token}`, data);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Password reset failed' };
    }
  },

  /**
   * Update user password
   * @param {Object} data - Contains current and new password
   * @returns {Promise} - API response
   */
  updatePassword: async (data) => {
    try {
      const response = await api.post('/auth/update-password', data);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Password update failed' };
    }
  },

  /**
   * Check if user is authenticated
   * @returns {boolean} - Authentication status
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};

export default authService;