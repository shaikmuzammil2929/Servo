import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  CATERING_PROVIDERS,
  HOME_SERVICES_LIST,
  INITIAL_ORDERS,
  OFFERS_LIST,
  RESTAURANTS,
  RIDE_VEHICLES,
  SELF_DRIVE_CARS,
  USER_DEFAULT,
} from '../data/mockData';

const STORAGE_KEY = 'sarvo_platform_state_v1';

const INITIAL_PARTNERS = [
  {
    id: 'PRT-101',
    name: 'Ramesh Rao',
    businessName: 'Paradise Biryani',
    category: 'Restaurant',
    email: 'ramesh@paradise.in',
    phone: '+91 98480 11122',
    city: 'Hyderabad',
    status: 'Approved',
    online: true,
    earnings: 48250,
    rating: 4.6,
    docs: 'FSSAI: 13621011000421 • GST Verified',
  },
  {
    id: 'PRT-102',
    name: 'Vikram Singh',
    businessName: 'Bike & Auto Ride Partner',
    category: 'Ride Driver',
    email: 'vikram.rides@sarvo.in',
    phone: '+91 98480 22233',
    city: 'Hyderabad',
    status: 'Approved',
    online: true,
    earnings: 18400,
    rating: 4.8,
    docs: 'DL: TS09-2019004512 • RC & Insurance Verified',
  },
  {
    id: 'PRT-103',
    name: 'Suresh Verma',
    businessName: 'ProFix Plumbing & AC',
    category: 'Home Service',
    email: 'suresh.pro@sarvo.in',
    phone: '+91 98480 33344',
    city: 'Hyderabad',
    status: 'Pending',
    online: false,
    earnings: 12900,
    rating: 4.8,
    docs: 'Aadhaar KYC + ITI Certificate Submitted',
  },
  {
    id: 'PRT-104',
    name: 'Karthik Reddy',
    businessName: 'Deccan Self-Drive Fleet',
    category: 'Car Owner',
    email: 'karthik.cars@sarvo.in',
    phone: '+91 98480 44455',
    city: 'Hyderabad',
    status: 'Approved',
    online: true,
    earnings: 64500,
    rating: 4.7,
    docs: 'Commercial Permit + RC + Insurance Verified',
  },
  {
    id: 'PRT-105',
    name: 'Ananya Sharma',
    businessName: 'Royal Feast Catering',
    category: 'Catering',
    email: 'ananya@royalfeast.in',
    phone: '+91 98480 55566',
    city: 'Hyderabad',
    status: 'Pending',
    online: true,
    earnings: 92000,
    rating: 4.9,
    docs: 'FSSAI Catering Licence Submitted',
  },
];

const INITIAL_CUSTOMERS = [
  {
    id: 'CUS-1001',
    name: 'John Kumar',
    email: 'johnkumar@gmail.com',
    phone: '+91 98765 43210',
    city: 'Hyderabad',
    orders: 36,
    wallet: 1250,
    status: 'Active',
  },
  {
    id: 'CUS-1002',
    name: 'Priya Nair',
    email: 'priya.nair@gmail.com',
    phone: '+91 98111 22334',
    city: 'Hyderabad',
    orders: 19,
    wallet: 640,
    status: 'Active',
  },
  {
    id: 'CUS-1003',
    name: 'Arjun Mehta',
    email: 'arjun.m@gmail.com',
    phone: '+91 97001 55667',
    city: 'Bengaluru',
    orders: 11,
    wallet: 320,
    status: 'Active',
  },
];

const INITIAL_WITHDRAWALS = [
  {
    id: 'WDR-501',
    partnerName: 'Paradise Biryani',
    category: 'Restaurant',
    amount: 14500,
    bank: 'HDFC •••• 4821 (HDFC0001234)',
    date: '16 Dec 2026',
    status: 'Pending',
  },
  {
    id: 'WDR-502',
    partnerName: 'Deccan Self-Drive Fleet',
    category: 'Car Owner',
    amount: 22000,
    bank: 'ICICI •••• 9912 (ICIC0000512)',
    date: '15 Dec 2026',
    status: 'Pending',
  },
  {
    id: 'WDR-503',
    partnerName: 'Vikram Singh',
    category: 'Ride Driver',
    amount: 4200,
    bank: 'SBI •••• 3310 (SBIN0004511)',
    date: '14 Dec 2026',
    status: 'Paid',
  },
];

const INITIAL_COMMISSIONS = {
  food: 18,
  bike: 12,
  auto: 15,
  cab: 18,
  services: 20,
  selfdrive: 15,
  catering: 12,
};

const INITIAL_BANNERS = [
  {
    id: 'BNR-1',
    title: 'All Your Daily Needs in One App!',
    service: 'Home',
    active: true,
    bg: './images/hero-home.png',
  },
  {
    id: 'BNR-2',
    title: 'Food Fest Offer - Up to 50% OFF',
    service: 'Food',
    active: true,
    bg: './images/hero-food.png',
  },
  {
    id: 'BNR-3',
    title: 'Flat 50% OFF on Your First Food Order',
    service: 'Offers',
    active: true,
    bg: './images/hero-offers.png',
  },
];

