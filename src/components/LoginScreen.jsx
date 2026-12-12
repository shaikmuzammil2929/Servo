import React, { useState } from 'react';

export default function LoginScreen({ onLoginSuccess }) {
  const [step, setStep] = useState('phone'); // 'phone' | 'otp'
  const [phone, setPhone] = useState('9876543210');
  const [name, setName] = useState('John Kumar');
  const [otp, setOtp] = useState(['1', '2', '3', '4']);
  const [error, setError] = useState('');

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setStep('otp');
  };

  const handleOtpChange = (idx, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
  };

  const handleVerify = (e) => {
    e.preventDefault();
    if (otp.join('').length < 4) {
      setError('Enter the 4-digit OTP (Demo: 1234).');
      return;
    }
    onLoginSuccess({
      name: name.trim() || 'John Kumar',
      phone: `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`,
    });
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F3F6FA', display: 'flex', flexDirection: 'column' }}>
      {/* Top Curved Brand Header */}
      <div className="top-header" style={{ paddingTop: 28, paddingBottom: 46, textAlign: 'center' }}>
        <div className="brand-logo" style={{ fontSize: 38 }}>
          <span className="white">Sar</span>
          <span className="green">vo</span>
        </div>
        <div className="brand-tagline" style={{ fontSize: 13 }}>
          One tap, every service
        </div>
        <p style={{ marginTop: 10, fontSize: 13, opacity: 0.9 }}>
          Sign in or create your Sarvo account with Mobile OTP
        </p>
      </div>

      {/* Card */}
      <div style={{ padding: '10px 18px 30px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 24,
            padding: '24px 20px',
            boxShadow: '0 12px 30px rgba(0, 53, 148, 0.08)',
            border: '1px solid #E5E7EB',
          }}
        >
          {step === 'phone' ? (
            <form onSubmit={handleSendOtp}>
              <h2 style={{ fontSize: 21, fontWeight: 800, marginBottom: 6 }}>Welcome Back!</h2>
              <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 18 }}>
                Enter your mobile number to receive a 4-digit verification OTP.
              </p>

              <label style={{ display: 'block', fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: 14,
                  border: '1.5px solid #E5E7EB',
                  fontSize: 14,
                  fontWeight: 600,
                  marginBottom: 14,
                  outline: 'none',
                }}
              />

              <label style={{ display: 'block', fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                Mobile Number
              </label>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1.5px solid #E5E7EB',
                  borderRadius: 14,
                  padding: '0 14px',
                  marginBottom: 14,
                  background: '#F9FAFB',
                }}
              >
                <span style={{ fontWeight: 800, color: '#004EC4', marginRight: 10 }}>+91</span>
                <input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="9876543210"
                  style={{
                    border: 'none',
                    background: 'transparent',
                    padding: '12px 0',
                    fontSize: 15,
                    fontWeight: 700,
                    flex: 1,
                    outline: 'none',
                  }}
                />
              </div>

              {error && (
                <p style={{ color: '#DC2626', fontSize: 12.5, fontWeight: 600, marginBottom: 12 }}>{error}</p>
              )}

              <button type="submit" className="btn-green" style={{ width: '100%' }}>
                Send OTP <i className="fa-solid fa-arrow-right" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify}>
              <button
                type="button"
                onClick={() => setStep('phone')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#004EC4',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                  marginBottom: 10,
                }}
              >
                <i className="fa-solid fa-arrow-left" /> Change Number
              </button>

              <h2 style={{ fontSize: 21, fontWeight: 800, marginBottom: 6 }}>Verify OTP</h2>
              <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 18 }}>
                Enter the 4-digit code sent to <strong>+91 {phone}</strong> (Demo OTP: <strong>1234</strong>)
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 18 }}>
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    style={{
                      height: 54,
                      borderRadius: 14,
                      border: '2px solid #004EC4',
                      textAlign: 'center',
                      fontSize: 22,
                      fontWeight: 800,
                      color: '#0F172A',
                      outline: 'none',
                    }}
                  />
                ))}
              </div>

              {error && (
                <p style={{ color: '#DC2626', fontSize: 12.5, fontWeight: 600, marginBottom: 12 }}>{error}</p>
              )}

              <button type="submit" className="btn-green" style={{ width: '100%' }}>
                Verify & Continue <i className="fa-solid fa-check" />
              </button>
            </form>
          )}

          {/* Scope of work ecosystem note */}
          <div
            style={{
              marginTop: 20,
              padding: '12px 14px',
              borderRadius: 14,
              background: '#F0F9FF',
              border: '1px solid #BAE6FD',
              fontSize: 12,
              color: '#0369A1',
              lineHeight: 1.45,
            }}
          >
            <strong>Sarvo Super-App Platform:</strong> Food, Rides, Home Services, Self-Drive Cars & Catering in one unified account.
          </div>
        </div>

        <button
          type="button"
          onClick={() => onLoginSuccess({ name: 'John Kumar', phone: '+91 98765 43210' })}
          style={{
            marginTop: 14,
            background: 'none',
            border: 'none',
            color: '#004EC4',
            fontWeight: 700,
            fontSize: 13.5,
            cursor: 'pointer',
          }}
        >
          Quick Demo Login as John Kumar →
        </button>
      </div>
    </div>
  );
}
