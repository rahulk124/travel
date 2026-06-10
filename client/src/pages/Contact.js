import React, { useState } from 'react';
import axios from 'axios';
import Toast from '../components/Toast';
import './Contact.css';

const SUBJECTS = [
  'Trip Planning',
  'Route Advice',
  'Accommodation Tips',
  'Travel Dates & Seasons',
  'Budget Planning',
  'Photography Advice',
  'Group Travel',
  'Other',
];

const DESTINATIONS = [
  'Asia', 'Europe', 'Africa', 'South America', 'North America',
  'Middle East', 'Oceania', 'Arctic / Polar', 'Not sure yet',
];

const INITIAL = {
  name: '', email: '', phone: '', subject: '',
  destination: '', message: '', travelDate: '', travelers: 1,
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.match(/^\S+@\S+\.\S+$/)) e.email = 'Valid email is required';
    if (!form.subject) e.subject = 'Please select a subject';
    if (form.message.length < 10) e.message = 'Message must be at least 10 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handle = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await axios.post('/api/queries', form);
      setToast({ msg: 'Your query was submitted! We\'ll reply within 24 hours.', type: 'success' });
      setForm(INITIAL);
      setErrors({});
    } catch (err) {
      const msg = err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Something went wrong. Please try again.';
      setToast({ msg, type: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      {toast && (
        <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />
      )}

      {/* Hero */}
      <div className="contact-hero">
        <div className="container">
          <div className="section-eyebrow" style={{ color: '#fbbf24' }}>Get In Touch</div>
          <h1>Plan Your Perfect Trip</h1>
          <p>Tell us about your dream destination and we'll help you make it happen.</p>
        </div>
      </div>

      <div className="container">
        <div className="contact-layout">

          {/* Form */}
          <div className="contact-form-wrap">
            <h2 className="form-section-title">Send Us a Query</h2>
            <form onSubmit={submit} noValidate>
              {/* Personal Info */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Full Name *</label>
                  <input
                    id="name" name="name" className="form-input"
                    placeholder="Jane Doe"
                    value={form.name} onChange={handle}
                  />
                  {errors.name && <p className="form-error">{errors.name}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address *</label>
                  <input
                    id="email" name="email" type="email" className="form-input"
                    placeholder="jane@example.com"
                    value={form.email} onChange={handle}
                  />
                  {errors.email && <p className="form-error">{errors.email}</p>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Phone (optional)</label>
                  <input
                    id="phone" name="phone" type="tel" className="form-input"
                    placeholder="+91 98765 43210"
                    value={form.phone} onChange={handle}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="travelers">Number of Travelers</label>
                  <input
                    id="travelers" name="travelers" type="number"
                    min="1" max="50" className="form-input"
                    value={form.travelers} onChange={handle}
                  />
                </div>
              </div>

              {/* Trip Info */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject *</label>
                  <select
                    id="subject" name="subject" className="form-select"
                    value={form.subject} onChange={handle}
                  >
                    <option value="">Select a topic…</option>
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.subject && <p className="form-error">{errors.subject}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="destination">Destination Region</label>
                  <select
                    id="destination" name="destination" className="form-select"
                    value={form.destination} onChange={handle}
                  >
                    <option value="">Select a region…</option>
                    {DESTINATIONS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="travelDate">Planned Travel Date</label>
                <input
                  id="travelDate" name="travelDate" type="date" className="form-input"
                  value={form.travelDate} onChange={handle}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Your Message *</label>
                <textarea
                  id="message" name="message" className="form-textarea"
                  placeholder="Tell us about your travel plans, questions, or anything you'd like to know..."
                  value={form.message} onChange={handle}
                  rows={5}
                />
                <p style={{ fontSize: '.75rem', color: 'var(--ink-muted)', marginTop: '.25rem' }}>
                  {form.message.length} characters
                </p>
                {errors.message && <p className="form-error">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
                style={{ width: '100%', justifyContent: 'center', padding: '.85rem', fontSize: '1rem' }}
              >
                {submitting ? 'Sending…' : 'Send Query →'}
              </button>
            </form>
          </div>

          {/* Info sidebar */}
          <aside className="contact-info">
            <div className="info-block">
              <div className="info-icon">✉️</div>
              <h3>Email Us</h3>
              <p>hello@wanderlust.travel</p>
            </div>
            <div className="info-block">
              <div className="info-icon">⏱️</div>
              <h3>Response Time</h3>
              <p>We typically reply within 24 hours. Weekends may take a little longer.</p>
            </div>
            <div className="info-block">
              <div className="info-icon">🗓️</div>
              <h3>Best Time to Contact</h3>
              <p>Weekdays 9 AM – 6 PM IST. We're available globally.</p>
            </div>

            <div className="what-we-offer">
              <h3>What We Help With</h3>
              <ul>
                {[
                  'Custom route planning',
                  'Season & weather advice',
                  'Accommodation recommendations',
                  'Budget breakdowns',
                  'Visa & entry requirements',
                  'Photography hotspots',
                  'Local guides & contacts',
                ].map((item) => (
                  <li key={item}>
                    <span className="check">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
