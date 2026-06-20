import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Navbar } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({ total: 0, available: 0, sold: 0 });
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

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

    fetchStats();
    fetchUnreadCount();
  }, [navigate]);

  const fetchStats = async () => {
    try {
      const response = await api.get('/properties');
      const properties = response.data.properties || [];
      setStats({
        total: properties.length,
        available: properties.filter((p: any) => p.availability === 'available').length,
        sold: properties.filter((p: any) => p.availability === 'sold').length,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUnreadCount = async () => {
    try {
      const response = await api.get('/messages/unread');
      setUnreadCount(response.data.unread);
    } catch (error) {
      console.error('Error fetching unread count:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div>
      <Navbar bg="primary" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand>Admin Dashboard</Navbar.Brand>
          <Navbar.Collapse className="justify-content-end">
            <span className="text-white me-3">Welcome, {user?.name || 'Admin'}!</span>
            <Button variant="outline-light" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="py-4">
        <h2 className="mb-4">Dashboard Overview</h2>
        {loading ? (
          <p>Loading stats...</p>
        ) : (
          <Row>
            <Col md={3} className="mb-3">
              <Card className="text-center">
                <Card.Body>
                  <Card.Title>Total Properties</Card.Title>
                  <h2>{stats.total}</h2>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="mb-3">
              <Card className="text-center border-success">
                <Card.Body>
                  <Card.Title className="text-success">Available</Card.Title>
                  <h2 className="text-success">{stats.available}</h2>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="mb-3">
              <Card className="text-center border-danger">
                <Card.Body>
                  <Card.Title className="text-danger">Sold</Card.Title>
                  <h2 className="text-danger">{stats.sold}</h2>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="mb-3">
              <Card className="text-center border-info">
                <Card.Body>
                  <Card.Title className="text-info">📩 Messages</Card.Title>
                  <h2 className="text-info">{unreadCount} Unread</h2>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}

        <Row className="mt-4">
          <Col md={12}>
            <Card>
              <Card.Body>
                <h5>Quick Actions</h5>
                <div className="d-flex gap-2 flex-wrap">
                  <Button onClick={() => navigate('/admin/properties/new')} variant="primary">
                    Add Property
                  </Button>
                  <Button onClick={() => navigate('/admin/properties')} variant="outline-primary">
                    Manage Properties
                  </Button>
                  <Button onClick={() => navigate('/admin/staff')} variant="outline-success">
                    Manage Staff
                  </Button>
                  <Button onClick={() => navigate('/admin/messages')} variant="outline-info" className="position-relative">
                    📩 Messages
                    {unreadCount > 0 && (
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                        {unreadCount}
                      </span>
                    )}
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AdminDashboard;