import React from 'react';
import Header from './Header';
import Home from './Home';
import About from './About';
import Vibes from './Vibes';
import ContactUs from './ContactUs';
import Footer from './Footer';

const Landing = () => {
  return (
    <div className="App">
      <Header />
      <main>
        {/* Home section provides the full-screen hero effect */}
        <Home />
        <About />
        <Vibes />
        <ContactUs />
      </main>
      <Footer />
      {/* Reminder: This setup requires the Bootstrap CSS and the react-bootstrap library installed in your project. */}
    </div>
  );
};

export default Landing;
