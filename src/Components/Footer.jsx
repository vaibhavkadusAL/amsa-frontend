import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">

        {/* Left: Logo */}
        <div className="footer-logo">
          <h3>AMSA Overseas</h3>
          <p>Innovating with precision</p>
        </div>

        {/* Center: Social Media */}
        <div className="footer-socials-block">
          <h4>Follow Us</h4>
          <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Right: Contact Info */}
        <div className="footer-contact">
          <p>Email: <a href="mailto:hr@amsa-overseas.com" style={{color: '#eee', textDecoration: 'none'}}>hr@amsa-overseas.com</a></p>
          <p>Phone: +91 7509831180</p>
        </div>
      </div>

      {/* Compact Bottom Copyright */}
      <div className="footer-copyright">
        <p>&copy; {new Date().getFullYear()} AMSA Overseas. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
