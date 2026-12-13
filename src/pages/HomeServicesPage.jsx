import React, { useState } from 'react';
import { HOME_SERVICES_LIST } from '../data/mockData';

export default function HomeServicesPage({ onPlaceOrder }) {
  const [selectedCat, setSelectedCat] = useState('All');
  const [bookingService, setBookingService] = useState(null);
  const [date, setDate] = useState('2026-01-15');
  const [slot, setSlot] = useState('10:00 AM - 12:00 PM');
  const [activeJob, setActiveJob] = useState(null);

  const cats = ['All', 'AC Repair', 'Plumber', 'Electrician', 'Cleaning'];
  const items =
    selectedCat === 'All'
      ? HOME_SERVICES_LIST
      : HOME_SERVICES_LIST.filter((s) => s.category === selectedCat);

  const confirmBooking = () => {
    const order = {
      id: `#HS${Math.floor(10000 + Math.random() * 89999)}`,
      type: 'Home Services',
      title: 'Home Service',
      subtitle: `${bookingService.title} (${slot})`,
      amount: bookingService.price,
      date: `${date} • ${slot}`,
      status: 'Technician Assigned',
      provider: bookingService.provider,
      phone: bookingService.phone,
      actionLabel: 'Book Again',
      thumb: 'https://images.unsplash.com/photo-1581578731548-c64645cc6952?w=200&auto=format&fit=crop&q=80',
    };
    onPlaceOrder(order);
    setActiveJob(order);
    setBookingService(null);
  };

  return (
    <div className="animate-fade-up" style={{ padding: '0 16px' }}>
      {/* Hero Banner */}
      <div
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(0, 53, 148, 0.86) 0%, rgba(0, 82, 165, 0.4) 48%, rgba(0, 0, 0, 0) 75%), url('./images/hero-services.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'right center',
          borderRadius: 22,
          padding: '18px 16px',
          minHeight: 128,
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          marginBottom: 14,
          boxShadow: '0 10px 24px rgba(0, 78, 196, 0.2)',
        }}
      >
        <div style={{ maxWidth: '54%' }}>
          <h2 style={{ fontSize: 21, fontWeight: 800, marginBottom: 4, textShadow: '0 2px 6px rgba(0,0,0,0.35)' }}>
            Home Services
          </h2>
          <p style={{ fontSize: 12, opacity: 0.96, lineHeight: 1.35, textShadow: '0 1px 4px rgba(0,0,0,0.35)' }}>
            Verified plumbers, electricians, AC repair & cleaning at your doorstep
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 14 }}>
        {cats.map((c) => (
          <button
            key={c}
            className={`pill-btn ${selectedCat === c ? 'active' : ''}`}
            onClick={() => setSelectedCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Active Assigned Professional Card */}
      {activeJob && (
        <div
          style={{
            background: '#F0FDF4',
            border: '2px solid #22A722',
            borderRadius: 18,
            padding: 14,
            marginBottom: 14,
          }}
        >
          <div style={{ fontWeight: 800, color: '#15803D', fontSize: 13 }}>
            <i className="fa-solid fa-user-check" /> {activeJob.status} ({activeJob.id})
          </div>
          <div style={{ fontWeight: 800, fontSize: 15, marginTop: 4 }}>{activeJob.subtitle}</div>
          <div style={{ fontSize: 12.5, color: '#4B5563', marginTop: 2 }}>{activeJob.provider}</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <button
              className="pill-btn mint"
              onClick={() => alert(`Calling technician at ${activeJob.phone}`)}
            >
              <i className="fa-solid fa-phone" /> Call Professional
            </button>
            <button
              className="pill-btn"
              onClick={() => alert(`Invoice downloaded for ${activeJob.id} • ₹${activeJob.amount}`)}
            >
              <i className="fa-solid fa-file-invoice" /> Invoice
            </button>
          </div>
        </div>
      )}

      {/* Services List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {items.map((srv) => (
          <div
            key={srv.id}
            style={{
              background: '#FFFFFF',
              borderRadius: 18,
              padding: 14,
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.05)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div style={{ flex: 1 }}>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: srv.color,
                  background: '#F1F5F9',
                  padding: '3px 8px',
                  borderRadius: 99,
                }}
              >
                {srv.category}
              </span>
              <h3 style={{ fontSize: 15.5, fontWeight: 800, marginTop: 6 }}>{srv.title}</h3>
              <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>
                {srv.provider} • {srv.duration}
              </div>
              <div style={{ fontSize: 11.5, color: '#16A34A', fontWeight: 700, marginTop: 3 }}>
                <i className="fa-solid fa-shield-check" /> {srv.warranty}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#0F172A' }}>₹{srv.price}</div>
              <button
                className="btn-green"
                style={{ padding: '8px 14px', fontSize: 12.5, marginTop: 6 }}
                onClick={() => setBookingService(srv)}
              >
                Book Slot
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Slot Booking Modal */}
      {bookingService && (
        <div className="modal-backdrop" onClick={() => setBookingService(null)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 4 }}>{bookingService.title}</h2>
            <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 14 }}>
              {bookingService.provider} • ₹{bookingService.price}
            </p>

            <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 6 }}>
              Select Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 12,
                border: '1px solid #D1D5DB',
                marginBottom: 14,
                fontWeight: 700,
              }}
            />

            <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 6 }}>
              Select Time Slot
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 18 }}>
              {['10:00 AM - 12:00 PM', '12:00 PM - 2:00 PM', '3:00 PM - 5:00 PM', '5:00 PM - 7:00 PM'].map(
                (s) => (
                  <button
                    key={s}
                    className={`pill-btn ${slot === s ? 'active' : ''}`}
                    onClick={() => setSlot(s)}
                    style={{ justifyContent: 'center', fontSize: 11.5 }}
                  >
                    {s}
                  </button>
                )
              )}
            </div>

            <button className="btn-green" style={{ width: '100%' }} onClick={confirmBooking}>
              Confirm Booking • ₹{bookingService.price} <i className="fa-solid fa-arrow-right" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
