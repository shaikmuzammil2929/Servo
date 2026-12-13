import React, { useState } from 'react';
import { CATERING_PROVIDERS } from '../data/mockData';

export default function CateringPage({ onPlaceOrder }) {
  const [view, setView] = useState('landing'); // 'landing' | 'list' | 'details'
  const [filter, setFilter] = useState('All');
  const [selectedProvider, setSelectedProvider] = useState(CATERING_PROVIDERS[0]);
  const [guestCount, setGuestCount] = useState(200);
  const [eventDate, setEventDate] = useState('2026-02-14');
  const [bookedOrder, setBookedOrder] = useState(null);

  const filteredProviders =
    filter === 'All'
      ? CATERING_PROVIDERS
      : CATERING_PROVIDERS.filter((p) => p.tags.includes(filter));

  const handleBookCatering = () => {
    const total = guestCount * selectedProvider.pricePerPlate;
    const order = {
      id: `#CT${Math.floor(10000 + Math.random() * 89999)}`,
      type: 'Catering',
      title: 'Catering',
      subtitle: `${selectedProvider.name} (${guestCount} Plates)`,
      amount: total,
      date: eventDate,
      status: 'Advance Paid',
      actionLabel: 'Book Again',
      thumb: selectedProvider.image,
    };
    onPlaceOrder(order);
    setBookedOrder(order);
  };

  if (view === 'details' && selectedProvider) {
    return (
      <div className="animate-fade-up" style={{ padding: '0 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <button
            onClick={() => setView('list')}
            style={{ border: 'none', background: '#FFFFFF', width: 34, height: 34, borderRadius: '50%', cursor: 'pointer' }}
          >
            <i className="fa-solid fa-arrow-left" />
          </button>
          <h2 style={{ fontSize: 19, fontWeight: 800, flex: 1, textAlign: 'center', marginRight: 34 }}>
            Caterer Details
          </h2>
        </div>

        <img
          src={selectedProvider.image}
          alt={selectedProvider.name}
          style={{ width: '100%', height: 175, objectFit: 'cover', borderRadius: 20, marginBottom: 12 }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div>
            <h3 style={{ fontSize: 20, fontWeight: 800 }}>
              {selectedProvider.name}{' '}
              <i className="fa-solid fa-circle-check" style={{ color: '#16A34A', fontSize: 16 }} />
            </h3>
            <div style={{ fontSize: 12.5, color: '#6B7280', marginTop: 2 }}>
              <i className="fa-solid fa-star" style={{ color: '#F59E0B' }} /> {selectedProvider.rating} ({selectedProvider.reviews} Reviews) • {selectedProvider.city}
            </div>
          </div>
          <button
            className="pill-btn"
            onClick={() => alert(selectedProvider.packages.map((p) => `${p.name}: ₹${p.price}/plate`).join('\n'))}
          >
            <i className="fa-solid fa-book-open" /> View Menu
          </button>
        </div>

        <h4 style={{ fontSize: 15, fontWeight: 800, marginBottom: 4 }}>About</h4>
        <p style={{ fontSize: 12.5, color: '#4B5563', lineHeight: 1.45, marginBottom: 12 }}>
          {selectedProvider.about}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 14 }}>
          <div style={{ background: '#FFFFFF', borderRadius: 14, padding: 10, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#6B7280' }}>Min. Order</div>
            <div style={{ fontSize: 14, fontWeight: 800 }}>{selectedProvider.minOrder} Plates</div>
          </div>
          <div style={{ background: '#FFFFFF', borderRadius: 14, padding: 10, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#6B7280' }}>Starting From</div>
            <div style={{ fontSize: 14, fontWeight: 800 }}>₹{selectedProvider.pricePerPlate}/plate</div>
          </div>
          <div style={{ background: '#FFFFFF', borderRadius: 14, padding: 10, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#6B7280' }}>Capacity</div>
            <div style={{ fontSize: 14, fontWeight: 800 }}>{selectedProvider.capacity}</div>
          </div>
        </div>

        {/* Event Date & Guest Count */}
        <div style={{ background: '#FFFFFF', borderRadius: 16, padding: 12, marginBottom: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div>
            <label style={{ fontSize: 11, color: '#6B7280', fontWeight: 700 }}>Event Date</label>
            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              style={{ width: '100%', border: '1px solid #E5E7EB', borderRadius: 10, padding: 6, fontWeight: 700 }}
            />
          </div>
          <div>
            <label style={{ fontSize: 11, color: '#6B7280', fontWeight: 700 }}>Guest Count</label>
            <input
              type="number"
              min={selectedProvider.minOrder}
              value={guestCount}
              onChange={(e) => setGuestCount(Number(e.target.value) || selectedProvider.minOrder)}
              style={{ width: '100%', border: '1px solid #E5E7EB', borderRadius: 10, padding: 6, fontWeight: 700 }}
            />
          </div>
        </div>

        {bookedOrder && (
          <div
            style={{
              background: '#DCFCE7',
              color: '#15803D',
              padding: 12,
              borderRadius: 14,
              fontWeight: 800,
              fontSize: 13,
              marginBottom: 12,
            }}
          >
            Catering Booked! {bookedOrder.id} • Est. Total ₹{bookedOrder.amount.toLocaleString()}
          </div>
        )}

        <button className="btn-green" style={{ width: '100%' }} onClick={handleBookCatering}>
          <i className="fa-solid fa-calendar-check" /> Book Catering Now • ₹
          {(guestCount * selectedProvider.pricePerPlate).toLocaleString()} →
        </button>
      </div>
    );
  }

  if (view === 'list') {
    return (
      <div className="animate-fade-up" style={{ padding: '0 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              onClick={() => setView('landing')}
              style={{ border: 'none', background: '#FFFFFF', width: 34, height: 34, borderRadius: '50%', cursor: 'pointer' }}
            >
              <i className="fa-solid fa-arrow-left" />
            </button>
            <h2 style={{ fontSize: 18, fontWeight: 800 }}>Catering Services</h2>
          </div>
        </div>

        <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 12 }}>
          {['All', 'Veg', 'Non-Veg', 'Buffet', 'Live Counter'].map((f) => (
            <button
              key={f}
              className={`pill-btn ${filter === f ? 'mint' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 10 }}>
          Catering Providers ({filteredProviders.length})
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          {filteredProviders.map((prov) => (
            <div
              key={prov.id}
              onClick={() => {
                setSelectedProvider(prov);
                setBookedOrder(null);
                setView('details');
              }}
              style={{
                background: '#FFFFFF',
                borderRadius: 18,
                padding: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.05)',
                cursor: 'pointer',
              }}
            >
              <img
                src={prov.image}
                alt={prov.name}
                style={{ width: 88, height: 68, borderRadius: 12, objectFit: 'cover' }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 14.5 }}>{prov.name}</div>
                <div style={{ fontSize: 11.5, color: '#6B7280', marginTop: 2 }}>{prov.city}</div>
                <div style={{ fontSize: 12, fontWeight: 700, marginTop: 4 }}>
                  <i className="fa-solid fa-star" style={{ color: '#F59E0B' }} /> {prov.rating} ({prov.reviews})
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 14.5, fontWeight: 800, color: '#16A34A' }}>
                  ₹{prov.pricePerPlate}
                  <span style={{ fontSize: 11, color: '#6B7280' }}>/plate</span>
                </div>
                <button className="btn-green" style={{ padding: '6px 12px', fontSize: 11.5, marginTop: 5 }}>
                  Book Now →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-up" style={{ padding: '0 16px' }}>
      {/* Hero Banner */}
      <div
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(6, 78, 59, 0.88) 0%, rgba(15, 118, 110, 0.42) 50%, rgba(0, 0, 0, 0.1) 100%), url('./images/hero-catering.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'right center',
          borderRadius: 22,
          padding: 16,
          color: '#FFFFFF',
          marginBottom: 14,
          boxShadow: '0 10px 24px rgba(6, 78, 59, 0.25)',
        }}
      >
        <div style={{ maxWidth: '58%' }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.15, textShadow: '0 2px 6px rgba(0,0,0,0.35)' }}>
            Catering Services
          </h2>
          <p style={{ fontSize: 12, opacity: 0.95, marginTop: 4, textShadow: '0 1px 4px rgba(0,0,0,0.35)' }}>
            Delicious Food for Every Occasion
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginTop: 18 }}>
          {['Bulk Catering', 'Event Catering', 'Corporate Catering', 'Party Catering'].map((tag) => (
            <button
              key={tag}
              onClick={() => setView('list')}
              style={{
                background: 'rgba(6, 78, 59, 0.65)',
                backdropFilter: 'blur(4px)',
                border: '1px solid rgba(255,255,255,0.35)',
                borderRadius: 12,
                padding: '7px 4px',
                color: '#FFFFFF',
                fontSize: 10,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="search-box" style={{ marginBottom: 14, padding: '10px 14px' }}>
        <i className="fa-solid fa-magnifying-glass" />
        <input
          type="text"
          placeholder="Search catering, menus, cuisines..."
          onFocus={() => setView('list')}
        />
      </div>

      {/* Popular Catering Types */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <h3 style={{ fontSize: 16.5, fontWeight: 800 }}>Popular Catering Types</h3>
        <button
          onClick={() => setView('list')}
          style={{ border: 'none', background: 'none', color: '#15803D', fontWeight: 800, fontSize: 12.5, cursor: 'pointer' }}
        >
          See All →
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 14 }}>
        {['Wedding Catering', 'Birthday Party', 'Event Catering', 'Corporate Catering'].map((t) => (
          <button
            key={t}
            onClick={() => setView('list')}
            style={{
              background: '#FFFFFF',
              borderRadius: 14,
              border: '1px solid #E5E7EB',
              padding: '10px 4px',
              textAlign: 'center',
              fontSize: 11,
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            <i className="fa-solid fa-utensils" style={{ display: 'block', fontSize: 18, color: '#E11D48', marginBottom: 4 }} />
            {t}
          </button>
        ))}
      </div>

      {/* Special Catering Packages Banner */}
      <div
        style={{
          background: 'linear-gradient(115deg, #881337 0%, #BE123C 100%)',
          borderRadius: 20,
          padding: 16,
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 17, fontWeight: 800 }}>Special Catering Packages</div>
          <div style={{ fontSize: 12, opacity: 0.9, marginTop: 2 }}>Veg & Non-Veg Menus for All Occasions</div>
          <button
            onClick={() => setView('list')}
            style={{
              marginTop: 10,
              background: '#FACC15',
              color: '#0F172A',
              border: 'none',
              borderRadius: 99,
              padding: '7px 14px',
              fontWeight: 800,
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            Book Now →
          </button>
        </div>
        <i className="fa-solid fa-bowl-food" style={{ fontSize: 48, opacity: 0.9 }} />
      </div>
    </div>
  );
}
