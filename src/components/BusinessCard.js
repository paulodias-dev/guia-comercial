import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaHeart, FaEye, FaMapMarkerAlt, FaCalendarAlt, FaCircle, FaCheckDouble } from 'react-icons/fa';
import Image from 'react-bootstrap/Image';

// Imagem padrão
const DEFAULT_IMAGE = 'https://placehold.co/300x180';

const BusinessCard = ({ business, isFeatured }) => {
  // Verifica se existe imagem principal
  const imageUrl = business.main_image?.path 
    ? `https://fluxo.anapolino.com.br/storage/${business.main_image.path}`
    : DEFAULT_IMAGE;

  return (
    <Link 
      to={`/business/${business.id}`} 
      className="text-decoration-none" // Remove sublinhado do link
      style={{ color: 'inherit' }} // Mantém a cor do texto padrão
    >
      <Card className="h-100 border-0 shadow-sm">
        <div className="position-relative">
          <Card.Img
            variant="top"
            src={imageUrl}
            alt={business.title}
            className="img-fluid"
            style={{ height: '180px', objectFit: 'cover' }}
            onError={(e) => {
              e.target.src = DEFAULT_IMAGE;
            }}
          />
          
          {isFeatured && (
            <div className="position-absolute top-0 start-0 p-2">
              <FaCheckDouble className='text-primary ms-1' />
            </div>
          )}
          
          <div 
            className="position-absolute top-0 end-0 p-2"
            onClick={(e) => e.stopPropagation()} // Impede que o clique no botão acione o link
          >
            <Button variant="link" className="p-0 text-white">
              <FaHeart />
            </Button>
          </div>
        </div>

        <Card.Body>
          <div className="d-flex justify-content-between mb-2">
            <div className="d-flex align-items-center">
              <FaCircle className="me-1 text-muted" size={12} />
              <small className="text-muted">{business.category?.name || 'Categoria'}</small>
            </div>
            <div className="d-flex align-items-center">
              <FaEye className="me-1 text-muted" />
              <small className="text-muted">4000</small>
            </div>
          </div>

          <Card.Title className="h6 mb-3">
            {/* Removido o Link interno, já que o card inteiro é clicável */}
            {business.title}
          </Card.Title>

          <div className="d-flex justify-content-between text-muted small mb-3">
            <div className="d-flex align-items-center">
              <FaMapMarkerAlt className="me-1" />
              <span>{business.city || 'Localização'}</span>
            </div>
            <div className="d-flex align-items-center">
              <FaCalendarAlt className="me-1" />
              <span>
                {business.created_at 
                  ? new Date(business.created_at).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }) 
                  : 'Data não informada'}
              </span>
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <div>
              <span className="fw-bold text-primary">${business.price?.toLocaleString() || '0'}</span>
            </div>
            <div className="d-flex align-items-center">
              <span className="text-warning me-1">4.7</span>
              <small className="text-muted">(50)</small>
            </div>
          </div>
        </Card.Body>
      </Card>
    </Link>
  );
};

export default BusinessCard;