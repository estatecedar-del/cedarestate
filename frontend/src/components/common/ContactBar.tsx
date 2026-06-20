import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const ContactBar = () => {
  return (
    <div style={{ 
      backgroundColor: 'transparent', 
      padding: '4px 0'
    }}>
      <Container>
        <Row>
          <Col xs={12} className="text-end">
            <span style={{ color: '#0F2D52', fontSize: '14px', marginRight: '20px' }}>
              📞 <a href="https://wa.me/96171008633" target="_blank" rel="noopener noreferrer" style={{ color: '#0F2D52', textDecoration: 'none', fontWeight: '500' }}>
                +961 71 008 633
              </a>
            </span>
            <span style={{ color: '#0F2D52', fontSize: '14px' }}>
              ✉️ <a href="mailto:estatecedar@gmail.com" style={{ color: '#0F2D52', textDecoration: 'none', fontWeight: '500' }}>
                estatecedar@gmail.com
              </a>
            </span>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ContactBar;