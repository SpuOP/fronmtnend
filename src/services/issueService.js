import api from './api';

const issueService = {
  /**
   * Get all issues with optional filters and pagination
   * @param {Object} params - Query parameters for filtering and pagination
   * @returns {Promise} - API response with issues data
   */
  getAllIssues: async (params = {}) => {
    try {
      const response = await api.get('/issues', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch issues' };
    }
  },

  /**
   * Get a single issue by ID
   * @param {string} id - Issue ID
   * @returns {Promise} - API response with issue data
   */
  getIssueById: async (id) => {
    try {
      const response = await api.get(`/issues/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch issue' };
    }
  },

  /**
   * Create a new issue
   * @param {Object} issueData - Issue data
   * @returns {Promise} - API response
   */
  createIssue: async (issueData) => {
    // Handle FormData for file uploads
    const isFormData = issueData instanceof FormData;
    
    try {
      const response = await api.post('/issues', issueData, {
        headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {}
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to create issue' };
    }
  },

  /**
   * Update an existing issue
   * @param {string} id - Issue ID
   * @param {Object} issueData - Updated issue data
   * @returns {Promise} - API response
   */
  updateIssue: async (id, issueData) => {
    // Handle FormData for file uploads
    const isFormData = issueData instanceof FormData;
    
    try {
      const response = await api.put(`/issues/${id}`, issueData, {
        headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {}
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update issue' };
    }
  },

  /**
   * Delete an issue
   * @param {string} id - Issue ID
   * @returns {Promise} - API response
   */
  deleteIssue: async (id) => {
    try {
      const response = await api.delete(`/issues/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete issue' };
    }
  },

  /**
   * Get comments for an issue
   * @param {string} issueId - Issue ID
   * @param {Object} params - Query parameters for pagination
   * @returns {Promise} - API response with comments data
   */
  getIssueComments: async (issueId, params = {}) => {
    try {
      const response = await api.get(`/issues/${issueId}/comments`, { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch comments' };
    }
  },

  /**
   * Add a comment to an issue
   * @param {string} issueId - Issue ID
   * @param {Object} commentData - Comment data
   * @returns {Promise} - API response
   */
  addComment: async (issueId, commentData) => {
    try {
      const response = await api.post(`/issues/${issueId}/comments`, commentData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to add comment' };
    }
  },

  /**
   * Update issue status
   * @param {string} id - Issue ID
   * @param {Object} statusData - Status update data
   * @returns {Promise} - API response
   */
  updateIssueStatus: async (id, statusData) => {
    try {
      const response = await api.patch(`/issues/${id}/status`, statusData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update issue status' };
    }
  },

  /**
   * Flag an issue
   * @param {string} id - Issue ID
   * @param {Object} flagData - Flag data with reason
   * @returns {Promise} - API response
   */
  flagIssue: async (id, flagData) => {
    try {
      const response = await api.post(`/issues/${id}/flag`, flagData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to flag issue' };
    }
  },

  /**
   * Get all categories
   * @returns {Promise} - API response with categories data
   */
  getCategories: async () => {
    try {
      const response = await api.get('/issues/categories');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch categories' };
    }
  }
};

export default issueService;