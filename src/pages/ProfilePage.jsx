import React from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { motion } from 'framer-motion';

import { useProfileData } from '../hooks/useProfileData';
import LoadingSpinner from '../components/LoadingSpinner';
import ProfileHeader from '../components/ProfileHeader';
import ContactCard from '../components/ContactCard';
import AddressCard from '../components/AddressCard';
import LicenseCard from '../components/LicenseCard';
import PricingCard from '../components/PricingCard';
import CapabilitiesCard from '../components/CapabilitiesCard';
import AvailabilityCard from '../components/AvailabilityCard';

const gridContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const ProfilePage = () => {
  // Set useMock to true to see the detailed profile, false for the live API
  const { profile, loading, error } = useProfileData('nandhakumar1411', true);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">
          <Alert.Heading>Oh snap! You got an error!</Alert.Heading>
          <p>{error}</p>
        </Alert>
      </Container>
    );
  }

  if (!profile) {
    return (
      <Container className="mt-5">
        <Alert variant="warning">No profile data could be loaded.</Alert>
      </Container>
    );
  }

  return (
    <div className="profile-background">
      <Container className="py-5">
        <ProfileHeader
          name={profile.name}
          bio={profile.aboutMe}
          profilePic={profile.profilePic}
          companyName={profile.companyName}
        />

        <motion.div
          variants={gridContainerVariants}
          initial="hidden"
          animate="visible"
        >
          <Row xs={1} md={2} lg={3} className="g-4">
            <Col><ContactCard phones={profile.phones} emails={profile.emails} /></Col>
            <Col><AddressCard address={profile.billingAddress} /></Col>
            <Col><LicenseCard licenses={profile.licenses} /></Col>
            <Col><PricingCard pricing={profile.pricing} /></Col>
            <Col><CapabilitiesCard capabilities={profile.capabilities} /></Col>
            <Col><AvailabilityCard availability={profile.availability} /></Col>
          </Row>
        </motion.div>
      </Container>
    </div>
  );
};

export default ProfilePage;
