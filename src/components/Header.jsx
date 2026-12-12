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
            <div className="brand-logo">
              <span className="white">Sar</span>
              <span className="green">vo</span>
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
