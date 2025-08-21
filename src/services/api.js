import axios from 'axios';

// This is the path to the function we just created.
const FUNCTION_URL = '/api/fetchNotary';

export const fetchUserProfile = async (username) => {
  try {
    const response = await axios.post(FUNCTION_URL, { username });

    if (response.data && response.data.success) {
      return response.data.data;
    } else {
      throw new Error(response.data.message || 'The API returned an unsuccessful response.');
    }
  } catch (error) {
    console.error("API Fetch Error:", error.response || error.message);
    throw new Error('An error occurred while communicating with the server.');
  }
};