const INITIAL_TICKETS = [
  {
    id: 'TKT-301',
    user: 'John Kumar',
    subject: 'Delay in parcel #PC34521 tracking update',
    service: 'Parcel',
    status: 'Open',
    date: '16 Dec 2026',
  },
  {
    id: 'TKT-302',
    user: 'Priya Nair',
    subject: 'Coupon SAVE100 discount query',
    service: 'Food',
    status: 'In Progress',
    date: '15 Dec 2026',
  },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'NTF-1',
    target: 'Customers',
    title: '50% OFF Food Fest!',
    message: 'Use code FOOD50 on your next order from Paradise Biryani or Domino’s Pizza.',
    date: 'Just now',
  },
  {
    id: 'NTF-2',
    target: 'Customers',
    title: 'Parcel #PC34521 In Transit',
    message: 'Your Hyderabad → Warangal parcel is out for delivery.',
    date: '1h ago',
  },
];

const DEFAULT_STATE = {
  user: USER_DEFAULT,
  city: 'Hyderabad',
  orders: INITIAL_ORDERS,
  restaurants: RESTAURANTS,
  rideVehicles: RIDE_VEHICLES,
  homeServices: HOME_SERVICES_LIST,
  cars: SELF_DRIVE_CARS,
  cateringProviders: CATERING_PROVIDERS,
  offers: OFFERS_LIST.map((o) => ({ ...o, active: true })),
  partners: INITIAL_PARTNERS,
  customers: INITIAL_CUSTOMERS,
  withdrawals: INITIAL_WITHDRAWALS,
  commissions: INITIAL_COMMISSIONS,
  banners: INITIAL_BANNERS,
  tickets: INITIAL_TICKETS,
  notifications: INITIAL_NOTIFICATIONS,
  settings: {
    brandName: 'Sarvo',
    tagline: 'One tap, every service',
    supportPhone: '1800-120-SARVO',
    supportEmail: 'support@sarvoapp.in',
    referralBonus: 100,
    servicesEnabled: {
      food: true,
      rides: true,
      services: true,
      selfdrive: true,
      catering: true,
    },
  },
};

const PlatformContext = createContext(null);

export function PlatformProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_STATE, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setState({ ...DEFAULT_STATE, ...JSON.parse(e.newValue) });
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const updateState = (updater) => {
    setState((prev) => (typeof updater === 'function' ? updater(prev) : { ...prev, ...updater }));
  };

  const placeOrder = (newOrder) => {
    setState((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      user: {
        ...prev.user,
        totalSpent: prev.user.totalSpent + (newOrder.amount || 0),
      },
    }));
  };

  const updateOrderStatus = (orderId, status) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }));
  };

  const addPartner = (partner) => {
    setState((prev) => ({
      ...prev,
      partners: [partner, ...prev.partners],
    }));
  };

  const updatePartnerStatus = (partnerId, status, extra = {}) => {
    setState((prev) => ({
      ...prev,
      partners: prev.partners.map((p) => (p.id === partnerId ? { ...p, status, ...extra } : p)),
    }));
  };

  const addRestaurant = (restaurant) => {
    setState((prev) => ({
      ...prev,
      restaurants: [restaurant, ...prev.restaurants],
    }));
  };

  const addMenuItem = (restaurantId, item) => {
    setState((prev) => ({
      ...prev,
      restaurants: prev.restaurants.map((r) =>
        r.id === restaurantId ? { ...r, menu: [item, ...r.menu] } : r
      ),
    }));
  };

  const addCar = (car) => {
    setState((prev) => ({
      ...prev,
      cars: [car, ...prev.cars],
    }));
  };

  const addOffer = (offer) => {
    setState((prev) => ({
      ...prev,
      offers: [offer, ...prev.offers],
    }));
  };

  const toggleOfferActive = (offerId) => {
    setState((prev) => ({
      ...prev,
      offers: prev.offers.map((o) => (o.id === offerId ? { ...o, active: !o.active } : o)),
    }));
  };

  const pushNotification = (notif) => {
    setState((prev) => ({
      ...prev,
      notifications: [notif, ...prev.notifications],
    }));
  };

  const addWithdrawal = (withdrawal) => {
    setState((prev) => ({
      ...prev,
      withdrawals: [withdrawal, ...prev.withdrawals],
    }));
  };

  const updateWithdrawalStatus = (id, status) => {
    setState((prev) => ({
      ...prev,
      withdrawals: prev.withdrawals.map((w) => (w.id === id ? { ...w, status } : w)),
    }));
  };

  return (
    <PlatformContext.Provider
      value={{
        state,
        updateState,
        placeOrder,
        updateOrderStatus,
        addPartner,
        updatePartnerStatus,
        addRestaurant,
        addMenuItem,
        addCar,
        addOffer,
        toggleOfferActive,
        pushNotification,
        addWithdrawal,
        updateWithdrawalStatus,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider');
  return ctx;
}
