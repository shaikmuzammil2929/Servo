import React, { useState } from 'react';
import { FOOD_CATEGORIES, RESTAURANTS } from '../data/mockData';

export default function FoodPage({ onPlaceOrder, user }) {
  const [search, setSearch] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [nonVegOnly, setNonVegOnly] = useState(false);
  const [fastOnly, setFastOnly] = useState(false);
  const [activeCat, setActiveCat] = useState('all');
  const [selectedRes, setSelectedRes] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [paymentMode, setPaymentMode] = useState('UPI / Online');
  const [activeOrderTrack, setActiveOrderTrack] = useState(null);

  const filteredRestaurants = RESTAURANTS.filter((res) => {
    if (vegOnly && !res.isVegOnly) return false;
    if (nonVegOnly && res.isVegOnly) return false;
    if (fastOnly && !res.fastDelivery) return false;
    if (activeCat !== 'all' && res.category !== activeCat && !res.cuisines.includes(activeCat)) {
      return false;
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        res.name.toLowerCase().includes(q) ||
        res.cuisines.toLowerCase().includes(q) ||
        res.menu.some((m) => m.name.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const addToCart = (res, item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { ...item, restaurantName: res.name, restaurantImg: res.image, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = appliedCoupon === 'SAVE100' && subtotal >= 999 ? 100 : appliedCoupon === 'FOOD50' ? Math.min(150, Math.round(subtotal * 0.5)) : 0;
  const total = Math.max(0, subtotal - discount + (subtotal > 0 ? 25 : 0));

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const orderId = `#FO${Math.floor(10000 + Math.random() * 89999)}`;
    const newOrder = {
      id: orderId,
      type: 'Food',
      title: 'Food Order',
      subtitle: `${cart[0].restaurantName} • ${cartCount} Items`,
      amount: total,
      date: 'Just now',
      status: 'Preparing',
      rating: 4.8,
      actionLabel: 'Reorder',
      thumb: cart[0].restaurantImg,
    };
    onPlaceOrder(newOrder);
    setActiveOrderTrack(newOrder);
    setCart([]);
    setShowCart(false);
    setSelectedRes(null);
  };

  return (
    <div className="animate-fade-up" style={{ padding: '0 16px' }}>
      {/* Search + Cart Button */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
        <div className="search-box" style={{ flex: 1, padding: '10px 14px' }}>
          <i className="fa-solid fa-magnifying-glass" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for restaurants, dishes..."
          />
        </div>
        <button
          onClick={() => setShowCart(true)}
          style={{
            width: 46,
            height: 44,
            borderRadius: 14,
            background: '#ECFCCB',
            border: '1px solid #BEF264',
            color: '#15803D',
            fontSize: 17,
            position: 'relative',
            cursor: 'pointer',
          }}
          aria-label="Open Cart"
        >
          <i className="fa-solid fa-cart-shopping" />
          {cartCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: -5,
                right: -5,
                background: '#EF4444',
                color: '#FFFFFF',
                fontSize: 10,
                fontWeight: 800,
                width: 18,
                height: 18,
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Filter Pills */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 14 }}>
        <button
          className={`pill-btn ${vegOnly ? 'mint' : ''}`}
          onClick={() => {
            setVegOnly(!vegOnly);
            if (!vegOnly) setNonVegOnly(false);
          }}
        >
          <span style={{ color: '#16A34A' }}>🍃</span> Veg
        </button>
        <button
          className={`pill-btn ${nonVegOnly ? 'active' : ''}`}
          onClick={() => {
            setNonVegOnly(!nonVegOnly);
            if (!nonVegOnly) setVegOnly(false);
          }}
        >
          <span>🍗</span> Non-Veg
        </button>
        <button
          className={`pill-btn ${fastOnly ? 'mint' : ''}`}
          onClick={() => setFastOnly(!fastOnly)}
        >
          <i className="fa-solid fa-bolt" style={{ color: '#16A34A' }} /> Fast Delivery
        </button>
      </div>

      {/* Live Order Tracking Banner if order placed */}
      {activeOrderTrack && (
        <div
          style={{
            background: 'linear-gradient(135deg, #003594 0%, #16A34A 100%)',
            color: '#FFFFFF',
            borderRadius: 18,
            padding: '12px 14px',
            marginBottom: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.9 }}>
              Live Order {activeOrderTrack.id} • Preparing
            </div>
            <div style={{ fontSize: 14, fontWeight: 800 }}>{activeOrderTrack.subtitle}</div>
            <div style={{ fontSize: 11.5, opacity: 0.9 }}>Arriving in ~25 mins to {user.addresses[0].label}</div>
          </div>
          <button
            onClick={() => setActiveOrderTrack(null)}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              color: '#FFFFFF',
              borderRadius: 99,
              padding: '6px 10px',
              fontSize: 11,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Food Fest Offer Banner */}
      <div
        style={{
          background: 'linear-gradient(115deg, #14532D 0%, #22C55E 65%, #15803D 100%)',
          borderRadius: 20,
          padding: '16px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: '#FFFFFF',
          marginBottom: 10,
          boxShadow: '0 8px 20px rgba(21, 128, 61, 0.25)',
        }}
      >
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.15 }}>
            Food
            <br />
            Fest Offer
          </div>
          <span
            style={{
              display: 'inline-block',
              marginTop: 8,
              background: '#A3E635',
              color: '#0F172A',
              fontWeight: 800,
              fontSize: 12.5,
              padding: '5px 12px',
              borderRadius: 999,
            }}
          >
            Up to 50% OFF
          </span>
        </div>
        <img
          src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=260&auto=format&fit=crop&q=80"
          alt="Biryani Feast"
          style={{
            width: 132,
            height: 98,
            objectFit: 'cover',
            borderRadius: 16,
            border: '2px solid rgba(255,255,255,0.4)',
          }}
        />
      </div>

      {/* Category Chips */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '6px 0 12px' }}>
        {FOOD_CATEGORIES.map((cat) => {
          const isActive = activeCat === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              style={{
                minWidth: 64,
                padding: '10px 8px',
                borderRadius: 16,
                border: isActive ? '2px solid #004EC4' : '1px solid #E5E7EB',
                background: isActive ? '#003B99' : '#FFFFFF',
                color: isActive ? '#FFFFFF' : '#111827',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
                cursor: 'pointer',
                boxShadow: '0 3px 10px rgba(0,0,0,0.04)',
              }}
            >
              <span style={{ fontSize: 20 }}>
                {cat.icon ? <i className="fa-solid fa-utensils" /> : cat.emoji}
              </span>
              <span style={{ fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap' }}>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Popular Restaurants Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <h2 style={{ fontSize: 18, fontWeight: 800 }}>Popular Restaurants</h2>
        <button
          onClick={() => {
            setActiveCat('all');
            setVegOnly(false);
            setNonVegOnly(false);
            setFastOnly(false);
          }}
          style={{ border: 'none', background: 'none', color: '#15803D', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}
        >
          See All →
        </button>
      </div>

      {/* Restaurant Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
        {filteredRestaurants.map((res) => (
          <div
            key={res.id}
            onClick={() => setSelectedRes(res)}
            style={{
              background: '#FFFFFF',
              borderRadius: 18,
              padding: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.05)',
              border: '1px solid #F1F5F9',
              cursor: 'pointer',
            }}
          >
            <img
              src={res.image}
              alt={res.name}
              style={{ width: 82, height: 68, borderRadius: 12, objectFit: 'cover' }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                <h3 style={{ fontSize: 15, fontWeight: 800, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {res.name}
                </h3>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '4px 9px',
                    borderRadius: 999,
                    background: res.badgeType === 'green' ? '#16A34A' : '#DCFCE7',
                    color: res.badgeType === 'green' ? '#FFFFFF' : '#15803D',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {res.badge}
                </span>
              </div>
              <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>{res.cuisines}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 11.5, fontWeight: 700, marginTop: 6 }}>
                <span>
                  <i className="fa-solid fa-star" style={{ color: '#F59E0B' }} /> {res.rating} ({res.reviews})
                </span>
                <span style={{ color: '#4B5563' }}>
                  <i className="fa-solid fa-motorcycle" /> {res.time}
                </span>
                <span style={{ color: '#4B5563', marginLeft: 'auto' }}>
                  <i className="fa-solid fa-location-dot" style={{ color: '#004EC4' }} /> {res.distance}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Restaurant Menu Modal */}
      {selectedRes && (
        <div className="modal-backdrop" onClick={() => setSelectedRes(null)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 800 }}>{selectedRes.name}</h2>
                <div style={{ fontSize: 12.5, color: '#6B7280' }}>
                  {selectedRes.cuisines} • {selectedRes.time}
                </div>
              </div>
              <button
                onClick={() => setSelectedRes(null)}
                style={{ border: 'none', background: '#F1F5F9', width: 34, height: 34, borderRadius: '50%', cursor: 'pointer' }}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {selectedRes.menu.map((item) => {
                const inCart = cart.find((c) => c.id === item.id);
                return (
                  <div
                    key={item.id}
                    style={{
                      border: '1px solid #E5E7EB',
                      borderRadius: 16,
                      padding: 12,
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span
                          style={{
                            width: 14,
                            height: 14,
                            border: `1.5px solid ${item.veg ? '#16A34A' : '#DC2626'}`,
                            display: 'grid',
                            placeItems: 'center',
                            borderRadius: 3,
                          }}
                        >
                          <span
                            style={{
                              width: 7,
                              height: 7,
                              borderRadius: '50%',
                              background: item.veg ? '#16A34A' : '#DC2626',
                            }}
                          />
                        </span>
                        <strong style={{ fontSize: 14.5 }}>{item.name}</strong>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 800, color: '#0F172A', marginTop: 4 }}>
                        ₹{item.price}
                      </div>
                      <p style={{ fontSize: 12, color: '#6B7280', marginTop: 3 }}>{item.desc}</p>
                      <div style={{ fontSize: 11, color: '#004EC4', marginTop: 4 }}>
                        Add-ons: {item.addons.join(', ')}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      {inCart ? (
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            background: '#16A34A',
                            color: '#FFFFFF',
                            borderRadius: 99,
                            padding: '6px 10px',
                            fontWeight: 800,
                          }}
                        >
                          <button
                            onClick={() => updateQty(item.id, -1)}
                            style={{ border: 'none', background: 'none', color: '#FFFFFF', cursor: 'pointer', fontWeight: 800 }}
                          >
                            −
                          </button>
                          <span>{inCart.qty}</span>
                          <button
                            onClick={() => updateQty(item.id, 1)}
                            style={{ border: 'none', background: 'none', color: '#FFFFFF', cursor: 'pointer', fontWeight: 800 }}
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addToCart(selectedRes, item)}
                          style={{
                            border: '1.5px solid #16A34A',
                            background: '#F0FDF4',
                            color: '#15803D',
                            borderRadius: 99,
                            padding: '7px 14px',
                            fontWeight: 800,
                            fontSize: 13,
                            cursor: 'pointer',
                          }}
                        >
                          + Add
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {cartCount > 0 && (
              <button
                className="btn-green"
                style={{ width: '100%', marginTop: 16 }}
                onClick={() => {
                  setSelectedRes(null);
                  setShowCart(true);
                }}
              >
                View Cart ({cartCount} items) • ₹{subtotal}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Cart & Checkout Modal */}
      {showCart && (
        <div className="modal-backdrop" onClick={() => setShowCart(false)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h2 style={{ fontSize: 20, fontWeight: 800 }}>Your Cart</h2>
              <button
                onClick={() => setShowCart(false)}
                style={{ border: 'none', background: '#F1F5F9', width: 34, height: 34, borderRadius: '50%', cursor: 'pointer' }}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            {cart.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#6B7280', padding: '24px 0' }}>
                Your cart is empty. Add delicious dishes from any restaurant!
              </p>
            ) : (
              <>
                {cart.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 0',
                      borderBottom: '1px solid #F1F5F9',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{item.name}</div>
                      <div style={{ fontSize: 12, color: '#6B7280' }}>{item.restaurantName}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#F1F5F9', borderRadius: 99, padding: '4px 10px' }}>
                        <button onClick={() => updateQty(item.id, -1)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 800 }}>
                          −
                        </button>
                        <span style={{ fontWeight: 700 }}>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 800 }}>
                          +
                        </button>
                      </div>
                      <strong style={{ minWidth: 52, textAlign: 'right' }}>₹{item.price * item.qty}</strong>
                    </div>
                  </div>
                ))}

                {/* Coupon */}
                <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="Coupon (FOOD50 or SAVE100)"
                    style={{
                      flex: 1,
                      padding: '10px 12px',
                      borderRadius: 12,
                      border: '1px solid #D1D5DB',
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  />
                  <button
                    onClick={() => setAppliedCoupon(couponCode)}
                    style={{
                      background: '#004EC4',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: 12,
                      padding: '0 16px',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    Apply
                  </button>
                </div>

                {/* Delivery Address & Payment */}
                <div style={{ marginTop: 14, padding: 12, background: '#F8FAFC', borderRadius: 14, fontSize: 12.5 }}>
                  <div>
                    <strong>Deliver to:</strong> {user.addresses[0].address}
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                    {['UPI / Online', 'Sarvo Wallet', 'Cash on Delivery'].map((pm) => (
                      <button
                        key={pm}
                        className={`pill-btn ${paymentMode === pm ? 'active' : ''}`}
                        onClick={() => setPaymentMode(pm)}
                        style={{ fontSize: 11, padding: '5px 10px' }}
                      >
                        {pm}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: 14, fontSize: 13.5 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span>Item Total</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span>Delivery Fee</span>
                    <span>₹25</span>
                  </div>
                  {discount > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#16A34A', fontWeight: 700, marginBottom: 4 }}>
                      <span>Coupon Discount ({appliedCoupon})</span>
                      <span>−₹{discount}</span>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 800, marginTop: 8 }}>
                    <span>Total Payable</span>
                    <span>₹{total}</span>
                  </div>
                </div>

                <button className="btn-green" style={{ width: '100%', marginTop: 16 }} onClick={handleCheckout}>
                  Place Order • ₹{total} <i className="fa-solid fa-arrow-right" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
