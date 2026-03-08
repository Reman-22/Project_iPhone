import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './home';
import ProductsPage from './index';
import About from './about';
import Login from './login';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/about" element={<About />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}
