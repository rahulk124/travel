import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import BlogCard from '../components/BlogCard';
import './Home.css';

const TAGS = ['All', 'Asia', 'Europe', 'Africa', 'South America', 'Adventure', 'Culture', 'Nature'];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featRes, recRes] = await Promise.all([
          axios.get('/api/blogs/featured'),
          axios.get('/api/blogs?page=1&limit=6'),
        ]);
        setFeatured(featRes.data.data);
        setRecent(recRes.data.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <img
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600"
            alt="Mountain road at sunrise"
          />
          <div className="hero-overlay" />
        </div>
        <div className="container hero-content fade-up">
          <div className="section-eyebrow" style={{ color: '#fbbf24' }}>Stories Worth Telling</div>
          <h1 className="hero-title">
            The World is<br />Waiting for You
          </h1>
          <p className="hero-sub">
            Real travel stories, curated photo essays, and interactive route maps from six continents.
          </p>
          <div className="hero-actions">
            <Link to="/blogs" className="btn btn-primary">Explore Stories</Link>
            <Link to="/contact" className="btn" style={{ color: '#fff', border: '1.5px solid rgba(255,255,255,.5)' }}>
              Plan Your Trip
            </Link>
          </div>
        </div>

        {/* Stats bar */}
        <div className="stats-bar">
          {[
            { n: '6', label: 'Continents' },
            { n: '40+', label: 'Countries' },
            { n: '120+', label: 'Stories' },
            { n: '8k+', label: 'Photos' },
          ].map(({ n, label }) => (
            <div key={label} className="stat">
              <span className="stat-n">{n}</span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Stories */}
      <section className="section">
        <div className="container">
          <div className="section-eyebrow">Editor's Pick</div>
          <div className="section-header">
            <h2 className="section-title">Featured Stories</h2>
            <Link to="/blogs" className="btn btn-outline">All Stories →</Link>
          </div>

          {loading ? (
            <div className="loading-center"><div className="spinner" /></div>
          ) : (
            <div className="featured-grid">
              {featured.map((b) => (
                <BlogCard key={b._id} blog={b} featured={false} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Browse by region */}
      <section className="section region-section">
        <div className="container">
          <div className="section-eyebrow">Browse By</div>
          <h2 className="section-title">Explore Regions</h2>
          <div className="region-chips">
            {TAGS.slice(1).map((tag) => (
              <Link key={tag} to={`/blogs?tag=${encodeURIComponent(tag)}`} className="region-chip">
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Stories */}
      <section className="section">
        <div className="container">
          <div className="section-eyebrow">Latest</div>
          <div className="section-header">
            <h2 className="section-title">Recent Stories</h2>
            <Link to="/blogs" className="btn btn-outline">View All →</Link>
          </div>
          {loading ? (
            <div className="loading-center"><div className="spinner" /></div>
          ) : (
            <div className="blogs-grid">
              {recent.map((b) => (
                <BlogCard key={b._id} blog={b} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="section-eyebrow" style={{ color: '#fbbf24' }}>Ready to Go?</div>
            <h2>Start Planning Your Journey</h2>
            <p>Tell us where you want to go and we'll help you build the perfect itinerary.</p>
            <Link to="/contact" className="btn btn-primary" style={{ fontSize: '1rem', padding: '.75rem 2rem' }}>
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
