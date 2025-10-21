import React from 'react';
import { Container, Button } from 'react-bootstrap';

const Home = () => {
  const homeStyle = {
    height: '100vh',               // Full viewport height
    backgroundImage: "url('/images/bg_home.png')",
    backgroundSize: 'cover',       // Make the image cover the entire section
    backgroundPosition: 'center',  // Center the image
    backgroundRepeat: 'no-repeat',
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'start',           // Position content near the top
    color: 'white'
  };

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)' // Dark overlay for text readability
  };

  const contentStyle = {
    position: 'relative',
    zIndex: 2,
    marginTop: '100px',           // Space from top
    textAlign: 'center'
  };

  return (
    <section id="home" style={homeStyle}>
      {/* Overlay */}
      <div style={overlayStyle}></div>

      {/* Content */}
      <Container style={contentStyle}>
        <h1 className="display-3 fw-bolder mb-3">
          Welcome to <span className="text-primary">Vignan</span>
          <span className="text-danger"> Vibes</span>
        </h1>
        <p className="lead mt-3 mb-5 fw-light mx-auto" style={{ maxWidth: '650px' }}>
          Your centralized hub for all university events — from Technical Fests and Cultural Programs to Sports Meetups and Workshops!
        </p>
        <Button 
          href="#features"
          className="btn-lg fw-bold rounded-pill shadow-lg px-5 py-3"
          style={{ backgroundColor: '#4f46e5', borderColor: '#4f46e5' }}
        >
          Explore the Vibes
        </Button>
      </Container>
    </section>
  );
};

export default Home;
