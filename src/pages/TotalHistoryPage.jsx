import React, { useState } from 'react';

const FILTERS = ['All History', 'Food', 'Rides', 'Home Services', 'Self Cars', 'Catering', 'Parcel'];

export default function TotalHistoryPage({ orders }) {
  const [filter, setFilter] = useState('All History');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filtered = orders.filter((o) => {
    if (filter !== 'All History' && o.type !== filter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        o.id.toLowerCase().includes(q) ||
        o.title.toLowerCase().includes(q) ||
        o.subtitle.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const totalCount = 122 + orders.length;
  const completedCount = 112 + orders.filter((o) => o.status !== 'In Transit').length;
  const ongoingCount = 6 + orders.filter((o) => o.status === 'In Transit' || o.status === 'Preparing').length;

  return (
    <div className="animate-fade-up" style={{ padding: '0 16px' }}>
      {/* Summary 4-Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 14 }}>
        <div style={{ background: '#FFFFFF', borderRadius: 16, padding: '10px 6px', textAlign: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.04)' }}>
          <i className="fa-solid fa-cart-shopping" style={{ color: '#004EC4', fontSize: 16 }} />
          <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>{totalCount}</div>
          <div style={{ fontSize: 10.5, color: '#6B7280', fontWeight: 700 }}>Total Orders</div>
        </div>
        <div style={{ background: '#DCFCE7', borderRadius: 16, padding: '10px 6px', textAlign: 'center' }}>
          <i className="fa-solid fa-circle-check" style={{ color: '#16A34A', fontSize: 16 }} />
          <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>{completedCount}</div>
          <div style={{ fontSize: 10.5, color: '#15803D', fontWeight: 700 }}>Completed</div>
        </div>
        <div style={{ background: '#FEF3C7', borderRadius: 16, padding: '10px 6px', textAlign: 'center' }}>
          <i className="fa-solid fa-rotate" style={{ color: '#D97706', fontSize: 16 }} />
          <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>{ongoingCount}</div>
          <div style={{ fontSize: 10.5, color: '#B45309', fontWeight: 700 }}>Ongoing</div>
        </div>
        <div style={{ background: '#FEE2E2', borderRadius: 16, padding: '10px 6px', textAlign: 'center' }}>
          <i className="fa-solid fa-circle-xmark" style={{ color: '#DC2626', fontSize: 16 }} />
          <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>3</div>
          <div style={{ fontSize: 10.5, color: '#B91C1C', fontWeight: 700 }}>Cancelled</div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 12 }}>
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

      {/* Search + All Time */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <div className="search-box" style={{ flex: 1, padding: '9px 12px' }}>
          <i className="fa-solid fa-magnifying-glass" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Order ID, Service or Provider..."
            style={{ fontSize: 12.5 }}
          />
        </div>
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 14,
            border: '1px solid #E5E7EB',
            padding: '0 10px',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          <i className="fa-regular fa-calendar" /> All Time
        </div>
      </div>

      {/* History List */}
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
              style={{ width: 62, height: 62, borderRadius: 14, objectFit: 'cover' }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: 14.5 }}>{ord.title}</strong>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '3px 8px',
                    borderRadius: 99,
                    background: '#DCFCE7',
                    color: '#15803D',
                  }}
                >
                  {ord.status}
                </span>
              </div>
              <div style={{ fontSize: 11.5, color: '#6B7280', marginTop: 2 }}>Order ID: {ord.id}</div>
              <div style={{ fontSize: 12.5, fontWeight: 700, marginTop: 2 }}>{ord.subtitle}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
                <strong style={{ fontSize: 15 }}>₹{ord.amount.toLocaleString()}</strong>
                <button
                  onClick={() => setSelectedOrder(ord)}
                  style={{
                    border: '1.5px solid #004EC4',
                    background: '#FFFFFF',
                    color: '#004EC4',
                    borderRadius: 99,
                    padding: '4px 12px',
                    fontSize: 11.5,
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  View Details &gt;
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="modal-backdrop" onClick={() => setSelectedOrder(null)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 4 }}>
              Order Summary ({selectedOrder.id})
            </h2>
            <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 14 }}>{selectedOrder.date}</p>
            <div style={{ background: '#F8FAFC', borderRadius: 14, padding: 14, fontSize: 13.5, lineHeight: 1.7 }}>
              <div>
                <strong>Service:</strong> {selectedOrder.title} ({selectedOrder.type})
              </div>
              <div>
                <strong>Details:</strong> {selectedOrder.subtitle}
              </div>
              <div>
                <strong>Status:</strong> <span style={{ color: '#16A34A', fontWeight: 800 }}>{selectedOrder.status}</span>
              </div>
              <div>
                <strong>Total Paid:</strong> ₹{selectedOrder.amount.toLocaleString()}
              </div>
            </div>
            <button className="btn-green" style={{ width: '100%', marginTop: 16 }} onClick={() => setSelectedOrder(null)}>
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
