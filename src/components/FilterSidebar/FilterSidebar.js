import React, { useState } from 'react';
import './FilterSidebar.css';

const FilterSidebar = () => {
  const [expandedSections, setExpandedSections] = useState({
    idealFor: false,
    occasion: false,
    work: false,
    fabric: false,
    segment: false,
    suitableFor: false,
    rawMaterials: false,
    pattern: false,
  });

  const [customizable, setCustomizable] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({});

  const filterOptions = {
    idealFor: ['Men', 'Women', 'Baby & Kids'],
    occasion: ['Casual', 'Formal', 'Party'],
    work: ['Office', 'Remote', 'Hybrid'],
    fabric: ['Cotton', 'Silk', 'Polyester'],
    segment: ['Premium', 'Standard', 'Budget'],
    suitableFor: ['All Seasons', 'Summer', 'Winter'],
    rawMaterials: ['Organic', 'Synthetic', 'Blend'],
    pattern: ['Solid', 'Striped', 'Printed'],
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleFilterChange = (section, option) => {
    setSelectedFilters((prev) => {
      const key = `${section}-${option}`;
      const newFilters = { ...prev };
      if (newFilters[key]) {
        delete newFilters[key];
      } else {
        newFilters[key] = true;
      }
      return newFilters;
    });
  };

  const formatSectionName = (name) => {
    return name
      .replace(/([A-Z])/g, ' $1')
      .toUpperCase()
      .trim();
  };

  return (
    <aside className="filter-sidebar">
      {/* Customizable Option */}
      <div className="filter-header">
        <input
          type="checkbox"
          id="customizable"
          checked={customizable}
          onChange={(e) => setCustomizable(e.target.checked)}
        />
        <label htmlFor="customizable">CUSTOMIZABLE</label>
      </div>

      {/* Filter Sections */}
      {Object.entries(filterOptions).map(([key, options]) => (
        <div key={key} className="filter-section">
          <button
            className="filter-title"
            onClick={() => toggleSection(key)}
          >
            <span>{formatSectionName(key)}</span>
            <svg
              className={`chevron ${expandedSections[key] ? 'rotated' : ''}`}
              width="16"
              height="16"
              viewBox="0 0 16 16"
            >
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </button>

          {expandedSections[key] && (
            <div className="filter-options">
              <a href="#all" className="select-all">
                All
              </a>
              {options.map((option) => (
                <label key={option} className="filter-option">
                  <input
                    type="checkbox"
                    onChange={() => handleFilterChange(key, option)}
                    checked={!!selectedFilters[`${key}-${option}`]}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      ))}
    </aside>
  );
};

export default FilterSidebar;
