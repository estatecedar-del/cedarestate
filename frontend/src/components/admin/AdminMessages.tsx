import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Table, Button, Card, Navbar, Badge } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

interface Message {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  type: 'contact' | 'career';
  jobTitle?: string;
  read: boolean;
  createdAt: string;
}

const AdminMessages = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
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

    fetchMessages();
    fetchUnreadCount();
  }, [navigate]);

  const fetchMessages = async () => {
    try {
      const response = await api.get('/messages');
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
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

  const handleMarkAsRead = async (id: string) => {
    try {
      await api.put(`/messages/${id}/read`);
      fetchMessages();
      fetchUnreadCount();
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    try {
      await api.delete(`/messages/${id}`);
      fetchMessages();
      fetchUnreadCount();
    } catch (error) {
      alert('Failed to delete message');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'contact': return 'primary';
      case 'career': return 'success';
      default: return 'secondary';
    }
  };

  return (
    <div>
      <Navbar bg="primary" variant="dark">
        <Container>
          <Navbar.Brand>Messages & Applications</Navbar.Brand>
          <Navbar.Collapse className="justify-content-end">
            <Badge bg="danger" className="me-3" style={{ fontSize: '14px' }}>
              {unreadCount} Unread
            </Badge>
            <Button variant="outline-light" size="sm" onClick={() => navigate('/admin/dashboard')} className="me-2">
              Dashboard
            </Button>
            <Button variant="outline-light" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Messages & Career Applications</h2>
          <Button variant="outline-secondary" onClick={fetchMessages}>
            🔄 Refresh
          </Button>
        </div>

        <Card>
          <Card.Body>
            {loading ? (
              <p>Loading messages...</p>
            ) : messages.length === 0 ? (
              <p className="text-center">No messages yet.</p>
            ) : (
              <Table striped hover responsive>
                <thead>
                  <tr>
                    <th>Status</th>
                    <th>Type</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Message</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.map((msg) => (
                    <tr key={msg._id} style={{ backgroundColor: msg.read ? 'transparent' : '#fff3cd' }}>
                      <td>
                        {msg.read ? (
                          <Badge bg="secondary">Read</Badge>
                        ) : (
                          <Badge bg="warning">New</Badge>
                        )}
                      </td>
                      <td>
                        <Badge bg={getTypeBadge(msg.type)}>
                          {msg.type === 'contact' ? '📩 Contact' : '💼 Career'}
                        </Badge>
                      </td>
                      <td>{msg.name}</td>
                      <td>{msg.email}</td>
                      <td>{msg.phone || 'N/A'}</td>
                      <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {msg.message.substring(0, 50)}...
                      </td>
                      <td>{new Date(msg.createdAt).toLocaleDateString()}</td>
                      <td>
                        {!msg.read && (
                          <Button variant="outline-success" size="sm" onClick={() => handleMarkAsRead(msg._id)} className="me-1">
                            Mark Read
                          </Button>
                        )}
                        <Button variant="outline-danger" size="sm" onClick={() => handleDelete(msg._id)}>
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default AdminMessages;