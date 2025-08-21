import React from 'react';
import { Badge } from 'react-bootstrap';
import { ShieldFillCheck } from 'react-bootstrap-icons';
import InfoCard from './InfoCard';

const LicenseCard = ({ licenses = [] }) => (
  <InfoCard icon={<ShieldFillCheck />} title="License & Verification">
    {licenses.length > 0 ? (
      <div>
        <p className="mb-1">
          <strong>Status:</strong> <Badge bg="success">Verified</Badge>
        </p>
        <p className="mb-1">
          <strong>State:</strong> {licenses[0].state}
        </p>
        <small className="text-muted">
          Last Check: {new Date(licenses[0].expiration).toLocaleDateString()}
        </small>
      </div>
    ) : (
      <p className="text-muted mb-0">No license information available.</p>
    )}
  </InfoCard>
);

export default LicenseCard;