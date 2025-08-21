import React from 'react';
import { Container, Spinner } from 'react-bootstrap';

const LoadingSpinner = () => (
  <Container 
    className="d-flex flex-column justify-content-center align-items-center" 
    style={{ height: '100vh', backgroundColor: '#f8f9fa' }}
  >
    <Spinner animation="border" variant="primary" style={{ width: '3rem', height: '3rem' }} />
    <p className="mt-3 fs-5 text-secondary">Loading Profile...</p>
  </Container>
);

export default LoadingSpinner;