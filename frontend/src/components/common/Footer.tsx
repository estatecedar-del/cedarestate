import React from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';

const Footer = () => {
  const whatsappNumber = '96171008633';
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <footer style={{ backgroundColor: '#0F2D52', color: 'white', padding: '40px 0 20px 0', marginTop: '40px' }}>
      <Container>
        <Row>
          <Col md={4} className="mb-3">
            <h5 style={{ color: '#D4AF37' }}>Cedar Estate</h5>
            <p style={{ fontSize: '14px', opacity: 0.8 }}>
              Your trusted real estate platform in Lebanon. 
              Helping you find your dream home since 2024.
            </p>
          </Col>
          
          <Col md={4} className="mb-3">
            <h5 style={{ color: '#D4AF37' }}>Quick Links</h5>
            <Nav className="flex-column">
              <Nav.Link href="/" style={{ color: 'white', opacity: 0.8, padding: '4px 0', fontSize: '14px' }}>Home</Nav.Link>
              <Nav.Link href="/properties" style={{ color: 'white', opacity: 0.8, padding: '4px 0', fontSize: '14px' }}>Properties</Nav.Link>
              <Nav.Link href="/about" style={{ color: 'white', opacity: 0.8, padding: '4px 0', fontSize: '14px' }}>About Us</Nav.Link>
              <Nav.Link href="/contact" style={{ color: 'white', opacity: 0.8, padding: '4px 0', fontSize: '14px' }}>Contact</Nav.Link>
              <Nav.Link href="/careers" style={{ color: 'white', opacity: 0.8, padding: '4px 0', fontSize: '14px' }}>Careers</Nav.Link>
            </Nav>
          </Col>
          
          <Col md={4} className="mb-3">
            <h5 style={{ color: '#D4AF37' }}>Contact & Social</h5>
            <div style={{ fontSize: '14px', opacity: 0.8 }}>
              <p>📞 <a href={whatsappLink} target="_blank" rel="noopener noreferrer" style={{ color: 'white', textDecoration: 'none' }}> +961 71 008 633</a></p>
              <p>✉️ estatecedar@gmail.com</p>
            </div>
            
            <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
              <a 
                href="https://wa.me/96171008633" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: '#25D366', fontSize: '28px', transition: 'transform 0.3s' }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                title="WhatsApp"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#25D366" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>

              <a 
                href="https://www.instagram.com/yourpage" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: '#E4405F', fontSize: '28px', transition: 'transform 0.3s' }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                title="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#E4405F" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>

              <a 
                href="https://www.tiktok.com/@yourpage" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: '#000000', fontSize: '28px', transition: 'transform 0.3s' }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                title="TikTok"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.013 2.61-.018 3.92-.02.063 1.561.586 3.155 1.484 4.478a6.934 6.934 0 004.826 2.946v3.348a9.89 9.89 0 01-4.11-.867 10.233 10.233 0 01-3.135-2.13v9.671c0 5.329-4.31 9.65-9.631 9.65-2.653 0-5.089-1.087-6.85-2.846A9.577 9.577 0 01.04 16.12c0-2.706 1.084-5.146 2.837-6.907a9.615 9.615 0 016.849-2.847v3.346a6.216 6.216 0 00-4.315 1.61 6.275 6.275 0 00-1.851 4.398c0 2.366 1.269 4.43 3.143 5.511a6.265 6.265 0 003.46 1.069 6.296 6.296 0 003.246-.956 6.274 6.274 0 002.176-2.345c.44-.814.68-1.739.68-2.716V.02z"/>
                </svg>
              </a>

              <a 
                href="https://www.facebook.com/yourpage" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: '#1877F2', fontSize: '28px', transition: 'transform 0.3s' }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                title="Facebook"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#1877F2" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </Col>
        </Row>
        
        <hr style={{ borderColor: 'rgba(255,255,255,0.2)', marginTop: '20px' }} />
        <Row>
          <Col className="text-center">
            <p style={{ fontSize: '13px', opacity: 0.6, margin: 0 }}>
              © {new Date().getFullYear()} Cedar Estate. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;