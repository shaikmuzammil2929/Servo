import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';

const NAV_CONFIG = {
  Restaurant: [
    { id: 'home', label: 'Home', icon: 'fa-house' },
    { id: 'work', label: 'Orders', icon: 'fa-receipt' },
    { id: 'catalog', label: 'Menu', icon: 'fa-utensils' },
    { id: 'earnings', label: 'Earnings', icon: 'fa-wallet' },
    { id: 'profile', label: 'Profile', icon: 'fa-user' },
  ],
  'Ride Driver': [
    { id: 'home', label: 'Home', icon: 'fa-house' },
    { id: 'work', label: 'Rides', icon: 'fa-motorcycle' },
    { id: 'catalog', label: 'History', icon: 'fa-clock-rotate-left' },
    { id: 'earnings', label: 'Earnings', icon: 'fa-wallet' },
    { id: 'profile', label: 'Profile', icon: 'fa-user' },
  ],
  'Home Service': [
    { id: 'home', label: 'Home', icon: 'fa-house' },
    { id: 'work', label: 'Jobs', icon: 'fa-briefcase' },
    { id: 'catalog', label: 'Services', icon: 'fa-wrench' },
    { id: 'earnings', label: 'Earnings', icon: 'fa-wallet' },
    { id: 'profile', label: 'Profile', icon: 'fa-user' },
  ],
  'Car Owner': [
    { id: 'home', label: 'Home', icon: 'fa-house' },
    { id: 'catalog', label: 'My Cars', icon: 'fa-car-side' },
    { id: 'work', label: 'Bookings', icon: 'fa-calendar-check' },
    { id: 'earnings', label: 'Earnings', icon: 'fa-wallet' },
    { id: 'profile', label: 'Profile', icon: 'fa-user' },
  ],
  Catering: [
    { id: 'home', label: 'Home', icon: 'fa-house' },
    { id: 'work', label: 'Enquiries', icon: 'fa-envelope-open-text' },
    { id: 'catalog', label: 'Packages', icon: 'fa-bell-concierge' },
    { id: 'earnings', label: 'Earnings', icon: 'fa-wallet' },
    { id: 'profile', label: 'Profile', icon: 'fa-user' },
  ],
};

