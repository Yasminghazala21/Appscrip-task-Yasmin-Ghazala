import React from 'react';
import Logo from '../../assets/Logo.png';
import Heart from '../../assets/heart.png';
import Profile from '../../assets/profile.png';
import Searchnormal from '../../assets/search-normal.png';
import Shoppingbag from '../../assets/shopping-bag.png';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      {/* Top Banner */}
      <div className="top-banner">
        <p>Lorem ipsum dolor</p>
      </div>

      {/* Main Header */}
      <div className="main-header">
        <div className="header-container">
          {/* Logo */}
          <div className="logo">
            <img src={Logo} alt="Company Logo" />
          </div>

          {/* Brand Name - CENTERED */}
          <h1 className="brand-name">LOGO</h1>

          {/* Right Actions */}
          <div className="header-actions">
            <button aria-label="Search" className="icon-btn">
              <img src={Searchnormal} alt="Search Icon" />
            </button>

            <button aria-label="Wishlist" className="icon-btn">
              <img src={Heart} alt="Wishlist Icon" />
            </button>

            <button aria-label="Shopping Bag" className="icon-btn">
              <img src={Shoppingbag} alt="Shopping Bag Icon" />
            </button>

            <button aria-label="Profile" className="icon-btn">
              <img src={Profile} alt="Profile Icon" />
            </button>

            <select className="language-select" aria-label="Language">
              <option value="en">ENG</option>
              <option value="es">ESP</option>
              <option value="fr">FRN</option>
            </select>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="nav-menu">
        <div className="header-container-nav">
          <ul>
            <li>
              <a href="#shop">SHOP</a>
            </li>
            <li>
              <a href="#skills">SKILLS</a>
            </li>
            <li>
              <a href="#stories">STORIES</a>
            </li>
            <li>
              <a href="#about">ABOUT</a>
            </li>
            <li>
              <a href="#contact">CONTACT US</a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
