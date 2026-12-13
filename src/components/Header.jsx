import React from 'react';

export default function Header({
  user,
  city,
  unreadCount,
  showLocation = true,
  onOpenMenu,
  onOpenNotifications,
  onOpenProfile,
  onOpenLocation,
  onGoHome,
  headerSubTitle,
  headerStats,
}) {
  return (
    <>
      <header className="top-header">
        <div className="header-row">
          <button className="menu-btn" onClick={onOpenMenu} aria-label="Open menu">
            <i className="fa-solid fa-bars" />
          </button>

          <div className="brand-box" onClick={onGoHome}>
            <div className="brand-logo" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="118" height="36" viewBox="0 0 180 54" fill="none" aria-label="Sarvo">
                <defs>
                  <linearGradient id="hdrSGrad" x1="10" y1="6" x2="46" y2="48" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="45%" stopColor="#FFFFFF" />
                    <stop offset="70%" stopColor="#86EF00" />
                    <stop offset="100%" stopColor="#22C55E" />
                  </linearGradient>
                  <linearGradient id="hdrGreenGrad" x1="95" y1="6" x2="148" y2="46" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#A3F700" />
                    <stop offset="100%" stopColor="#4ADE80" />
                  </linearGradient>
                </defs>
                {/* Green Swoosh Arc */}
                <path
                  d="M78 18 C108 2, 146 4, 142 22 C137 12, 108 10, 78 18 Z"
                  fill="url(#hdrGreenGrad)"
                />
                <text
                  x="10"
                  y="42"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="900"
                  fontSize="42"
                  letterSpacing="-1.5"
                >
                  <tspan fill="url(#hdrSGrad)">S</tspan>
                  <tspan fill="#FFFFFF">ar</tspan>
                  <tspan fill="url(#hdrGreenGrad)">v</tspan>
                  <tspan fill="#FFFFFF">o</tspan>
                </text>
              </svg>
            </div>
            <div className="brand-tagline">One tap, every service</div>
          </div>

          <div className="header-actions">
            <button className="notif-btn" onClick={onOpenNotifications} aria-label="Notifications">
              <i className="fa-regular fa-bell" />
              {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
            </button>
            <button className="avatar-btn" onClick={onOpenProfile} aria-label="Profile">
              <img src={user.avatar} alt={user.name} />
            </button>
          </div>
        </div>

        {headerSubTitle && (
          <div style={{ textAlign: 'center', marginTop: 10, position: 'relative', zIndex: 2 }}>
            {headerSubTitle}
          </div>
        )}
        {headerStats && (
          <div style={{ position: 'relative', zIndex: 2, marginTop: 10 }}>{headerStats}</div>
        )}
      </header>

      {showLocation && (
        <div className="location-bar" onClick={onOpenLocation}>
          <i className="fa-solid fa-location-dot pin-icon" />
          <span>{city}</span>
          <i className="fa-solid fa-chevron-down" style={{ fontSize: 12 }} />
        </div>
      )}
    </>
  );
}
