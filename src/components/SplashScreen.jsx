import React, { useState } from 'react';

const SLIDES = [
  {
    title: 'All Your Daily Needs',
    highlight: 'in One App',
  },
  {
    title: 'Food, Rides & Home',
    highlight: 'Services in Minutes',
  },
  {
    title: 'Self-Drive Cars &',
    highlight: 'Event Catering',
  },
];

export default function SplashScreen({ onGetStarted }) {
  const [slideIdx, setSlideIdx] = useState(0);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '28px 20px 28px',
      }}
    >
      {/* Top-Left Corner Wave */}
      <div
        style={{
          position: 'absolute',
          top: -60,
          left: -60,
          width: 210,
          height: 150,
          background: 'linear-gradient(135deg, #65D000 0%, #0066D6 65%, #003594 100%)',
          borderBottomRightRadius: '100%',
          opacity: 0.95,
          zIndex: 0,
        }}
      />

      {/* Bottom-Left & Bottom-Right Corner Waves */}
      <div
        style={{
          position: 'absolute',
          bottom: -55,
          left: -40,
          width: 180,
          height: 110,
          background: 'linear-gradient(90deg, #7BE000 0%, #22A722 100%)',
          borderTopRightRadius: '100%',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -55,
          right: -40,
          width: 210,
          height: 120,
          background: 'linear-gradient(135deg, #38BDF8 0%, #005AC8 60%, #003594 100%)',
          borderTopLeftRadius: '100%',
          zIndex: 0,
        }}
      />

      {/* Brand Logo */}
      <div style={{ textAlign: 'center', position: 'relative', zIndex: 2, marginTop: 8 }}>
        <img
          src="./images/sarvo-logo.png"
          alt="Sarvo - One tap, every service"
          style={{
            width: 225,
            maxWidth: '75%',
            height: 'auto',
            objectFit: 'contain',
            margin: '0 auto',
            display: 'block',
          }}
        />
      </div>

      {/* Center 3D Phone Mockup Composition */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '14px 0',
        }}
      >
        {/* Subtle City Skyline Backdrop */}
        <svg
          viewBox="0 0 360 110"
          style={{
            position: 'absolute',
            bottom: 8,
            width: '100%',
            opacity: 0.2,
            zIndex: 0,
          }}
        >
          <path
            d="M0,110 L0,70 L20,70 L20,50 L45,50 L45,80 L65,80 L65,35 L95,35 L95,75 L120,75 L120,25 L150,25 L150,85 L210,85 L210,30 L240,30 L240,65 L270,65 L270,18 L295,18 L295,70 L325,70 L325,45 L360,45 L360,110 Z"
            fill="#60A5FA"
          />
        </svg>

        {/* Green Orbit Ring */}
        <div
          style={{
            position: 'absolute',
            width: 270,
            height: 160,
            border: '6px solid rgba(123, 224, 0, 0.35)',
            borderRadius: '50%',
            transform: 'rotate(-16deg)',
            zIndex: 1,
          }}
        />

        {/* Tilted Phone Frame */}
        <div
          style={{
            width: 205,
            background: '#FFFFFF',
            borderRadius: 28,
            border: '5px solid #003E9C',
            padding: '14px 10px 12px',
            boxShadow: '0 18px 40px rgba(0, 53, 148, 0.28)',
            transform: 'perspective(600px) rotateY(-4deg)',
            position: 'relative',
            zIndex: 2,
          }}
        >
          {/* Floating Green Pin */}
          <div
            style={{
              position: 'absolute',
              top: -20,
              left: '48%',
              transform: 'translateX(-50%)',
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #88EB00 0%, #16A34A 100%)',
              display: 'grid',
              placeItems: 'center',
              color: '#FFFFFF',
              boxShadow: '0 6px 14px rgba(22, 163, 74, 0.4)',
              fontSize: 16,
            }}
          >
            <i className="fa-solid fa-location-dot" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7, marginTop: 4 }}>
            <div style={{ background: '#FFF1E0', borderRadius: 12, padding: '8px 4px', textAlign: 'center' }}>
              <img
                src="./images/cat-food.png"
                alt="Food"
                onError={(e) => (e.currentTarget.style.display = 'none')}
                style={{ width: 42, height: 34, objectFit: 'contain' }}
              />
              <div style={{ fontSize: 11, fontWeight: 800, color: '#111827' }}>Food</div>
            </div>
            <div style={{ background: '#E0F2FE', borderRadius: 12, padding: '8px 4px', textAlign: 'center' }}>
              <img
                src="./images/cat-rides.png"
                alt="Rides"
                onError={(e) => (e.currentTarget.style.display = 'none')}
                style={{ width: 42, height: 34, objectFit: 'contain' }}
              />
              <div style={{ fontSize: 11, fontWeight: 800, color: '#111827' }}>Rides</div>
            </div>
            <div style={{ background: '#DCFCE7', borderRadius: 12, padding: '8px 4px', textAlign: 'center' }}>
              <img
                src="./images/cat-services.png"
                alt="Home Services"
                onError={(e) => (e.currentTarget.style.display = 'none')}
                style={{ width: 42, height: 34, objectFit: 'contain' }}
              />
              <div style={{ fontSize: 10, fontWeight: 800, color: '#111827', lineHeight: 1.1 }}>
                Home Services
              </div>
            </div>
            <div style={{ background: '#EDE9FE', borderRadius: 12, padding: '8px 4px', textAlign: 'center' }}>
              <img
                src="./images/cat-selfdrive.png"
                alt="Self-Drive Cars"
                onError={(e) => (e.currentTarget.style.display = 'none')}
                style={{ width: 42, height: 34, objectFit: 'contain' }}
              />
              <div style={{ fontSize: 10, fontWeight: 800, color: '#111827', lineHeight: 1.1 }}>
                Self-Drive Cars
              </div>
            </div>
          </div>

          <div
            style={{
              background: '#FEF3C7',
              borderRadius: 12,
              padding: '7px 8px',
              textAlign: 'center',
              marginTop: 7,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <i className="fa-solid fa-bell-concierge" style={{ color: '#B45309', fontSize: 18 }} />
            <span style={{ fontSize: 11.5, fontWeight: 800, color: '#111827' }}>Catering</span>
          </div>
        </div>

        {/* Left Scooter Rider Badge */}
        <div
          style={{
            position: 'absolute',
            left: 4,
            bottom: -6,
            background: '#FFFFFF',
            borderRadius: 18,
            padding: '7px 10px',
            boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            zIndex: 3,
          }}
        >
          <i className="fa-solid fa-motorcycle" style={{ color: '#16A34A', fontSize: 20 }} />
          <span style={{ fontSize: 10, fontWeight: 800, color: '#16A34A' }}>Fast Delivery</span>
        </div>

        {/* Right Sedan Badge */}
        <div
          style={{
            position: 'absolute',
            right: 4,
            bottom: -6,
            background: '#FFFFFF',
            borderRadius: 18,
            padding: '7px 10px',
            boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            zIndex: 3,
          }}
        >
          <i className="fa-solid fa-car-side" style={{ color: '#004EC4', fontSize: 20 }} />
          <span style={{ fontSize: 10, fontWeight: 800, color: '#004EC4' }}>Instant Rides</span>
        </div>
      </div>

      {/* Tagline, Dots, CTA */}
      <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
        <h1 style={{ fontSize: 25, fontWeight: 800, color: '#0F172A', lineHeight: 1.2 }}>
          {SLIDES[slideIdx].title}
          <br />
          <span style={{ color: '#16A34A', fontStyle: 'italic' }}>{SLIDES[slideIdx].highlight}</span>
        </h1>

        <div
          style={{
            width: 140,
            height: 3,
            background: 'linear-gradient(90deg, transparent, #22A722, transparent)',
            margin: '10px auto 14px',
            borderRadius: 99,
          }}
        />

        <div className="carousel-dots" style={{ marginBottom: 18 }}>
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className={`dot ${slideIdx === i ? 'active' : ''}`}
              onClick={() => setSlideIdx(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <button
          className="btn-green"
          style={{ width: '100%', padding: '15px 24px', fontSize: 17 }}
          onClick={onGetStarted}
        >
          Get Started <i className="fa-solid fa-arrow-right" />
        </button>
      </div>
    </div>
  );
}
