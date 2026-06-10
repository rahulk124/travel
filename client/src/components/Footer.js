import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">✈ Wanderlust</div>
            <p>Stories, photos, and maps from around the world. Every journey changes the traveller.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/blogs">All Stories</Link></li>
              <li><Link to="/contact">Plan a Trip</Link></li>
            </ul>
          </div>
          <div>
            <h4>Regions</h4>
            <ul>
              <li><Link to="/blogs?tag=Asia">Asia</Link></li>
              <li><Link to="/blogs?tag=Europe">Europe</Link></li>
              <li><Link to="/blogs?tag=Africa">Africa</Link></li>
              <li><Link to="/blogs?tag=South America">South America</Link></li>
            </ul>
          </div>
          <div>
            <h4>Get in Touch</h4>
            <p>Have a question or travel story to share?</p>
            <Link to="/contact" className="btn btn-primary" style={{ marginTop: '.75rem', display: 'inline-flex' }}>
              Contact Us
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Wanderlust Travel Blog — Built with MERN Stack</p>
        </div>
      </div>
    </footer>
  );
}
