import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';

const DOC_REQUIREMENTS = {
  Restaurant: ['FSSAI Licence Number', 'GST Certificate (Optional)', 'Restaurant Cover Photo'],
  'Ride Driver': ['Driving Licence (DL)', 'Vehicle RC Book', 'Vehicle Insurance & Permit'],
  'Home Service': ['Aadhaar / Government ID', 'Skill / ITI Certificate', 'Police Verification'],
  'Car Owner': ['Commercial RC & Permit', 'Comprehensive Insurance', 'Exterior & Interior Car Photos'],
  Catering: ['FSSAI Catering Licence', 'Business PAN / GST', 'Event Portfolio Photos'],
};

export default function PartnerOnboarding({ initialData, onBack, onCompleteApproval }) {
  const { addPartner } = usePlatform();
  const [step, setStep] = useState(1); // 1: Category & Owner, 2: Business/Vehicle, 3: Docs & Bank, 4: Submitted
  const [category, setCategory] = useState(initialData.category || 'Restaurant');
  const [name, setName] = useState('Ramesh Kumar');
  const [email, setEmail] = useState(initialData.email || 'partner@sarvo.in');
  const [phone, setPhone] = useState('+91 98765 11223');
  const [businessName, setBusinessName] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [details, setDetails] = useState('');
  const [docId, setDocId] = useState('DOC-VERIFIED-2026');
  const [bankAcc, setBankAcc] = useState('501002348912');
  const [ifsc, setIfsc] = useState('HDFC0001234');
  const [submittedPartner, setSubmittedPartner] = useState(null);

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    const newPartner = {
      id: `PRT-${Math.floor(200 + Math.random() * 799)}`,
      name,
      businessName: businessName || `${name} (${category})`,
      category,
      email,
      phone,
      city,
      status: 'Pending',
      online: true,
      earnings: 0,
      rating: 5.0,
      docs: `${docId} • Bank: ${bankAcc} (${ifsc})`,
    };
    addPartner(newPartner);
    setSubmittedPartner(newPartner);
    setStep(4);
  };

  return (
    <div style={{ minHeight: '100dvh', background: '#F3F6FA', paddingBottom: 30 }}>
      {/* Header */}
      <div className="top-header compact" style={{ paddingBottom: 34 }}>
        <div className="header-row">
          <button className="menu-btn" onClick={onBack} aria-label="Back">
            <i className="fa-solid fa-arrow-left" />
          </button>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 18, fontWeight: 800 }}>Partner Onboarding</div>
            <div style={{ fontSize: 11.5, opacity: 0.9 }}>{category} Registration</div>
          </div>
          <div style={{ width: 40 }} />
        </div>
      </div>

      <div style={{ padding: '10px 16px' }}>
        {/* Step Indicator */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginBottom: 14 }}>
          {['Owner', 'Details', 'KYC & Bank', 'Review'].map((label, idx) => (
            <div
              key={label}
              style={{
                textAlign: 'center',
                padding: '7px 4px',
                borderRadius: 10,
                fontSize: 11,
                fontWeight: 800,
                background: step >= idx + 1 ? '#DCFCE7' : '#FFFFFF',
                color: step >= idx + 1 ? '#15803D' : '#64748B',
                border: step === idx + 1 ? '1.5px solid #16A34A' : '1px solid #E2E8F0',
              }}
            >
              {idx + 1}. {label}
            </div>
          ))}
        </div>

        <div style={{ background: '#FFFFFF', borderRadius: 22, padding: 18, boxShadow: '0 8px 24px rgba(15,23,42,0.06)' }}>
          {step === 1 && (
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>Select Category & Owner Details</h2>
              <label style={{ fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 6 }}>
                Partner Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{ width: '100%', padding: 11, borderRadius: 12, border: '1.5px solid #CBD5E1', fontWeight: 700, marginBottom: 12 }}
              >
                <option value="Restaurant">Restaurant & Food Delivery Partner</option>
                <option value="Ride Driver">Ride Driver Partner (Bike, Auto, Cab)</option>
                <option value="Home Service">Home Service Professional</option>
                <option value="Car Owner">Self-Drive Car Owner Partner</option>
                <option value="Catering">Catering Business Partner</option>
              </select>

              <label style={{ fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 5 }}>Full Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: '100%', padding: 11, borderRadius: 12, border: '1.5px solid #CBD5E1', marginBottom: 10, fontWeight: 600 }}
              />

              <label style={{ fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 5 }}>
                Verified Email (OTP Verified)
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: '100%', padding: 11, borderRadius: 12, border: '1.5px solid #CBD5E1', marginBottom: 10, fontWeight: 600 }}
              />

              <label style={{ fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 5 }}>Mobile Number</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{ width: '100%', padding: 11, borderRadius: 12, border: '1.5px solid #CBD5E1', marginBottom: 16, fontWeight: 600 }}
              />

              <button className="btn-green" style={{ width: '100%' }} onClick={() => setStep(2)}>
                Continue <i className="fa-solid fa-arrow-right" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>{category} Specific Details</h2>
              <label style={{ fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 5 }}>
                {category === 'Ride Driver'
                  ? 'Vehicle Type & Model (e.g. Honda Activa / Swift Dzire)'
                  : category === 'Home Service'
                  ? 'Service Category & Experience (e.g. Plumber • 5 yrs)'
                  : category === 'Car Owner'
                  ? 'Fleet / Car Name (e.g. Hyundai Creta 2025)'
                  : 'Business / Brand Name'}
              </label>
              <input
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder={`Enter ${category} name`}
                style={{ width: '100%', padding: 11, borderRadius: 12, border: '1.5px solid #CBD5E1', marginBottom: 10, fontWeight: 600 }}
              />

              <label style={{ fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 5 }}>City & Coverage Area</label>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                style={{ width: '100%', padding: 11, borderRadius: 12, border: '1.5px solid #CBD5E1', marginBottom: 10, fontWeight: 600 }}
              />

              <label style={{ fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 5 }}>
                {category === 'Restaurant'
                  ? 'Cuisine Types & Operating Hours'
                  : category === 'Ride Driver'
                  ? 'Registration Number & Colour'
                  : category === 'Home Service'
                  ? 'Visiting Charge & Skills'
                  : category === 'Car Owner'
                  ? 'Hourly/Daily Rate & Security Deposit'
                  : 'Catering Categories & Guest Capacity'}
              </label>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Enter details..."
                style={{ width: '100%', padding: 11, borderRadius: 12, border: '1.5px solid #CBD5E1', marginBottom: 16, fontWeight: 600 }}
              />

              <div style={{ display: 'flex', gap: 8 }}>
                <button className="pill-btn" onClick={() => setStep(1)}>
                  ← Back
                </button>
                <button className="btn-green" style={{ flex: 1 }} onClick={() => setStep(3)}>
                  Next: Documents & Bank →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={handleSubmitApplication}>
              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 10 }}>Document Upload & Bank Details</h2>
              <div style={{ background: '#F8FAFC', borderRadius: 14, padding: 12, marginBottom: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', marginBottom: 6 }}>
                  Required {category} Documents:
                </div>
                {(DOC_REQUIREMENTS[category] || []).map((doc) => (
                  <div key={doc} style={{ fontSize: 12, color: '#16A34A', fontWeight: 700, marginBottom: 4 }}>
                    <i className="fa-solid fa-circle-check" /> {doc} (Ready)
                  </div>
                ))}
              </div>

              <label style={{ fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 5 }}>
                Primary Licence / ID Number
              </label>
              <input
                value={docId}
                onChange={(e) => setDocId(e.target.value)}
                style={{ width: '100%', padding: 10, borderRadius: 12, border: '1.5px solid #CBD5E1', marginBottom: 10, fontWeight: 600 }}
              />

              <label style={{ fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 5 }}>
                Bank Account Number
              </label>
              <input
                value={bankAcc}
                onChange={(e) => setBankAcc(e.target.value)}
                style={{ width: '100%', padding: 10, borderRadius: 12, border: '1.5px solid #CBD5E1', marginBottom: 10, fontWeight: 600 }}
              />

              <label style={{ fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 5 }}>IFSC Code</label>
              <input
                value={ifsc}
                onChange={(e) => setIfsc(e.target.value)}
                style={{ width: '100%', padding: 10, borderRadius: 12, border: '1.5px solid #CBD5E1', marginBottom: 16, fontWeight: 600 }}
              />

              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="pill-btn" onClick={() => setStep(2)}>
                  ← Back
                </button>
                <button type="submit" className="btn-green" style={{ flex: 1 }}>
                  Submit for Admin Approval
                </button>
              </div>
            </form>
          )}

          {step === 4 && (
            <div style={{ textAlign: 'center', padding: '10px 4px' }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: '#FEF3C7',
                  color: '#D97706',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 28,
                  margin: '0 auto 12px',
                }}
              >
                <i className="fa-solid fa-hourglass-half" />
              </div>
              <h2 style={{ fontSize: 20, fontWeight: 800 }}>Application Submitted</h2>
              <div
                style={{
                  display: 'inline-block',
                  background: '#FEF3C7',
                  color: '#B45309',
                  fontWeight: 800,
                  fontSize: 12,
                  padding: '4px 12px',
                  borderRadius: 99,
                  margin: '6px 0 10px',
                }}
              >
                Under Review ({submittedPartner?.id})
              </div>
              <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.5, marginBottom: 16 }}>
                Your documents have been submitted for verification and are now visible in the{' '}
                <strong>Sarvo Admin Panel → KYC &amp; Approvals</strong>.
              </p>

              <div style={{ textAlign: 'left', background: '#F8FAFC', borderRadius: 14, padding: 12, fontSize: 13, fontWeight: 700, lineHeight: 1.9, marginBottom: 16 }}>
                <div style={{ color: '#16A34A' }}>
                  <i className="fa-solid fa-circle-check" /> Registration Completed
                </div>
                <div style={{ color: '#16A34A' }}>
                  <i className="fa-solid fa-circle-check" /> Documents Submitted
                </div>
                <div style={{ color: '#16A34A' }}>
                  <i className="fa-solid fa-circle-check" /> Bank Details Submitted
                </div>
                <div style={{ color: '#D97706' }}>
                  <i className="fa-solid fa-clock" /> Admin Verification Pending
                </div>
              </div>

              <button
                className="btn-green"
                style={{ width: '100%' }}
                onClick={() => onCompleteApproval(category, submittedPartner)}
              >
                Open {category} Dashboard →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
