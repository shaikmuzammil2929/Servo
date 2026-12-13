import React, { useEffect, useState } from 'react';

export default function SplashScreen({ onGetStarted }) {
  const [progress, setProgress] = useState(0);

  // Automatic smooth splash loading (0% to 100% in ~2.25s)
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 2;
      });
    }, 45);

    return () => clearInterval(timer);
  }, []);

  // Automatically enter the app once loading completes
  useEffect(() => {
    if (progress === 100) {
      const redirectTimer = setTimeout(() => {
        onGetStarted();
      }, 300);
      return () => clearTimeout(redirectTimer);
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
        background: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        userSelect: 'none',
      }}
    >
      {/* Top Thin Sleek Auto-Loading Line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: 'transparent',
          zIndex: 30,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #58D62B 0%, #00A8E8 55%, #0B3B8C 100%)',
            transition: 'width 100ms ease-out',
          }}
        />
      </div>

      {/* Exact Full-Bleed Splash Artwork (Pic 2) */}
      <img
        src="./images/sarvo-splash-exact.png"
        alt="Sarvo - One tap, every service"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          pointerEvents: 'none',
          display: 'block',
        }}
      />

      {/* Interactive Get Started Overlay Button */}
      <div
        style={{
          position: 'absolute',
          bottom: '5.5%',
          left: 0,
          right: 0,
          padding: '0 28px',
          zIndex: 20,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <button
          onClick={onGetStarted}
          style={{
            position: 'relative',
            width: '100%',
            padding: '14px 24px',
            borderRadius: 999,
            border: 'none',
            background: 'linear-gradient(90deg, #218F16 0%, #2EB521 55%, #38C72A 100%)',
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: 17,
            boxShadow: '0 10px 25px rgba(33, 143, 22, 0.42)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            overflow: 'hidden',
            cursor: 'pointer',
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: 0,
              width: `${progress}%`,
              background: 'rgba(255, 255, 255, 0.2)',
              transition: 'width 100ms ease-out',
              pointerEvents: 'none',
            }}
          />
          <span style={{ position: 'relative', zIndex: 10 }}>Get Started</span>
          <i className="fa-solid fa-arrow-right" style={{ position: 'relative', zIndex: 10 }} />
        </button>
      </div>
    </div>
  );
}
