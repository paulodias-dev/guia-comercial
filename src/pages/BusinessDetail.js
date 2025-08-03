import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Spinner, Alert } from 'react-bootstrap';
import api from '../services/api';

const BusinessDetail = () => {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        setLoading(true);
        const response = await api.getBusinessDetail(id);
        if (response.data.success) {
          setListing(response.data.data);
        } else {
          setError(response.data.message || 'Erro ao carregar anúncio');
        }
      } catch (err) {
        setError('Erro ao conectar com o servidor');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchListing();
  }, [id]);

  if (loading) {
    return (
      <Container className="py-4 text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Carregando...</span>
        </Spinner>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-4">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h2>{listing.title}</h2>
      <Row>
        <Col md={6}>
          <img
            src={`https://fluxo.anapolino.com.br/storage/${listing.main_image.path}`}
            alt={listing.title}
            className="img-fluid mb-3"
          />
        </Col>
        <Col md={6}>
          <p><strong>Descrição:</strong> {listing.description}</p>
          <p><strong>Telefone:</strong> {listing.phone}</p>
          {listing.whatsapp && <p><i className="fab fa-whatsapp"></i> WhatsApp disponível</p>}
          <p><strong>Endereço:</strong> {listing.address}, {listing.city}, {listing.state}</p>
          {listing.website && (
            <p><strong>Website:</strong> <a href={listing.website} target="_blank" rel="noopener noreferrer">{listing.website}</a></p>
          )}
          {listing.featured && <span className="badge bg-primary">Destaque</span>}
        </Col>
      </Row>
    </Container>
  );
};

export default BusinessDetail;