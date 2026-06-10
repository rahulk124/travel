import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import BlogCard from '../components/BlogCard';
import './Blogs.css';

const TAGS = ['All', 'Asia', 'Europe', 'Africa', 'South America', 'Adventure', 'Culture', 'Nature', 'Hiking', 'City', 'Food', 'History'];

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const currentTag = searchParams.get('tag') || 'All';
  const currentPage = parseInt(searchParams.get('page') || '1');
  const currentSearch = searchParams.get('search') || '';
  const [searchInput, setSearchInput] = useState(currentSearch);

  const fetchBlogs = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page: currentPage, limit: 9 };
      if (currentTag !== 'All') params.tag = currentTag;
      if (currentSearch) params.search = currentSearch;
      const res = await axios.get('/api/blogs', { params });
      setBlogs(res.data.data);
      setPagination(res.data.pagination);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [currentPage, currentTag, currentSearch]);

  useEffect(() => { fetchBlogs(); }, [fetchBlogs]);

  const setFilter = (key, value) => {
    const p = new URLSearchParams(searchParams);
    p.set(key, value);
    p.set('page', '1');
    setSearchParams(p);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setFilter('search', searchInput);
  };

  return (
    <div className="blogs-page">
      {/* Header */}
      <div className="blogs-header">
        <div className="container">
          <div className="section-eyebrow" style={{ color: '#fbbf24' }}>All Destinations</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.5rem)', color: '#fff', margin: '.4rem 0 1rem' }}>
            Travel Stories
          </h1>
          <p style={{ color: 'rgba(255,255,255,.8)', maxWidth: 520, fontSize: '1.05rem' }}>
            Dispatches from the road — honest accounts of extraordinary places.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '5rem' }}>
        {/* Search & Filters */}
        <div className="blogs-controls">
          <form className="search-form" onSubmit={handleSearch}>
            <input
              className="form-input"
              placeholder="Search destinations, countries, or themes..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              style={{ maxWidth: 420 }}
            />
            <button type="submit" className="btn btn-primary">Search</button>
            {currentSearch && (
              <button type="button" className="btn btn-outline" onClick={() => { setSearchInput(''); setFilter('search', ''); }}>
                Clear
              </button>
            )}
          </form>

          <div className="tag-filters">
            {TAGS.map((tag) => (
              <button
                key={tag}
                className={`tag-btn ${currentTag === tag ? 'active' : ''}`}
                onClick={() => setFilter('tag', tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Results info */}
        {!loading && (
          <p className="results-count">
            {pagination.total} {pagination.total === 1 ? 'story' : 'stories'} found
            {currentSearch && <> for "<strong>{currentSearch}</strong>"</>}
            {currentTag !== 'All' && <> in <strong>{currentTag}</strong></>}
          </p>
        )}

        {/* Grid */}
        {loading ? (
          <div className="loading-center"><div className="spinner" /></div>
        ) : blogs.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '3rem' }}>🗺️</div>
            <h3>No stories found</h3>
            <p>Try a different search or browse all destinations.</p>
            <button className="btn btn-primary" onClick={() => { setSearchInput(''); setSearchParams({}); }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="blogs-grid">
            {blogs.map((b) => <BlogCard key={b._id} blog={b} />)}
          </div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="pagination">
            {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                className={`page-btn ${p === currentPage ? 'active' : ''}`}
                onClick={() => setFilter('page', p)}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
