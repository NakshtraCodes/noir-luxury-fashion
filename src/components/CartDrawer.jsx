import { useState, useEffect } from 'react';
import { useCart } from '../context/useCart';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  address: '',
  city: '',
  postalCode: '',
  paymentMethod: 'card',
};

export default function CartDrawer({ onOpenCheckoutPage }) {
  const { items, isOpen, setIsOpen, removeItem, updateQty, clearCart, total, count } = useCart();
  const [step, setStep] = useState('cart'); // 'cart' | 'checkout' | 'confirmed'
  const [form, setForm] = useState(INITIAL_FORM);
  const [orderRef, setOrderRef] = useState('');
  const [orderSummary, setOrderSummary] = useState({ count: 0, total: 0 });

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, setIsOpen]);

  const handleClose = () => {
    setIsOpen(false);
    if (step === 'confirmed') {
      setTimeout(() => setStep('cart'), 350);
    }
  };

  const shippingFee = total >= 5000 || total === 0 ? 0 : 250;
  const grandTotal = total + shippingFee;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setOrderRef(`NOIR-2026-${randomCode}`);
    setOrderSummary({ count, total: grandTotal });
    clearCart();
    setForm(INITIAL_FORM);
    setStep('confirmed');
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`cart-overlay${isOpen ? ' open' : ''}`}
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className={`cart-drawer${isOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="cart-drawer__header">
          <div>
            <span className="cart-drawer__title">
              {step === 'checkout' ? 'Checkout' : step === 'confirmed' ? 'Order Confirmed' : 'Your Cart'}
            </span>
            {step === 'cart' && (
              <span className="cart-drawer__count">({count} {count === 1 ? 'item' : 'items'})</span>
            )}
          </div>
          <button
            type="button"
            className="cart-drawer__close"
            onClick={handleClose}
            aria-label="Close cart"
            id="cart-close-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="cart-drawer__body">
          {step === 'confirmed' ? (
            <div className="cart-confirmed">
              <span className="cart-confirmed__mark" aria-hidden="true">✦</span>
              <p className="cart-confirmed__eyebrow">Thank You</p>
              <h3 className="cart-confirmed__title">Your Order is Placed</h3>
              <p className="cart-confirmed__ref">Reference: {orderRef}</p>
              <p className="cart-confirmed__text">
                {orderSummary.count} {orderSummary.count === 1 ? 'piece' : 'pieces'} · Total ₹{orderSummary.total.toLocaleString()}
              </p>
              <p className="cart-confirmed__note">
                Our studio is preparing your garment package. This is a front-end portfolio checkout — no real charge was made.
              </p>
              <button
                type="button"
                className="checkout-btn"
                onClick={() => {
                  setStep('cart');
                  setIsOpen(false);
                }}
              >
                Continue Exploring
              </button>
            </div>
          ) : step === 'checkout' && items.length > 0 ? (
            <form id="checkout-form" className="checkout-form" onSubmit={handlePlaceOrder}>
              <button
                type="button"
                className="checkout-back-btn"
                onClick={() => setStep('cart')}
              >
                ← Back to Bag
              </button>

              <div className="checkout-summary">
                <div className="checkout-summary__row">
                  <span>Pieces ({count})</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
                <div className="checkout-summary__row">
                  <span>Shipping</span>
                  <span>{shippingFee === 0 ? 'Complimentary' : `₹${shippingFee}`}</span>
                </div>
                <div className="checkout-summary__row checkout-summary__row--total">
                  <span>Total</span>
                  <span>₹{grandTotal.toLocaleString()}</span>
                </div>
              </div>

              <div className="checkout-field">
                <label htmlFor="checkout-name">Full Name</label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  placeholder="Aarav Mehta"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="checkout-email">Email</label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  placeholder="client@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="checkout-address">Street Address</label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  placeholder="14 Residency Road"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
              </div>

              <div className="checkout-field-row">
                <div className="checkout-field">
                  <label htmlFor="checkout-city">City</label>
                  <input
                    id="checkout-city"
                    type="text"
                    required
                    placeholder="Jodhpur"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                  />
                </div>
                <div className="checkout-field">
                  <label htmlFor="checkout-pin">PIN Code</label>
                  <input
                    id="checkout-pin"
                    type="text"
                    required
                    placeholder="342001"
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                  />
                </div>
              </div>

              <div className="checkout-field">
                <span className="checkout-label">Payment Method</span>
                <div className="checkout-methods">
                  {[
                    { id: 'card', label: 'Card' },
                    { id: 'upi', label: 'UPI' },
                    { id: 'cod', label: 'Cash on Delivery' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`checkout-method${form.paymentMethod === m.id ? ' active' : ''}`}
                      onClick={() => setForm({ ...form, paymentMethod: m.id })}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="cart-empty">
              <span className="cart-empty__icon" aria-hidden="true">◻</span>
              <p className="cart-empty__title">Your cart is empty</p>
              <p className="cart-empty__text">
                Discover our curated collection and add pieces that speak to you.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.id}-${item.size}`} className="cart-item">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item__img"
                />
                <div className="cart-item__info">
                  <p className="cart-item__category">{item.category}</p>
                  <p className="cart-item__name">{item.name}</p>
                  <p className="cart-item__size">Size: {item.size}</p>

                  <div className="cart-item__controls">
                    {/* Qty control */}
                    <div className="qty-control" aria-label={`Quantity for ${item.name}`}>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateQty(item.id, item.size, -1)}
                        aria-label="Decrease quantity"
                        id={`qty-dec-${item.id}-${item.size}`}
                      >
                        −
                      </button>
                      <span className="qty-value">{item.qty}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateQty(item.id, item.size, 1)}
                        aria-label="Increase quantity"
                        id={`qty-inc-${item.id}-${item.size}`}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="cart-item__remove"
                      onClick={() => removeItem(item.id, item.size)}
                      aria-label={`Remove ${item.name} from cart`}
                      id={`remove-${item.id}-${item.size}`}
                    >
                      Remove
                    </button>
                  </div>

                  <p className="cart-item__price">₹{(item.price * item.qty).toLocaleString()}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="cart-drawer__footer">
            {step === 'cart' ? (
              <>
                <div className="cart-subtotal">
                  <span className="cart-subtotal__label">Subtotal</span>
                  <span className="cart-subtotal__amount">₹{total.toLocaleString()}</span>
                </div>
                <p className="cart-note">
                  {total >= 5000
                    ? 'Complimentary express shipping unlocked ✦'
                    : `Add ₹${(5000 - total).toLocaleString()} more for complimentary shipping`}
                </p>
                <button
                  type="button"
                  className="checkout-btn"
                  id="checkout-btn"
                  aria-label={`Proceed to checkout — ₹${total.toLocaleString()}`}
                  onClick={() => setStep('checkout')}
                >
                  Proceed to Checkout
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ marginLeft: '0.5rem' }}
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
                {onOpenCheckoutPage && (
                  <button
                    type="button"
                    className="modal-fullpage-btn"
                    style={{ marginTop: 'var(--space-sm)' }}
                    onClick={() => {
                      setIsOpen(false);
                      onOpenCheckoutPage();
                    }}
                  >
                    Open Full Checkout Page →
                  </button>
                )}
              </>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="checkout-btn"
                id="place-order-btn"
              >
                Place Order — ₹{grandTotal.toLocaleString()}
              </button>
            )}
          </div>
        )}
      </aside>
    </>
  );
}
