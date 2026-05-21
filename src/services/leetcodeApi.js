import axios from 'axios';

export const leetcodeApi = {
  async getStats(username) {
    try {
      // Using the community leetcode-stats-api
      const response = await axios.get(`https://leetcode-stats-api.herokuapp.com/${username}`);
      
      if (response.data.status === 'error') {
        throw new Error(response.data.message || 'User not found');
      }
      
      return response.data;
    } catch (error) {
      if (error.response && error.response.status === 404) {
        throw new Error('User not found on LeetCode');
      }
      throw new Error(error.message || 'Failed to fetch LeetCode data');
    }
  }
};
