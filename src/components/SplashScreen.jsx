import React, { useEffect, useState } from 'react';

export default function SplashScreen({ onGetStarted }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 4;
      });
    }, 95);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => {
        onGetStarted();
      }, 380);
      return () => clearTimeout(timer);
    }
  }, [progress, onGetStarted]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100dvh',
        maxHeight: '100dvh',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #FFFFFF 0%, #F5FAFF 50%, #FFFFFF 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 'clamp(12px, 2.5dvh, 22px) 18px clamp(14px, 2.6dvh, 22px)',
        userSelect: 'none',
      }}
    >
      {/* Top-Left Blue-to-Green Gradient Wave */}
      <svg
        viewBox="0 0 320 140"
        fill="none"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '68%',
          height: 'auto',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <path d="M0 0H265C205 60 110 88 0 120V0Z" fill="url(#splashTopGrad)" />
        <path
          d="M0 100C92 74 176 48 232 0H278C215 66 115 98 0 134V100Z"
          fill="#69D72A"
          opacity="0.88"
        />
        <defs>
          <linearGradient id="splashTopGrad" x1="0" y1="0" x2="265" y2="110" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4EC626" />
            <stop offset="0.45" stopColor="#0094D9" />
            <stop offset="1" stopColor="#08388A" />
          </linearGradient>
        </defs>
      </svg>

      {/* Brand Logo (Transparent via multiply blend on white) */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          flexShrink: 0,
          marginTop: 'clamp(4px, 1dvh, 10px)',
        }}
      >
        <img
          src="./images/sarvo-logo.png"
          alt="Sarvo - One tap, every service"
          style={{
            height: 'clamp(56px, 9.5dvh, 84px)',
            width: 'auto',
            objectFit: 'contain',
            mixBlendMode: 'multiply',
            display: 'block',
            margin: '0 auto',
          }}
        />
      </div>

      {/* Center 3D Tilted Smartphone + Orbital Ring + Skyline + Rider & Car */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          flex: 1,
          minHeight: 0,
          width: '100%',
          maxWidth: 340,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '4px 0',
        }}
      >
        {/* Light Blue City Skyline Silhouette */}
        <svg
          viewBox="0 0 360 110"
          style={{
            position: 'absolute',
            bottom: '12%',
            width: '100%',
            opacity: 0.22,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          <path
            d="M0,110 L0,72 L22,72 L22,52 L48,52 L48,80 L68,80 L68,36 L98,36 L98,74 L124,74 L124,26 L154,26 L154,84 L212,84 L212,32 L242,32 L242,66 L272,66 L272,18 L296,18 L296,70 L326,70 L326,46 L360,46 L360,110 Z"
            fill="#60A5FA"
          />
        </svg>

        {/* Soft 3D Clouds */}
        <div
          style={{
            position: 'absolute',
            top: '14%',
            left: '6%',
            width: 54,
            height: 22,
            borderRadius: 99,
            background: 'rgba(224, 242, 254, 0.9)',
            boxShadow: '0 4px 12px rgba(14, 165, 233, 0.15)',
            zIndex: 1,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '36%',
            right: '4%',
            width: 48,
            height: 20,
            borderRadius: 99,
            background: 'rgba(224, 242, 254, 0.9)',
            boxShadow: '0 4px 12px rgba(14, 165, 233, 0.15)',
            zIndex: 1,
          }}
        />

        {/* Green-to-Blue 3D Orbital Ring */}
        <div
          style={{
            position: 'absolute',
            width: 'clamp(248px, 68vw, 295px)',
            height: 'clamp(124px, 19dvh, 156px)',
            borderRadius: '100%',
            border: '9px solid transparent',
            background: 'linear-gradient(95deg, #5AD62B 0%, #00A8E8 55%, #0E4DA4 100%) border-box',
            WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            transform: 'rotate(-14deg)',
            opacity: 0.78,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Tilted 3D Smartphone Mockup */}
        <div
          className="animate-float-3d"
          style={{
            width: 'clamp(172px, 44vw, 196px)',
            background: '#FFFFFF',
            borderRadius: 24,
            border: '4px solid #0E4299',
            padding: '10px 8px 8px',
            boxShadow: '0 18px 36px rgba(11, 59, 140, 0.28)',
            position: 'relative',
            zIndex: 2,
          }}
        >
          {/* Glossy Green Location Pin on Top */}
          <div
            style={{
              position: 'absolute',
              top: -18,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: 'linear-gradient(180deg, #6CE635 0%, #249919 100%)',
              border: '2px solid #FFFFFF',
              display: 'grid',
              placeItems: 'center',
              color: '#FFFFFF',
              fontSize: 15,
              boxShadow: '0 6px 14px rgba(36, 153, 25, 0.42)',
            }}
          >
            <i className="fa-solid fa-location-dot" />
          </div>

          <div
            style={{
              width: 36,
              height: 3,
              borderRadius: 99,
              background: '#CBD5E1',
              margin: '2px auto 7px',
            }}
          />

          {/* 5 Category Tiles Inside Phone */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            <div
              style={{
                background: 'linear-gradient(180deg, #FFF3E0 0%, #FFE0B2 100%)',
                borderRadius: 12,
                padding: '6px 4px',
                textAlign: 'center',
              }}
            >
              <img
                src="./images/cat-food.png"
                alt="Food"
                style={{ width: 34, height: 28, objectFit: 'cover', borderRadius: 6, margin: '0 auto 2px', display: 'block' }}
              />
              <div style={{ fontSize: 10, fontWeight: 800, color: '#10233E' }}>Food</div>
            </div>

            <div
              style={{
                background: 'linear-gradient(180deg, #E1F5FE 0%, #B3E5FC 100%)',
                borderRadius: 12,
                padding: '6px 4px',
                textAlign: 'center',
              }}
            >
              <img
                src="./images/cat-rides.png"
                alt="Rides"
                style={{ width: 34, height: 28, objectFit: 'cover', borderRadius: 6, margin: '0 auto 2px', display: 'block' }}
              />
              <div style={{ fontSize: 10, fontWeight: 800, color: '#10233E' }}>Rides</div>
            </div>

            <div
              style={{
                background: 'linear-gradient(180deg, #E8F5E9 0%, #C8E6C9 100%)',
                borderRadius: 12,
                padding: '6px 4px',
                textAlign: 'center',
              }}
            >
              <img
                src="./images/cat-services.png"
                alt="Home Services"
                style={{ width: 34, height: 28, objectFit: 'cover', borderRadius: 6, margin: '0 auto 2px', display: 'block' }}
              />
              <div style={{ fontSize: 9, fontWeight: 800, color: '#10233E', lineHeight: 1.1 }}>
                Home Services
              </div>
            </div>

            <div
              style={{
                background: 'linear-gradient(180deg, #EDE7F6 0%, #D1C4E9 100%)',
                borderRadius: 12,
                padding: '6px 4px',
                textAlign: 'center',
              }}
            >
              <img
                src="./images/cat-selfdrive.png"
                alt="Self-Drive Cars"
                style={{ width: 34, height: 28, objectFit: 'cover', borderRadius: 6, margin: '0 auto 2px', display: 'block' }}
              />
              <div style={{ fontSize: 9, fontWeight: 800, color: '#10233E', lineHeight: 1.1 }}>
                Self-Drive Cars
              </div>
            </div>

            <div
              style={{
                gridColumn: 'span 2',
                background: 'linear-gradient(90deg, #FFF8E1 0%, #FFE082 100%)',
                borderRadius: 12,
                padding: '6px 8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 7,
              }}
            >
              <i className="fa-solid fa-bell-concierge" style={{ color: '#B45309', fontSize: 16 }} />
              <span style={{ fontSize: 10.5, fontWeight: 800, color: '#10233E' }}>Catering</span>
            </div>
          </div>
        </div>

        {/* Bottom-Left Scooter Rider Overlap */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            bottom: '6%',
            background: 'rgba(255, 255, 255, 0.96)',
            borderRadius: 16,
            padding: '6px 9px',
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.14)',
            border: '1px solid #BBF7D0',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            zIndex: 3,
          }}
        >
          <i className="fa-solid fa-motorcycle" style={{ color: '#1E8E18', fontSize: 18 }} />
          <div style={{ lineHeight: 1.05 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: '#1E8E18' }}>Fast</div>
            <div style={{ fontSize: 8.5, fontWeight: 700, color: '#475569' }}>Delivery</div>
          </div>
        </div>

        {/* Bottom-Right White Car Overlap */}
        <div
          style={{
            position: 'absolute',
            right: 0,
            bottom: '6%',
            background: 'rgba(255, 255, 255, 0.96)',
            borderRadius: 16,
            padding: '6px 9px',
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.14)',
            border: '1px solid #BAE6FD',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            zIndex: 3,
          }}
        >
          <i className="fa-solid fa-car-side" style={{ color: '#0B3B8C', fontSize: 18 }} />
          <div style={{ lineHeight: 1.05 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: '#0B3B8C' }}>Instant</div>
            <div style={{ fontSize: 8.5, fontWeight: 700, color: '#475569' }}>Rides</div>
          </div>
        </div>
      </div>

      {/* Bottom Headlines, Dots, Animated Loading Bar & Fixed CTA Button */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: 350,
          textAlign: 'center',
          flexShrink: 0,
          marginBottom: 'clamp(12px, 2.2dvh, 22px)',
        }}
      >
        <h2
          style={{
            fontSize: 'clamp(20px, 3dvh, 26px)',
            fontWeight: 800,
            color: '#101E36',
            lineHeight: 1.15,
          }}
        >
          All Your Daily Needs
          <span style={{ display: 'block', color: '#269B1B', fontStyle: 'italic' }}>in One App</span>
        </h2>

        {/* Green Curved Underline Swoosh */}
        <div
          style={{
            width: 130,
            height: 3.5,
            background: 'linear-gradient(90deg, transparent, #36B828, transparent)',
            borderRadius: 99,
            margin: '5px auto 8px',
          }}
        />

        {/* 3 Pagination Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 8 }}>
          <span style={{ width: 20, height: 7, borderRadius: 99, background: '#269B1B' }} />
          <span style={{ width: 7, height: 7, borderRadius: 99, background: '#CBD5E1' }} />
          <span style={{ width: 7, height: 7, borderRadius: 99, background: '#CBD5E1' }} />
        </div>

        {/* Animated Loading Progress Bar */}
        <div style={{ maxWidth: 260, margin: '0 auto 10px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 11,
              fontWeight: 700,
              color: '#475569',
              marginBottom: 4,
            }}
          >
            <span>Loading services...</span>
            <span style={{ color: '#269B1B' }}>{progress}%</span>
          </div>
          <div
            style={{
              width: '100%',
              height: 7,
              background: '#E2E8F0',
              borderRadius: 99,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #269B1B 0%, #4CD137 55%, #0088CC 100%)',
                borderRadius: 99,
                transition: 'width 120ms ease-out',
              }}
            />
          </div>
        </div>

        {/* Always-Visible Green Pill CTA */}
        <button
          className="btn-green"
          style={{
            width: '100%',
            padding: 'clamp(11px, 1.8dvh, 14px) 22px',
            fontSize: 'clamp(15px, 2.1dvh, 17px)',
            background: 'linear-gradient(90deg, #249419 0%, #2EB521 60%, #39C92B 100%)',
          }}
          onClick={onGetStarted}
        >
          Get Started <i className="fa-solid fa-arrow-right" />
        </button>
      </div>

      {/* Bottom Green-to-Blue Curve Wave */}
      <svg
        viewBox="0 0 400 70"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: 'clamp(36px, 6dvh, 56px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <path d="M0 30C90 68 290 68 400 22V70H0V30Z" fill="url(#splashBottomGrad)" />
        <defs>
          <linearGradient id="splashBottomGrad" x1="0" y1="35" x2="400" y2="35" gradientUnits="userSpaceOnUse">
            <stop stopColor="#65D42C" />
            <stop offset="0.5" stopColor="#269B1B" />
            <stop offset="1" stopColor="#0855B1" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
