import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Table, Button, Card, Navbar, Badge } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

interface Property {
  _id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  availability: string;
}

const PropertyList = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (!token || !storedUser) {
      navigate('/admin/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      if (parsedUser.role !== 'admin') {
        navigate('/admin/login');
        return;
      }
    } catch (error) {
      navigate('/admin/login');
      return;
    }

    fetchProperties();
  }, [navigate]);

  const fetchProperties = async () => {
    try {
      const response = await api.get('/properties');
      setProperties(response.data.properties || []);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this property?')) return;
    try {
      await api.delete(`/properties/${id}`);
      fetchProperties();
    } catch (error) {
      alert('Failed to delete property');
    }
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
          <Navbar.Brand>Manage Properties</Navbar.Brand>
          <Navbar.Collapse className="justify-content-end">
            <Button variant="outline-light" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Properties</h2>
          <Button onClick={() => navigate('/admin/properties/new')} variant="primary">
            + Add Property
          </Button>
        </div>

        <Card>
          <Card.Body>
            {loading ? (
              <p>Loading properties...</p>
            ) : (
              <Table striped hover responsive>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Price</th>
                    <th>Location</th>
                    <th>Bedrooms</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.length === 0 ? (
                    <tr><td colSpan={6} className="text-center">No properties found. Add your first property!</td></tr>
                  ) : (
                    properties.map((p) => (
                      <tr key={p._id}>
                        <td>{p.title}</td>
                        <td>${p.price.toLocaleString()}</td>
                        <td>{p.location}</td>
                        <td>{p.bedrooms}</td>
                        <td><Badge bg={getBadgeColor(p.availability)}>{p.availability}</Badge></td>
                        <td>
                          <Button onClick={() => navigate(`/admin/properties/edit/${p._id}`)} variant="outline-primary" size="sm" className="me-2">
                            Edit
                          </Button>
                          <Button variant="outline-danger" size="sm" onClick={() => handleDelete(p._id)}>
                            Delete
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            )}
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default PropertyList;