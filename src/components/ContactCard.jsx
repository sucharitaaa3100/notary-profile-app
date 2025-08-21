import React from 'react';
import { ListGroup } from 'react-bootstrap';
import { TelephoneFill, EnvelopeFill } from 'react-bootstrap-icons';
import InfoCard from './InfoCard';

const ContactCard = ({ phones = [], emails = [] }) => (
  <InfoCard icon={<TelephoneFill />} title="Contact Information">
    <ListGroup variant="flush">
      <ListGroup.Item className="px-0 d-flex align-items-center">
        <EnvelopeFill className="text-secondary me-2" />
        <span>{emails.length > 0 ? emails[0].address : 'N/A'}</span>
      </ListGroup.Item>
      <ListGroup.Item className="px-0 d-flex align-items-center">
        <TelephoneFill className="text-secondary me-2" />
        <span>{phones.length > 0 ? phones[0].number : 'N/A'}</span>
      </ListGroup.Item>
    </ListGroup>
  </InfoCard>
);

export default ContactCard;
