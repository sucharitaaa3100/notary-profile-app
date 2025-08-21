import React from 'react';
import { ListGroup } from 'react-bootstrap';
import { CashCoin } from 'react-bootstrap-icons';
import InfoCard from './InfoCard';

const PricingCard = ({ pricing = [] }) => (
  <InfoCard icon={<CashCoin />} title="Pricing Information">
    <ListGroup variant="flush">
      {pricing.length > 0 ? (
        pricing.map((item, index) => (
          <ListGroup.Item
            key={index}
            className="d-flex justify-content-between align-items-center px-0"
          >
            <span>{item.description}</span>
            <strong className="text-primary">${item.amount}</strong>
          </ListGroup.Item>
        ))
      ) : (
        <p className="text-muted mb-0">No pricing information provided.</p>
      )}
    </ListGroup>
  </InfoCard>
);

export default PricingCard;