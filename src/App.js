import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import MainContainer from './components/MainContainer/MainContainer';
import Footer from './components/Footer/Footer';
import { fetchProducts } from './lib/api';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('recommended');
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        if (data && data.length > 0) {
          setProducts(data);
          setError(null);
        } else {
          setError('No products found');
        }
      } catch (err) {
        setError('Failed to load products. Please try again later.');
        console.error('Error loading products:', err);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const handleSortChange = (newSort) => {
    setSortBy(newSort);
  };

  return (
    <div className="app">
      {/* SEO Meta Tags */}
      <title>Discover Our Products | Premium E-Commerce Store</title>
      <meta name="description" content="Browse our curated collection of premium products with advanced filters and search functionality." />
      <meta name="keywords" content="e-commerce, online shopping, products, premium quality" />

      <Header />
      <main>
        <Hero productCount={products.length} />
        {error ? (
          <div className="error">{error}</div>
        ) : (
          <MainContainer
            products={products}
            loading={loading}
            sortBy={sortBy}
            onSortChange={handleSortChange}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
