import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Row, Col, Card, Button, Form, Badge } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import ContactBar from '../common/ContactBar';
import Footer from '../common/Footer';
import api from '../../services/api';

interface Property {
  _id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  size: number;
  yearBuilt?: number;
  propertyType: string;
  images: string[];
  availability: string;
}

const Properties = () => {
  const location = useLocation();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    propertyType: '',
    bedrooms: '',
    bathrooms: '',
    minPrice: '',
    maxPrice: '',
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setFilters({
      propertyType: params.get('propertyType') || '',
      bedrooms: params.get('bedrooms') || '',
      bathrooms: params.get('bathrooms') || '',
      minPrice: params.get('minPrice') || '',
      maxPrice: params.get('maxPrice') || '',
    });
  }, [location]);

  useEffect(() => {
    fetchProperties();
  }, [filters]);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
      const response = await api.get(`/properties?${params}`);
      setProperties(response.data.properties);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e: React.ChangeEvent<any>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    window.history.pushState({}, '', `/properties?${params}`);
    fetchProperties();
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
        <h2 className="mb-4">Properties</h2>

        <Card className="mb-4">
          <Card.Body>
            <Form onSubmit={handleSearch}>
              <Row>
                <Col md={3} className="mb-2">
                  <Form.Control
                    type="text"
                    name="search"
                    placeholder="Search by location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </Col>
                <Col md={2} className="mb-2">
                  <Form.Select name="propertyType" value={filters.propertyType} onChange={handleFilterChange}>
                    <option value="">Type</option>
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="villa">Villa</option>
                    <option value="land">Land</option>
                    <option value="commercial">Commercial</option>
                  </Form.Select>
                </Col>
                <Col md={2} className="mb-2">
                  <Form.Select name="bedrooms" value={filters.bedrooms} onChange={handleFilterChange}>
                    <option value="">Beds</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                    <option value="5">5+</option>
                  </Form.Select>
                </Col>
                <Col md={2} className="mb-2">
                  <Form.Control
                    type="number"
                    name="minPrice"
                    placeholder="Min Price"
                    value={filters.minPrice}
                    onChange={handleFilterChange}
                  />
                </Col>
                <Col md={2} className="mb-2">
                  <Form.Control
                    type="number"
                    name="maxPrice"
                    placeholder="Max Price"
                    value={filters.maxPrice}
                    onChange={handleFilterChange}
                  />
                </Col>
                <Col md={1} className="mb-2">
                  <Button type="submit" variant="primary" className="w-100">Search</Button>
                </Col>
              </Row>
            </Form>
          </Card.Body>
        </Card>

        {loading ? (
          <p>Loading properties...</p>
        ) : properties.length === 0 ? (
          <p className="text-center">No properties found matching your criteria.</p>
        ) : (
          <Row>
            {properties.map((property) => (
              <Col key={property._id} md={4} className="mb-4">
                <Card className="property-card">
                  <Card.Img variant="top" src={property.images[0] || 'https://via.placeholder.com/300x200'} />
                  <Card.Body>
                    <Card.Title>{property.title}</Card.Title>
                    <Card.Text>
                      <strong>${property.price.toLocaleString()}</strong><br />
                      {property.location}<br />
                      {property.bedrooms} beds • {property.bathrooms} baths<br />
                      <small className="text-muted">{property.size} m²</small>
                    </Card.Text>
                    <div className="d-flex justify-content-between align-items-center">
                      <Badge bg="secondary">{property.propertyType}</Badge>
                      <Badge bg={property.availability === 'available' ? 'success' : 'danger'}>
                        {property.availability}
                      </Badge>
                    </div>
                    <Button variant="primary" href={`/property/${property._id}`} className="w-100 mt-2">
                      View Details
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
      <Footer />
    </div>
  );
};

export default Properties;