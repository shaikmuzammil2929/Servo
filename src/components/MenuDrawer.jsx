import React from 'react';

const MENU_ITEMS = [
  { id: 'orders', label: 'Recent Orders', icon: 'fa-clipboard-list', bg: '#0284C7' },
  { id: 'history', label: 'Total History', icon: 'fa-clock-rotate-left', bg: '#6366F1' },
  { id: 'food', label: 'Food', icon: 'fa-burger', bg: '#F97316' },
  { id: 'rides', label: 'Rides', icon: 'fa-car', bg: '#0EA5E9' },
  { id: 'services', label: 'Home Services', icon: 'fa-wrench', bg: '#16A34A' },
  { id: 'selfdrive', label: 'Self Cars', icon: 'fa-car-side', bg: '#7C3AED' },
  { id: 'catering', label: 'Catering', icon: 'fa-bell-concierge', bg: '#EC4899' },
  { id: 'profile', label: 'Profile', icon: 'fa-user', bg: '#38BDF8' },
  { id: 'offers', label: 'Offers', icon: 'fa-tags', bg: '#EF4444' },
];

export default function MenuDrawer({ isOpen, user, onClose, onNavigate, onSwitchMode }) {
  if (!isOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer-wrapper" onClick={(e) => e.stopPropagation()}>
        <aside className="drawer-panel">
          {/* Top Curved Blue-Green Header */}
          <div
            style={{
              background: 'linear-gradient(135deg, #0038A8 0%, #0066D6 62%, #74D600 100%)',
              padding: '18px 16px 26px',
              color: '#FFFFFF',
              position: 'relative',
              borderBottomRightRadius: '45% 24px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div className="brand-logo" style={{ fontSize: 30, textAlign: 'left' }}>
                  <span className="white">Sar</span>
                  <span className="green">vo</span>
                </div>
                <div className="brand-tagline" style={{ textAlign: 'left' }}>
                  One tap, every service
                </div>
              </div>
              <button
                onClick={onClose}
                style={{
                  background: 'rgba(255,255,255,0.18)',
                  border: 'none',
                  color: '#FFFFFF',
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  fontSize: 18,
                  cursor: 'pointer',
                }}
                aria-label="Close menu"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div
              onClick={() => {
                onNavigate('profile');
                onClose();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginTop: 18,
                cursor: 'pointer',
              }}
            >
              <img
                src={user.avatar}
                alt={user.name}
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: '50%',
                  border: '2.5px solid #FFFFFF',
                  objectFit: 'cover',
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 17, fontWeight: 800 }}>{user.name}</div>
                <div style={{ fontSize: 13, opacity: 0.92 }}>{user.phone}</div>
              </div>
              <i className="fa-solid fa-chevron-right" style={{ opacity: 0.85 }} />
            </div>
          </div>

          {/* Menu List */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '12px 14px' }}>
            {MENU_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '10px 8px',
                  border: 'none',
                  borderBottom: '1px solid #F1F5F9',
                  background: 'transparent',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 10,
                    background: item.bg,
                    color: '#FFFFFF',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 15,
                    boxShadow: '0 4px 10px rgba(0,0,0,0.12)',
                  }}
                >
                  <i className={`fa-solid ${item.icon}`} />
                </div>
                <span style={{ flex: 1, fontSize: 15, fontWeight: 700, color: '#0F172A' }}>
                  {item.label}
                </span>
                <i className="fa-solid fa-chevron-right" style={{ color: '#94A3B8', fontSize: 13 }} />
              </button>
            ))}

            {onSwitchMode && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 14 }}>
                <button
                  onClick={() => {
                    onSwitchMode('partner');
                    onClose();
                  }}
                  style={{
                    border: 'none',
                    borderRadius: 12,
                    padding: '10px 8px',
                    background: '#DCFCE7',
                    color: '#15803D',
                    fontWeight: 800,
                    fontSize: 12,
                    cursor: 'pointer',
                  }}
                >
                  <i className="fa-solid fa-handshake" /> Partner App
                </button>
                <button
                  onClick={() => {
                    onSwitchMode('admin');
                    onClose();
                  }}
                  style={{
                    border: 'none',
                    borderRadius: 12,
                    padding: '10px 8px',
                    background: '#DBEAFE',
                    color: '#004EC4',
                    fontWeight: 800,
                    fontSize: 12,
                    cursor: 'pointer',
                  }}
                >
                  <i className="fa-solid fa-user-shield" /> Admin Panel
                </button>
              </div>
            )}
          </div>

          {/* Hyderabad Skyline & Bottom Wave */}
          <div style={{ position: 'relative', height: 64, overflow: 'hidden' }}>
            <svg viewBox="0 0 320 64" style={{ width: '100%', height: '100%', display: 'block' }}>
              <path
                d="M10,50 L10,30 L28,30 L28,20 L46,20 L46,42 L70,42 L70,15 L95,15 L95,38 L125,38 L125,10 L145,10 L145,35 L175,35 L175,18 L200,18 L200,40 L235,40 L235,22 L265,22 L265,45 L310,45 L310,55 L10,55 Z"
                fill="#BAE6FD"
                opacity="0.55"
              />
              <path
                d="M0,44 Q90,62 190,46 T320,38 L320,64 L0,64 Z"
                fill="url(#drawerWave)"
              />
              <defs>
                <linearGradient id="drawerWave" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7BE000" />
                  <stop offset="65%" stopColor="#0EA5E9" />
                  <stop offset="100%" stopColor="#004EC4" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </aside>
      </div>
    </div>
  );
}
