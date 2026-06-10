import React from 'react';
import { Link } from 'react-router-dom';
import './BlogCard.css';

export default function BlogCard({ blog, featured = false }) {
  const { title, slug, excerpt, coverImage, location, tags, author, readTime, createdAt } = blog;
  const date = new Date(createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <article className={`blog-card ${featured ? 'blog-card-featured' : ''}`}>
      <Link to={`/blog/${slug}`} className="blog-card-image-wrap">
        <img
          src={coverImage?.startsWith('http') ? coverImage : `https://travel-jht5.onrender.com${coverImage}`}
          alt={title}
          loading="lazy"
          onError={e => { e.target.src = `https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800`; }}
        />
        {tags?.length > 0 && <span className="blog-card-tag">{tags[0]}</span>}
      </Link>

      <div className="blog-card-body">
        <div className="blog-card-meta">
          <span className="blog-card-location">📍 {location?.name}, {location?.country}</span>
          <span>{readTime} min read</span>
        </div>

        <h2 className="blog-card-title">
          <Link to={`/blog/${slug}`}>{title}</Link>
        </h2>

        <p className="blog-card-excerpt">{excerpt}</p>

        <div className="blog-card-footer">
          <div className="blog-card-author">
            <div className="author-avatar">{author?.charAt(0)}</div>
            <div>
              <span className="author-name">{author}</span>
              <span className="blog-card-date">{date}</span>
            </div>
          </div>
          <Link to={`/blog/${slug}`} className="btn btn-outline" style={{ padding: '.4rem .9rem', fontSize: '.8rem' }}>
            Read →
          </Link>
        </div>
      </div>
    </article>
  );
}
