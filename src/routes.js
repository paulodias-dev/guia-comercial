import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Category from './pages/Category';
import BusinessDetail from './pages/BusinessDetail';
import About from './pages/About';
import SearchResults from './pages/SearchResults';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/category/:id" element={<Category />} />
      <Route path="/business/:id" element={<BusinessDetail />} />
      <Route path="/about" element={<About />} />
      <Route path="/search" element={<SearchResults />} />
    </Routes>
  );
};

export default AppRoutes;