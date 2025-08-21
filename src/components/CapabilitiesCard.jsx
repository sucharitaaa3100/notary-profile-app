import React from 'react';
import { ListGroup } from 'react-bootstrap';
import { GearFill } from 'react-bootstrap-icons';
import InfoCard from './InfoCard';

const CapabilitiesCard = ({ capabilities = [] }) => (
  <InfoCard icon={<GearFill />} title="Capabilities">
    <ListGroup variant="flush">
      {capabilities.length > 0 ? (
        capabilities.map((item) => (
          <ListGroup.Item key={item} className="px-0">
            {item}
          </ListGroup.Item>
        ))
      ) : (
        <p className="text-muted mb-0">No capabilities listed.</p>
      )}
    </ListGroup>
  </InfoCard>
);

export default CapabilitiesCard;