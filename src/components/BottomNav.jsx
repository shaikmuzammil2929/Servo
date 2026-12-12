import React from 'react';

const HOME_TABS = [
  { id: 'home', label: 'Home', icon: 'fa-house', color: '#FFFFFF' },
  { id: 'food', label: 'Food', icon: 'fa-utensils', color: '#F97316' },
  { id: 'rides', label: 'Rides', icon: 'fa-car', color: '#0284C7' },
  { id: 'services', label: 'Home Services', icon: 'fa-wrench', color: '#7C3AED' },
  { id: 'selfdrive', label: 'Self-Drive Cars', icon: 'fa-car-side', color: '#0EA5E9' },
  { id: 'catering', label: 'Catering', icon: 'fa-bell-concierge', color: '#E11D48' },
];

export default function BottomNav({ activePage, onNavigate }) {
  if (activePage === 'home') {
    return (
      <nav className="bottom-nav-home" aria-label="Main navigation">
        {HOME_TABS.map((tab) => {
          const isActive = activePage === tab.id;
          return (
            <button
              key={tab.id}
              className={`nav-item-home ${isActive ? 'active' : ''}`}
              onClick={() => onNavigate(tab.id)}
            >
              <div className="nav-icon-box" style={{ color: isActive ? '#FFFFFF' : tab.color }}>
                <i className={`fa-solid ${tab.icon}`} />
              </div>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    );
  }

  const lightTabs =
    activePage === 'profile'
      ? [
          { id: 'home', label: 'Home', icon: 'fa-house' },
          { id: 'food', label: 'Food', icon: 'fa-utensils' },
          { id: 'rides', label: 'Rides', icon: 'fa-car' },
          { id: 'services', label: 'Home Services', icon: 'fa-wrench' },
          { id: 'selfdrive', label: 'Self Cars', icon: 'fa-car-side' },
          { id: 'profile', label: 'Profile', icon: 'fa-user' },
        ]
      : [
          { id: 'home', label: 'Home', icon: 'fa-house' },
          { id: 'food', label: 'Food', icon: 'fa-utensils' },
          { id: 'rides', label: 'Rides', icon: 'fa-car' },
          { id: 'services', label: 'Home Services', icon: 'fa-wrench' },
          { id: 'selfdrive', label: 'Self Cars', icon: 'fa-car-side' },
          { id: 'catering', label: 'Catering', icon: 'fa-bell-concierge' },
        ];

  return (
    <nav className="bottom-nav-light" aria-label="Service navigation">
      {lightTabs.map((tab) => {
        const isActive = activePage === tab.id;
        return (
          <button
            key={tab.id}
            className={`nav-item-light ${isActive ? 'active' : ''}`}
            onClick={() => onNavigate(tab.id)}
          >
            <i className={`fa-solid ${tab.icon}`} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
