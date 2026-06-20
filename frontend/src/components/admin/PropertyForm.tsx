import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Container, Form, Button, Card, Alert, Row, Col, Image } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const PropertyForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    bedrooms: '',
    bathrooms: '',
    size: '',
    propertyType: 'apartment',
    availability: 'available',
    yearBuilt: new Date().getFullYear().toString(),
    parkingSpaces: '0',
  });
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [newImages, setNewImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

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

    if (id) {
      fetchProperty();
    }
  }, [id, navigate]);

  const fetchProperty = async () => {
    try {
      const response = await api.get(`/properties/${id}`);
      const p = response.data;
      setFormData({
        title: p.title,
        description: p.description,
        price: p.price.toString(),
        location: p.location,
        bedrooms: p.bedrooms.toString(),
        bathrooms: p.bathrooms.toString(),
        size: p.size.toString(),
        propertyType: p.propertyType,
        availability: p.availability,
        yearBuilt: p.yearBuilt?.toString() || new Date().getFullYear().toString(),
        parkingSpaces: p.parkingSpaces?.toString() || '0',
      });
      setExistingImages(p.images || []);
    } catch (error) {
      setError('Failed to load property');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setNewImages([...newImages, ...files]);
      const previews = files.map(file => URL.createObjectURL(file));
      setImagePreviews([...imagePreviews, ...previews]);
    }
  };

  const removeNewImage = (index: number) => {
    const updatedImages = [...newImages];
    updatedImages.splice(index, 1);
    setNewImages(updatedImages);
    const updatedPreviews = [...imagePreviews];
    updatedPreviews.splice(index, 1);
    setImagePreviews(updatedPreviews);
  };

  const removeExistingImage = (index: number) => {
    const updated = [...existingImages];
    updated.splice(index, 1);
    setExistingImages(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      let allImages = [...existingImages];

      if (newImages.length > 0) {
        setUploading(true);
        const uploadFormData = new FormData();
        newImages.forEach((file) => {
          uploadFormData.append('images', file);
        });

        const uploadResponse = await api.post('/upload', uploadFormData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        allImages = [...allImages, ...uploadResponse.data.images];
        setUploading(false);
      }

      const data = {
        ...formData,
        price: parseFloat(formData.price),
        bedrooms: parseInt(formData.bedrooms),
        bathrooms: parseInt(formData.bathrooms),
        size: parseInt(formData.size),
        yearBuilt: parseInt(formData.yearBuilt),
        parkingSpaces: parseInt(formData.parkingSpaces),
        images: allImages,
        features: [],
        dateListed: new Date(),
      };

      if (id) {
        await api.put(`/properties/${id}`, data);
        setSuccess('Property updated successfully!');
      } else {
        await api.post('/properties', data);
        setSuccess('Property created successfully!');
      }

      setTimeout(() => navigate('/admin/properties'), 1500);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save property');
      setUploading(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4">{id ? 'Edit Property' : 'Add New Property'}</h2>
      <Card>
        <Card.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}
          
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Title</Form.Label>
                  <Form.Control name="title" value={formData.title} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Price ($)</Form.Label>
                  <Form.Control name="price" type="number" value={formData.price} onChange={handleChange} required />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} name="description" value={formData.description} onChange={handleChange} required />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Location</Form.Label>
                  <Form.Control name="location" value={formData.location} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Property Type</Form.Label>
                  <Form.Select name="propertyType" value={formData.propertyType} onChange={handleChange}>
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="villa">Villa</option>
                    <option value="land">Land</option>
                    <option value="commercial">Commercial</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Bedrooms</Form.Label>
                  <Form.Control name="bedrooms" type="number" value={formData.bedrooms} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Bathrooms</Form.Label>
                  <Form.Control name="bathrooms" type="number" value={formData.bathrooms} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Size (m²)</Form.Label>
                  <Form.Control name="size" type="number" value={formData.size} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Year Built</Form.Label>
                  <Form.Control name="yearBuilt" type="number" value={formData.yearBuilt} onChange={handleChange} required />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Parking Spaces</Form.Label>
                  <Form.Control name="parkingSpaces" type="number" value={formData.parkingSpaces} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Availability</Form.Label>
                  <Form.Select name="availability" value={formData.availability} onChange={handleChange}>
                    <option value="available">Available</option>
                    <option value="sold">Sold</option>
                    <option value="pending">Pending</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Date Listed</Form.Label>
                  <Form.Control type="date" name="dateListed" value={new Date().toISOString().split('T')[0]} disabled />
                </Form.Group>
              </Col>
            </Row>

            {/* Image Upload */}
            <Form.Group className="mb-3">
              <Form.Label>Property Images</Form.Label>
              
              {existingImages.length > 0 && (
                <div className="mb-2">
                  <p className="text-muted">Current Images:</p>
                  <div className="d-flex flex-wrap gap-2">
                    {existingImages.map((img, index) => (
                      <div key={`existing-${index}`} className="position-relative" style={{ width: 100, height: 100 }}>
                        <Image src={img} thumbnail style={{ width: 100, height: 100, objectFit: 'cover' }} />
                        <Button 
                          variant="danger" 
                          size="sm" 
                          className="position-absolute top-0 end-0"
                          onClick={() => removeExistingImage(index)}
                          style={{ borderRadius: '50%', padding: '2px 8px' }}
                        >
                          ×
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {imagePreviews.length > 0 && (
                <div className="mb-2">
                  <p className="text-muted">New Images:</p>
                  <div className="d-flex flex-wrap gap-2">
                    {imagePreviews.map((preview, index) => (
                      <div key={`new-${index}`} className="position-relative" style={{ width: 100, height: 100 }}>
                        <Image src={preview} thumbnail style={{ width: 100, height: 100, objectFit: 'cover' }} />
                        <Button 
                          variant="danger" 
                          size="sm" 
                          className="position-absolute top-0 end-0"
                          onClick={() => removeNewImage(index)}
                          style={{ borderRadius: '50%', padding: '2px 8px' }}
                        >
                          ×
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Form.Control
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageSelect}
                disabled={uploading}
              />
              <Form.Text className="text-muted">
                You can select multiple images (JPG, PNG). Max 5MB each.
              </Form.Text>
            </Form.Group>

            <div className="d-flex gap-2">
              <Button type="submit" variant="primary" disabled={loading || uploading}>
                {loading || uploading ? 'Saving...' : (id ? 'Update Property' : 'Create Property')}
              </Button>
              <Button onClick={() => navigate('/admin/properties')} variant="outline-secondary">
                Cancel
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default PropertyForm;