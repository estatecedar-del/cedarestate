import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Navbar, Nav, Badge } from 'react-bootstrap';
import ContactBar from '../common/ContactBar';
import Footer from '../common/Footer';
import api from '../../services/api';

interface Property {
  _id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  size: number;
  propertyType: string;
  features: string[];
  images: string[];
  video?: string;
  availability: string;
  yearBuilt: number;
  parkingSpaces: number;
  dateListed: string;
  createdAt: string;
}

const PropertyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const response = await api.get(`/properties/${id}`);
      setProperty(response.data);
    } catch (error) {
      console.error('Error fetching property:', error);
    } finally {
      setLoading(false);
    }
  };

  const nextImage = () => {
    if (property && selectedImage < property.images.length - 1) {
      setSelectedImage(selectedImage + 1);
    }
  };

  const prevImage = () => {
    if (selectedImage > 0) {
      setSelectedImage(selectedImage - 1);
    }
  };

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    setLightboxOpen(true);
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <p>Loading property details...</p>
      </Container>
    );
  }

  if (!property) {
    return (
      <Container className="py-5 text-center">
        <p>Property not found</p>
        <Button href="/properties" variant="primary">
          Back to Properties
        </Button>
      </Container>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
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

      <Container className="py-4">
        <Button href="/properties" variant="outline-secondary" className="mb-4">
          ← Back to Properties
        </Button>

        <Row>
          <Col md={8}>
            <Card>
              <div style={{ position: 'relative' }}>
                <Card.Img 
                  variant="top" 
                  src={property.images[selectedImage] || 'https://via.placeholder.com/800x400'} 
                  style={{ height: '400px', objectFit: 'cover', cursor: 'pointer' }}
                  onClick={() => openLightbox(selectedImage)}
                />
                {property.images.length > 1 && (
                  <>
                    <Button 
                      variant="dark" 
                      style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', opacity: 0.7 }}
                      onClick={(e) => { e.stopPropagation(); prevImage(); }}
                    >
                      ◀
                    </Button>
                    <Button 
                      variant="dark" 
                      style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', opacity: 0.7 }}
                      onClick={(e) => { e.stopPropagation(); nextImage(); }}
                    >
                      ▶
                    </Button>
                    <span style={{ position: 'absolute', bottom: 10, right: 10, background: 'rgba(0,0,0,0.7)', color: 'white', padding: '5px 10px', borderRadius: 4 }}>
                      {selectedImage + 1} / {property.images.length}
                    </span>
                    <span style={{ position: 'absolute', bottom: 10, left: 10, background: 'rgba(0,0,0,0.7)', color: 'white', padding: '5px 10px', borderRadius: 4 }}>
                      Click to enlarge
                    </span>
                  </>
                )}
              </div>
            </Card>
            
            <div className="d-flex gap-2 mt-3 overflow-auto">
              {property.images.map((image, index) => (
                <img 
                  key={index}
                  src={image} 
                  alt={`${property.title} ${index + 1}`}
                  onClick={() => setSelectedImage(index)}
                  style={{ 
                    width: 100, 
                    height: 70, 
                    objectFit: 'cover', 
                    borderRadius: 4,
                    cursor: 'pointer',
                    border: selectedImage === index ? '3px solid #D4AF37' : '3px solid transparent'
                  }}
                />
              ))}
            </div>

            {property.video && (
              <div className="mt-4">
                <h5>Video Tour</h5>
                <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
                  <iframe
                    src={property.video}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      border: 0,
                    }}
                    allowFullScreen
                    title="Property Video"
                  />
                </div>
              </div>
            )}
          </Col>

          <Col md={4}>
            <Card className="mb-3">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start">
                  <h3>{property.title}</h3>
                  <Badge bg={property.availability === 'available' ? 'success' : 'danger'}>
                    {property.availability}
                  </Badge>
                </div>
                <p className="text-muted">{property.location}</p>
                <h2 className="text-primary" style={{ color: '#D4AF37' }}>${property.price.toLocaleString()}</h2>
                <hr />
                <Row>
                  <Col xs={6}>
                    <div><strong>Bedrooms:</strong> {property.bedrooms}</div>
                  </Col>
                  <Col xs={6}>
                    <div><strong>Bathrooms:</strong> {property.bathrooms}</div>
                  </Col>
                  <Col xs={6}>
                    <div><strong>Size:</strong> {property.size} m²</div>
                  </Col>
                  <Col xs={6}>
                    <div><strong>Type:</strong> {property.propertyType}</div>
                  </Col>
                  <Col xs={6}>
                    <div><strong>Year Built:</strong> {property.yearBuilt || 'N/A'}</div>
                  </Col>
                  <Col xs={6}>
                    <div><strong>Parking:</strong> {property.parkingSpaces || 0} spaces</div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>

            <Card className="mb-3">
              <Card.Body>
                <h5>Property Details</h5>
                <hr />
                <div><strong>Listed On:</strong> {formatDate(property.dateListed || property.createdAt)}</div>
              </Card.Body>
            </Card>

            <Card>
              <Card.Body>
                <h5>Description</h5>
                <p>{property.description}</p>
                {property.features && property.features.length > 0 && (
                  <>
                    <h5>Features</h5>
                    <div className="d-flex flex-wrap gap-1">
                      {property.features.map((feature, index) => (
                        <span key={index} className="badge bg-secondary me-1">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {lightboxOpen && property && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.95)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column'
          }}
          onClick={() => setLightboxOpen(false)}
        >
          <Button 
            variant="light" 
            style={{ position: 'absolute', top: 20, right: 30, fontSize: 30, zIndex: 10000 }}
            onClick={() => setLightboxOpen(false)}
          >
            ✕
          </Button>
          
          <span style={{ 
            position: 'absolute', 
            bottom: 30, 
            color: 'white', 
            fontSize: 18,
            backgroundColor: 'rgba(0,0,0,0.5)',
            padding: '8px 20px',
            borderRadius: 20
          }}>
            {selectedImage + 1} / {property.images.length}
          </span>
          
          <span style={{ 
            position: 'absolute', 
            top: 80, 
            color: 'white', 
            fontSize: 20,
            textAlign: 'center',
            maxWidth: '80%'
          }}>
            {property.title}
          </span>
          
          <img 
            src={property.images[selectedImage]} 
            alt={property.title}
            style={{ 
              maxWidth: '90%', 
              maxHeight: '80%', 
              objectFit: 'contain',
              cursor: 'pointer'
            }}
            onClick={(e) => e.stopPropagation()}
          />
          
          {property.images.length > 1 && (
            <>
              <Button 
                variant="light" 
                style={{ 
                  position: 'absolute', 
                  left: 30, 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  fontSize: 30,
                  opacity: 0.7,
                  padding: '15px 25px'
                }}
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
              >
                ◀
              </Button>
              <Button 
                variant="light" 
                style={{ 
                  position: 'absolute', 
                  right: 30, 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  fontSize: 30,
                  opacity: 0.7,
                  padding: '15px 25px'
                }}
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
              >
                ▶
              </Button>
            </>
          )}
        </div>
      )}
      <Footer />
    </div>
  );
};

export default PropertyDetail;