import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner, Alert, Button } from 'react-bootstrap';
import BusinessCard from '../components/BusinessCard';
import CategoryFilter from '../components/CategoryFilter';
import api from '../services/api';

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchListings(selectedCategory, currentPage);
  }, [selectedCategory, currentPage]);

  const fetchListings = async (categoryId, page) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.getListings(categoryId, page);
      if (response.data.success) {
        setListings(response.data.data.data); // Listings are in response.data.data.data
        setTotalPages(response.data.data.last_page);
      } else {
        setError(response.data.message || 'Erro ao carregar anúncios');
      }
    } catch (err) {
      setError('Erro ao conectar com o servidor');
      console.error('Erro ao buscar anúncios:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Container className="py-4">
        <Row>
          <Col md={3}>
            <CategoryFilter onSelectCategory={setSelectedCategory} />
          </Col>
          <Col md={9}>
            <h2 className="mb-4">
              {selectedCategory ? 'Anúncios na categoria selecionada' : 'Todos os anúncios'}
            </h2>

            {loading && (
              <div className="text-center my-4">
                <Spinner animation="border" role="status">
                  <span className="visually-hidden">Carregando...</span>
                </Spinner>
              </div>
            )}

            {error && (
              <Alert variant="danger" className="my-4">
                {error}
              </Alert>
            )}

            {!loading && !error && (
              <>
                <Row>
                  {listings.map(listing => (
                    <Col key={listing.id} md={6} lg={4} className="mb-4">
                      <BusinessCard
                        business={listing} // Pass listing as business
                        isFeatured={listing.featured} // Highlight featured listings
                      />
                    </Col>
                  ))}
                </Row>
                {/* Pagination Controls */}
                <div className="d-flex justify-content-center mt-4">
                  <Button
                    variant="outline-primary"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => prev - 1)}
                    className="mx-1"
                  >
                    Anterior
                  </Button>
                  <span className="align-self-center mx-3">
                    Página {currentPage} de {totalPages}
                  </span>
                  <Button
                    variant="outline-primary"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => prev + 1)}
                    className="mx-1"
                  >
                    Próxima
                  </Button>
                </div>
              </>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;