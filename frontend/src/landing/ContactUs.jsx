import React from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import './css/Home.css'; // Import Home.css for custom logo colors

const ContactUs = () => {
  return (
    <section id="contact" className="py-5 py-lg-7" style={{ backgroundColor: '#eef2ff' }}> {/* Light Indigo background */}
      <Container>
        <h2 className="fw-bolder display-5 text-center mb-3 text-dark">
            Get in <span className="vignan-vibes-logo-pink">Touch</span>
        </h2>
        <p className="lead text-center text-muted mb-5 mx-auto" style={{ maxWidth: '650px' }}>
            Have questions about VignanVibes? Drop us a line and we'll get back to you soon!
        </p>

        <Form className="mx-auto p-4 p-md-5 bg-white rounded-4 shadow-lg" style={{ maxWidth: '700px' }}>
          
          <Form.Group className="mb-4">
            <Form.Label className="fw-medium text-dark">Name</Form.Label>
            <Form.Control 
              type="text" 
              placeholder="Enter your name" 
              className="py-2 rounded-3" 
            />
          </Form.Group>
          
          <Form.Group className="mb-4">
            <Form.Label className="fw-medium text-dark">Email</Form.Label>
            <Form.Control 
              type="email" 
              placeholder="Enter your email" 
              className="py-2 rounded-3" 
            />
          </Form.Group>
          
          <Form.Group className="mb-5">
            <Form.Label className="fw-medium text-dark">Message</Form.Label>
            <Form.Control 
              as="textarea" 
              rows={4} 
              placeholder="Your message" 
              className="rounded-3" 
            />
          </Form.Group>
          
          <Button 
            variant="primary" 
            type="submit" 
            className="w-100 fw-bold rounded-pill shadow-sm py-3"
            style={{ backgroundColor: '#ec4899', borderColor: '#ec4899' }} // Pink-600 theme
          >
            Send Message
          </Button>
        </Form>
      </Container>
    </section>
  );
};

export default ContactUs;
