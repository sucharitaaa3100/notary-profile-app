import React from 'react';
import { Row, Col, Badge, Image } from 'react-bootstrap';
import { motion } from 'framer-motion';

const headerVariants = {
  hidden: { opacity: 0, y: -50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 80,
      delay: 0.2,
      duration: 0.8
    }
  }
};

const ProfileHeader = ({ name, bio, profilePic, companyName }) => (
  <motion.div
    variants={headerVariants}
    initial="hidden"
    animate="visible"
    className="bg-white p-4 p-md-5 rounded-4 shadow-sm mb-5"
  >
    <Row className="align-items-center">
      <Col xs="auto">
        <Image
          src={profilePic}
          roundedCircle
          width={100}
          height={100}
          alt={name}
          className="border border-3 border-light"
        />
      </Col>
      <Col>
        <h1 className="fw-bold mb-0 display-5">{name}</h1>
        <p className="text-primary fs-5 mb-1">{companyName}</p>
        <Badge pill bg="success" className="fs-6">Verified Professional</Badge>
      </Col>
    </Row>
    {bio && (
      <>
        <hr className="my-4" />
        <p className="lead text-muted mb-0">{bio}</p>
      </>
    )}
  </motion.div>
);

export default ProfileHeader;
