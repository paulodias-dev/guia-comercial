import React, { useState, useEffect } from 'react';
import { ListGroup, Button } from 'react-bootstrap';
import api from '../services/api';

const CategoryFilter = ({ onSelectCategory }) => {
  const [categories, setCategories] = useState([]);
  const [openCategories, setOpenCategories] = useState({}); // Track which categories are expanded

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.getCategories();
        if (response.data.success) {
          setCategories(response.data.data);
        }
      } catch (err) {
        console.error('Erro ao carregar categorias:', err);
      }
    };
    fetchCategories();
  }, []);

  const toggleSubcategories = (categoryId) => {
    setOpenCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  return (
    <ListGroup>
      {categories.map(category => (
        <div key={category.id}>
          <ListGroup.Item
            action
            active={openCategories[category.id] || false}
            onClick={() => onSelectCategory(category.id)}
            className="d-flex justify-content-between align-items-center"
          >
            <span>
              <i className={category.icon || 'fas fa-folder'}></i> {category.name}
            </span>
            {category.subcategories?.length > 0 && (
              <Button
                className='btn-sm'
                variant="link"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent triggering onSelectCategory
                  toggleSubcategories(category.id);
                }}
                aria-controls={`subcategories-${category.id}`}
                aria-expanded={openCategories[category.id] || false}
              >
                {openCategories[category.id] ? '−' : '+'}
              </Button>
            )}
          </ListGroup.Item>
          {category.subcategories?.length > 0 && (
            <div
              id={`subcategories-${category.id}`}
              style={{
                display: openCategories[category.id] ? 'block' : 'none',
              }}
            >
              {category.subcategories.map(subcategory => (
                <ListGroup.Item
                  key={subcategory.id}
                  action
                  onClick={() => onSelectCategory(subcategory.id)}
                  className="pl-4"
                >
                  <i className={subcategory.icon || 'fas fa-folder'}></i> {subcategory.name}
                </ListGroup.Item>
              ))}
            </div>
          )}
        </div>
      ))}
    </ListGroup>
  );
};

export default CategoryFilter;