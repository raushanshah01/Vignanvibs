import React from 'react';
import { Container } from 'react-bootstrap';
import './css/Home.css'; // Import Home.css for custom logo colors

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-dark text-white py-4">
      <Container className="text-center">
        <div className="fs-4 fw-bolder mb-2">
            <span className="vignan-vibes-logo-indigo">Vignan</span>
            <span className="vignan-vibes-logo-pink">Vibes</span>
        </div>
        <p className="mb-2 text-muted small">
          &copy; {currentYear} VignanVibes. All Rights Reserved.
        </p>
        <div className="mt-3 small">
            <a href="#about" className="text-white-50 mx-2 text-decoration-none hover-link">About</a>
            <span className="text-secondary">|</span>
            <a href="#features" className="text-white-50 mx-2 text-decoration-none hover-link">Vibes</a>
            <span className="text-secondary">|</span>
            <a href="#contact" className="text-white-50 mx-2 text-decoration-none hover-link">Support</a>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
