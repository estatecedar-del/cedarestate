import React, { useState } from 'react';
import { Navbar, Nav, Container, Row, Col, Card, Button, Modal, Form, Alert } from 'react-bootstrap';
import ContactBar from '../common/ContactBar';
import Footer from '../common/Footer';
import api from '../../services/api';

const Careers = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
  });

  const jobs = [
    { id: 1, title: 'Real Estate Agent', department: 'Sales', location: 'Beirut' },
    { id: 2, title: 'Property Manager', department: 'Management', location: 'Beirut' },
    { id: 3, title: 'Marketing Specialist', department: 'Marketing', location: 'Beirut' },
    { id: 4, title: 'Customer Service Representative', department: 'Support', location: 'Beirut' },
  ];

  const handleApply = (jobTitle: string) => {
    setSelectedJob(jobTitle);
    setShowModal(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/careers', {
        ...formData,
        jobTitle: selectedJob,
      });
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setShowModal(false);
        setFormData({ name: '', email: '', phone: '', experience: '' });
      }, 2000);
    } catch (error) {
      alert('Failed to submit application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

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
        <h1 className="text-center mb-4">Join Our Team</h1>
        <p className="text-center mb-5">We're always looking for talented individuals to join our growing team.</p>

        <Row>
          {jobs.map((job) => (
            <Col key={job.id} md={6} className="mb-4">
              <Card>
                <Card.Body>
                  <h4>{job.title}</h4>
                  <p><strong>Department:</strong> {job.department}</p>
                  <p><strong>Location:</strong> {job.location}</p>
                  <Button variant="primary" onClick={() => handleApply(job.title)}>
                    Apply Now
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Apply for {selectedJob}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            {submitted && <Alert variant="success">Application submitted successfully!</Alert>}
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control name="name" value={formData.name} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control name="phone" value={formData.phone} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Relevant Experience</Form.Label>
              <Form.Control as="textarea" rows={3} name="experience" value={formData.experience} onChange={handleChange} required />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Application'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
      <Footer />
    </div>
  );
};

export default Careers;