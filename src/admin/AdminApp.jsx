import React, { useState } from 'react';
import './admin.css';
import { usePlatform } from '../context/PlatformContext';
import AdminDashboard from './AdminDashboard';
import AdminSections from './AdminSections';

export default function AdminApp({ onSwitchMode }) {
  const { state } = usePlatform();
  const [section, setSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [city, setCity] = useState('All Cities');
  const [search, setSearch] = useState('');

  const pendingKycCount = state.partners.filter((p) => p.status === 'Pending').length;
  const pendingWithdrawCount = state.withdrawals.filter((w) => w.status === 'Pending').length;

  const navGroups = [
    {
      title: 'Main Menu',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: 'fa-table-columns' },
        { id: 'customers', label: 'Customers', icon: 'fa-users' },
        { id: 'partners', label: 'Partners', icon: 'fa-handshake' },
        { id: 'kyc', label: 'KYC & Approvals', icon: 'fa-shield-check', badge: pendingKycCount || 12 },
      ],
    },
    {
      title: 'Service Management',
      items: [
        { id: 'food', label: 'Food Delivery', icon: 'fa-utensils' },
        { id: 'rides', label: 'Ride Booking', icon: 'fa-motorcycle' },
        { id: 'services', label: 'Home Services', icon: 'fa-wrench' },
        { id: 'selfdrive', label: 'Self-Drive Cars', icon: 'fa-car' },
        { id: 'catering', label: 'Catering', icon: 'fa-bell-concierge' },
        { id: 'bookings', label: 'All Bookings', icon: 'fa-clipboard-list' },
      ],
    },
    {
      title: 'Finance',
      items: [
        { id: 'revenue', label: 'Revenue & Reports', icon: 'fa-chart-line' },
        { id: 'commissions', label: 'Commission Settings', icon: 'fa-percent' },
        { id: 'payments', label: 'Payments', icon: 'fa-credit-card' },
        { id: 'wallets', label: 'Wallet Management', icon: 'fa-wallet' },
        { id: 'withdrawals', label: 'Withdrawal Requests', icon: 'fa-money-bill-transfer', badge: pendingWithdrawCount || 5 },
      ],
    },
    {
      title: 'Marketing',
      items: [
        { id: 'banners', label: 'Banners', icon: 'fa-image' },
        { id: 'offers', label: 'Offers & Coupons', icon: 'fa-tags' },
        { id: 'referrals', label: 'Referrals', icon: 'fa-share-nodes' },
        { id: 'notifications', label: 'Notifications', icon: 'fa-bell' },
      ],
    },
    {
      title: 'Support & Settings',
      items: [
        { id: 'tickets', label: 'Support Tickets', icon: 'fa-headset' },
        { id: 'reviews', label: 'Ratings & Reviews', icon: 'fa-star' },
        { id: 'roles', label: 'Roles & Permissions', icon: 'fa-user-shield' },
        { id: 'settings', label: 'Settings', icon: 'fa-gear' },
      ],
    },
  ];

  const handleSelect = (id) => {
    setSection(id);
    setSidebarOpen(false);
  };

  return (
    <div className="admin-root">
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.45)', zIndex: 55 }}
        />
      )}

      {/* Left Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-logo">
          <img
            src="./images/sarvo-logo.png"
            alt="Sarvo"
            style={{ height: 42, width: 'auto', objectFit: 'contain', display: 'block', margin: '0 auto' }}
          />
        </div>

        {navGroups.map((grp) => (
          <div key={grp.title}>
            <div className="admin-nav-group-label">{grp.title}</div>
            {grp.items.map((item) => (
              <button
                key={item.id}
                className={`admin-nav-btn ${section === item.id ? 'active' : ''}`}
                onClick={() => handleSelect(item.id)}
              >
                <i className={`fa-solid ${item.icon}`} style={{ width: 18, textAlign: 'center' }} />
                <span>{item.label}</span>
                {item.badge !== undefined && <span className="admin-nav-badge">{item.badge}</span>}
              </button>
            ))}
          </div>
        ))}

        <button className="admin-nav-btn" style={{ marginTop: 10 }} onClick={() => onSwitchMode('customer')}>
          <i className="fa-solid fa-right-from-bracket" style={{ width: 18, textAlign: 'center' }} />
          <span>Exit to Customer App</span>
        </button>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        <header className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{
                background: 'rgba(255,255,255,0.18)',
                border: '1px solid rgba(255,255,255,0.3)',
                color: '#FFFFFF',
                width: 36,
                height: 36,
                borderRadius: 10,
                cursor: 'pointer',
              }}
              aria-label="Toggle Menu"
            >
              <i className="fa-solid fa-bars" />
            </button>

            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{
                background: '#FFFFFF',
                color: '#0F172A',
                border: 'none',
                borderRadius: 99,
                padding: '7px 12px',
                fontSize: 12.5,
                fontWeight: 700,
              }}
            >
              <option>All Cities</option>
              <option>Hyderabad</option>
              <option>Bengaluru</option>
              <option>Mumbai</option>
            </select>
          </div>

          <div
            style={{
              flex: 1,
              maxWidth: 380,
              minWidth: 180,
              background: '#FFFFFF',
              borderRadius: 99,
              padding: '7px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              color: '#475569',
            }}
          >
            <i className="fa-solid fa-magnifying-glass" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by booking ID, customer, partner..."
              style={{ border: 'none', outline: 'none', flex: 1, fontSize: 12.5 }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              onClick={() => onSwitchMode('customer')}
              style={{
                background: '#FFFFFF',
                color: '#094596',
                border: 'none',
                borderRadius: 99,
                padding: '6px 12px',
                fontSize: 11.5,
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              Customer App
            </button>
            <button
              onClick={() => onSwitchMode('partner')}
              style={{
                background: '#88EB00',
                color: '#0F172A',
                border: 'none',
                borderRadius: 99,
                padding: '6px 12px',
                fontSize: 11.5,
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              Partner App
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 4 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  background: '#FFFFFF',
                  color: '#094596',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 900,
                }}
              >
                <i className="fa-solid fa-user-shield" />
              </div>
              <div style={{ lineHeight: 1.15 }}>
                <div style={{ fontSize: 12.5, fontWeight: 800 }}>Admin</div>
                <div style={{ fontSize: 10.5, opacity: 0.9 }}>Super Admin</div>
              </div>
            </div>
          </div>
        </header>

        <main className="admin-content">
          {section === 'dashboard' ? (
            <AdminDashboard onNavigate={setSection} />
          ) : (
            <AdminSections section={section} />
          )}
        </main>
      </div>
    </div>
  );
}
