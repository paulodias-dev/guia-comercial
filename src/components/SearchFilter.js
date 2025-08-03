import React, { useState, useEffect } from 'react';
import { Form, FormControl, Button, Dropdown, Spinner } from 'react-bootstrap';
import api from '../services/api';

const SearchFilter = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const [locations, setLocations] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [loading, setLoading] = useState({ categories: true, locations: true });

  useEffect(() => {
    // Busca categorias da API
    const fetchCategories = async () => {
      try {
        const response = await api.getCategories();
        if (response.data.success) {
          setCategories(response.data.data);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(prev => ({ ...prev, categories: false }));
      }
    };

    // Busca bairros/locais dos negócios
    const fetchLocations = async () => {
      try {
        const response = await api.getBusinessLocations(); // Você precisará criar este endpoint
        setLocations(response.data.data || []);
      } catch (error) {
        console.error('Error fetching locations:', error);
      } finally {
        setLoading(prev => ({ ...prev, locations: false }));
      }
    };

    fetchCategories();
    fetchLocations();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch({
      query: searchQuery,
      category: selectedCategory,
      location: selectedLocation
    });
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId === selectedCategory ? null : categoryId);
  };

  const handleLocationSelect = (location) => {
    setSelectedLocation(location === selectedLocation ? null : location);
  };

  return (
    <Form className="d-flex justify-content-center mb-4" onSubmit={handleSearch}>
      <FormControl
        type="search"
        placeholder="O que você está procurando?"
        className="me-2"
        aria-label="Search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{ width: '300px' }}
      />

      {/* Dropdown de Localização */}
      <Dropdown className="me-2">
        <Dropdown.Toggle variant="light" id="location-dropdown">
          {selectedLocation || 'Selecione um bairro'}
        </Dropdown.Toggle>
        <Dropdown.Menu>
          {loading.locations ? (
            <div className="text-center p-2">
              <Spinner size="sm" animation="border" />
            </div>
          ) : locations.length > 0 ? (
            locations.map((location, index) => (
              <Dropdown.Item 
                key={index} 
                active={location === selectedLocation}
                onClick={() => handleLocationSelect(location)}
              >
                {location}
              </Dropdown.Item>
            ))
          ) : (
            <Dropdown.Item disabled>Nenhum bairro disponível</Dropdown.Item>
          )}
        </Dropdown.Menu>
      </Dropdown>

      {/* Dropdown de Categoria (sem subcategorias) */}
      <Dropdown className="me-2">
        <Dropdown.Toggle variant="light" id="category-dropdown">
          {selectedCategory ? 
            categories.find(c => c.id === selectedCategory)?.name || 'Categoria selecionada' : 
            'Selecione uma categoria'}
        </Dropdown.Toggle>
        <Dropdown.Menu>
          {loading.categories ? (
            <div className="text-center p-2">
              <Spinner size="sm" animation="border" />
            </div>
          ) : categories.length > 0 ? (
            categories.map((category) => (
              <Dropdown.Item 
                key={category.id}
                active={category.id === selectedCategory}
                onClick={() => handleCategorySelect(category.id)}
              >
                {category.name}
              </Dropdown.Item>
            ))
          ) : (
            <Dropdown.Item disabled>Nenhuma categoria disponível</Dropdown.Item>
          )}
        </Dropdown.Menu>
      </Dropdown>

      <Button variant="danger" type="submit">
        Buscar
      </Button>
    </Form>
  );
};

export default SearchFilter;