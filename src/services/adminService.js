import api from './api';

const adminService = {
  /**
   * Get dashboard statistics
   * @returns {Promise} - API response with dashboard data
   */
  getDashboardStats: async () => {
    try {
      const response = await api.get('/admin/dashboard');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch dashboard statistics' };
    }
  },

  /**
   * Get all users with pagination and filtering
   * @param {Object} params - Query parameters for filtering and pagination
   * @returns {Promise} - API response with users data
   */
  getUsers: async (params = {}) => {
    try {
      const response = await api.get('/admin/users', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch users' };
    }
  },

  /**
   * Get a single user by ID
   * @param {string} id - User ID
   * @returns {Promise} - API response with user data
   */
  getUserById: async (id) => {
    try {
      const response = await api.get(`/admin/users/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch user' };
    }
  },

  /**
   * Update a user
   * @param {string} id - User ID
   * @param {Object} userData - Updated user data
   * @returns {Promise} - API response
   */
  updateUser: async (id, userData) => {
    try {
      const response = await api.put(`/admin/users/${id}`, userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update user' };
    }
  },

  /**
   * Delete a user
   * @param {string} id - User ID
   * @returns {Promise} - API response
   */
  deleteUser: async (id) => {
    try {
      const response = await api.delete(`/admin/users/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete user' };
    }
  },

  /**
   * Get all categories
   * @returns {Promise} - API response with categories data
   */
  getCategories: async () => {
    try {
      const response = await api.get('/admin/categories');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch categories' };
    }
  },

  /**
   * Create a new category
   * @param {Object} categoryData - Category data
   * @returns {Promise} - API response
   */
  createCategory: async (categoryData) => {
    try {
      const response = await api.post('/admin/categories', categoryData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to create category' };
    }
  },

  /**
   * Update a category
   * @param {string} id - Category ID
   * @param {Object} categoryData - Updated category data
   * @returns {Promise} - API response
   */
  updateCategory: async (id, categoryData) => {
    try {
      const response = await api.put(`/admin/categories/${id}`, categoryData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update category' };
    }
  },

  /**
   * Delete a category
   * @param {string} id - Category ID
   * @returns {Promise} - API response
   */
  deleteCategory: async (id) => {
    try {
      const response = await api.delete(`/admin/categories/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete category' };
    }
  },

  /**
   * Get flagged issues
   * @param {Object} params - Query parameters for pagination
   * @returns {Promise} - API response with flagged issues data
   */
  getFlaggedIssues: async (params = {}) => {
    try {
      const response = await api.get('/admin/flagged-issues', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch flagged issues' };
    }
  },

  /**
   * Resolve a flagged issue
   * @param {string} id - Issue ID
   * @param {Object} resolutionData - Resolution data
   * @returns {Promise} - API response
   */
  resolveFlaggedIssue: async (id, resolutionData) => {
    try {
      const response = await api.post(`/admin/flagged-issues/${id}/resolve`, resolutionData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to resolve flagged issue' };
    }
  },

  /**
   * Get flagged comments
   * @param {Object} params - Query parameters for pagination
   * @returns {Promise} - API response with flagged comments data
   */
  getFlaggedComments: async (params = {}) => {
    try {
      const response = await api.get('/admin/flagged-comments', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch flagged comments' };
    }
  },

  /**
   * Resolve a flagged comment
   * @param {string} id - Comment ID
   * @param {Object} resolutionData - Resolution data
   * @returns {Promise} - API response
   */
  resolveFlaggedComment: async (id, resolutionData) => {
    try {
      const response = await api.post(`/admin/flagged-comments/${id}/resolve`, resolutionData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to resolve flagged comment' };
    }
  },

  /**
   * Get activity logs
   * @param {Object} params - Query parameters for filtering and pagination
   * @returns {Promise} - API response with activity logs data
   */
  getActivityLogs: async (params = {}) => {
    try {
      const response = await api.get('/admin/activity-logs', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch activity logs' };
    }
  }
};

export default adminService;