import axios from 'axios';

export const codeforcesApi = {
  async getUser(handle) {
    try {
      const response = await axios.get(`https://codeforces.com/api/user.info?handles=${handle}`);
      
      if (response.data.status !== 'OK') {
        throw new Error(response.data.comment || 'Failed to fetch user');
      }
      
      return response.data.result[0];
    } catch (error) {
      if (error.response && error.response.status === 400) {
        throw new Error('User not found on Codeforces');
      }
      throw new Error('Failed to fetch Codeforces data');
    }
  }
};
