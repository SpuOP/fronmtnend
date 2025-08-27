import api from './api';

const voteService = {
  /**
   * Cast a vote on an issue
   * @param {string} issueId - Issue ID
   * @param {Object} voteData - Vote data with vote type
   * @returns {Promise} - API response
   */
  castVote: async (issueId, voteData) => {
    try {
      const response = await api.post(`/votes/${issueId}`, voteData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to cast vote' };
    }
  },

  /**
   * Get vote results for an issue
   * @param {string} issueId - Issue ID
   * @returns {Promise} - API response with vote counts
   */
  getVoteResults: async (issueId) => {
    try {
      const response = await api.get(`/votes/${issueId}/results`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch vote results' };
    }
  },

  /**
   * Get voters for an issue (admin/moderator only)
   * @param {string} issueId - Issue ID
   * @param {Object} params - Query parameters for pagination
   * @returns {Promise} - API response with voters data
   */
  getVoters: async (issueId, params = {}) => {
    try {
      const response = await api.get(`/votes/${issueId}/voters`, { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch voters' };
    }
  },

  /**
   * Get vote statistics (admin/moderator only)
   * @param {Object} params - Query parameters for filtering
   * @returns {Promise} - API response with vote statistics
   */
  getVoteStatistics: async (params = {}) => {
    try {
      const response = await api.get('/votes/statistics', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch vote statistics' };
    }
  }
};

export default voteService;