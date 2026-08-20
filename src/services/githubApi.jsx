import axios from 'axios';

const BASE_URL = 'https://api.github.com';

// Get user profile
export const getUserProfile = async (username) => {
  try {
    const response = await axios.get(`${BASE_URL}/users/${username}`);
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      throw new Error('User not found');
    }
    throw new Error('Failed to fetch user profile');
  }
};

// Get user repositories
export const getUserRepos = async (username, limit = 5) => {
  try {
    const response = await axios.get(`${BASE_URL}/users/${username}/repos`, {
      params: {
        sort: 'updated',
        per_page: limit,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch repositories');
  }
};

// Search users
export const searchUsers = async (query) => {
  try {
    const response = await axios.get(`${BASE_URL}/search/users`, {
      params: {
        q: query,
      },
    });
    return response.data.items;
  } catch (error) {
    throw new Error('Failed to search users');
  }
};