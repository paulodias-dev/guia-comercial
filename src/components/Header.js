import React, { useState } from 'react';
import { Navbar, Container, Nav, Form, FormControl, Button, Dropdown } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';
import SearchFilter from './SearchFilter';
import api from '../services/api';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  // const navigate = useNavigate();

  const handleSearch = (filters) => {
    console.log('Filtros de busca:', filters);
    // Aqui você pode redirecionar para a página de resultados
    // ou fazer a chamada à API diretamente
    // Exemplo:
    // api.get('/businesses', { params: filters })
    //   .then(response => {

    //   });

  };

  return (
    <div className="header-wrapper" style={{ backgroundImage: 'url(./IpirangaCopia-660-scaled.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="overlay"></div>
      <Navbar expand="lg" variant="dark" className="py-4" style={{ position: 'relative', zIndex: 1 }}>
        <Container>
          <Navbar.Brand as={Link} to="/" className="text-white">
            <i className="fas fa-map-marker-alt me-2"></i>
            Guia Comercial
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/" className="text-white">Início</Nav.Link>
              <Nav.Link as={Link} to="/category/1" className="text-white">Categorias</Nav.Link>
              <Nav.Link as={Link} to="/about" className="text-white">Sobre</Nav.Link>
              <Nav.Link as={Link} to="/blog" className="text-white">Blog</Nav.Link>
            </Nav>
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/login" className="text-white me-3">Login</Nav.Link>
              <Button as={Link} to="/add-listing" variant="danger" className="me-2">Add Listing</Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Container className="text-center py-5" style={{ position: 'relative', zIndex: 1 }}>
        <h1 className="text-white mb-3">Encontre o melhor lugar na sua cidade</h1>
        <p className="text-white mb-4">O Guia Comercial te ajuda a descobrir o que temde melhor na sua cidade. Vamos explorar.</p>
        <SearchFilter onSearch={handleSearch} />
        {/* <div>
          <Button variant="outline-light" className="me-2">Apartments</Button>
          <Button variant="outline-light" className="me-2">Restaurants</Button>
          <Button variant="outline-light" className="me-2">Travel</Button>
          <Button variant="outline-light" className="me-2">Events</Button>
          <Button variant="outline-light" className="me-2">Fitness</Button>
          <Button variant="outline-light" className="me-2">Hotels</Button>
          <Button variant="outline-light">View More Categories</Button>
        </div> */}
      </Container>
    </div>
  );
};

export default Header;