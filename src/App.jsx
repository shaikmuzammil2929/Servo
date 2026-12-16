import React, { useState } from 'react';
import { CITIES } from './data/mockData';
import { usePlatform } from './context/PlatformContext';
import SplashScreen from './components/SplashScreen';
import LoginScreen from './components/LoginScreen';
import Header from './components/Header';
import MenuDrawer from './components/MenuDrawer';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import FoodPage from './pages/FoodPage';
import RidesPage from './pages/RidesPage';
import HomeServicesPage from './pages/HomeServicesPage';
import SelfDrivePage from './pages/SelfDrivePage';
import CateringPage from './pages/CateringPage';
import RecentOrdersPage from './pages/RecentOrdersPage';
import TotalHistoryPage from './pages/TotalHistoryPage';
import OffersPage from './pages/OffersPage';
import ProfilePage from './pages/ProfilePage';
import PartnerApp from './partner/PartnerApp';
import AdminApp from './admin/AdminApp';

export default function App() {
  const { state, updateState, placeOrder } = usePlatform();
  const [appMode, setAppMode] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const m = params.get('mode');
    if (m === 'partner' || m === 'admin') return m;
    return 'customer';
  });
  const [stage, setStage] = useState('splash'); // 'splash' | 'login' | 'app'
  const [page, setPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const [showLocationModal, setShowLocationModal] = useState(false);

  if (appMode === 'partner') {
    return <PartnerApp onSwitchMode={setAppMode} />;
  }

  if (appMode === 'admin') {
    return <AdminApp onSwitchMode={setAppMode} />;
  }

  const user = state.user;
  const city = state.city;
  const orders = state.orders;

  if (stage === 'splash') {
    return (
      <div className="app-shell">
        <SplashScreen onGetStarted={() => setStage('login')} />
      </div>
    );
  }

  if (stage === 'login') {
    return (
      <div className="app-shell">
        <LoginScreen
          onLoginSuccess={({ name, phone }) => {
            updateState((prev) => ({ ...prev, user: { ...prev.user, name, phone } }));
            setStage('app');
          }}
        />
      </div>
    );
  }

  const showLocation = ['home', 'food', 'rides', 'services', 'selfdrive', 'catering'].includes(page);

  let headerSubTitle = null;
  if (page === 'history') {
    headerSubTitle = (
      <div>
        <div style={{ fontSize: 21, fontWeight: 800 }}>
          <i className="fa-solid fa-chart-simple" /> Total History
        </div>
        <div style={{ fontSize: 12, opacity: 0.92 }}>Your complete order &amp; booking history</div>
      </div>
    );
  } else if (page === 'offers') {
    headerSubTitle = (
      <div>
        <div style={{ fontSize: 21, fontWeight: 800 }}>🎁 Offers &amp; Deals</div>
        <div style={{ fontSize: 12, opacity: 0.92 }}>Exclusive offers across all services</div>
      </div>
    );
  } else if (page === 'profile') {
    headerSubTitle = (
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left', marginTop: 4 }}>
        <img
          src={user.avatar}
          alt={user.name}
          style={{ width: 64, height: 64, borderRadius: '50%', border: '2.5px solid #FFFFFF', objectFit: 'cover' }}
        />
        <div>
          <div style={{ fontSize: 19, fontWeight: 800 }}>
            {user.name} <i className="fa-solid fa-circle-check" style={{ color: '#8EF000', fontSize: 15 }} />
          </div>
          <div style={{ fontSize: 12.5, opacity: 0.95 }}>{user.phone}</div>
          <div style={{ fontSize: 12, opacity: 0.9 }}>{user.email}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Header
        user={user}
        city={city}
        unreadCount={unreadCount}
        showLocation={showLocation}
        headerSubTitle={headerSubTitle}
        onOpenMenu={() => setMenuOpen(true)}
        onOpenNotifications={() => {
          setShowNotifs(true);
          setUnreadCount(0);
        }}
        onOpenProfile={() => setPage('profile')}
        onOpenLocation={() => setShowLocationModal(true)}
        onGoHome={() => setPage('home')}
      />

      <div className="page-content">
        {page === 'home' && <HomePage onNavigate={setPage} />}
        {page === 'food' && <FoodPage onPlaceOrder={placeOrder} user={user} />}
        {page === 'rides' && <RidesPage onPlaceOrder={placeOrder} />}
        {page === 'services' && <HomeServicesPage onPlaceOrder={placeOrder} />}
        {page === 'selfdrive' && <SelfDrivePage city={city} onPlaceOrder={placeOrder} />}
        {page === 'catering' && <CateringPage onPlaceOrder={placeOrder} />}
        {page === 'orders' && (
          <RecentOrdersPage orders={orders} onBack={() => setPage('home')} onNavigate={setPage} />
        )}
        {page === 'history' && <TotalHistoryPage orders={orders} />}
        {page === 'offers' && <OffersPage onNavigate={setPage} />}
        {page === 'profile' && (
          <ProfilePage
            user={user}
            ordersCount={orders.length}
            onUpdateUser={(u) => updateState({ user: u })}
            onNavigate={setPage}
            onLogout={() => {
              setPage('home');
              setStage('login');
            }}
          />
        )}
      </div>

      <BottomNav activePage={page} onNavigate={setPage} />

      <MenuDrawer
        isOpen={menuOpen}
        user={user}
        onClose={() => setMenuOpen(false)}
        onNavigate={setPage}
        onSwitchMode={setAppMode}
      />

      {/* Notifications Sheet */}
      {showNotifs && (
        <div className="modal-backdrop" onClick={() => setShowNotifs(false)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 12 }}>Notifications</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {state.notifications.map((n) => (
                <div key={n.id} style={{ background: '#F0FDF4', borderRadius: 14, padding: 12 }}>
                  <strong style={{ color: '#15803D', fontSize: 13.5 }}>{n.title}</strong>
                  <p style={{ fontSize: 12.5, color: '#4B5563', marginTop: 2 }}>{n.message}</p>
                </div>
              ))}
            </div>
            <button className="btn-green" style={{ width: '100%', marginTop: 14 }} onClick={() => setShowNotifs(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Location Picker Sheet */}
      {showLocationModal && (
        <div className="modal-backdrop" onClick={() => setShowLocationModal(false)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 12 }}>Select City</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {CITIES.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    updateState({ city: c });
                    setShowLocationModal(false);
                  }}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 14,
                    border: city === c ? '2px solid #16A34A' : '1px solid #E5E7EB',
                    background: city === c ? '#F0FDF4' : '#FFFFFF',
                    textAlign: 'left',
                    fontWeight: 700,
                    fontSize: 14.5,
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>
                    <i className="fa-solid fa-location-dot" style={{ color: '#16A34A', marginRight: 8 }} />
                    {c}
                  </span>
                  {city === c && <i className="fa-solid fa-check" style={{ color: '#16A34A' }} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
