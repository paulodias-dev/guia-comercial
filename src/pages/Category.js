import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Spinner, Alert, Collapse, Button } from 'react-bootstrap';
import BusinessCard from '../components/BusinessCard';
import api from '../services/api';

const Category = () => {
  const { id } = useParams();
  const [category, setCategory] = useState(null);
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openSubcategories, setOpenSubcategories] = useState(false); // State for toggling subcategories

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch category details
        const categoriesResponse = await api.getCategories();
        if (categoriesResponse.data.success) {
          const foundCategory = categoriesResponse.data.data.find(c => c.id === parseInt(id)) ||
                                categoriesResponse.data.data.flatMap(c => c.subcategories).find(sc => sc.id === parseInt(id));
          setCategory(foundCategory);
        }

        // Fetch businesses for the category
        const businessesResponse = await api.getBusinessesByCategory(id);
        if (businessesResponse.data.success) {
          setBusinesses(businessesResponse.data.data);
        }
      } catch (err) {
        setError('Erro ao carregar dados');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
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
      <h2 className="mb-4">
        <i className={category?.icon || 'fas fa-store'}></i> {category?.name || 'Categoria'}
      </h2>

      {/* Collapsible Subcategories Section */}
      {category?.subcategories?.length > 0 && (
        <div className="mb-4">
          <Button
            variant="outline-primary"
            onClick={() => setOpenSubcategories(!openSubcategories)}
            aria-controls="subcategories-collapse"
            aria-expanded={openSubcategories}
            className="mb-2"
          >
            {openSubcategories ? 'Ocultar Subcategorias' : 'Mostrar Subcategorias'}
          </Button>
          <Collapse in={openSubcategories}>
            <div id="subcategories-collapse">
              <Row>
                {category.subcategories.map(subcategory => (
                  <Col key={subcategory.id} md={4} className="mb-3">
                    <Link
                      to={`/category/${subcategory.id}`}
                      className="text-decoration-none"
                    >
                      <div className="border p-3 rounded hover-bg-light">
                        <i className={subcategory.icon || 'fas fa-folder'}></i> {subcategory.name}
                      </div>
                    </Link>
                  </Col>
                ))}
              </Row>
            </div>
          </Collapse>
        </div>
      )}

      {/* Businesses Section */}
      <Row>
        {businesses.length > 0 ? (
          businesses.map(business => (
            <Col key={business.id} md={6} lg={4} className="mb-4">
              <BusinessCard business={business} />
            </Col>
          ))
        ) : (
          <Col>
            <Alert variant="info">Nenhum negócio encontrado nesta categoria.</Alert>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default Category;