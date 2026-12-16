import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';

export default function SelfDrivePage({ city, onPlaceOrder }) {
  const { state } = usePlatform();
  const [view, setView] = useState('landing'); // 'landing' | 'list' | 'details'
  const [carType, setCarType] = useState('All');
  const [selectedCar, setSelectedCar] = useState(state.cars[3] || state.cars[0]);
  const [plan, setPlan] = useState('Daily');
  const [pickupDate, setPickupDate] = useState('12 Jan, 10:00 AM');
  const [dropoffDate, setDropoffDate] = useState('14 Jan, 10:00 AM');
  const [dlVerified, setDlVerified] = useState(true);
  const [bookingConfirmed, setBookingConfirmed] = useState(null);

  const filteredCars =
    carType === 'All' ? state.cars : state.cars.filter((c) => c.type === carType);

  const handleBookCar = () => {
    const price =
      plan === 'Daily' ? selectedCar.daily : plan === 'Weekly' ? selectedCar.weekly : selectedCar.monthly;
    const order = {
      id: `#SC${Math.floor(10000 + Math.random() * 89999)}`,
      type: 'Self Cars',
      title: 'Self Drive Car',
      subtitle: `${selectedCar.name} • ${plan} Plan`,
      amount: price,
      date: 'Just now',
      status: 'Confirmed',
      actionLabel: 'Book Again',
      thumb: selectedCar.image,
    };
    onPlaceOrder(order);
    setBookingConfirmed(order);
  };

  if (view === 'details' && selectedCar) {
    return (
      <div className="animate-fade-up" style={{ padding: '0 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <button
            onClick={() => setView('list')}
            style={{ border: 'none', background: '#FFFFFF', width: 34, height: 34, borderRadius: '50%', cursor: 'pointer' }}
          >
            <i className="fa-solid fa-arrow-left" />
          </button>
          <h2 style={{ fontSize: 19, fontWeight: 800, flex: 1, textAlign: 'center', marginRight: 34 }}>
            Car Details
          </h2>
        </div>

        <div style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', marginBottom: 12 }}>
          <img
            src={selectedCar.image}
            alt={selectedCar.name}
            style={{ width: '100%', height: 180, objectFit: 'cover' }}
          />
          <button
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: 'none',
              background: '#FFFFFF',
              color: '#EF4444',
              cursor: 'pointer',
            }}
          >
            <i className="fa-regular fa-heart" />
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div>
            <h3 style={{ fontSize: 21, fontWeight: 800 }}>{selectedCar.name}</h3>
            <div style={{ fontSize: 12.5, color: '#6B7280' }}>
              {selectedCar.type} • Self-Drive
            </div>
          </div>
          <span
            style={{
              background: '#FEF3C7',
              padding: '5px 10px',
              borderRadius: 99,
              fontSize: 12.5,
              fontWeight: 800,
            }}
          >
            <i className="fa-solid fa-star" style={{ color: '#F59E0B' }} /> {selectedCar.rating} ({selectedCar.reviews})
          </span>
        </div>

        {/* Specs Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 14 }}>
          {[selectedCar.seats, selectedCar.transmission, selectedCar.fuel, selectedCar.ac].map((spec) => (
            <div
              key={spec}
              style={{
                background: '#FFFFFF',
                borderRadius: 12,
                padding: '8px 4px',
                textAlign: 'center',
                fontSize: 11.5,
                fontWeight: 700,
                border: '1px solid #E5E7EB',
              }}
            >
              {spec}
            </div>
          ))}
        </div>

        {/* Rental Plans */}
        <h4 style={{ fontSize: 15, fontWeight: 800, marginBottom: 8 }}>Rental Plans</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 14 }}>
          {[
            { name: 'Daily', price: selectedCar.daily, unit: '/ day' },
            { name: 'Weekly', price: selectedCar.weekly, unit: '/ 7 days' },
            { name: 'Monthly', price: selectedCar.monthly, unit: '/ 30 days' },
          ].map((p) => (
            <button
              key={p.name}
              onClick={() => setPlan(p.name)}
              style={{
                background: plan === p.name ? '#F0FDF4' : '#FFFFFF',
                border: plan === p.name ? '2px solid #22A722' : '1px solid #E5E7EB',
                borderRadius: 14,
                padding: '10px 6px',
                textAlign: 'center',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 700 }}>{p.name}</div>
              <div style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', marginTop: 2 }}>
                ₹{p.price.toLocaleString()}
              </div>
              <div style={{ fontSize: 11, color: '#6B7280' }}>{p.unit}</div>
            </button>
          ))}
        </div>

        {/* Driving License KYC Toggle */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 14,
            padding: '10px 12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
            border: '1px solid #E5E7EB',
          }}
        >
          <span style={{ fontSize: 12.5, fontWeight: 700 }}>
            <i className="fa-solid fa-id-card" style={{ color: '#16A34A' }} /> Driving Licence & ID Verified
          </span>
          <input type="checkbox" checked={dlVerified} onChange={(e) => setDlVerified(e.target.checked)} />
        </div>

        {bookingConfirmed && (
          <div
            style={{
              background: '#DCFCE7',
              color: '#15803D',
              padding: 12,
              borderRadius: 14,
              fontWeight: 800,
              fontSize: 13,
              marginBottom: 12,
            }}
          >
            Booked! {bookingConfirmed.id} • {bookingConfirmed.subtitle} (₹{bookingConfirmed.amount.toLocaleString()})
          </div>
        )}

        <button className="btn-green" style={{ width: '100%' }} onClick={handleBookCar}>
          Book This Car <i className="fa-solid fa-arrow-right" />
        </button>
      </div>
    );
  }

  if (view === 'list') {
    return (
      <div className="animate-fade-up" style={{ padding: '0 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              onClick={() => setView('landing')}
              style={{ border: 'none', background: '#FFFFFF', width: 34, height: 34, borderRadius: '50%', cursor: 'pointer' }}
            >
              <i className="fa-solid fa-arrow-left" />
            </button>
            <h2 style={{ fontSize: 18, fontWeight: 800 }}>Self-Drive Cars</h2>
          </div>
          <span style={{ fontSize: 11.5, background: '#FFFFFF', padding: '5px 10px', borderRadius: 10, fontWeight: 700 }}>
            12 Jan – 14 Jan
          </span>
        </div>

        <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 12 }}>
          {['All', 'Hatchback', 'Sedan', 'SUV', 'MUV'].map((t) => (
            <button
              key={t}
              className={`pill-btn ${carType === t ? 'active' : ''}`}
              onClick={() => setCarType(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <h3 style={{ fontSize: 16, fontWeight: 800 }}>Available Cars ({filteredCars.length})</h3>
          <span style={{ fontSize: 12.5, fontWeight: 700, color: '#4B5563' }}>
            <i className="fa-solid fa-sliders" /> Sort & Filter
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          {filteredCars.map((car) => (
            <div
              key={car.id}
              onClick={() => {
                setSelectedCar(car);
                setBookingConfirmed(null);
                setView('details');
              }}
              style={{
                background: '#FFFFFF',
                borderRadius: 18,
                padding: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.05)',
                cursor: 'pointer',
              }}
            >
              <img src={car.image} alt={car.name} style={{ width: 92, height: 64, borderRadius: 12, objectFit: 'cover' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 15 }}>{car.name}</div>
                <div style={{ fontSize: 11.5, color: '#6B7280', marginTop: 2 }}>
                  {car.seats} • {car.transmission} • {car.fuel}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: '#16A34A' }}>
                  ₹{car.daily.toLocaleString()}
                  <span style={{ fontSize: 11, color: '#6B7280' }}>/day</span>
                </div>
                <button
                  className="btn-green"
                  style={{ padding: '6px 12px', fontSize: 11.5, marginTop: 5 }}
                >
                  Book Now →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-up" style={{ padding: '0 16px' }}>
      {/* Hero Banner */}
      <div
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(0, 42, 130, 0.85) 0%, rgba(0, 78, 196, 0.35) 48%, rgba(0, 0, 0, 0.08) 100%), url('./images/hero-selfdrive.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'right center',
          borderRadius: 22,
          padding: '16px 16px 12px',
          minHeight: 136,
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          marginBottom: 14,
          boxShadow: '0 10px 24px rgba(0, 78, 196, 0.2)',
        }}
      >
        <div style={{ maxWidth: '56%' }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.15, textShadow: '0 2px 6px rgba(0,0,0,0.35)' }}>
            Self-Drive Cars
          </h2>
          <p style={{ fontSize: 12, opacity: 0.95, marginTop: 4, textShadow: '0 1px 4px rgba(0,0,0,0.35)' }}>
            Rent a car, drive at your own pace
          </p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18, fontSize: 11, fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.45)' }}>
          <span>
            <i className="fa-solid fa-calendar-check" /> Flexible Plans
          </span>
          <span>
            <i className="fa-solid fa-shield-check" /> Well Maintained
          </span>
          <span>
            <i className="fa-solid fa-headset" /> 24/7 Support
          </span>
        </div>
      </div>

      {/* Search Card */}
      <div style={{ background: '#FFFFFF', borderRadius: 18, padding: 14, marginBottom: 12, boxShadow: '0 4px 14px rgba(15, 23, 42, 0.05)' }}>
        <div style={{ paddingBottom: 10, borderBottom: '1px solid #F1F5F9' }}>
          <div style={{ fontSize: 11, color: '#6B7280' }}>Pick-up Location</div>
          <div style={{ fontWeight: 800, fontSize: 14.5 }}>{city}</div>
        </div>
        <div style={{ padding: '10px 0', borderBottom: '1px solid #F1F5F9' }}>
          <div style={{ fontSize: 11, color: '#6B7280' }}>Pick-up Date & Time</div>
          <input
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
            style={{ border: 'none', outline: 'none', fontWeight: 700, fontSize: 13.5, width: '100%' }}
          />
        </div>
        <div style={{ paddingTop: 10 }}>
          <div style={{ fontSize: 11, color: '#6B7280' }}>Drop-off Date & Time</div>
          <input
            value={dropoffDate}
            onChange={(e) => setDropoffDate(e.target.value)}
            style={{ border: 'none', outline: 'none', fontWeight: 700, fontSize: 13.5, width: '100%' }}
          />
        </div>
      </div>

      <button className="btn-green" style={{ width: '100%', marginBottom: 16 }} onClick={() => setView('list')}>
        <i className="fa-solid fa-magnifying-glass" /> Search Cars
      </button>

      {/* Browse by Car Type */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <h3 style={{ fontSize: 16.5, fontWeight: 800 }}>Browse by Car Type</h3>
        <button
          onClick={() => {
            setCarType('All');
            setView('list');
          }}
          style={{ border: 'none', background: 'none', color: '#15803D', fontWeight: 800, fontSize: 12.5, cursor: 'pointer' }}
        >
          See All →
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 14 }}>
        {['Hatchback', 'Sedan', 'SUV', 'MUV'].map((t) => (
          <button
            key={t}
            onClick={() => {
              setCarType(t);
              setView('list');
            }}
            style={{
              background: '#FFFFFF',
              borderRadius: 14,
              border: '1px solid #E5E7EB',
              padding: '10px 4px',
              textAlign: 'center',
              cursor: 'pointer',
            }}
          >
            <i className="fa-solid fa-car-side" style={{ fontSize: 22, color: '#004EC4', marginBottom: 4 }} />
            <div style={{ fontSize: 11.5, fontWeight: 800 }}>{t}</div>
          </button>
        ))}
      </div>

      {/* Promo Banner */}
      <div
        style={{
          background: 'linear-gradient(90deg, #F5F3FF 0%, #EDE9FE 100%)',
          borderRadius: 18,
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 16, fontWeight: 800 }}>Up to 30% OFF</div>
          <div style={{ fontSize: 12, color: '#4B5563' }}>On Self-Drive Bookings</div>
        </div>
        <button
          onClick={() => setView('list')}
          style={{
            background: '#FACC15',
            border: 'none',
            borderRadius: 99,
            padding: '8px 14px',
            fontWeight: 800,
            fontSize: 12.5,
            cursor: 'pointer',
          }}
        >
          Book Now →
        </button>
      </div>
    </div>
  );
}