export default function PartnerDashboard({ category, partnerInfo, onLogout, onSwitchMode }) {
  const { state, updateOrderStatus, addMenuItem, addCar, addWithdrawal } = usePlatform();
  const [tab, setTab] = useState('home');
  const [online, setOnline] = useState(true);
  const [newDishName, setNewDishName] = useState('');
  const [newDishPrice, setNewDishPrice] = useState('249');
  const [newCarName, setNewCarName] = useState('');
  const [newCarRate, setNewCarRate] = useState('1999');
  const [withdrawAmt, setWithdrawAmt] = useState('5000');

  const navItems = NAV_CONFIG[category] || NAV_CONFIG.Restaurant;
  const orderTypeMap = {
    Restaurant: 'Food',
    'Ride Driver': 'Rides',
    'Home Service': 'Home Services',
    'Car Owner': 'Self Cars',
    Catering: 'Catering',
  };

  const myOrders = state.orders.filter((o) => o.type === orderTypeMap[category]);
  const totalEarnings = myOrders.reduce((s, o) => s + (o.amount || 0), 0) + 12450;

  const kpisByCat = {
    Restaurant: [
      { label: "Today's Orders", val: myOrders.length + 14 },
      { label: "Today's Earnings", val: `₹${(totalEarnings).toLocaleString()}` },
      { label: 'Pending Orders', val: myOrders.filter((o) => o.status === 'Preparing').length + 2 },
      { label: 'Completed Orders', val: 128 },
      { label: 'Total Menu Items', val: state.restaurants[0]?.menu.length || 3 },
      { label: 'Customer Ratings', val: '4.7 ★' },
    ],
    'Ride Driver': [
      { label: "Today's Rides", val: myOrders.length + 11 },
      { label: "Today's Earnings", val: `₹${totalEarnings.toLocaleString()}` },
      { label: 'Completed Rides', val: 342 },
      { label: 'Wallet Balance', val: '₹4,820' },
    ],
    'Home Service': [
      { label: "Today's Jobs", val: myOrders.length + 5 },
      { label: 'New Requests', val: 3 },
      { label: 'Upcoming Jobs', val: 4 },
      { label: 'Completed Jobs', val: 94 },
      { label: 'Total Earnings', val: `₹${totalEarnings.toLocaleString()}` },
      { label: 'Customer Ratings', val: '4.9 ★' },
    ],
    'Car Owner': [
      { label: 'Total Cars', val: state.cars.length },
      { label: 'Available Cars', val: state.cars.length - 1 },
      { label: 'Active Rentals', val: 2 },
      { label: 'Upcoming Bookings', val: myOrders.length + 3 },
      { label: 'Total Earnings', val: `₹${totalEarnings.toLocaleString()}` },
      { label: 'Security Deposits', val: '₹15,000' },
    ],
    Catering: [
      { label: 'New Enquiries', val: myOrders.length + 4 },
      { label: 'Pending Quotations', val: 3 },
      { label: 'Confirmed Events', val: 6 },
      { label: 'Upcoming Events', val: 2 },
      { label: 'Total Earnings', val: `₹${totalEarnings.toLocaleString()}` },
      { label: 'Active Packages', val: state.cateringProviders[0]?.packages.length || 3 },
    ],
  };

  const handleAddDish = (e) => {
    e.preventDefault();
    if (!newDishName.trim()) return;
    addMenuItem(state.restaurants[0].id, {
      id: `m-${Date.now()}`,
      name: newDishName,
      price: Number(newDishPrice) || 249,
      veg: true,
      desc: 'Added live from Sarvo Partner App.',
      addons: ['Extra Cheese (+₹30)'],
    });
    setNewDishName('');
    alert('Menu item added! It is now live on the Customer App & Admin Panel.');
  };

  const handleAddCar = (e) => {
    e.preventDefault();
    if (!newCarName.trim()) return;
    addCar({
      id: `car-${Date.now()}`,
      name: newCarName,
      type: 'SUV',
      seats: '5 Seats',
      transmission: 'Automatic',
      fuel: 'Petrol',
      ac: 'AC',
      rating: 4.8,
      reviews: 'New',
      daily: Number(newCarRate) || 1999,
      weekly: (Number(newCarRate) || 1999) * 6,
      monthly: (Number(newCarRate) || 1999) * 22,
      deposit: 3000,
      image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500&auto=format&fit=crop&q=80',
    });
    setNewCarName('');
    alert('Car listed! It is now live in Self-Drive Cars on the Customer App & Admin Panel.');
  };

  const handleWithdraw = (e) => {
    e.preventDefault();
    addWithdrawal({
      id: `WDR-${Math.floor(600 + Math.random() * 399)}`,
      partnerName: partnerInfo?.businessName || `${category} Partner`,
      category,
      amount: Number(withdrawAmt) || 5000,
      bank: 'HDFC •••• 4821',
      date: 'Just now',
      status: 'Pending',
    });
    alert('Withdrawal request submitted! Visible in Admin Panel → Withdrawal Requests.');
  };

  return (
    <div style={{ minHeight: '100dvh', background: '#F3F6FA', paddingBottom: 88 }}>
      {/* Top Partner Header */}
      <div className="top-header compact" style={{ paddingBottom: 32 }}>
        <div className="header-row">
          <div>
            <div style={{ fontSize: 18, fontWeight: 800 }}>{category} Dashboard</div>
            <div style={{ fontSize: 11.5, opacity: 0.9 }}>{partnerInfo?.email || 'partner@sarvo.in'}</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              onClick={() => setOnline(!online)}
              style={{
                border: 'none',
                borderRadius: 99,
                padding: '6px 12px',
                fontSize: 11.5,
                fontWeight: 800,
                cursor: 'pointer',
                background: online ? '#88EB00' : '#E2E8F0',
                color: '#0F172A',
              }}
            >
              {online ? '● Online' : '○ Offline'}
            </button>
            <button
              onClick={() => onSwitchMode('admin')}
              style={{
                border: '1px solid rgba(255,255,255,0.4)',
                background: 'rgba(255,255,255,0.16)',
                color: '#FFFFFF',
                borderRadius: 10,
                padding: '6px 9px',
                fontSize: 11,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Admin
            </button>
          </div>
        </div>
      </div>

      <div style={{ padding: '10px 16px' }}>
        {tab === 'home' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
              {(kpisByCat[category] || kpisByCat.Restaurant).map((kpi) => (
                <div
                  key={kpi.label}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: 18,
                    padding: '13px 14px',
                    boxShadow: '0 4px 14px rgba(15,23,42,0.05)',
                    border: '1px solid #F1F5F9',
                  }}
                >
                  <div style={{ fontSize: 11.5, color: '#64748B', fontWeight: 700 }}>{kpi.label}</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: '#0F172A', marginTop: 4 }}>{kpi.val}</div>
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 10 }}>Live Incoming Requests</h3>
            {myOrders.slice(0, 3).map((ord) => (
              <div
                key={ord.id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: 16,
                  padding: 12,
                  marginBottom: 10,
                  boxShadow: '0 4px 12px rgba(15,23,42,0.05)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: 14 }}>
                    {ord.id} • {ord.subtitle}
                  </strong>
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#16A34A' }}>₹{ord.amount}</span>
                </div>
                <div style={{ fontSize: 12, color: '#64748B', marginTop: 3 }}>Status: {ord.status}</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                  <button
                    className="pill-btn mint"
                    onClick={() => updateOrderStatus(ord.id, 'Accepted')}
                    style={{ fontSize: 11.5 }}
                  >
                    Accept
                  </button>
                  <button
                    className="pill-btn active"
                    onClick={() => updateOrderStatus(ord.id, 'Completed')}
                    style={{ fontSize: 11.5 }}
                  >
                    Mark Completed
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'work' && (
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 10 }}>
              {navItems[1].label} Management
            </h3>
            {myOrders.map((ord) => (
              <div
                key={ord.id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: 16,
                  padding: 12,
                  marginBottom: 10,
                  boxShadow: '0 4px 12px rgba(15,23,42,0.05)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong>{ord.id}</strong>
                  <span style={{ fontWeight: 800, color: '#16A34A' }}>{ord.status}</span>
                </div>
                <div style={{ fontSize: 13, marginTop: 4 }}>{ord.subtitle}</div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
                  {['Accepted', 'Preparing', 'Completed'].map((st) => (
                    <button
                      key={st}
                      className={`pill-btn ${ord.status === st ? 'active' : ''}`}
                      onClick={() => updateOrderStatus(ord.id, st)}
                      style={{ fontSize: 11 }}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'catalog' && (
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 10 }}>
              {navItems[2].label} (Live Sync with Customer &amp; Admin)
            </h3>

            {category === 'Restaurant' && (
              <form
                onSubmit={handleAddDish}
                style={{ background: '#FFFFFF', borderRadius: 16, padding: 14, marginBottom: 12 }}
              >
                <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 8 }}>Add New Menu Item</div>
                <input
                  value={newDishName}
                  onChange={(e) => setNewDishName(e.target.value)}
                  placeholder="Dish name (e.g. Hyderabadi Haleem)"
                  style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid #CBD5E1', marginBottom: 8 }}
                />
                <input
                  value={newDishPrice}
                  onChange={(e) => setNewDishPrice(e.target.value)}
                  placeholder="Price (₹)"
                  style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid #CBD5E1', marginBottom: 10 }}
                />
                <button type="submit" className="btn-green" style={{ width: '100%', padding: 10 }}>
                  + Add to Live Menu
                </button>
              </form>
            )}

            {category === 'Car Owner' && (
              <form
                onSubmit={handleAddCar}
                style={{ background: '#FFFFFF', borderRadius: 16, padding: 14, marginBottom: 12 }}
              >
                <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 8 }}>Add Self-Drive Car</div>
                <input
                  value={newCarName}
                  onChange={(e) => setNewCarName(e.target.value)}
                  placeholder="Car model (e.g. Mahindra XUV700)"
                  style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid #CBD5E1', marginBottom: 8 }}
                />
                <input
                  value={newCarRate}
                  onChange={(e) => setNewCarRate(e.target.value)}
                  placeholder="Daily price (₹)"
                  style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid #CBD5E1', marginBottom: 10 }}
                />
                <button type="submit" className="btn-green" style={{ width: '100%', padding: 10 }}>
                  + Publish Car Live
                </button>
              </form>
            )}

            <div style={{ background: '#FFFFFF', borderRadius: 16, padding: 14, fontSize: 13, color: '#475569' }}>
              Active catalog items are synced in real time across Customer App, Partner App, and Admin Panel.
            </div>
          </div>
        )}

        {tab === 'earnings' && (
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 10 }}>Earnings &amp; Withdrawals</h3>
            <div style={{ background: 'linear-gradient(120deg, #003594 0%, #16A34A 100%)', color: '#FFFFFF', borderRadius: 20, padding: 18, marginBottom: 14 }}>
              <div style={{ fontSize: 12, opacity: 0.9 }}>Available Wallet Balance</div>
              <div style={{ fontSize: 28, fontWeight: 900, marginTop: 4 }}>₹{totalEarnings.toLocaleString()}</div>
            </div>

            <form onSubmit={handleWithdraw} style={{ background: '#FFFFFF', borderRadius: 18, padding: 14, marginBottom: 14 }}>
              <div style={{ fontWeight: 800, marginBottom: 8 }}>Request Withdrawal</div>
              <input
                type="number"
                value={withdrawAmt}
                onChange={(e) => setWithdrawAmt(e.target.value)}
                style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid #CBD5E1', marginBottom: 10, fontWeight: 700 }}
              />
              <button type="submit" className="btn-green" style={{ width: '100%', padding: 11 }}>
                Submit Withdrawal Request
              </button>
            </form>

            {state.withdrawals.map((w) => (
              <div
                key={w.id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: 14,
                  padding: 12,
                  marginBottom: 8,
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <strong style={{ fontSize: 13.5 }}>{w.id} • ₹{w.amount.toLocaleString()}</strong>
                  <div style={{ fontSize: 11.5, color: '#64748B' }}>{w.date}</div>
                </div>
                <span style={{ fontWeight: 800, fontSize: 12, color: w.status === 'Paid' ? '#16A34A' : '#D97706' }}>
                  {w.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {tab === 'profile' && (
          <div style={{ background: '#FFFFFF', borderRadius: 20, padding: 18 }}>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8 }}>Partner Profile</h3>
            <p style={{ fontSize: 13, color: '#475569', marginBottom: 14 }}>
              Category: <strong>{category}</strong> • Email: <strong>{partnerInfo?.email || 'partner@sarvo.in'}</strong>
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button className="pill-btn" onClick={() => onSwitchMode('customer')}>
                Switch to Customer App
              </button>
              <button className="pill-btn" onClick={() => onSwitchMode('admin')}>
                Open Admin Control Panel
              </button>
              <button
                className="pill-btn"
                style={{ color: '#DC2626', borderColor: '#FCA5A5' }}
                onClick={onLogout}
              >
                Logout Partner Account
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Dynamic Bottom Navigation */}
      <nav className="bottom-nav-light" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item-light ${tab === item.id ? 'active' : ''}`}
            onClick={() => setTab(item.id)}
          >
            <i className={`fa-solid ${item.icon}`} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
