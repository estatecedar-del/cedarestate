import React from 'react';
import { Navbar, Nav, Container, Row, Col, Card } from 'react-bootstrap';
import ContactBar from '../common/ContactBar';
import Footer from '../common/Footer';

const About = () => {
  return (
    <div>
      <Navbar bg="#0F2D52" variant="dark" expand="lg" style={{ backgroundColor: '#0F2D52' }}>
        <Container>
          <Navbar.Brand href="/" style={{ display: 'flex', alignItems: 'center' }}>
            <img 
              src="/logos/logo.png" 
              alt="Cedar Estate Logo" 
              style={{ 
                height: '35px', 
                width: 'auto', 
                marginRight: '10px'
              }} 
            />
            <span style={{ color: '#D4AF37' }}>Cedar Estate</span>
          </Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="ms-auto">
              <Nav.Link href="/" style={{ color: 'white' }}>Home</Nav.Link>
              <Nav.Link href="/properties" style={{ color: 'white' }}>Properties</Nav.Link>
              <Nav.Link href="/about" style={{ color: 'white' }}>About</Nav.Link>
              <Nav.Link href="/contact" style={{ color: 'white' }}>Contact</Nav.Link>
              <Nav.Link href="/careers" style={{ color: 'white' }}>Careers</Nav.Link>
              <Nav.Link href="/admin/login" style={{ color: 'white' }}>Admin</Nav.Link>
              <Nav.Link href="/staff/login" style={{ color: 'white' }}>Staff</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <ContactBar />

      <Container className="py-5">
        <h1 className="text-center mb-4">About Us</h1>
        <Row className="justify-content-center">
          <Col md={8}>
            <Card>
              <Card.Body>
                <h4>Welcome to Cedar Estate</h4>
                <p>
                  We are a premier real estate platform dedicated to helping people find their dream homes.
                  With years of experience in the Lebanese real estate market, we connect buyers with the perfect properties.
                </p>
                <h5>Our Mission</h5>
                <p>
                  To provide a seamless, transparent, and trustworthy real estate experience for all our clients.
                </p>
                <h5>Why Choose Us?</h5>
                <ul>
                  <li>✓ Wide selection of properties</li>
                  <li>✓ Expert guidance</li>
                  <li>✓ Transparent process</li>
                  <li>✓ Customer-first approach</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      <Footer />
    </div>
  );
};

export default About;