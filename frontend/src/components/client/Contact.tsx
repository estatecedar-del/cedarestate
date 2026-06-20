import React, { useState } from 'react';
import { Navbar, Nav, Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import ContactBar from '../common/ContactBar';
import Footer from '../common/Footer';
import api from '../../services/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/contact', formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      alert('Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappNumber = '96171008633';
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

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
        <h1 className="text-center mb-4">📞 Contact Us</h1>
        <Row className="justify-content-center">
          <Col md={8}>
            <Card>
              <Card.Body>
                <h4>Get in Touch</h4>
                <p>We'd love to hear from you. Send us a message or reach out via WhatsApp.</p>
                
                <div className="text-center mb-4">
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <Button variant="success" size="lg" style={{ fontSize: '20px', padding: '12px 40px' }}>
                      💬 Chat with us on WhatsApp
                    </Button>
                  </a>
                  <p className="mt-2 text-muted">Click to chat directly on WhatsApp</p>
                </div>

                <hr />
                <h5 className="text-center">Or send us an email</h5>
                
                {submitted && <Alert variant="success">✅ Thank you! Your message has been sent.</Alert>}
                
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Your Name</Form.Label>
                    <Form.Control name="name" value={formData.name} onChange={handleChange} required />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} required />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control name="phone" value={formData.phone} onChange={handleChange} />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Message</Form.Label>
                    <Form.Control as="textarea" rows={4} name="message" value={formData.message} onChange={handleChange} required />
                  </Form.Group>
                  <Button type="submit" variant="primary" disabled={submitting}>
                    {submitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      <Footer />
    </div>
  );
};

export default Contact;