import React, { useState } from 'react';
import { RIDE_VEHICLES } from '../data/mockData';

export default function RidesPage({ onPlaceOrder }) {
  const [mode, setMode] = useState('rides'); // 'rides' | 'parcel'
  const [vehicle, setVehicle] = useState('bike');
  const [pickup, setPickup] = useState('Banjara Hills, Hyderabad');
  const [drop, setDrop] = useState('Hitech City, Hyderabad');
  const [parcelType, setParcelType] = useState('Local');
  const [parcelDelivery, setParcelDelivery] = useState('Kondapur, Hyderabad');
  const [activeBooking, setActiveBooking] = useState(null);

  const selectedVeh = RIDE_VEHICLES.find((v) => v.id === vehicle);
  const estimatedFare = selectedVeh.baseFare + selectedVeh.perKm * 6;

  const handleBookRide = () => {
    const otp = Math.floor(1000 + Math.random() * 8999);
    const order = {
      id: `#RD${Math.floor(10000 + Math.random() * 89999)}`,
      type: 'Rides',
      title: `${selectedVeh.name} Ride`,
      subtitle: `${pickup.split(',')[0]} → ${drop.split(',')[0]}`,
      amount: estimatedFare,
      date: 'Just now',
      status: 'Driver Assigned',
      otp,
      driver: 'Vikram Singh • TS09 EF 4521',
      actionLabel: 'Book Again',
      thumb: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=200&auto=format&fit=crop&q=80',
    };
    onPlaceOrder(order);
    setActiveBooking(order);
  };

  const handleBookParcel = () => {
    const order = {
      id: `#PC${Math.floor(10000 + Math.random() * 89999)}`,
      type: 'Parcel',
      title: 'Parcel',
      subtitle: `${pickup.split(',')[0]} → ${parcelDelivery.split(',')[0]}`,
      amount: parcelType === 'Local' ? 89 : parcelType === 'Same Day' ? 149 : 249,
      date: 'Just now',
      status: 'In Transit',
      otp: Math.floor(1000 + Math.random() * 8999),
      driver: 'Arjun Delivery Partner',
      actionLabel: 'Track Parcel',
      thumb: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=200&auto=format&fit=crop&q=80',
    };
    onPlaceOrder(order);
    setActiveBooking(order);
  };

  return (
    <div className="animate-fade-up" style={{ padding: '0 16px' }}>
      {/* Hero Banner */}
      <div
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(0, 53, 148, 0.88) 0%, rgba(2, 132, 199, 0.42) 48%, rgba(0, 0, 0, 0) 75%), url('./images/hero-rides.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'right center',
          borderRadius: 22,
          padding: '18px 16px',
          minHeight: 124,
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          marginBottom: 12,
          boxShadow: '0 10px 24px rgba(0, 78, 196, 0.2)',
        }}
      >
        <div style={{ maxWidth: '52%' }}>
          <h2 style={{ fontSize: 21, fontWeight: 800, marginBottom: 4, textShadow: '0 2px 6px rgba(0,0,0,0.35)' }}>
            Rides & Parcel
          </h2>
          <p style={{ fontSize: 12.5, opacity: 0.96, lineHeight: 1.35, textShadow: '0 1px 4px rgba(0,0,0,0.35)' }}>
            Book bike, auto, cab or send parcels instantly
          </p>
        </div>
      </div>

      {/* Segmented Toggle */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 8,
          background: '#FFFFFF',
          padding: 5,
          borderRadius: 999,
          marginBottom: 14,
          boxShadow: '0 4px 12px rgba(15, 23, 42, 0.06)',
        }}
      >
        <button
          onClick={() => setMode('rides')}
          style={{
            border: 'none',
            borderRadius: 999,
            padding: '10px 12px',
            fontWeight: 800,
            fontSize: 14,
            cursor: 'pointer',
            background: mode === 'rides' ? '#004EC4' : 'transparent',
            color: mode === 'rides' ? '#FFFFFF' : '#111827',
          }}
        >
          <i className="fa-solid fa-car" /> Rides
        </button>
        <button
          onClick={() => setMode('parcel')}
          style={{
            border: 'none',
            borderRadius: 999,
            padding: '10px 12px',
            fontWeight: 800,
            fontSize: 14,
            cursor: 'pointer',
            background: mode === 'parcel' ? '#004EC4' : 'transparent',
            color: mode === 'parcel' ? '#FFFFFF' : '#111827',
          }}
        >
          <i className="fa-solid fa-box" /> Parcel
        </button>
      </div>

      {/* Active Ride / Parcel Live Card */}
      {activeBooking && (
        <div
          style={{
            background: '#FFFFFF',
            border: '2px solid #22A722',
            borderRadius: 18,
            padding: 14,
            marginBottom: 14,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 800, color: '#15803D', fontSize: 13 }}>
              <i className="fa-solid fa-circle-check" /> {activeBooking.status} ({activeBooking.id})
            </span>
            <span
              style={{
                background: '#004EC4',
                color: '#FFFFFF',
                padding: '4px 10px',
                borderRadius: 99,
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              OTP: {activeBooking.otp}
            </span>
          </div>
          <div style={{ fontSize: 14, fontWeight: 800, marginTop: 6 }}>{activeBooking.subtitle}</div>
          <div style={{ fontSize: 12.5, color: '#6B7280', marginTop: 2 }}>
            {activeBooking.driver} • Est. ₹{activeBooking.amount}
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <button
              className="pill-btn"
              style={{ borderColor: '#EF4444', color: '#DC2626', fontSize: 12 }}
              onClick={() => alert('SOS Emergency Alert sent to Sarvo Safety Team & Emergency Contacts.')}
            >
              <i className="fa-solid fa-shield-halved" /> SOS
            </button>
            <button
              className="pill-btn"
              style={{ fontSize: 12 }}
              onClick={() => alert(`Live ride link shared: ${activeBooking.subtitle}`)}
            >
              <i className="fa-solid fa-share-nodes" /> Share Ride
            </button>
            <button
              className="pill-btn"
              style={{ marginLeft: 'auto', fontSize: 12 }}
              onClick={() => setActiveBooking(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {mode === 'rides' ? (
        <div>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 10 }}>Book a Ride</h3>

          {/* Bike, Auto, Cab Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 14 }}>
            {RIDE_VEHICLES.map((v) => {
              const isSel = vehicle === v.id;
              return (
                <button
                  key={v.id}
                  onClick={() => setVehicle(v.id)}
                  style={{
                    background: isSel ? '#ECFCCB' : '#FFFFFF',
                    border: isSel ? '2px solid #22A722' : '1px solid #E5E7EB',
                    borderRadius: 18,
                    padding: '12px 8px',
                    textAlign: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <i
                    className={`fa-solid ${
                      v.id === 'bike' ? 'fa-motorcycle' : v.id === 'auto' ? 'fa-taxi' : 'fa-car-side'
                    }`}
                    style={{
                      fontSize: 26,
                      color: v.id === 'bike' ? '#0284C7' : v.id === 'auto' ? '#16A34A' : '#334155',
                      marginBottom: 6,
                    }}
                  />
                  <div style={{ fontSize: 14, fontWeight: 800, color: '#0F172A' }}>{v.name}</div>
                  <div style={{ fontSize: 11, color: '#6B7280' }}>{v.eta} • ₹{v.baseFare + v.perKm * 6}</div>
                </button>
              );
            })}
          </div>

          {/* Pickup & Drop Card */}
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 18,
              padding: 14,
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.05)',
              marginBottom: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 10, borderBottom: '1px solid #F1F5F9' }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#16A34A' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: '#6B7280' }}>Pickup Location</div>
                <input
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  style={{ border: 'none', outline: 'none', fontWeight: 700, fontSize: 14, width: '100%' }}
                />
              </div>
              <i className="fa-solid fa-chevron-right" style={{ color: '#94A3B8', fontSize: 12 }} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 10 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#EF4444' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: '#6B7280' }}>Drop Location</div>
                <input
                  value={drop}
                  onChange={(e) => setDrop(e.target.value)}
                  style={{ border: 'none', outline: 'none', fontWeight: 700, fontSize: 14, width: '100%' }}
                />
              </div>
              <i className="fa-solid fa-chevron-right" style={{ color: '#94A3B8', fontSize: 12 }} />
            </div>
          </div>

          {/* Quick Chips */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <button className="pill-btn" onClick={() => setDrop('Banjara Hills, Hyderabad')}>
              <i className="fa-solid fa-house" style={{ color: '#16A34A' }} /> Home
            </button>
            <button className="pill-btn" onClick={() => setDrop('Hitech City, Hyderabad')}>
              <i className="fa-solid fa-briefcase" style={{ color: '#15803D' }} /> Work
            </button>
            <button className="pill-btn" onClick={() => setDrop('RGIA Airport, Shamshabad')}>
              <i className="fa-solid fa-circle-plus" /> Airport
            </button>
          </div>

          <button className="btn-green" style={{ width: '100%' }} onClick={handleBookRide}>
            Find Ride • Est. ₹{estimatedFare} <i className="fa-solid fa-arrow-right" />
          </button>
        </div>
      ) : (
        <div>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 10 }}>Send a Parcel</h3>

          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            {['Local', 'Intercity', 'Same Day'].map((t) => (
              <button
                key={t}
                className={`pill-btn ${parcelType === t ? 'active' : ''}`}
                onClick={() => setParcelType(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <div
            style={{
              background: '#EFF6FF',
              borderRadius: 18,
              padding: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
            }}
          >
            <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.7 }}>
              <div>
                <i className="fa-solid fa-circle-check" style={{ color: '#16A34A' }} /> Reliable & Safe Delivery
              </div>
              <div>
                <i className="fa-solid fa-circle-check" style={{ color: '#16A34A' }} /> Real-time Tracking
              </div>
              <div>
                <i className="fa-solid fa-circle-check" style={{ color: '#16A34A' }} /> Doorstep Pickup & Delivery
              </div>
            </div>
            <i className="fa-solid fa-box-open" style={{ fontSize: 44, color: '#D97706' }} />
          </div>

          <div style={{ background: '#FFFFFF', borderRadius: 18, padding: 14, marginBottom: 12 }}>
            <div style={{ marginBottom: 10, paddingBottom: 10, borderBottom: '1px solid #F1F5F9' }}>
              <div style={{ fontSize: 11, color: '#6B7280' }}>Pickup Address</div>
              <input
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                style={{ border: 'none', outline: 'none', fontWeight: 700, fontSize: 14, width: '100%' }}
              />
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#6B7280' }}>Delivery Address</div>
              <input
                value={parcelDelivery}
                onChange={(e) => setParcelDelivery(e.target.value)}
                style={{ border: 'none', outline: 'none', fontWeight: 700, fontSize: 14, width: '100%' }}
              />
            </div>
          </div>

          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 16,
              padding: '12px 14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            <span>
              <i className="fa-solid fa-cube" /> Package (up to 5 kg)
            </span>
            <i className="fa-solid fa-chevron-right" style={{ color: '#94A3B8' }} />
          </div>

          <button className="btn-green" style={{ width: '100%' }} onClick={handleBookParcel}>
            Book Parcel <i className="fa-solid fa-arrow-right" />
          </button>
        </div>
      )}
    </div>
  );
}
