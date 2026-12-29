import { useState } from 'react';
import { useCart } from '../context/useCart';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  address: '',
  city: '',
  postalCode: '',
  paymentMethod: 'card',
};

export default function CheckoutPage({ onNavigatePage }) {
  const { items, total, count, clearCart } = useCart();
  const [form, setForm] = useState(INITIAL_FORM);
  const [orderRef, setOrderRef] = useState('');
  const [confirmedSummary, setConfirmedSummary] = useState(null);

  const shippingFee = total >= 5000 || total === 0 ? 0 : 250;
  const grandTotal = total + shippingFee;

  const handleSubmit = (e) => {
    e.preventDefault();
    const refCode = `NOIR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(refCode);
    setConfirmedSummary({ count, total: grandTotal, name: form.fullName });
    clearCart();
    setForm(INITIAL_FORM);
  };

  if (confirmedSummary) {
    return (
      <div className="subpage">
        <section className="page-hero">
          <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
            <p className="section-eyebrow" style={{ justifyContent: 'center' }}>Order Confirmed</p>
            <h1 className="page-hero__title">
              Thank You, <em>{confirmedSummary.name || 'Client'}</em>
            </h1>
            <p className="cart-confirmed__ref" style={{ display: 'inline-block', margin: 'var(--space-lg) 0' }}>
              Reference: {orderRef}
            </p>
            <p className="page-hero__subtitle" style={{ margin: '0 auto var(--space-2xl)' }}>
              {confirmedSummary.count} {confirmedSummary.count === 1 ? 'piece' : 'pieces'} · Total ₹{confirmedSummary.total.toLocaleString()}. This is a simulated portfolio checkout — no real payment was processed.
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onNavigatePage('/')}
            >
              Return to Storefront
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="subpage">
      <section className="page-hero">
        <div className="container">
          <p className="section-eyebrow">Private Client Dispatch</p>
          <h1 className="page-hero__title">
            Studio <em>Checkout</em>
          </h1>
        </div>
      </section>

      <section className="products-section" style={{ paddingTop: 'var(--space-xl)' }}>
        <div className="container">
          {items.length === 0 ? (
            <div className="collections-empty">
              <p>Your shopping bag is currently empty.</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => onNavigatePage('/collections')}
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <div className="checkout-page-grid">
              <form className="checkout-form" onSubmit={handleSubmit}>
                <h2 className="checkout-section-heading">Shipping Details</h2>

                <div className="checkout-field">
                  <label htmlFor="page-checkout-name">Full Name</label>
                  <input
                    id="page-checkout-name"
                    type="text"
                    required
                    placeholder="Aarav Mehta"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="page-checkout-email">Email</label>
                  <input
                    id="page-checkout-email"
                    type="email"
                    required
                    placeholder="client@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="page-checkout-address">Street Address</label>
                  <input
                    id="page-checkout-address"
                    type="text"
                    required
                    placeholder="14 Residency Road"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                  />
                </div>

                <div className="checkout-field-row">
                  <div className="checkout-field">
                    <label htmlFor="page-checkout-city">City</label>
                    <input
                      id="page-checkout-city"
                      type="text"
                      required
                      placeholder="Jodhpur"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                    />
                  </div>
                  <div className="checkout-field">
                    <label htmlFor="page-checkout-pin">PIN Code</label>
                    <input
                      id="page-checkout-pin"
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

                <button type="submit" className="checkout-btn" style={{ marginTop: 'var(--space-md)' }}>
                  Place Order — ₹{grandTotal.toLocaleString()}
                </button>
              </form>

              <aside className="checkout-order-box">
                <h2 className="checkout-section-heading">Order Summary ({count})</h2>
                <div className="checkout-order-items">
                  {items.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="checkout-order-item">
                      <img src={item.image} alt={item.name} />
                      <div>
                        <p className="cart-item__name" style={{ marginBottom: '0.2rem' }}>{item.name}</p>
                        <p className="cart-item__size" style={{ marginBottom: 0 }}>
                          Size {item.size} × {item.qty}
                        </p>
                      </div>
                      <span>₹{(item.price * item.qty).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="checkout-summary" style={{ marginTop: 'var(--space-lg)' }}>
                  <div className="checkout-summary__row">
                    <span>Subtotal</span>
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
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
