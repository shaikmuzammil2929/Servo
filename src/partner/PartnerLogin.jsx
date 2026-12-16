import React, { useRef, useState } from 'react';

const PARTNER_CATEGORIES = [
  { id: 'Restaurant', label: 'Restaurant', icon: 'fa-utensils', color: '#22C55E', bg: '#DCFCE7' },
  { id: 'Ride Driver', label: 'Ride Driver', icon: 'fa-motorcycle', color: '#0EA5E9', bg: '#E0F2FE' },
  { id: 'Home Service', label: 'Home Service', icon: 'fa-wrench', color: '#16A34A', bg: '#DCFCE7' },
  { id: 'Car Owner', label: 'Car Owner', icon: 'fa-car', color: '#0284C7', bg: '#E0F2FE' },
  { id: 'Catering', label: 'Catering', icon: 'fa-bell-concierge', color: '#15803D', bg: '#DCFCE7' },
];

export default function PartnerLogin({ onLoginSuccess, onStartRegister, onSwitchMode }) {
  const [tab, setTab] = useState('login'); // 'login' | 'register'
  const [email, setEmail] = useState('partner@sarvo.in');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(['1', '2', '3', '4']);
  const [selectedCat, setSelectedCat] = useState('Restaurant');
  const [error, setError] = useState('');
  const otpRefs = useRef([]);

  const handleGetOtp = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setOtpSent(true);
  };

  const handleOtpChange = (idx, val) => {
    const clean = val.replace(/\D/g, '');
    const next = [...otp];
    next[idx] = clean.slice(-1);
    setOtp(next);
    if (clean && idx < 3) otpRefs.current[idx + 1]?.focus();
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp.join('').length < 4) {
      setError('Enter the 4-digit Email OTP (Demo: 1234).');
      return;
    }
    if (tab === 'register') {
      onStartRegister({ email, category: selectedCat });
    } else {
      onLoginSuccess({ email, category: selectedCat });
    }
  };

  return (
    <div
      style={{
        minHeight: '100dvh',
        background: 'linear-gradient(180deg, #FFFFFF 0%, #F0F9FF 55%, #E0F2FE 100%)',
        position: 'relative',
        overflowX: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingBottom: 70,
      }}
    >
      {/* Top-Left & Top-Right Corner Accents */}
      <div
        style={{
          position: 'absolute',
          top: -45,
          left: -45,
          width: 150,
          height: 110,
          background: 'linear-gradient(135deg, #65D000 0%, #0EA5E9 100%)',
          borderBottomRightRadius: '100%',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: -45,
          right: -45,
          width: 150,
          height: 110,
          background: 'linear-gradient(225deg, #004EC4 0%, #0EA5E9 100%)',
          borderBottomLeftRadius: '100%',
          zIndex: 0,
        }}
      />

      {/* Top Switcher Bar */}
      <div style={{ position: 'relative', zIndex: 5, display: 'flex', justifyContent: 'flex-end', padding: '10px 14px 0' }}>
        <button
          onClick={() => onSwitchMode('customer')}
          style={{
            background: 'rgba(255,255,255,0.9)',
            border: '1px solid #CBD5E1',
            borderRadius: 99,
            padding: '5px 11px',
            fontSize: 11,
            fontWeight: 800,
            color: '#004EC4',
            cursor: 'pointer',
          }}
        >
          ← Customer App
        </button>
      </div>

      {/* Brand & Title */}
      <div style={{ textAlign: 'center', position: 'relative', zIndex: 2, padding: '0 16px' }}>
        <img
          src="./images/sarvo-logo.png"
          alt="Sarvo - One tap, every service"
          style={{
            height: 62,
            width: 'auto',
            objectFit: 'contain',
            mixBlendMode: 'multiply',
            margin: '0 auto',
            display: 'block',
          }}
        />
        <h1 style={{ fontSize: 26, fontWeight: 900, color: '#0F172A', marginTop: 4 }}>Partner Login</h1>
        <p style={{ fontSize: 13, color: '#475569', fontWeight: 600 }}>
          Access your Sarvo partner account
        </p>
      </div>

      {/* 5-Partner Hero Group */}
      <div style={{ position: 'relative', zIndex: 2, marginTop: 8, padding: '0 14px' }}>
        <div
          style={{
            background: 'linear-gradient(90deg, #004EC4 0%, #0EA5E9 52%, #65D000 100%)',
            borderRadius: '22px 22px 0 0',
            padding: '12px 10px 18px',
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: 6,
            textAlign: 'center',
            color: '#FFFFFF',
          }}
        >
          {[
            { label: 'Chef', icon: 'fa-kitchen-set', bg: 'rgba(255,255,255,0.2)' },
            { label: 'Rider', icon: 'fa-motorcycle', bg: 'rgba(255,255,255,0.2)' },
            { label: 'Technician', icon: 'fa-screwdriver-wrench', bg: 'rgba(255,255,255,0.2)' },
            { label: 'Car Owner', icon: 'fa-key', bg: 'rgba(255,255,255,0.2)' },
            { label: 'Caterer', icon: 'fa-bell-concierge', bg: 'rgba(255,255,255,0.2)' },
          ].map((p) => (
            <div key={p.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: '50%',
                  background: p.bg,
                  border: '2px solid rgba(255,255,255,0.65)',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 19,
                }}
              >
                <i className={`fa-solid ${p.icon}`} />
              </div>
              <span style={{ fontSize: 10, fontWeight: 800 }}>{p.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main White Card */}
      <div style={{ position: 'relative', zIndex: 3, padding: '0 14px', marginTop: -8 }}>
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 24,
            padding: '18px 16px',
            boxShadow: '0 14px 34px rgba(15, 23, 42, 0.12)',
            border: '1px solid #E2E8F0',
          }}
        >
          {/* Login / Register Pill Toggle */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              background: '#F1F5F9',
              borderRadius: 999,
              padding: 4,
              marginBottom: 14,
            }}
          >
            <button
              type="button"
              onClick={() => {
                setTab('login');
                setOtpSent(false);
              }}
              style={{
                border: 'none',
                borderRadius: 999,
                padding: '9px 12px',
                fontWeight: 800,
                fontSize: 14,
                cursor: 'pointer',
                background: tab === 'login' ? 'linear-gradient(90deg, #16A34A 0%, #22C55E 100%)' : 'transparent',
                color: tab === 'login' ? '#FFFFFF' : '#0F172A',
              }}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('register');
                setOtpSent(false);
              }}
              style={{
                border: 'none',
                borderRadius: 999,
                padding: '9px 12px',
                fontWeight: 800,
                fontSize: 14,
                cursor: 'pointer',
                background: tab === 'register' ? 'linear-gradient(90deg, #16A34A 0%, #22C55E 100%)' : 'transparent',
                color: tab === 'register' ? '#FFFFFF' : '#0F172A',
              }}
            >
              Register
            </button>
          </div>

          {!otpSent ? (
            <form onSubmit={handleGetOtp}>
              {/* Email Address Input (replacing Mobile Number as requested) */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  border: '1.5px solid #CBD5E1',
                  borderRadius: 14,
                  padding: '11px 14px',
                  background: '#F8FAFC',
                  marginBottom: 12,
                }}
              >
                <i className="fa-solid fa-envelope" style={{ color: '#15803D', fontSize: 16 }} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Email Address for OTP"
                  style={{
                    border: 'none',
                    background: 'transparent',
                    outline: 'none',
                    fontSize: 14,
                    fontWeight: 600,
                    flex: 1,
                    minWidth: 0,
                  }}
                />
              </div>

              {error && <p style={{ color: '#DC2626', fontSize: 12, fontWeight: 700, marginBottom: 8 }}>{error}</p>}

              <button
                type="submit"
                className="btn-green"
                style={{ width: '100%', padding: '12px 16px', fontSize: 15.5 }}
              >
                Get Email OTP
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: '#475569' }}>
                  Email OTP sent to <strong>{email}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  style={{ border: 'none', background: 'none', color: '#0284C7', fontWeight: 800, fontSize: 12, cursor: 'pointer' }}
                >
                  Change
                </button>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 54px))',
                  justifyContent: 'center',
                  gap: 10,
                  marginBottom: 12,
                }}
              >
                {otp.map((d, idx) => (
                  <input
                    key={idx}
                    ref={(el) => (otpRefs.current[idx] = el)}
                    type="tel"
                    inputMode="numeric"
                    maxLength={1}
                    value={d}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    style={{
                      width: '100%',
                      minWidth: 0,
                      boxSizing: 'border-box',
                      height: 46,
                      borderRadius: 12,
                      border: '2px solid #16A34A',
                      textAlign: 'center',
                      fontSize: 20,
                      fontWeight: 800,
                      outline: 'none',
                    }}
                  />
                ))}
              </div>
              {error && <p style={{ color: '#DC2626', fontSize: 12, fontWeight: 700, marginBottom: 8 }}>{error}</p>}
              <button type="submit" className="btn-green" style={{ width: '100%', padding: '12px 16px' }}>
                {tab === 'register' ? 'Verify & Start Onboarding →' : 'Verify & Open Dashboard →'}
              </button>
            </form>
          )}

          {/* OR Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '12px 0' }}>
            <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
            <span style={{ fontSize: 12, color: '#64748B', fontWeight: 700 }}>or</span>
            <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
          </div>

          {/* Continue with Google */}
          <button
            type="button"
            onClick={() => onLoginSuccess({ email, category: selectedCat })}
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: 14,
              border: '1.5px solid #E2E8F0',
              background: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              fontWeight: 700,
              fontSize: 14,
              color: '#0F172A',
              cursor: 'pointer',
              marginBottom: 14,
            }}
          >
            <i className="fa-brands fa-google" style={{ color: '#EA4335', fontSize: 16 }} />
            Continue with Google
          </button>

          {/* Join as Partner 5 Category Icons */}
          <div style={{ textAlign: 'center', fontSize: 14, fontWeight: 800, color: '#0F172A', marginBottom: 10 }}>
            Join as Partner
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
            {PARTNER_CATEGORIES.map((cat) => {
              const active = selectedCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCat(cat.id);
                    onStartRegister({ email, category: cat.id });
                  }}
                  style={{
                    background: active ? '#F0FDF4' : '#FFFFFF',
                    border: active ? '2px solid #16A34A' : '1px solid #E2E8F0',
                    borderRadius: 14,
                    padding: '8px 2px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 5,
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      background: cat.bg,
                      color: cat.color,
                      display: 'grid',
                      placeItems: 'center',
                      fontSize: 15,
                    }}
                  >
                    <i className={`fa-solid ${cat.icon}`} />
                  </div>
                  <span style={{ fontSize: 9.5, fontWeight: 800, color: '#0F172A', lineHeight: 1.1 }}>
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom City Skyline & Car Footer */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 60,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        <svg viewBox="0 0 430 60" style={{ width: '100%', height: '100%', display: 'block' }}>
          <path
            d="M0,45 L20,45 L20,25 L42,25 L42,40 L70,40 L70,18 L95,18 L95,42 L130,42 L130,22 L160,22 L160,44 L210,44 L210,16 L245,16 L245,40 L285,40 L285,20 L315,20 L315,44 L360,44 L360,26 L395,26 L395,45 L430,45 L430,60 L0,60 Z"
            fill="#BAE6FD"
            opacity="0.6"
          />
          <rect x="0" y="50" width="430" height="10" fill="#0EA5E9" />
        </svg>
      </div>
    </div>
  );
}
