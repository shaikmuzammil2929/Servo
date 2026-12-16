import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';

export default function AdminDashboard({ onNavigate }) {
  const { state } = usePlatform();
  const [dateRange, setDateRange] = useState('Today');
  const [chartTab, setChartTab] = useState('All Services');

  const liveOrdersTotal = state.orders.reduce((s, o) => s + (o.amount || 0), 0);
  const totalRevenue = 451000 + liveOrdersTotal;
  const totalBookings = 2480 + state.orders.length;
  const totalCustomers = 1889 + state.customers.length;
  const totalPartners = 351 + state.partners.length;
  const commissionEarned = Math.round(totalRevenue * 0.15);

  const kpis = [
    {
      label: 'Total Revenue',
      val: `₹${totalRevenue.toLocaleString('en-IN')}`,
      delta: '↑ +12.5% vs yesterday',
      icon: 'fa-indian-rupee-sign',
      bg: 'linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%)',
      iconBg: '#16A34A',
      stroke: '#16A34A',
    },
    {
      label: 'Total Bookings',
      val: totalBookings.toLocaleString('en-IN'),
      delta: '↑ +8.4%',
      icon: 'fa-calendar-check',
      bg: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
      iconBg: '#0284C7',
      stroke: '#0284C7',
    },
    {
      label: 'Total Customers',
      val: totalCustomers.toLocaleString('en-IN'),
      delta: '↑ +10.2%',
      icon: 'fa-users',
      bg: 'linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 100%)',
      iconBg: '#7C3AED',
      stroke: '#7C3AED',
    },
    {
      label: 'Total Partners',
      val: totalPartners.toLocaleString('en-IN'),
      delta: '↑ +6.8%',
      icon: 'fa-handshake',
      bg: 'linear-gradient(135deg, #ECFCCB 0%, #D9F99D 100%)',
      iconBg: '#65A30D',
      stroke: '#65A30D',
    },
    {
      label: 'Commission Earned',
      val: `₹${commissionEarned.toLocaleString('en-IN')}`,
      delta: '↑ +11.9%',
      icon: 'fa-coins',
      bg: 'linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)',
      iconBg: '#0EA5E9',
      stroke: '#0EA5E9',
    },
  ];

  const servicesStrip = [
    { id: 'food', label: 'Food Delivery', count: `${836 + state.restaurants.length} Orders`, icon: 'fa-utensils', bg: '#22C55E' },
    { id: 'rides', label: 'Ride Booking', count: '718 Rides', icon: 'fa-motorcycle', bg: '#0284C7' },
    { id: 'services', label: 'Home Services', count: `${322 + state.homeServices.length} Bookings`, icon: 'fa-wrench', bg: '#84CC16' },
    { id: 'selfdrive', label: 'Self-Drive Cars', count: `${99 + state.cars.length} Rentals`, icon: 'fa-car', bg: '#0EA5E9' },
    { id: 'catering', label: 'Catering', count: `${54 + state.cateringProviders.length} Events`, icon: 'fa-bell-concierge', bg: '#16A34A' },
  ];

  return (
    <div>
      {/* Title + Date Filter Pills */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800 }}>Dashboard</h1>
          <p style={{ fontSize: 12.5, color: '#64748B' }}>Overview of all services, bookings and revenue</p>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {['Today', 'Weekly', 'Monthly', 'Yearly'].map((r) => (
            <button
              key={r}
              onClick={() => setDateRange(r)}
              className={`pill-btn ${dateRange === r ? 'active' : ''}`}
              style={{
                background: dateRange === r ? '#16A34A' : '#FFFFFF',
                borderColor: dateRange === r ? '#16A34A' : '#CBD5E1',
                fontSize: 12,
                padding: '6px 13px',
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="admin-kpi-grid">
        {kpis.map((k) => (
          <div
            key={k.label}
            style={{
              background: k.bg,
              borderRadius: 18,
              padding: '14px 14px 12px',
              border: '1px solid rgba(255,255,255,0.85)',
              boxShadow: '0 4px 14px rgba(15,23,42,0.05)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  background: k.iconBg,
                  color: '#FFFFFF',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 16,
                  flexShrink: 0,
                }}
              >
                <i className={`fa-solid ${k.icon}`} />
              </div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 900, color: '#0F172A' }}>{k.val}</div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#475569' }}>{k.label}</div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#15803D' }}>{k.delta}</span>
              <svg width="54" height="18" viewBox="0 0 54 18" fill="none">
                <path d="M2 15 L12 9 L22 12 L34 4 L44 8 L52 2" stroke={k.stroke} strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* 5 Service Quick-Access Cards */}
      <div className="admin-service-strip">
        {servicesStrip.map((s) => (
          <button
            key={s.id}
            onClick={() => onNavigate(s.id)}
            style={{
              background: '#FFFFFF',
              borderRadius: 16,
              padding: '11px 12px',
              border: '1px solid #E2E8F0',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              cursor: 'pointer',
              textAlign: 'left',
              boxShadow: '0 3px 10px rgba(15,23,42,0.04)',
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: s.bg,
                color: '#FFFFFF',
                display: 'grid',
                placeItems: 'center',
                fontSize: 15,
              }}
            >
              <i className={`fa-solid ${s.icon}`} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#0F172A' }}>{s.label}</div>
              <div style={{ fontSize: 11.5, color: '#64748B', fontWeight: 700 }}>{s.count}</div>
            </div>
            <i className="fa-solid fa-chevron-right" style={{ color: '#94A3B8', fontSize: 12 }} />
          </button>
        ))}
      </div>

      {/* Middle Analytics Grid */}
      <div className="admin-mid-grid">
        {/* Bookings Overview Area Chart */}
        <div className="admin-card">
          <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>Bookings Overview</div>
          <div className="no-scrollbar" style={{ display: 'flex', gap: 6, overflowX: 'auto', marginBottom: 12 }}>
            {['All Services', 'Food', 'Rides', 'Services', 'Cars', 'Catering'].map((t) => (
              <button
                key={t}
                onClick={() => setChartTab(t)}
                style={{
                  border: '1px solid #E2E8F0',
                  borderRadius: 8,
                  padding: '5px 10px',
                  fontSize: 11,
                  fontWeight: 800,
                  cursor: 'pointer',
                  background: chartTab === t ? '#16A34A' : '#F8FAFC',
                  color: chartTab === t ? '#FFFFFF' : '#475569',
                }}
              >
                {t}
              </button>
            ))}
          </div>
          <svg viewBox="0 0 360 150" style={{ width: '100%', height: 'auto', display: 'block' }}>
            <defs>
              <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22C55E" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#22C55E" stopOpacity="0.03" />
              </linearGradient>
            </defs>
            <path d="M20,120 L345,120 M20,90 L345,90 M20,60 L345,60 M20,30 L345,30" stroke="#F1F5F9" strokeWidth="1" />
            <path
              d="M25,95 C65,78 90,72 125,84 C165,98 185,48 220,62 C255,76 280,52 340,28 L340,120 L25,120 Z"
              fill="url(#areaFill)"
            />
            <path
              d="M25,95 C65,78 90,72 125,84 C165,98 185,48 220,62 C255,76 280,52 340,28"
              fill="none"
              stroke="#0284C7"
              strokeWidth="3"
            />
            {[
              [25, 95],
              [78, 76],
              [125, 84],
              [195, 55],
              [245, 70],
              [295, 45],
              [340, 28],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
            ))}
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
              <text key={day} x={22 + idx * 51} y="140" fontSize="10" fill="#64748B" fontWeight="700">
                {day}
              </text>
            ))}
          </svg>
        </div>

        {/* Booking Status Donut Chart */}
        <div className="admin-card">
          <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>Booking Status</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <svg width="128" height="128" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="44" fill="none" stroke="#E2E8F0" strokeWidth="18" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#16A34A" strokeWidth="18" strokeDasharray="205 276" strokeDashoffset="0" transform="rotate(-90 60 60)" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#0EA5E9" strokeWidth="18" strokeDasharray="26 276" strokeDashoffset="-205" transform="rotate(-90 60 60)" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#FACC15" strokeWidth="18" strokeDasharray="16 276" strokeDashoffset="-231" transform="rotate(-90 60 60)" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#F97316" strokeWidth="18" strokeDasharray="14 276" strokeDashoffset="-247" transform="rotate(-90 60 60)" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#EF4444" strokeWidth="18" strokeDasharray="15 276" strokeDashoffset="-261" transform="rotate(-90 60 60)" />
              <text x="60" y="58" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0F172A">
                {totalBookings.toLocaleString()}
              </text>
              <text x="60" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B">
                Total
              </text>
            </svg>
            <div style={{ flex: 1, fontSize: 12, lineHeight: 1.9 }}>
              <div><span style={{ color: '#16A34A' }}>●</span> Completed <strong>74.1%</strong></div>
              <div><span style={{ color: '#0EA5E9' }}>●</span> In Progress <strong>8.7%</strong></div>
              <div><span style={{ color: '#EAB308' }}>●</span> Scheduled <strong>5.6%</strong></div>
              <div><span style={{ color: '#F97316' }}>●</span> Pending <strong>4.9%</strong></div>
              <div><span style={{ color: '#EF4444' }}>●</span> Cancelled <strong>6.7%</strong></div>
            </div>
          </div>
        </div>

        {/* Live Recent Bookings */}
        <div className="admin-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontSize: 15, fontWeight: 800 }}>Recent Bookings</span>
            <button
              onClick={() => onNavigate('bookings')}
              style={{ border: 'none', background: 'none', color: '#0284C7', fontWeight: 800, fontSize: 12, cursor: 'pointer' }}
            >
              View All
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {state.orders.slice(0, 4).map((o) => (
              <div key={o.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #F1F5F9', paddingBottom: 7 }}>
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 800 }}>{o.id} • {o.type}</div>
                  <div style={{ fontSize: 11, color: '#64748B' }}>{o.subtitle}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12.5, fontWeight: 800 }}>₹{o.amount.toLocaleString()}</div>
                  <span style={{ fontSize: 10, fontWeight: 800, color: '#15803D', background: '#DCFCE7', padding: '2px 7px', borderRadius: 99 }}>
                    {o.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="admin-bot-grid">
        {/* Revenue by Service */}
        <div className="admin-card">
          <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>Revenue by Service</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <svg width="120" height="120" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="42" fill="none" stroke="#22C55E" strokeWidth="18" strokeDasharray="86 264" transform="rotate(-90 60 60)" />
              <circle cx="60" cy="60" r="42" fill="none" stroke="#0284C7" strokeWidth="18" strokeDasharray="69 264" strokeDashoffset="-86" transform="rotate(-90 60 60)" />
              <circle cx="60" cy="60" r="42" fill="none" stroke="#A3E635" strokeWidth="18" strokeDasharray="38 264" strokeDashoffset="-155" transform="rotate(-90 60 60)" />
              <circle cx="60" cy="60" r="42" fill="none" stroke="#38BDF8" strokeWidth="18" strokeDasharray="48 264" strokeDashoffset="-193" transform="rotate(-90 60 60)" />
              <circle cx="60" cy="60" r="42" fill="none" stroke="#8B5CF6" strokeWidth="18" strokeDasharray="23 264" strokeDashoffset="-241" transform="rotate(-90 60 60)" />
              <text x="60" y="58" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0F172A">
                ₹{Math.round(totalRevenue / 1000)}K
              </text>
              <text x="60" y="71" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748B">
                Total
              </text>
            </svg>
            <div style={{ flex: 1, fontSize: 12, lineHeight: 1.9 }}>
              <div><span style={{ color: '#22C55E' }}>●</span> Food Delivery <strong>32.4%</strong></div>
              <div><span style={{ color: '#0284C7' }}>●</span> Ride Booking <strong>26.1%</strong></div>
              <div><span style={{ color: '#84CC16' }}>●</span> Home Services <strong>14.2%</strong></div>
              <div><span style={{ color: '#38BDF8' }}>●</span> Self-Drive Cars <strong>18.6%</strong></div>
              <div><span style={{ color: '#8B5CF6' }}>●</span> Catering <strong>8.7%</strong></div>
            </div>
          </div>
        </div>

        {/* Top Performing Services */}
        <div className="admin-card">
          <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>Top Performing Services</div>
          {[
            { name: 'Food Delivery', amt: '₹1,56,340', pct: '32.4%', color: '#22C55E', w: '82%' },
            { name: 'Ride Booking', amt: '₹1,26,020', pct: '26.1%', color: '#0284C7', w: '68%' },
            { name: 'Self-Drive Cars', amt: '₹89,780', pct: '18.6%', color: '#38BDF8', w: '54%' },
            { name: 'Home Services', amt: '₹68,540', pct: '14.2%', color: '#84CC16', w: '42%' },
            { name: 'Catering', amt: '₹41,880', pct: '8.7%', color: '#8B5CF6', w: '28%' },
          ].map((row) => (
            <div key={row.name} style={{ marginBottom: 9 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 3 }}>
                <span>{row.name}</span>
                <span>{row.amt} ({row.pct})</span>
              </div>
              <div style={{ height: 6, background: '#F1F5F9', borderRadius: 99, overflow: 'hidden' }}>
                <div style={{ width: row.w, height: '100%', background: row.color, borderRadius: 99 }} />
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="admin-card">
          <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>Quick Actions</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {[
              { label: 'Add Restaurant', icon: 'fa-store', color: '#16A34A', page: 'food' },
              { label: 'Add Partner', icon: 'fa-user-plus', color: '#0284C7', page: 'partners' },
              { label: 'Create Offer', icon: 'fa-tag', color: '#8B5CF6', page: 'offers' },
              { label: 'Send Notification', icon: 'fa-bell', color: '#F59E0B', page: 'notifications' },
              { label: 'View Reports', icon: 'fa-chart-column', color: '#0EA5E9', page: 'revenue' },
              { label: 'Manage Banners', icon: 'fa-image', color: '#22C55E', page: 'banners' },
            ].map((qa) => (
              <button
                key={qa.label}
                onClick={() => onNavigate(qa.page)}
                style={{
                  background: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  borderRadius: 14,
                  padding: '12px 6px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                  cursor: 'pointer',
                }}
              >
                <i className={`fa-solid ${qa.icon}`} style={{ fontSize: 18, color: qa.color }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: '#0F172A', textAlign: 'center' }}>{qa.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
