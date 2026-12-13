import React, { useState } from 'react';

const HERO_SLIDES = [
  {
    title: 'All Your Daily Needs',
    highlight: 'in One App!',
    cta: 'Book Now',
    target: 'food',
    bg: './images/hero-home.png',
  },
  {
    title: 'Food Fest Offer',
    highlight: 'Up to 50% OFF!',
    cta: 'Order Food',
    target: 'food',
    bg: './images/hero-food.png',
  },
  {
    title: 'Instant Rides &',
    highlight: 'Self-Drive Cars',
    cta: 'Book Ride',
    target: 'rides',
    bg: './images/hero-selfdrive.png',
  },
];

const QUICK_SEARCH_ITEMS = [
  { label: 'Paradise Biryani • Food', page: 'food', icon: 'fa-utensils', color: '#F97316' },
  { label: 'Book Bike, Auto or Cab • Rides', page: 'rides', icon: 'fa-car', color: '#0284C7' },
  { label: 'AC Repair, Plumber, Electrician • Home Services', page: 'services', icon: 'fa-wrench', color: '#16A34A' },
  { label: 'Hyundai Creta Self-Drive • Self-Drive Cars', page: 'selfdrive', icon: 'fa-car-side', color: '#7C3AED' },
  { label: 'Royal Feast Wedding Catering • Catering', page: 'catering', icon: 'fa-bell-concierge', color: '#E11D48' },
];

export default function HomePage({ onNavigate }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSearch = searchQuery.trim()
    ? QUICK_SEARCH_ITEMS.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const activeSlide = HERO_SLIDES[slideIdx];

  return (
    <div className="animate-fade-up">
      {/* Search Bar */}
      <div className="search-wrapper" style={{ position: 'relative' }}>
        <div className="search-box">
          <i className="fa-solid fa-magnifying-glass" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for food, rides, services..."
          />
          {searchQuery ? (
            <button
              onClick={() => setSearchQuery('')}
              style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#6B7280' }}
              aria-label="Clear search"
            >
              <i className="fa-solid fa-xmark" />
            </button>
          ) : (
            <i className="fa-solid fa-microphone" />
          )}
        </div>

        {filteredSearch.length > 0 && (
          <div
            style={{
              position: 'absolute',
              top: 52,
              left: 16,
              right: 16,
              background: '#FFFFFF',
              borderRadius: 18,
              boxShadow: '0 14px 30px rgba(15, 23, 42, 0.16)',
              border: '1px solid #E5E7EB',
              zIndex: 30,
              overflow: 'hidden',
            }}
          >
            {filteredSearch.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  setSearchQuery('');
                  onNavigate(item.page);
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 14px',
                  border: 'none',
                  borderBottom: '1px solid #F1F5F9',
                  background: '#FFFFFF',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: 13.5,
                  fontWeight: 700,
                }}
              >
                <i className={`fa-solid ${item.icon}`} style={{ color: item.color }} />
                <span style={{ flex: 1 }}>{item.label}</span>
                <i className="fa-solid fa-arrow-right" style={{ color: '#94A3B8', fontSize: 12 }} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Full-Bleed Hero Banner Carousel */}
      <section className="hero-section">
        <div
          className="hero-card"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(0, 42, 130, 0.85) 0%, rgba(0, 58, 160, 0.45) 48%, rgba(0, 0, 0, 0) 75%), url(${activeSlide.bg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'right center',
            minHeight: 168,
            padding: '18px 16px',
          }}
        >
          <div className="hero-content" style={{ maxWidth: '56%' }}>
            <h2 style={{ textShadow: '0 2px 8px rgba(0,0,0,0.35)' }}>
              {activeSlide.title} <span className="highlight">{activeSlide.highlight}</span>
            </h2>
            <button className="hero-btn" onClick={() => onNavigate(activeSlide.target)}>
              {activeSlide.cta} <i className="fa-solid fa-arrow-right" />
            </button>
          </div>
        </div>

        <div className="carousel-dots">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              className={`dot ${slideIdx === idx ? 'active' : ''}`}
              onClick={() => setSlideIdx(idx)}
              aria-label={`Banner slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Category Cards Grid */}
      <main className="categories">
        {/* Row 1: 3 Cards */}
        <div className="grid-row-3">
          <div className="cat-card card-food" onClick={() => onNavigate('food')}>
            <img src="./images/cat-food.png" alt="Food" />
            <h3>Food</h3>
          </div>

          <div className="cat-card card-rides" onClick={() => onNavigate('rides')}>
            <img src="./images/cat-rides.png" alt="Rides" />
            <h3>Rides</h3>
          </div>

          <div className="cat-card card-services" onClick={() => onNavigate('services')}>
            <img src="./images/cat-services.png" alt="Home Services" />
            <h3>Home Services</h3>
          </div>
        </div>

        {/* Row 2: 2 Cards */}
        <div className="grid-row-2">
          <div className="cat-card card-selfdrive" onClick={() => onNavigate('selfdrive')}>
            <img src="./images/cat-selfdrive.png" alt="Self-Drive Cars" />
            <h3>Self-Drive Cars</h3>
          </div>

          <div className="cat-card card-catering" onClick={() => onNavigate('catering')}>
            <img src="./images/cat-catering.png" alt="Catering" />
            <h3>Catering</h3>
          </div>
        </div>
      </main>
    </div>
  );
}
