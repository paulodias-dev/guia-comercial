import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Container, Row, Col, Spinner, Alert } from 'react-bootstrap';
import BusinessCard from '../components/BusinessCard';
import api from '../services/api';

const SearchResults = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('query');
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        setLoading(true);
        // Note: /listings doesn't support search query; you may need a new API endpoint
        const response = await api.getListings(); // Placeholder
        if (response.data.success) {
          // Filter listings client-side (temporary solution)
          const filtered = response.data.data.data.filter(listing =>
            listing.title.toLowerCase().includes(query.toLowerCase()) ||
            listing.description.toLowerCase().includes(query.toLowerCase())
          );
          setListings(filtered);
        } else {
          setError('Erro ao carregar resultados');
        }
      } catch (err) {
        setError('Erro ao conectar com o servidor');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, [query]);

  return (
    <Container className="py-4">
      <h2>Resultados para "{query}"</h2>
      {loading && (
        <div className="text-center my-4">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Carregando...</span>
          </Spinner>
        </div>
      )}
      {error && <Alert variant="danger">{error}</Alert>}
      {!loading && !error && (
        <Row>
          {listings.length > 0 ? (
            listings.map(listing => (
              <Col key={listing.id} md={6} lg={4} className="mb-4">
                <BusinessCard business={listing} isFeatured={listing.featured} />
              </Col>
            ))
          ) : (
            <Alert variant="info">Nenhum anúncio encontrado para "{query}".</Alert>
          )}
        </Row>
      )}
    </Container>
  );
};

export default SearchResults;