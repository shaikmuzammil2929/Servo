import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';

const OFFER_CATS = ['All Offers', 'Food', 'Rides', 'Home Services', 'Self Cars', 'Catering'];

export default function OffersPage({ onNavigate }) {
  const { state } = usePlatform();
  const [activeCat, setActiveCat] = useState('All Offers');
  const [copiedCode, setCopiedCode] = useState(null);

  const activeOffers = state.offers.filter((o) => o.active !== false);
  const filtered =
    activeCat === 'All Offers'
      ? activeOffers
      : activeOffers.filter((o) => o.category === activeCat);

  const handleCopy = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="animate-fade-up" style={{ padding: '0 16px' }}>
      {/* Category Tabs */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 14 }}>
        {OFFER_CATS.map((c) => (
          <button
            key={c}
            className={`pill-btn ${activeCat === c ? 'active' : ''}`}
            onClick={() => setActiveCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Hero Promo Banner */}
      <div
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(153, 27, 27, 0.88) 0%, rgba(185, 28, 28, 0.42) 48%, rgba(0, 0, 0, 0) 75%), url('./images/hero-offers.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'right center',
          borderRadius: 20,
          padding: '20px 18px',
          minHeight: 142,
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          marginBottom: 16,
          boxShadow: '0 10px 24px rgba(220, 38, 38, 0.25)',
        }}
      >
        <div style={{ maxWidth: '58%' }}>
          <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.15, textShadow: '0 2px 6px rgba(0,0,0,0.35)' }}>
            Flat 50% OFF
          </div>
          <div style={{ fontSize: 13.5, opacity: 0.96, marginTop: 4, textShadow: '0 1px 4px rgba(0,0,0,0.35)' }}>
            on Your First Food Order
          </div>
          <button
            onClick={() => onNavigate('food')}
            style={{
              marginTop: 12,
              background: '#FACC15',
              color: '#0F172A',
              border: 'none',
              borderRadius: 99,
              padding: '8px 16px',
              fontWeight: 800,
              fontSize: 13,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
            }}
          >
            Order Now →
          </button>
        </div>
      </div>

      {/* Top Offers Grid */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <h3 style={{ fontSize: 17, fontWeight: 800 }}>🔥 Top Offers for You</h3>
        <button
          onClick={() => setActiveCat('All Offers')}
          style={{ border: 'none', background: 'none', color: '#15803D', fontWeight: 800, fontSize: 12.5, cursor: 'pointer' }}
        >
          View All →
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
        {filtered.map((off) => (
          <div
            key={off.id}
            style={{
              background: off.bg,
              borderRadius: 18,
              padding: 12,
              border: '1px solid rgba(255,255,255,0.8)',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: 15, fontWeight: 800, color: '#0F172A' }}>{off.title}</div>
              <div style={{ fontSize: 11.5, color: '#4B5563', marginTop: 2 }}>{off.subtitle}</div>
            </div>
            <button
              onClick={() => handleCopy(off.code)}
              style={{
                marginTop: 10,
                background: '#FFFFFF',
                border: '1px dashed #D97706',
                borderRadius: 99,
                padding: '6px 8px',
                fontSize: 11,
                fontWeight: 800,
                color: '#0F172A',
                cursor: 'pointer',
              }}
            >
              {copiedCode === off.code ? '✓ Copied!' : `Use Code: ${off.code}`}
            </button>
          </div>
        ))}
      </div>

      {/* Refer & Earn Banner */}
      <div
        style={{
          background: 'linear-gradient(90deg, #DCFCE7 0%, #ECFCCB 100%)',
          borderRadius: 18,
          padding: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: '#16A34A',
              color: '#FFFFFF',
              display: 'grid',
              placeItems: 'center',
              fontSize: 18,
            }}
          >
            <i className="fa-solid fa-users" />
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>Refer & Earn</div>
            <div style={{ fontSize: 12, color: '#15803D', fontWeight: 700 }}>
              Invite your friends and Get ₹100
            </div>
          </div>
        </div>
        <button
          className="btn-green"
          style={{ padding: '8px 14px', fontSize: 12.5 }}
          onClick={() => handleCopy('SARVO100')}
        >
          Refer Now →
        </button>
      </div>
    </div>
  );
}
