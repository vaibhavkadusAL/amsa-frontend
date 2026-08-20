import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = () => {
  return (
    <div className="spinner-overlay" role="status" aria-label="Loading content">
      <div className="spinner"></div>
    </div>
  );
};

export default LoadingSpinner;
