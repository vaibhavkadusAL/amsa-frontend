import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../Components/Seo';
import './ErrorPages.css';

const NotFound = () => {
  return (
    <main className="error-page-container">
      <Seo 
        title="Page Not Found" 
        description="The page you are looking for does not exist."
        url="/404"
      />
      <div className="error-content card rectangle">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>Sorry, the page you are looking for doesn't exist or has been moved.</p>
        <Link to="/" className="cta-button pulse">Back to Home</Link>
      </div>
    </main>
  );
};

export default NotFound;
