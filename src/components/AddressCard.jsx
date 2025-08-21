import React from 'react';
import { GeoAltFill } from 'react-bootstrap-icons';
import InfoCard from './InfoCard';

const AddressCard = ({ address }) => (
  <InfoCard icon={<GeoAltFill />} title="Primary Address">
    {address && address.line1 ? (
      <address className="mb-0 fst-normal">
        {address.line1}<br />
        {`${address.city}, ${address.state} ${address.zip}`}
      </address>
    ) : (
      <p className="text-muted mb-0">No address provided.</p>
    )}
  </InfoCard>
);

export default AddressCard;