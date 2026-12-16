import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';

export default function AdminSections({ section }) {
  const {
    state,
    updateState,
    updateOrderStatus,
    updatePartnerStatus,
    addRestaurant,
    addCar,
    addOffer,
    toggleOfferActive,
    pushNotification,
    updateWithdrawalStatus,
  } = usePlatform();

  const [resName, setResName] = useState('');
  const [resCuisine, setResCuisine] = useState('Biryani • North Indian');
  const [carName, setCarName] = useState('');
  const [carPrice, setCarPrice] = useState('2199');
  const [offerTitle, setOfferTitle] = useState('');
  const [offerCode, setOfferCode] = useState('');
  const [notifTitle, setNotifTitle] = useState('');
  const [notifMsg, setNotifMsg] = useState('');
  const [bookingFilter, setBookingFilter] = useState('All');

  if (section === 'customers') {
    return (
      <div className="admin-card">
        <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 12 }}>Customer Management</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '2px solid #E2E8F0', color: '#64748B' }}>
                <th style={{ padding: 10 }}>ID</th>
                <th style={{ padding: 10 }}>Name</th>
                <th style={{ padding: 10 }}>Phone</th>
                <th style={{ padding: 10 }}>Orders</th>
                <th style={{ padding: 10 }}>Wallet</th>
                <th style={{ padding: 10 }}>Status</th>
                <th style={{ padding: 10 }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {state.customers.map((c) => (
                <tr key={c.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: 10, fontWeight: 700 }}>{c.id}</td>
                  <td style={{ padding: 10, fontWeight: 800 }}>{c.name}</td>
                  <td style={{ padding: 10 }}>{c.phone}</td>
                  <td style={{ padding: 10 }}>{c.orders}</td>
                  <td style={{ padding: 10 }}>₹{c.wallet}</td>
                  <td style={{ padding: 10 }}>
                    <span style={{ padding: '3px 9px', borderRadius: 99, fontSize: 11, fontWeight: 800, background: c.status === 'Active' ? '#DCFCE7' : '#FEE2E2', color: c.status === 'Active' ? '#15803D' : '#DC2626' }}>
                      {c.status}
                    </span>
                  </td>
                  <td style={{ padding: 10 }}>
                    <button
                      className="pill-btn"
                      style={{ fontSize: 11 }}
                      onClick={() =>
                        updateState((prev) => ({
                          ...prev,
                          customers: prev.customers.map((cu) =>
                            cu.id === c.id ? { ...cu, status: cu.status === 'Active' ? 'Blocked' : 'Active' } : cu
                          ),
                        }))
                      }
                    >
                      {c.status === 'Active' ? 'Block' : 'Unblock'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (section === 'partners' || section === 'kyc') {
    const list = section === 'kyc' ? state.partners : state.partners;
    return (
      <div className="admin-card">
        <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 12 }}>
          {section === 'kyc' ? 'KYC & Partner Approvals' : 'Partner Management'}
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {list.map((p) => (
            <div
              key={p.id}
              style={{
                border: '1px solid #E2E8F0',
                borderRadius: 14,
                padding: 12,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10,
              }}
            >
              <div>
                <div style={{ fontWeight: 800, fontSize: 14.5 }}>
                  {p.businessName} <span style={{ color: '#0284C7', fontSize: 12 }}>({p.category})</span>
                </div>
                <div style={{ fontSize: 12, color: '#64748B' }}>
                  {p.name} • {p.email} • {p.phone}
                </div>
                <div style={{ fontSize: 11.5, color: '#0F172A', marginTop: 3 }}>{p.docs}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: 99,
                    fontSize: 11,
                    fontWeight: 800,
                    background: p.status === 'Approved' ? '#DCFCE7' : p.status === 'Rejected' ? '#FEE2E2' : '#FEF3C7',
                    color: p.status === 'Approved' ? '#15803D' : p.status === 'Rejected' ? '#DC2626' : '#B45309',
                  }}
                >
                  {p.status}
                </span>
                <button className="pill-btn mint" onClick={() => updatePartnerStatus(p.id, 'Approved')}>
                  Approve
                </button>
                <button className="pill-btn" onClick={() => updatePartnerStatus(p.id, 'Rejected')}>
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'food') {
    return (
      <div className="admin-card">
        <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 12 }}>
          Food Delivery Management (Syncs Live with Customer App)
        </h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!resName.trim()) return;
            addRestaurant({
              id: `res-${Date.now()}`,
              name: resName,
              cuisines: resCuisine,
              category: 'Biryani',
              rating: 4.8,
              reviews: 'New',
              time: '25-30 min',
              distance: '1.8 km',
              badge: '25% OFF',
              badgeType: 'green',
              isVegOnly: false,
              fastDelivery: true,
              bannerColor: '#16A34A',
              image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&auto=format&fit=crop&q=80',
              menu: [
                {
                  id: `m-${Date.now()}`,
                  name: 'Chef Special Combo',
                  price: 279,
                  veg: false,
                  desc: 'Added directly from Sarvo Admin Panel.',
                  addons: ['Extra Dip (+₹25)'],
                },
              ],
            });
            setResName('');
          }}
          style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}
        >
          <input
            value={resName}
            onChange={(e) => setResName(e.target.value)}
            placeholder="New Restaurant Name"
            style={{ flex: 1, minWidth: 180, padding: 10, borderRadius: 10, border: '1px solid #CBD5E1' }}
          />
          <input
            value={resCuisine}
            onChange={(e) => setResCuisine(e.target.value)}
            placeholder="Cuisines"
            style={{ flex: 1, minWidth: 180, padding: 10, borderRadius: 10, border: '1px solid #CBD5E1' }}
          />
          <button type="submit" className="btn-green" style={{ padding: '10px 18px', fontSize: 13 }}>
            + Add Restaurant Live
          </button>
        </form>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 10 }}>
          {state.restaurants.map((r) => (
            <div key={r.id} style={{ border: '1px solid #E2E8F0', borderRadius: 14, padding: 12 }}>
              <strong style={{ fontSize: 14.5 }}>{r.name}</strong>
              <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>{r.cuisines}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#16A34A', marginTop: 6 }}>
                {r.menu.length} Menu Items • {r.badge}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'selfdrive') {
    return (
      <div className="admin-card">
        <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 12 }}>
          Self-Drive Car Management (Syncs Live with Customer App)
        </h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!carName.trim()) return;
            addCar({
              id: `car-${Date.now()}`,
              name: carName,
              type: 'SUV',
              seats: '5 Seats',
              transmission: 'Automatic',
              fuel: 'Diesel',
              ac: 'AC',
              rating: 4.8,
              reviews: 'New',
              daily: Number(carPrice) || 2199,
              weekly: (Number(carPrice) || 2199) * 6,
              monthly: (Number(carPrice) || 2199) * 22,
              deposit: 3000,
              image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500&auto=format&fit=crop&q=80',
            });
            setCarName('');
          }}
          style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}
        >
          <input
            value={carName}
            onChange={(e) => setCarName(e.target.value)}
            placeholder="Car Model (e.g. Tata Harrier)"
            style={{ flex: 1, minWidth: 180, padding: 10, borderRadius: 10, border: '1px solid #CBD5E1' }}
          />
          <input
            value={carPrice}
            onChange={(e) => setCarPrice(e.target.value)}
            placeholder="Daily Rate (₹)"
            style={{ width: 140, padding: 10, borderRadius: 10, border: '1px solid #CBD5E1' }}
          />
          <button type="submit" className="btn-green" style={{ padding: '10px 18px', fontSize: 13 }}>
            + Add Car Live
          </button>
        </form>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10 }}>
          {state.cars.map((c) => (
            <div key={c.id} style={{ border: '1px solid #E2E8F0', borderRadius: 14, padding: 12 }}>
              <strong>{c.name}</strong>
              <div style={{ fontSize: 12, color: '#64748B' }}>{c.type} • {c.transmission}</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#16A34A', marginTop: 4 }}>₹{c.daily}/day</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'offers') {
    return (
      <div className="admin-card">
        <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 12 }}>
          Offers &amp; Coupons (Syncs Live with Customer App)
        </h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!offerTitle.trim() || !offerCode.trim()) return;
            addOffer({
              id: `off-${Date.now()}`,
              category: 'Food',
              title: offerTitle,
              subtitle: 'Admin Promotional Offer',
              code: offerCode.toUpperCase(),
              discountFlat: 100,
              active: true,
              bg: 'linear-gradient(135deg, #DCFCE7 0%, #F0FDF4 100%)',
            });
            setOfferTitle('');
            setOfferCode('');
          }}
          style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}
        >
          <input
            value={offerTitle}
            onChange={(e) => setOfferTitle(e.target.value)}
            placeholder="Offer Title (e.g. Flat ₹150 OFF)"
            style={{ flex: 1, minWidth: 180, padding: 10, borderRadius: 10, border: '1px solid #CBD5E1' }}
          />
          <input
            value={offerCode}
            onChange={(e) => setOfferCode(e.target.value)}
            placeholder="Coupon Code (e.g. SARVO150)"
            style={{ width: 170, padding: 10, borderRadius: 10, border: '1px solid #CBD5E1' }}
          />
          <button type="submit" className="btn-green" style={{ padding: '10px 18px', fontSize: 13 }}>
            + Publish Offer
          </button>
        </form>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10 }}>
          {state.offers.map((o) => (
            <div key={o.id} style={{ border: '1px solid #E2E8F0', borderRadius: 14, padding: 12 }}>
              <div style={{ fontWeight: 800 }}>{o.title}</div>
              <div style={{ fontSize: 12, color: '#64748B' }}>{o.code} • {o.category}</div>
              <button
                className={`pill-btn ${o.active !== false ? 'mint' : ''}`}
                style={{ marginTop: 8, fontSize: 11 }}
                onClick={() => toggleOfferActive(o.id)}
              >
                {o.active !== false ? 'Active (Click to Pause)' : 'Paused (Click to Activate)'}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'notifications') {
    return (
      <div className="admin-card">
        <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 12 }}>
          Push Notifications (Delivers Live to Customer Bell)
        </h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!notifTitle.trim()) return;
            pushNotification({
              id: `NTF-${Date.now()}`,
              target: 'Customers & Partners',
              title: notifTitle,
              message: notifMsg || 'New update from Sarvo.',
              date: 'Just now',
            });
            setNotifTitle('');
            setNotifMsg('');
            alert('Push notification sent!');
          }}
          style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 460, marginBottom: 16 }}
        >
          <input
            value={notifTitle}
            onChange={(e) => setNotifTitle(e.target.value)}
            placeholder="Notification Title"
            style={{ padding: 10, borderRadius: 10, border: '1px solid #CBD5E1' }}
          />
          <input
            value={notifMsg}
            onChange={(e) => setNotifMsg(e.target.value)}
            placeholder="Message body"
            style={{ padding: 10, borderRadius: 10, border: '1px solid #CBD5E1' }}
          />
          <button type="submit" className="btn-green" style={{ padding: 10 }}>
            Send Push Notification
          </button>
        </form>
        {state.notifications.map((n) => (
          <div key={n.id} style={{ borderBottom: '1px solid #F1F5F9', padding: '8px 0' }}>
            <strong>{n.title}</strong> — <span style={{ color: '#475569', fontSize: 13 }}>{n.message}</span>
          </div>
        ))}
      </div>
    );
  }

  if (section === 'withdrawals') {
    return (
      <div className="admin-card">
        <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 12 }}>Partner Withdrawal Requests</h2>
        {state.withdrawals.map((w) => (
          <div
            key={w.id}
            style={{
              border: '1px solid #E2E8F0',
              borderRadius: 14,
              padding: 12,
              marginBottom: 10,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <div>
              <strong>{w.partnerName}</strong> ({w.category}) — <strong>₹{w.amount.toLocaleString()}</strong>
              <div style={{ fontSize: 12, color: '#64748B' }}>{w.bank} • {w.date}</div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span style={{ fontWeight: 800, fontSize: 12, color: w.status === 'Paid' ? '#16A34A' : '#D97706' }}>
                {w.status}
              </span>
              {w.status !== 'Paid' && (
                <button className="pill-btn mint" onClick={() => updateWithdrawalStatus(w.id, 'Paid')}>
                  Mark Paid
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (section === 'commissions') {
    return (
      <div className="admin-card">
        <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 12 }}>Commission Settings (%)</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 10 }}>
          {Object.entries(state.commissions).map(([key, val]) => (
            <div key={key} style={{ border: '1px solid #E2E8F0', borderRadius: 14, padding: 12 }}>
              <div style={{ fontWeight: 800, textTransform: 'capitalize', marginBottom: 6 }}>{key}</div>
              <input
                type="number"
                value={val}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    commissions: { ...prev.commissions, [key]: Number(e.target.value) || 0 },
                  }))
                }
                style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #CBD5E1', fontWeight: 700 }}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'bookings' || section === 'rides' || section === 'services' || section === 'catering') {
    const filtered =
      bookingFilter === 'All' ? state.orders : state.orders.filter((o) => o.type === bookingFilter);
    return (
      <div className="admin-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <h2 style={{ fontSize: 19, fontWeight: 800 }}>Booking &amp; Service Operations</h2>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['All', 'Food', 'Rides', 'Home Services', 'Self Cars', 'Catering', 'Parcel'].map((f) => (
              <button
                key={f}
                className={`pill-btn ${bookingFilter === f ? 'active' : ''}`}
                onClick={() => setBookingFilter(f)}
                style={{ fontSize: 11.5 }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        {filtered.map((o) => (
          <div
            key={o.id}
            style={{
              border: '1px solid #E2E8F0',
              borderRadius: 14,
              padding: 12,
              marginBottom: 8,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <div>
              <strong>{o.id} • {o.type}</strong> — {o.subtitle}
              <div style={{ fontSize: 12, color: '#64748B' }}>{o.date} • ₹{o.amount.toLocaleString()}</div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {['Pending', 'In Progress', 'Completed'].map((st) => (
                <button
                  key={st}
                  className={`pill-btn ${o.status === st ? 'mint' : ''}`}
                  style={{ fontSize: 11 }}
                  onClick={() => updateOrderStatus(o.id, st)}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="admin-card">
      <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 8, textTransform: 'capitalize' }}>
        {section} Management
      </h2>
      <p style={{ fontSize: 13.5, color: '#475569', lineHeight: 1.6 }}>
        All {section} records, analytics, and platform controls are active and synced with the Sarvo Customer App &amp; Partner App.
      </p>
      <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
        <button className="btn-green" style={{ padding: '10px 18px', fontSize: 13 }} onClick={() => window.print()}>
          Export PDF Report
        </button>
      </div>
    </div>
  );
}
