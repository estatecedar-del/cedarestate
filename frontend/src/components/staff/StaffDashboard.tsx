import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, Navbar, Badge } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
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
  createdAt: string;
}

const StaffDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    query: '',
    location: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: '',
    propertyType: '',
    yearBuilt: '',
    availability: '',
  });

  useEffect(() => {
    if (user?.role !== 'admin' && user?.role !== 'staff') {
      navigate('/staff/login');
      return;
    }
    fetchProperties();
  }, [user, navigate]);

  const fetchProperties = async () => {
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
      const response = await api.get(`/staff/search?${params}`);
      setProperties(response.data);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProperties();
    }, 500);
    return () => clearTimeout(timer);
  }, [filters]);

  const handleFilterChange = (e: React.ChangeEvent<any>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleClearFilters = () => {
    setFilters({
      query: '',
      location: '',
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      bathrooms: '',
      propertyType: '',
      yearBuilt: '',
      availability: '',
    });
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getBadgeColor = (status: string) => {
    switch (status) {
      case 'available': return 'success';
      case 'sold': return 'danger';
      case 'pending': return 'warning';
      default: return 'secondary';
    }
  };

  return (
    <div>
      <Navbar bg="primary" variant="dark">
        <Container>
          <Navbar.Brand>Staff Portal</Navbar.Brand>
          <Navbar.Collapse className="justify-content-end">
            <span className="text-white me-3">{user?.name || 'Staff'}</span>
            <Button variant="outline-light" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="py-4">
        <h2 className="mb-4">🔍 Advanced Property Search</h2>

        <Card className="mb-4">
          <Card.Body>
            <Form>
              <Row>
                <Col md={12} className="mb-3">
                  <Form.Control
                    type="text"
                    name="query"
                    placeholder="Search by title, description, or location..."
                    value={filters.query}
                    onChange={handleFilterChange}
                  />
                </Col>
              </Row>
              <Row>
                <Col md={3} className="mb-2">
                  <Form.Control
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={filters.location}
                    onChange={handleFilterChange}
                  />
                </Col>
                <Col md={2} className="mb-2">
                  <Form.Select name="propertyType" value={filters.propertyType} onChange={handleFilterChange}>
                    <option value="">Property Type</option>
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="villa">Villa</option>
                    <option value="land">Land</option>
                    <option value="commercial">Commercial</option>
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
                <Col md={3} className="mb-2">
                  <Form.Control
                    type="number"
                    name="yearBuilt"
                    placeholder="Year Built (e.g., 2020)"
                    value={filters.yearBuilt}
                    onChange={handleFilterChange}
                  />
                </Col>
              </Row>
              <Row>
                <Col md={2} className="mb-2">
                  <Form.Select name="bedrooms" value={filters.bedrooms} onChange={handleFilterChange}>
                    <option value="">Bedrooms</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                    <option value="5">5+</option>
                  </Form.Select>
                </Col>
                <Col md={2} className="mb-2">
                  <Form.Select name="bathrooms" value={filters.bathrooms} onChange={handleFilterChange}>
                    <option value="">Bathrooms</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                  </Form.Select>
                </Col>
                <Col md={2} className="mb-2">
                  <Form.Select name="availability" value={filters.availability} onChange={handleFilterChange}>
                    <option value="">Status</option>
                    <option value="available">Available</option>
                    <option value="sold">Sold</option>
                    <option value="pending">Pending</option>
                  </Form.Select>
                </Col>
                <Col md={2} className="mb-2">
                  <Button variant="outline-secondary" onClick={handleClearFilters} className="w-100">
                    Clear Filters
                  </Button>
                </Col>
                <Col md={4} className="mb-2">
                  <Button variant="primary" onClick={fetchProperties} className="w-100">
                    🔍 Search
                  </Button>
                </Col>
              </Row>
            </Form>
          </Card.Body>
        </Card>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5>Found {properties.length} properties</h5>
        </div>

        {loading ? (
          <p>Loading properties...</p>
        ) : properties.length === 0 ? (
          <p className="text-center">No properties found matching your criteria.</p>
        ) : (
          <Row>
            {properties.map((property) => (
              <Col key={property._id} md={4} className="mb-4">
                <Card>
                  <Card.Img 
                    variant="top" 
                    src={property.images[0] || 'https://via.placeholder.com/300x200'} 
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <Card.Body>
                    <Card.Title>{property.title}</Card.Title>
                    <Card.Text>
                      <strong>${property.price.toLocaleString()}</strong><br />
                      📍 {property.location}<br />
                      🛏 {property.bedrooms} beds • 🚿 {property.bathrooms} baths<br />
                      📐 {property.size} m² • 🏗 {property.yearBuilt || 'N/A'}<br />
                      <small className="text-muted">Listed: {new Date(property.createdAt).toLocaleDateString()}</small>
                    </Card.Text>
                    <div className="d-flex justify-content-between align-items-center">
                      <Badge bg="secondary">{property.propertyType}</Badge>
                      <Badge bg={getBadgeColor(property.availability)}>{property.availability}</Badge>
                    </div>
                    <Button href={`/property/${property._id}`} variant="primary" className="w-100 mt-2">
                      View Details
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default StaffDashboard;