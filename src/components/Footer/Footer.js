import React, { useState } from 'react';
import UnitedStatesFlag from '../../assets/united-states-of-america.png';
import instagramIcon from '../../assets/Insta.png';
import linkedinIcon from '../../assets/a.png';
import googlePayIcon from '../../assets/g-pay.png';
import mastercardIcon from '../../assets/ms-card.png';
import paypalIcon from '../../assets/paypal.png';
import amexIcon from '../../assets/amex.png';
import applePayIcon from '../../assets/applepay.png';
import shopPayIcon from '../../assets/pay.png';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing with ${email}`);
      setEmail('');
    }
  };

  return (
    <footer className="footer">
      {/* Newsletter Section */}
      <div className="footer-newsletter">
        <div className="footer-container">
          <h2>BE THE FIRST TO KNOW</h2>
          <p>Sign up for updates from mettā muse.</p>
          <form className="subscribe-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your e-mail..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
              required
            />
            <button type="submit">SUBSCRIBE</button>
          </form>
        </div>

        <div className="footer-container">
          <h3>CONTACT US</h3>
          <p>+44 221 133 5360</p>
          <p>customercare@mettamuse.com</p>

          <h3 className="currency-title">CURRENCY</h3>
          <div className="currency">
            <img src={UnitedStatesFlag} alt="United States Flag" className="flag-icon" />
            <span>• USD</span>
          </div>
          <p className="currency-note">
            Transactions will be completed in Euros and a currency reference is available on hover.
          </p>
        </div>
      </div>

      {/* Links Section */}
      <div className="footer-links">
        <div className="footer-container">
          <h3>mettā muse</h3>
          <ul>
            <li>
              <a href="#about">About Us</a>
            </li>
            <li>
              <a href="#stories">Stories</a>
            </li>
            <li>
              <a href="#artisans">Artisans</a>
            </li>
            <li>
              <a href="#boutiques">Boutiques</a>
            </li>
            <li>
              <a href="#contact">Contact Us</a>
            </li>
            <li>
              <a href="#compliance">EU Compliances Docs</a>
            </li>
          </ul>
        </div>

        <div className="footer-container">
          <h3>QUICK LINKS</h3>
          <ul>
            <li>
              <a href="#orders">Orders & Shipping</a>
            </li>
            <li>
              <a href="#seller">Join/Login as a Seller</a>
            </li>
            <li>
              <a href="#payment">Payment & Pricing</a>
            </li>
            <li>
              <a href="#returns">Return & Refunds</a>
            </li>
            <li>
              <a href="#faqs">FAQs</a>
            </li>
            <li>
              <a href="#privacy">Privacy Policy</a>
            </li>
            <li>
              <a href="#terms">Terms & Conditions</a>
            </li>
          </ul>
        </div>

        <div className="footer-container">
          <h3>FOLLOW US</h3>
          <div className="social-links">
            <img src={instagramIcon} alt="Instagram" className="social-icon" />
            <img src={linkedinIcon} alt="LinkedIn" className="social-icon" />
          </div>

          <h3 className="payment-title">mettā muse ACCEPTS</h3>
          <div className="payment-methods">
            <img src={googlePayIcon} alt="Google Pay" className="payment-icon" />
            <img src={mastercardIcon} alt="Mastercard" className="payment-icon" />
            <img src={paypalIcon} alt="PayPal" className="payment-icon" />
            <img src={amexIcon} alt="Amex" className="payment-icon" />
            <img src={applePayIcon} alt="Apple Pay" className="payment-icon" />
            <img src={shopPayIcon} alt="Shop Pay" className="payment-icon" />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-copyright">
        <p>Copyright © 2023 mettamuse. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
