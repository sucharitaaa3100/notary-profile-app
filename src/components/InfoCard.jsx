import React from 'react';
import { Card } from 'react-bootstrap';
import { motion } from 'framer-motion';

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.95
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 20,
      mass: 0.5,
    }
  }
};

const InfoCard = ({ icon, title, children, className = '' }) => (
  <motion.div variants={itemVariants} className="h-100">
    <Card className={`shadow-sm h-100 border-0 rounded-4 ${className}`}>
      <Card.Body className="p-4">
        {title && (
          <Card.Title as="h5" className="d-flex align-items-center mb-3 text-secondary fw-bold">
            {icon}
            <span className="ms-2">{title}</span>
          </Card.Title>
        )}
        {children}
      </Card.Body>
    </Card>
  </motion.div>
);

export default InfoCard;