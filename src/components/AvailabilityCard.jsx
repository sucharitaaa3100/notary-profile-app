import React from 'react';
import { Table, Badge } from 'react-bootstrap';
import { CalendarWeekFill } from 'react-bootstrap-icons';
import InfoCard from './InfoCard';

const formatDay = (day) => day.charAt(0).toUpperCase() + day.slice(1);

const AvailabilityCard = ({ availability = {} }) => {
  const days = Object.keys(availability);
  const slots = Object.values(availability);

  return (
    <InfoCard icon={<CalendarWeekFill />} title="Weekly Availability">
      {days.length > 0 ? (
        <Table responsive="sm" className="text-center mb-0">
          <thead>
            <tr>
              {days.map(day => <th key={day}>{formatDay(day)}</th>)}
            </tr>
          </thead>
          <tbody>
            <tr>
              {slots.map((slot, index) => (
                <td key={index}>
                  {slot.length > 0 ? (
                    slot.map(part => (
                      <Badge pill bg="primary" className="m-1" key={part}>
                        {part}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </Table>
      ) : (
        <p className="text-muted mb-0">Availability not specified.</p>
      )}
    </InfoCard>
  );
};

export default AvailabilityCard;