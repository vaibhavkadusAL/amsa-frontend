import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ErrorBoundary } from 'react-error-boundary';

import Header from './Components/Header';
import Footer from './Components/Footer';
import LoadingSpinner from './Components/LoadingSpinner';
import ServerError from './Pages/ServerError';
import NotFound from './Pages/NotFound';

// Lazy loading pages for performance optimization
const Home = lazy(() => import('./Pages/Home'));
const Contact = lazy(() => import('./Pages/Contact'));
const Services = lazy(() => import('./Pages/Services'));
const Career = lazy(() => import('./Pages/Career'));
const About = lazy(() => import('./Pages/About'));
const Blog = lazy(() => import('./Pages/Blog'));

function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary FallbackComponent={ServerError}>
        <Router>
          <Header />
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/services" element={<Services />} />
              <Route path="/career" element={<Career />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <Footer />
        </Router>
      </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;
