const axios = require('axios');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  try {
    const { username } = req.body;
    const API_URL = 'https://api.thenotary.app/directory/getUserDetails';

    const response = await axios.post(API_URL, { username });

    res.status(200).json(response.data);

  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ error: 'Failed to fetch notary details' });
  }
}