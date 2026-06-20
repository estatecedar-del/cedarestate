import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Row, Col, Card, Button, Form, Badge, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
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
  createdAt: string;
}

const Home = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>([]);
  const [latestProperties, setLatestProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [showCount, setShowCount] = useState(6);
  const [searchParams, setSearchParams] = useState({
    propertyType: '',
    bedrooms: '',
    bathrooms: '',
    location: '',
    minPrice: '',
    maxPrice: '',
    availability: '',
  });

  const categories = [
    { 
      id: 'apartment', 
      label: 'Apartments', 
      icon: '🏢',
      color: '#0F2D52',
      bgColor: '#e8f0f8',
      description: 'Urban Living'
    },
    { 
      id: 'house', 
      label: 'Houses', 
      icon: '🏠',
      color: '#0F2D52',
      bgColor: '#e8f5e9',
      description: 'Family Homes'
    },
    { 
      id: 'villa', 
      label: 'Villas', 
      icon: '🏡',
      color: '#0F2D52',
      bgColor: '#fff8e1',
      description: 'Luxury Living'
    },
    { 
      id: 'land', 
      label: 'Land', 
      icon: '🌳',
      color: '#0F2D52',
      bgColor: '#e8f5e9',
      description: 'Build Your Dream'
    },
    { 
      id: 'commercial', 
      label: 'Commercial', 
      icon: '🏪',
      color: '#0F2D52',
      bgColor: '#e3f2fd',
      description: 'Business Spaces'
    },
  ];

  useEffect(() => {
    fetchProperties();
    fetchLatestProperties();
  }, []);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(searchParams).forEach(([key, value]) => {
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

  const fetchLatestProperties = async () => {
    try {
      const response = await api.get('/properties?limit=12&sort=createdAt');
      setLatestProperties(response.data.properties);
    } catch (error) {
      console.error('Error fetching latest properties:', error);
    }
  };

  const handleCategoryClick = (type: string) => {
    navigate(`/properties?propertyType=${type}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(searchParams).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    navigate(`/properties?${params.toString()}`);
  };

  const handleChange = (e: React.ChangeEvent<any>) => {
    setSearchParams({ ...searchParams, [e.target.name]: e.target.value });
  };

  const handleShowMore = async () => {
    setLoadingMore(true);
    const newCount = showCount + 6;
    setShowCount(newCount);
    
    try {
      const response = await api.get(`/properties?limit=${newCount}&sort=createdAt`);
      setLatestProperties(response.data.properties);
    } catch (error) {
      console.error('Error loading more properties:', error);
    } finally {
      setLoadingMore(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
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
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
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

      <section className="hero-section" style={{
        backgroundImage: 'url(/images/hero-bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        position: 'relative',
        minHeight: '500px',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.5) 100%)',
          zIndex: 1
        }}></div>
        
        <Container style={{ position: 'relative', zIndex: 2 }}>
          <Row className="text-center">
            <Col>
              <h1 className="display-3 fw-bold mb-4" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                Find Your Dream Home in Lebanon
              </h1>
              <p className="lead mb-4" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                Discover the perfect property from our curated selection
              </p>
              
              <Card className="p-4" style={{ maxWidth: '800px', margin: '0 auto', background: 'rgba(255,255,255,0.92)' }}>
                <Form onSubmit={handleSearch}>
                  <Row>
                    <Col md={4} className="mb-2">
                      <Form.Control
                        type="text"
                        name="location"
                        placeholder="Location (e.g., Beirut, Jounieh)"
                        value={searchParams.location}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col md={3} className="mb-2">
                      <Form.Select name="propertyType" value={searchParams.propertyType} onChange={handleChange}>
                        <option value="">Property Type</option>
                        <option value="apartment">Apartment</option>
                        <option value="house">House</option>
                        <option value="villa">Villa</option>
                        <option value="land">Land</option>
                        <option value="commercial">Commercial</option>
                      </Form.Select>
                    </Col>
                    <Col md={2} className="mb-2">
                      <Form.Select name="bedrooms" value={searchParams.bedrooms} onChange={handleChange}>
                        <option value="">Beds</option>
                        <option value="1">1+</option>
                        <option value="2">2+</option>
                        <option value="3">3+</option>
                        <option value="4">4+</option>
                      </Form.Select>
                    </Col>
                    <Col md={3} className="mb-2">
                      <Button type="submit" variant="warning" className="w-100" style={{ backgroundColor: '#D4AF37', borderColor: '#D4AF37', color: '#0F2D52' }}>
                        🔍 Search Properties
                      </Button>
                    </Col>
                  </Row>
                  <Row className="mt-2">
                    <Col md={6} className="mb-2">
                      <Form.Control
                        type="number"
                        name="minPrice"
                        placeholder="Min Price ($)"
                        value={searchParams.minPrice}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col md={6} className="mb-2">
                      <Form.Control
                        type="number"
                        name="maxPrice"
                        placeholder="Max Price ($)"
                        value={searchParams.maxPrice}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                </Form>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <Container className="py-5">
        <h2 className="text-center mb-5" style={{ fontSize: '2.2rem', fontWeight: '700', color: '#0F2D52' }}>
          Browse by Category
        </h2>
        
        <Row className="justify-content-center">
          {categories.slice(0, 3).map((category) => (
            <Col key={category.id} xs={6} md={3} lg={2.4} className="text-center mb-4">
              <Card 
                className="category-card"
                style={{ 
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  border: 'none',
                  borderRadius: '20px',
                  padding: '20px 10px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  backgroundColor: category.bgColor,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '220px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
                }}
              >
                <Card.Body style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
                  <div style={{ 
                    backgroundColor: 'white',
                    borderRadius: '50%',
                    width: '70px',
                    height: '70px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 10px auto',
                    fontSize: '40px',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                  }}>
                    {category.icon}
                  </div>
                  <Card.Title style={{ fontSize: '17px', fontWeight: '600', marginBottom: '4px', color: '#0F2D52' }}>
                    {category.label}
                  </Card.Title>
                  <Card.Text style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>
                    {category.description}
                  </Card.Text>
                  <Button 
                    variant="outline-primary" 
                    size="sm"
                    style={{ 
                      borderRadius: '30px', 
                      padding: '5px 20px',
                      fontSize: '13px',
                      fontWeight: '500',
                      borderColor: '#D4AF37',
                      color: '#D4AF37',
                      backgroundColor: 'transparent'
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCategoryClick(category.id);
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#D4AF37';
                      e.currentTarget.style.color = '#0F2D52';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#D4AF37';
                    }}
                  >
                    Show Results →
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        
        <Row className="justify-content-center">
          {categories.slice(3, 5).map((category) => (
            <Col key={category.id} xs={6} md={3} lg={2.4} className="text-center mb-4">
              <Card 
                className="category-card"
                style={{ 
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  border: 'none',
                  borderRadius: '20px',
                  padding: '20px 10px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  backgroundColor: category.bgColor,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '220px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
                }}
              >
                <Card.Body style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
                  <div style={{ 
                    backgroundColor: 'white',
                    borderRadius: '50%',
                    width: '70px',
                    height: '70px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 10px auto',
                    fontSize: '40px',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                  }}>
                    {category.icon}
                  </div>
                  <Card.Title style={{ fontSize: '17px', fontWeight: '600', marginBottom: '4px', color: '#0F2D52' }}>
                    {category.label}
                  </Card.Title>
                  <Card.Text style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>
                    {category.description}
                  </Card.Text>
                  <Button 
                    variant="outline-primary" 
                    size="sm"
                    style={{ 
                      borderRadius: '30px', 
                      padding: '5px 20px',
                      fontSize: '13px',
                      fontWeight: '500',
                      borderColor: '#D4AF37',
                      color: '#D4AF37',
                      backgroundColor: 'transparent'
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCategoryClick(category.id);
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#D4AF37';
                      e.currentTarget.style.color = '#0F2D52';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#D4AF37';
                    }}
                  >
                    Show Results →
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      <Container className="py-5" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px' }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#0F2D52' }}>
            Latest Offers
          </h2>
          <Button 
            variant="outline-primary" 
            href="/properties"
            style={{ borderRadius: '30px', borderColor: '#D4AF37', color: '#D4AF37' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#D4AF37';
              e.currentTarget.style.color = '#0F2D52';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#D4AF37';
            }}
          >
            View All →
          </Button>
        </div>
        
        <Row>
          {latestProperties.slice(0, showCount).map((property) => (
            <Col key={property._id} md={4} className="mb-4">
              <Card className="property-card" style={{ 
                borderRadius: '15px', 
                overflow: 'hidden',
                transition: 'transform 0.3s, box-shadow 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
                <Card.Img 
                  variant="top" 
                  src={property.images[0] || 'https://via.placeholder.com/300x200'} 
                  style={{ height: '220px', objectFit: 'cover' }}
                />
                <Card.Body>
                  <Card.Title style={{ fontSize: '18px', fontWeight: '600', color: '#0F2D52' }}>{property.title}</Card.Title>
                  <Card.Text>
                    <strong style={{ fontSize: '22px', color: '#D4AF37' }}>
                      ${property.price.toLocaleString()}
                    </strong><br />
                    📍 {property.location}<br />
                    🛏 {property.bedrooms} beds • 🚿 {property.bathrooms} baths<br />
                    📐 {property.size} m²<br />
                    <small className="text-muted">📅 Listed: {formatDate(property.createdAt)}</small>
                  </Card.Text>
                  <div className="d-flex justify-content-between align-items-center">
                    <Badge style={{ backgroundColor: '#0F2D52', color: 'white' }}>{property.propertyType}</Badge>
                    <Badge bg={property.availability === 'available' ? 'success' : 'danger'} style={{ padding: '5px 15px' }}>
                      {property.availability}
                    </Badge>
                  </div>
                  <Button 
                    variant="primary" 
                    href={`/property/${property._id}`} 
                    className="w-100 mt-3"
                    style={{ borderRadius: '10px', backgroundColor: '#0F2D52', borderColor: '#0F2D52' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#D4AF37';
                      e.currentTarget.style.borderColor = '#D4AF37';
                      e.currentTarget.style.color = '#0F2D52';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#0F2D52';
                      e.currentTarget.style.borderColor = '#0F2D52';
                      e.currentTarget.style.color = 'white';
                    }}
                  >
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {latestProperties.length > showCount && (
          <div className="text-center mt-4">
            <Button 
              variant="outline-primary" 
              size="lg"
              onClick={handleShowMore}
              disabled={loadingMore}
              style={{ borderRadius: '30px', padding: '12px 50px', borderColor: '#D4AF37', color: '#D4AF37' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#D4AF37';
                e.currentTarget.style.color = '#0F2D52';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#D4AF37';
              }}
            >
              {loadingMore ? (
                <>
                  <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                  {' '}Loading...
                </>
              ) : (
                'Show More ➜'
              )}
            </Button>
          </div>
        )}
      </Container>

      <Footer />
    </div>
  );
};

export default Home;