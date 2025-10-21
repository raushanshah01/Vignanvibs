import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './css/Home.css'; // Import Home.css for custom logo colors

const About = () => {
  return (
    <section id="about" className="py-5 py-lg-7 bg-light">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="mb-4 mb-lg-0 order-lg-2">
            <h2 className="fw-bolder display-5 mb-3 text-dark">
                About <span className="vignan-vibes-logo-indigo">VignanVibes</span>
            </h2>
            <p className="lead text-muted">
              **VignanVibes** is a unified platform for Vignan students to get real-time, comprehensive updates about all campus events—whether technical fests, cultural programs, or sports activities.
            </p>
            <p className="text-muted">
              Our core mission is to bridge the communication gap, providing seamless digital event registration, real-time notifications, and intuitive event management tools for both students and the administration. Experience the university life, unfiltered and connected.
            </p>
            <a href="#features" className="btn btn-link fw-semibold p-0 mt-3" style={{ color: '#4f46e5' }}>
                See How We Work &rarr;
            </a>
          </Col>
          <Col lg={6} className="order-lg-1">
            <div className="p-3 bg-white rounded-4 shadow-lg">
                <img 
                  src="\images\about.png?text=VignanVibes+Community"
                  alt="Students collaborating and studying" 
                  className="img-fluid rounded-3"
                  // Fallback for image errors, using a general college illustration
                  onError={(e) => { e.target.onerror = null; e.target.src="https://img.freepik.com/free-vector/students-concept-illustration_114360-11486.jpg"; }}
                />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
