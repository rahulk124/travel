import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import ReactPlayer from 'react-player';
import MapView from '../components/MapView';
import './BlogDetail.css';

export default function BlogDetail() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null);
  const [activeSection, setActiveSection] = useState('story');

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get(`/api/blogs/${slug}`);
        setBlog(res.data.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) {
    return (
      <div style={{ paddingTop: 'calc(var(--nav-h) + 5rem)', textAlign: 'center' }}>
        <div className="spinner" style={{ margin: '0 auto' }} />
      </div>
    );
  }

  if (!blog) {
    return (
      <div style={{ paddingTop: 'calc(var(--nav-h) + 5rem)', textAlign: 'center' }}>
        <h2>Story not found</h2>
        <Link to="/blogs" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-flex' }}>
          Back to Stories
        </Link>
      </div>
    );
  }

  const {
    title, content, coverImage, photos, videoUrl,
    location, mapRoute, tags, author, readTime, createdAt, views,
  } = blog;

  const date = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  const resolveUrl = (url) =>
    url?.startsWith('http') ? url : `http://localhost:5000${url}`;

  const SECTIONS = [
    { id: 'story', label: 'Story' },
    ...(photos?.length ? [{ id: 'photos', label: `Photos (${photos.length})` }] : []),
    ...(videoUrl ? [{ id: 'video', label: 'Video' }] : []),
    ...(mapRoute?.length ? [{ id: 'map', label: 'Route Map' }] : []),
  ];

  return (
    <div className="blog-detail fade-up">
      {/* Hero */}
      <div className="detail-hero">
        <img
          src={resolveUrl(coverImage)}
          alt={title}
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600'; }}
        />
        <div className="detail-hero-overlay" />
        <div className="container detail-hero-content">
          <div className="detail-tags">
            {tags?.map((t) => (
              <Link key={t} to={`/blogs?tag=${encodeURIComponent(t)}`} className="tag accent">{t}</Link>
            ))}
          </div>
          <h1 className="detail-title">{title}</h1>
          <div className="detail-meta-row">
            <div className="author-avatar" style={{ width: 36, height: 36, fontSize: '.85rem' }}>
              {author?.charAt(0)}
            </div>
            <span style={{ color: 'rgba(255,255,255,.9)', fontWeight: 500 }}>{author}</span>
            <span style={{ color: 'rgba(255,255,255,.5)' }}>·</span>
            <span style={{ color: 'rgba(255,255,255,.7)' }}>{date}</span>
            <span style={{ color: 'rgba(255,255,255,.5)' }}>·</span>
            <span style={{ color: 'rgba(255,255,255,.7)' }}>{readTime} min read</span>
            <span style={{ color: 'rgba(255,255,255,.5)' }}>·</span>
            <span style={{ color: 'rgba(255,255,255,.7)' }}>👁 {views?.toLocaleString()}</span>
          </div>
          <div className="detail-location-badge">
            <span>📍</span>
            <strong>{location?.name}, {location?.country}</strong>
          </div>
        </div>
      </div>

      {/* Section Tabs */}
      {SECTIONS.length > 1 && (
        <div className="section-tabs">
          <div className="container">
            <div className="tabs-row">
              {SECTIONS.map(({ id, label }) => (
                <button
                  key={id}
                  className={`tab-btn ${activeSection === id ? 'active' : ''}`}
                  onClick={() => setActiveSection(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="container">
        <div className="detail-layout">
          <div className="detail-main">

            {/* Story */}
            {activeSection === 'story' && (
              <div
                className="story-body"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            )}

            {/* Photos */}
            {activeSection === 'photos' && photos?.length > 0 && (
              <div>
                <h2 className="section-sub-title">Photo Gallery</h2>
                <div className="photo-grid">
                  {photos.map((photo, i) => (
                    <div key={i} className="photo-item">
                      <img
                        src={resolveUrl(photo.url)}
                        alt={photo.caption || `Photo ${i + 1}`}
                        onClick={() => setLightbox(photo)}
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600'; }}
                      />
                      {photo.caption && (
                        <p className="photo-caption">{photo.caption}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Video */}
            {activeSection === 'video' && videoUrl && (
              <div>
                <h2 className="section-sub-title">Video</h2>
                <div className="video-wrapper">
                  <ReactPlayer
                    url={videoUrl}
                    width="100%"
                    height="100%"
                    controls
                    style={{ position: 'absolute', top: 0, left: 0 }}
                  />
                </div>
              </div>
            )}

            {/* Map */}
            {activeSection === 'map' && mapRoute?.length > 0 && (
              <div>
                <h2 className="section-sub-title">Route Map</h2>
                <MapView mapRoute={mapRoute} center={location} />
                <div className="route-stops">
                  {[...mapRoute].sort((a, b) => a.order - b.order).map((stop, i) => (
                    <div key={i} className="stop-item">
                      <div className="stop-num">{i + 1}</div>
                      <span>{stop.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="detail-sidebar">
            <div className="sidebar-card">
              <h3>About This Trip</h3>
              <dl className="info-list">
                <dt>Destination</dt>
                <dd>{location?.name}, {location?.country}</dd>
                <dt>Author</dt>
                <dd>{author}</dd>
                <dt>Read Time</dt>
                <dd>{readTime} minutes</dd>
                <dt>Published</dt>
                <dd>{date}</dd>
                {mapRoute?.length > 0 && (
                  <>
                    <dt>Route Stops</dt>
                    <dd>{mapRoute.length} locations</dd>
                  </>
                )}
              </dl>
            </div>

            {tags?.length > 0 && (
              <div className="sidebar-card">
                <h3>Topics</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', marginTop: '.5rem' }}>
                  {tags.map((t) => (
                    <Link key={t} to={`/blogs?tag=${encodeURIComponent(t)}`} className="tag">
                      {t}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="sidebar-card plan-cta">
              <div style={{ fontSize: '2rem', marginBottom: '.5rem' }}>🌍</div>
              <h3>Planning a trip here?</h3>
              <p>Let us help you build the perfect itinerary for your journey.</p>
              <Link to="/contact" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Get In Touch
              </Link>
            </div>
          </aside>
        </div>

        <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
          <Link to="/blogs" className="btn btn-outline">← Back to Stories</Link>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" onClick={() => setLightbox(null)}>×</button>
          <img src={resolveUrl(lightbox.url)} alt={lightbox.caption} onClick={(e) => e.stopPropagation()} />
          {lightbox.caption && (
            <p style={{ position: 'absolute', bottom: '1.5rem', color: 'rgba(255,255,255,.85)', fontSize: '.9rem' }}>
              {lightbox.caption}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
