import React, { useState } from 'react';

const FILTERS = ['All', 'Food', 'Rides', 'Home Services', 'Self Cars', 'Catering', 'Parcel'];

export default function RecentOrdersPage({ orders, onBack, onNavigate }) {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? orders : orders.filter((o) => o.type === filter);

  const getTargetPage = (type) => {
    if (type === 'Food') return 'food';
    if (type === 'Rides' || type === 'Parcel') return 'rides';
    if (type === 'Home Services') return 'services';
    if (type === 'Self Cars') return 'selfdrive';
    if (type === 'Catering') return 'catering';
    return 'home';
  };

  return (
    <div className="animate-fade-up" style={{ padding: '0 16px' }}>
      {/* Title Row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <button
          onClick={onBack}
          style={{
            border: 'none',
            background: '#FFFFFF',
            width: 34,
            height: 34,
            borderRadius: '50%',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          }}
        >
          <i className="fa-solid fa-arrow-left" />
        </button>
        <h2 style={{ fontSize: 22, fontWeight: 800 }}>Recent Orders</h2>
      </div>

      {/* Category Filter Pills */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 14 }}>
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`pill-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Order Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
        {filtered.map((ord) => (
          <div
            key={ord.id}
            style={{
              background: '#FFFFFF',
              borderRadius: 18,
              padding: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 11,
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.05)',
            }}
          >
            <img
              src={ord.thumb}
              alt={ord.title}
              style={{ width: 64, height: 64, borderRadius: 14, objectFit: 'cover' }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                <strong style={{ fontSize: 14.5 }}>{ord.title}</strong>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '3px 9px',
                    borderRadius: 99,
                    background: ord.status === 'In Transit' ? '#E0F2FE' : '#DCFCE7',
                    color: ord.status === 'In Transit' ? '#0284C7' : '#15803D',
                  }}
                >
                  {ord.status}
                </span>
              </div>
              <div style={{ fontSize: 11.5, color: '#6B7280', marginTop: 2 }}>
                Order ID: {ord.id}
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0F172A', marginTop: 2 }}>
                {ord.subtitle} • ₹{ord.amount.toLocaleString()}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
                <span style={{ fontSize: 11, color: '#6B7280' }}>{ord.date}</span>
                <button
                  onClick={() => onNavigate(getTargetPage(ord.type))}
                  style={{
                    border: '1.5px solid #004EC4',
                    background: '#FFFFFF',
                    color: '#004EC4',
                    borderRadius: 99,
                    padding: '4px 11px',
                    fontSize: 11.5,
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  {ord.actionLabel}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
