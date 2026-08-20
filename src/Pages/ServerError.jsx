import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../Components/Seo';
import './ErrorPages.css';

const ServerError = ({ error, resetErrorBoundary }) => {
  return (
    <main className="error-page-container">
      <Seo 
        title="Something went wrong" 
        description="An unexpected error has occurred."
      />
      <div className="error-content card rectangle">
        <h1>500</h1>
        <h2>Something Went Wrong</h2>
        <p>We apologize for the inconvenience. An unexpected error occurred.</p>
        <button onClick={resetErrorBoundary} className="cta-button">Try Again</button>
        <br/><br/>
        <Link to="/" className="cta-button pulse">Back to Home</Link>
      </div>
    </main>
  );
};

export default ServerError;
