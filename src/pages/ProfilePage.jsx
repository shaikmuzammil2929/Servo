import React, { useState } from 'react';

export default function ProfilePage({ user, ordersCount, onUpdateUser, onNavigate, onLogout }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [activeSheet, setActiveSheet] = useState(null);

  const saveProfile = () => {
    onUpdateUser({ ...user, name, email });
    setEditing(false);
  };

  const rows = [
    { id: 'addresses', label: 'My Addresses', icon: 'fa-location-dot', color: '#0284C7' },
    { id: 'payments', label: 'Payment Methods', sub: 'UPI, Cards, Wallet', icon: 'fa-credit-card', color: '#004EC4' },
    { id: 'bookings', label: 'My Bookings', sub: 'Rides, Cars, Catering & Services', icon: 'fa-calendar-days', color: '#0EA5E9' },
    { id: 'offers', label: 'Offers & Coupons', badge: '3 New Offers', icon: 'fa-tag', color: '#EF4444' },
    { id: 'support', label: 'Help & Support', icon: 'fa-headset', color: '#0284C7' },
    { id: 'refer', label: 'Refer & Earn', greenBadge: 'Earn ₹100', icon: 'fa-users', color: '#16A34A' },
    { id: 'settings', label: 'App Settings', icon: 'fa-gear', color: '#475569' },
    { id: 'logout', label: 'Logout', icon: 'fa-right-from-bracket', color: '#EF4444' },
  ];

  const handleRowClick = (id) => {
    if (id === 'offers') return onNavigate('offers');
    if (id === 'bookings') return onNavigate('orders');
    if (id === 'logout') return onLogout();
    setActiveSheet(id);
  };

  return (
    <div className="animate-fade-up" style={{ padding: '0 16px' }}>
      {/* 4-Stat Summary Bar */}
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: 20,
          padding: '12px 8px',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          textAlign: 'center',
          boxShadow: '0 6px 18px rgba(15, 23, 42, 0.06)',
          marginBottom: 14,
        }}
      >
        <div>
          <i className="fa-solid fa-clipboard-list" style={{ color: '#0284C7', fontSize: 16 }} />
          <div style={{ fontSize: 17, fontWeight: 800, marginTop: 3 }}>{30 + ordersCount}</div>
          <div style={{ fontSize: 10.5, color: '#6B7280' }}>Total Orders</div>
        </div>
        <div>
          <i className="fa-solid fa-wallet" style={{ color: '#16A34A', fontSize: 16 }} />
          <div style={{ fontSize: 17, fontWeight: 800, marginTop: 3 }}>₹{user.totalSpent.toLocaleString()}</div>
          <div style={{ fontSize: 10.5, color: '#6B7280' }}>Total Spent</div>
        </div>
        <div>
          <i className="fa-regular fa-star" style={{ color: '#F59E0B', fontSize: 16 }} />
          <div style={{ fontSize: 17, fontWeight: 800, marginTop: 3 }}>{user.rating}</div>
          <div style={{ fontSize: 10.5, color: '#6B7280' }}>My Rating</div>
        </div>
        <div>
          <i className="fa-regular fa-heart" style={{ color: '#EC4899', fontSize: 16 }} />
          <div style={{ fontSize: 17, fontWeight: 800, marginTop: 3 }}>{user.savedCount}</div>
          <div style={{ fontSize: 10.5, color: '#6B7280' }}>Saved</div>
        </div>
      </div>

      {/* Edit Profile Inline Card */}
      {editing ? (
        <div style={{ background: '#FFFFFF', borderRadius: 18, padding: 14, marginBottom: 14 }}>
          <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>Edit Profile</h3>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid #D1D5DB', marginBottom: 8, fontWeight: 700 }}
          />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid #D1D5DB', marginBottom: 10, fontWeight: 700 }}
          />
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn-green" style={{ flex: 1, padding: 10 }} onClick={saveProfile}>
              Save
            </button>
            <button className="pill-btn" onClick={() => setEditing(false)}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', marginBottom: 12 }}>
          <button
            className="pill-btn"
            onClick={() => setEditing(true)}
            style={{ fontSize: 12.5, padding: '6px 16px' }}
          >
            <i className="fa-solid fa-pen" /> Edit Profile
          </button>
        </div>
      )}

      {/* Menu Rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {rows.map((row) => (
          <button
            key={row.id}
            onClick={() => handleRowClick(row.id)}
            style={{
              background: '#FFFFFF',
              borderRadius: 16,
              padding: '13px 14px',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              boxShadow: '0 3px 10px rgba(15, 23, 42, 0.04)',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <i className={`fa-solid ${row.icon}`} style={{ color: row.color, fontSize: 18, width: 22, textAlign: 'center' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14.5, fontWeight: 800, color: '#0F172A' }}>{row.label}</div>
              {row.sub && <div style={{ fontSize: 11.5, color: '#6B7280' }}>{row.sub}</div>}
            </div>
            {row.badge && (
              <span
                style={{
                  background: '#EC4899',
                  color: '#FFFFFF',
                  fontSize: 11,
                  fontWeight: 800,
                  padding: '4px 10px',
                  borderRadius: 99,
                }}
              >
                {row.badge}
              </span>
            )}
            {row.greenBadge && (
              <span
                style={{
                  background: '#DCFCE7',
                  color: '#15803D',
                  fontSize: 11,
                  fontWeight: 800,
                  padding: '4px 10px',
                  borderRadius: 99,
                }}
              >
                {row.greenBadge}
              </span>
            )}
            <i className="fa-solid fa-chevron-right" style={{ color: '#94A3B8', fontSize: 13 }} />
          </button>
        ))}
      </div>

      {/* Info Modal Sheet */}
      {activeSheet && (
        <div className="modal-backdrop" onClick={() => setActiveSheet(null)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 10, textTransform: 'capitalize' }}>
              {activeSheet}
            </h2>
            {activeSheet === 'addresses' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {user.addresses.map((a) => (
                  <div key={a.id} style={{ padding: 12, background: '#F8FAFC', borderRadius: 12 }}>
                    <strong>{a.label}</strong>
                    <div style={{ fontSize: 13, color: '#4B5563', marginTop: 2 }}>{a.address}</div>
                  </div>
                ))}
              </div>
            )}
            {activeSheet === 'payments' && (
              <div style={{ fontSize: 13.5, lineHeight: 1.7 }}>
                <div>
                  <strong>Sarvo Wallet Balance:</strong> ₹{user.walletBalance.toLocaleString()}
                </div>
                <div>
                  <strong>Linked UPI:</strong> johnkumar@okicici
                </div>
                <div>
                  <strong>Razorpay Gateway:</strong> Enabled for Cards, NetBanking & UPI
                </div>
              </div>
            )}
            {activeSheet === 'support' && (
              <div style={{ fontSize: 13.5, lineHeight: 1.6 }}>
                <p>24/7 Sarvo Customer Care: <strong>1800-120-SARVO</strong></p>
                <p>Email: <strong>support@sarvoapp.in</strong></p>
              </div>
            )}
            {activeSheet === 'refer' && (
              <div style={{ fontSize: 13.5, lineHeight: 1.6 }}>
                Share referral code <strong>{user.referralCode}</strong> with friends and earn ₹100 in your Sarvo Wallet on their first order!
              </div>
            )}
            {activeSheet === 'settings' && (
              <div style={{ fontSize: 13.5, lineHeight: 1.7 }}>
                <div>Push Notifications: <strong>Enabled</strong></div>
                <div>Location Detection (Google Maps): <strong>Enabled</strong></div>
                <div>App Version: <strong>Sarvo v1.0.0</strong></div>
              </div>
            )}
            <button className="btn-green" style={{ width: '100%', marginTop: 16 }} onClick={() => setActiveSheet(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
