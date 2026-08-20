import React, { useState } from 'react';
import './Contact.css';
import { FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import Seo from '../Components/Seo';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "AMSA Overseas",
    "telephone": "+91-7509831180",
    "email": "hr@amsa-overseas.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Gera's Imperium Rise, Hinjewadi phase 2",
      "addressLocality": "Pune",
      "addressRegion": "Maharashtra",
      "postalCode": "411057",
      "addressCountry": "IN"
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }
    // Simulate API call
    setTimeout(() => {
      setStatus({ type: 'success', message: 'Thank you! Your message has been sent successfully.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <>
      <Seo 
        title="Contact Us" 
        description="Get in touch with AMSA Overseas for inquiries about our Cloud solutions, IT consulting, or software development services."
        url="/contact"
        schema={schemaData}
      />

      {/* Fixed background video */}
      <div className="contact-video-container">
        <video autoPlay muted loop playsInline className="contact-video" aria-hidden="true">
          <source src="/bg2_video.mp4" type="video/mp4" />
        </video>
        <div className="contact-overlay"></div>
      </div>

      {/* Scrolling content */}
      <main className="contact-content">
        <section className="contact-header">
          <h1 className="contact-heading">Contact Us</h1>
          <p>
            We would love to connect with you! Please fill out the form below or email us directly at
            <a href="mailto:hr@amsa-overseas.com" className="email-link"> hr@amsa-overseas.com</a>.
          </p>
          <ul className="contact-info-list">
            <li>🏠 Gera's Imperium Rise, Hinjewadi phase 2, Maharashtra 411057</li>
            <li>📱 +91 7509831180</li>
            <li>📧 hr@amsa-overseas.com</li>
          </ul>
          <div className="social-icons" aria-label="Social media links">
            <a href="https://facebook.com/amsaoverseas" target="_blank" rel="noopener noreferrer" className="icon" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://twitter.com/amsaoverseas" target="_blank" rel="noopener noreferrer" className="icon" aria-label="Twitter"><FaTwitter /></a>
            <a href="https://linkedin.com/company/amsa-overseas" target="_blank" rel="noopener noreferrer" className="icon" aria-label="LinkedIn"><FaLinkedinIn /></a>
          </div>
        </section>

        <section className="contact-container">
          <h2 className="title">Get In Touch</h2>
          <div className="contact-wrapper">
            {/* Google Map */}
            <div className="map-container">
              <iframe
                title="AMSA Overseas Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.5042755279146!2d73.7184611!3d18.596472!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bbb98e08c485%3A0x88605aadb7c213a6!2sGera's%20Imperium%20Rise!5e0!3m2!1sen!2sin!4v1750743322504!5m2!1sen!2sin"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {status.message && (
                <div className={`form-status ${status.type}`} role="alert">
                  {status.message}
                </div>
              )}
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name *" required aria-label="Your Name" />
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your Email *" required aria-label="Your Email" />
              <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" aria-label="Subject" />
              <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Message *" rows="6" required aria-label="Message"></textarea>
              <button type="submit" className="submit-button pulse">SUBMIT MESSAGE</button>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}

export default Contact;
