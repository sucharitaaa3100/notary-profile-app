import { useState, useEffect } from 'react';
import { fetchUserProfile } from '../services/api';
import mockProfileData from '../data/mockProfile.json';

const transformApiDataToStandardFormat = (apiData) => {
  if (!apiData) return null;

  return {
    name: `${apiData.user.firstName} ${apiData.user.lastName}`,
    profilePic: apiData.user.profilePicUrl || `https://i.pravatar.cc/150?u=${apiData.user.email}`,
    companyName: apiData.notaryProfile?.companyName || 'Independent Agent',
    aboutMe: apiData.notaryProfile?.bio || '',
    phones: apiData.user.phone ? [{ type: 'work', number: apiData.user.phone }] : [],
    emails: apiData.user.email ? [{ type: 'work', address: apiData.user.email }] : [],
    billingAddress: {
      line1: apiData.notaryProfile?.address || '',
      city: apiData.notaryProfile?.city || '',
      state: apiData.notaryProfile?.state || '',
      zip: apiData.notaryProfile?.zip || '',
    },
    licenses: apiData.user.backgroundCheckDate ? [{
      state: apiData.notaryProfile?.state || 'N/A',
      number: 'Verified',
      expiration: apiData.user.backgroundCheckDate
    }] : [],
    pricing: apiData.notaryProfile?.pricing || [],
    capabilities: apiData.notaryProfile?.services || [],
    availability: {}, // API data does not provide this in a structured way
  };
};

export const useProfileData = (username, useMock = false) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        let rawData;
        if (useMock) {
          rawData = mockProfileData;
          // Simulate network delay for mock data
          await new Promise(resolve => setTimeout(resolve, 500));
        } else {
          rawData = await fetchUserProfile(username);
        }

        const formattedData = useMock ? rawData : transformApiDataToStandardFormat(rawData);
        setProfile(formattedData);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [username, useMock]);

  return { profile, loading, error };
};