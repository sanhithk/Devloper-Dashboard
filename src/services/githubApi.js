import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.github.com',
  // In a real app, we'd add an Authorization header if we had a PAT
  // headers: { Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}` }
});

export const githubApi = {
  async getUser(username) {
    try {
      const response = await api.get(`/users/${username}`);
      return response.data;
    } catch (error) {
      if (error.response && error.response.status === 404) {
        throw new Error('User not found');
      }
      throw new Error('Failed to fetch user data');
    }
  },

  async getRepos(username) {
    try {
      const response = await api.get(`/users/${username}/repos?sort=updated&per_page=10`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch repositories');
    }
  },

  // Process repo data to get languages distribution for charts
  processLanguages(repos) {
    const langCounts = {};
    repos.forEach(repo => {
      if (repo.language) {
        langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
      }
    });
    
    // Convert to array format required by Recharts
    return Object.entries(langCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5); // top 5
  }
};
