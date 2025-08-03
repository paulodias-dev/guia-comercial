import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-white mt-5 py-4">
      <Container>
        <Row>
          <Col md={4}>
            <h5>Sobre o Guia Comercial</h5>
            <p>O melhor guia para encontrar negócios locais em sua cidade.</p>
          </Col>
          <Col md={4}>
            <h5>Contato</h5>
            <p>
              <i className="fas fa-envelope me-2"></i>contato@guiacomercial.com
            </p>
            <p>
              <i className="fas fa-phone me-2"></i>(00) 1234-5678
            </p>
          </Col>
          <Col md={4}>
            <h5>Redes Sociais</h5>
            <div>
              <a href="#facebook" className="text-white me-3">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#instagram" className="text-white me-3">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#twitter" className="text-white me-3">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </Col>
        </Row>
        <Row className="mt-3">
          <Col className="text-center">
            <p className="mb-0">&copy; {new Date().getFullYear()} Guia Comercial</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;