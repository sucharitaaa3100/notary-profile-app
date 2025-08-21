import { useState, useEffect } from 'react';
import { fetchUserProfile } from '../services/api';
import charlieMockProfile from '../data/mockProfile.json'; 
import nandhaMockProfile from '../data/nandhamockProfile.json'; 


const transformNandhaMockDataToStandardFormat = (mockData) => {
  if (!mockData || !mockData.userDirectory) return null;
  const profile = mockData.userDirectory;
  const user = profile.userId;

 
  const availability = {};
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  days.forEach(day => {
    if (profile.availability[day]) {
      availability[day.substring(0, 3)] = [];
      if (profile.availability.am) availability[day.substring(0, 3)].push('AM');
      if (profile.availability.pm) availability[day.substring(0, 3)].push('PM');
    } else {
      availability[day.substring(0, 3)] = [];
    }
  });

  return {
    name: user.fullName,
    profilePic: user.photoURL,
    companyName: user.businessInfo.businessName || 'Independent Professional',
    aboutMe: user.bio || profile.customFields.field2 || 'A dedicated and experienced notary professional.',
    phones: [{ type: 'work', number: user.phoneNumber }],
    emails: [{ type: 'work', address: user.email }],
    billingAddress: {
      line1: profile.billingAddress.address1,
      city: profile.billingAddress.city,
      state: profile.billingAddress.state,
      zip: profile.billingAddress.zip,
    },
    licenses: [{
      state: profile.commisionDetails.commissionedState,
      number: profile.commisionDetails.commissionNo,
      expiration: profile.commisionDetails.expiryOn,
    }],
    pricing: profile.fullServices.map(service => ({
      description: service.name,
      amount: service.cost,
    })),
    capabilities: [
        ...profile.otherLabels,
        ...Object.keys(profile.capabilities).filter(key => profile.capabilities[key] === true)
    ],
    availability: availability,
  };
};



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
    availability: {},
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
        let formattedData;
        if (useMock) {
         
          await new Promise(resolve => setTimeout(resolve, 500));
          if (username === 'nandhakumar1411') {
            formattedData = transformNandhaMockDataToStandardFormat(nandhaMockProfile);
          } else {
           
            formattedData = charlieMockProfile;
          }
        } else {
          
          const rawData = await fetchUserProfile(username);
          formattedData = transformApiDataToStandardFormat(rawData);
        }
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
