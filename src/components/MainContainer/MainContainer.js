import React, { useState } from 'react';
import FilterSidebar from '../FilterSidebar/FilterSidebar';
import ProductGrid from '../ProductGrid/ProductGrid';
import './MainContainer.css';

const MainContainer = ({ products, loading, sortBy, onSortChange }) => {
  // Desktop: show filter by default (but products always visible)
  const [showFilter, setShowFilter] = useState(true);
  
  // Mobile: show products by default (filter hidden)
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  const sortProducts = (prods, sortType) => {
    const sorted = [...prods];
    switch (sortType) {
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'newest':
        return sorted.reverse();
      case 'popular':
        return sorted.sort((a, b) => b.id - a.id);
      default:
        return sorted;
    }
  };

  const sortedProducts = sortProducts(products, sortBy);

  // Toggle filter visibility on desktop
  // Products ALWAYS show on desktop
  const handleToggleFilter = () => {
    setShowFilter(!showFilter);
  };

  // Toggle filter visibility on mobile
  // When FILTER is clicked: toggle filter visibility
  // Products also visible below filter on mobile
  const handleToggleMobileFilter = () => {
    setShowMobileFilter(!showMobileFilter);
  };

  return (
    <div className="main-container">
      {/* ===== DESKTOP FILTER BAR ===== */}
      <div className="filter-bar-desktop">
        <div className="filter-bar-left">
          <span className="item-count">{products.length} ITEMS</span>
          <button 
            className="filter-toggle"
            onClick={handleToggleFilter}
          >
            <span>{showFilter ? 'HIDE' : 'SHOW'} FILTER</span>
          </button>
        </div>
        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort products"
        >
          <option value="recommended">RECOMMENDED</option>
          <option value="newest">NEWEST FIRST</option>
          <option value="popular">POPULAR</option>
          <option value="price-high">PRICE: HIGH TO LOW</option>
          <option value="price-low">PRICE: LOW TO HIGH</option>
        </select>
      </div>

      {/* ===== MOBILE FILTER & SORT BUTTONS ===== */}
      <div className="filter-bar-mobile">
        <button 
          className={`mobile-filter-btn ${showMobileFilter ? 'active' : ''}`}
          onClick={handleToggleMobileFilter}
        >
          FILTER
        </button>
        <select
          className="mobile-sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort products"
        >
          <option value="recommended">RECOMMENDED</option>
          <option value="newest">NEWEST FIRST</option>
          <option value="popular">POPULAR</option>
          <option value="price-high">PRICE: HIGH TO LOW</option>
          <option value="price-low">PRICE: LOW TO HIGH</option>
        </select>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className={`content-wrapper ${showMobileFilter ? 'filter-open' : 'filter-closed'}`}>
        
        {/* DESKTOP: Show filter only when showFilter is true */}
        {/* MOBILE: Show filter when showMobileFilter is true */}
        {(showFilter || showMobileFilter) && <FilterSidebar />}
        
        {/* PRODUCTS: ALWAYS visible on both desktop and mobile */}
        <ProductGrid products={sortedProducts} loading={loading} />
      </div>
    </div>
  );
};

export default MainContainer;
