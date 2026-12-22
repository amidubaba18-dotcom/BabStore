import React, { useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [shippingMethod, setShippingMethod] = useState('Standard');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');
  const [phone, setPhone] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const paymentOptions = [
    { label: 'Credit Card', icon: '💳' },
    { label: 'Apple Pay', icon: '' },
    { label: 'PayPal', icon: 'P' },
  ];

  const navigate = useNavigate();
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const orderReference = useId().replace(/:/g, '').toUpperCase();
  const orderId = `ORD-${orderReference.slice(-6).padStart(6, '0')}`;

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchMove = (event) => {
    touchEndX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current < -100) {
      navigate(-1);
    }
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const isCartEmpty = items.length === 0;
  const calculatedShipping = shippingMethod === 'Express' ? 9.99 : subtotal >= 150 ? 0 : 5.0;
  const shipping = shippingMethod === 'Pickup' ? 0 : calculatedShipping;
  const discount = promoApplied ? subtotal * 0.4 : 0;
  const orderTotal = Math.max(0, subtotal + shipping - discount);

  const panelClass = 'rounded-3xl border border-zinc-200/80 bg-white p-5 sm:p-6 shadow-sm';
  const labelClass = 'mb-2 block text-sm font-medium text-zinc-800';
  const inputClass =
    'w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-[15px] text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100';
  const choiceClass = (active) =>
    `flex-1 min-w-[112px] rounded-2xl px-4 py-3.5 text-sm font-semibold transition ${
      active
        ? 'bg-zinc-900 text-white shadow-sm'
        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
    }`;

  const isAddressValid = () => {
    if (shippingMethod === 'Pickup') return true;
    return (
      address.trim().length > 5 &&
      city.trim().length > 1 &&
      postalCode.trim().length > 2 &&
      country.trim().length > 1 &&
      phone.trim().length > 6
    );
  };

  const isCardValid = () => {
    if (paymentMethod !== 'Credit Card') return true;
    const normalizedNumber = cardNumber.replace(/\D/g, '');
    return (
      cardName.trim().length > 0 &&
      normalizedNumber.length >= 15 &&
      expiry.trim().length > 0 &&
      cvc.trim().length >= 3
    );
  };

  const handlePromoApply = () => {
    if (promoApplied) {
      setPromoError('Promo already applied.');
      return;
    }
    if (promoCode.trim().toUpperCase() === 'ADJ3AK') {
      setPromoApplied(true);
      setPromoError('');
      return;
    }
    setPromoError('Invalid code.');
  };

  const handleReviewOrder = () => {
    if (isCartEmpty) return;
    if (!isAddressValid()) {
      setPaymentError('Please complete your delivery details before continuing.');
      return;
    }
    if (!isCardValid()) {
      setPaymentError('Please complete your payment details to proceed.');
      return;
    }
    setPaymentError('');
    setShowConfirmation(true);
  };

  const handleConfirmPayment = () => {
    setShowConfirmation(false);
    setIsSubmitting(true);
    setTimeout(() => {
      clearCart();
      setOrderPlaced(true);
      setIsSubmitting(false);
    }, 1200);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-[#F6F7F9] px-4 py-16 sm:px-6 flex items-center justify-center">
        <div className="w-full max-w-md rounded-[32px] bg-white p-8 sm:p-10 text-center shadow-sm border border-zinc-200/80">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-3xl text-emerald-600">
            ✓
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-600 mb-3">Order confirmed</p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">Payment successful</h1>
          <p className="mt-4 text-[15px] leading-7 text-zinc-500">
            Your order <span className="font-semibold text-zinc-900">{orderId}</span> has been placed. We&apos;ll send a shipping confirmation soon.
          </p>
          <button
            onClick={() => navigate('/shop')}
            className="mt-8 w-full rounded-2xl bg-zinc-900 px-6 py-4 text-[15px] font-semibold text-white transition hover:bg-zinc-800"
          >
            Continue shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen bg-[#F6F7F9] text-zinc-900 px-4 pt-5 sm:px-6 md:pt-8 ${isCartEmpty ? 'pb-10' : 'pb-32 lg:pb-12'}`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm active:scale-95 transition"
              aria-label="Go back"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-600">Babstore</p>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900">Your cart</h1>
            </div>
          </div>
          <div className="rounded-full bg-white border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 shadow-sm">
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </div>
        </div>

        {isCartEmpty ? (
          <div className="mt-8 rounded-[32px] border border-zinc-200/80 bg-white p-10 sm:p-14 text-center shadow-sm">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-zinc-100 text-zinc-400">
              <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-zinc-900">Your cart is empty</h2>
            <p className="mt-3 text-[15px] leading-7 text-zinc-500 max-w-sm mx-auto">
              Add your favorite gear and it will show up here, ready for checkout.
            </p>
            <button
              onClick={() => navigate('/shop')}
              className="mt-8 inline-flex items-center justify-center rounded-2xl bg-zinc-900 px-8 py-4 text-[15px] font-semibold text-white transition hover:bg-zinc-800"
            >
              Shop products
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.85fr)] lg:items-start">
            <main className="space-y-6">
              {/* Cart items */}
              <section className={panelClass}>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div>
                    <h2 className="text-lg font-semibold text-zinc-900">Cart items</h2>
                    <p className="text-sm text-zinc-500 mt-1">Review your picks before checkout.</p>
                  </div>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-sm font-medium text-zinc-500 hover:text-red-500 transition"
                  >
                    Clear
                  </button>
                </div>

                <div className="space-y-4">
                  {items.map((item) => (
                    <article
                      key={item.id}
                      className="flex gap-4 rounded-2xl border border-zinc-100 bg-zinc-50/70 p-3 sm:p-4"
                    >
                      <div className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 rounded-2xl bg-white border border-zinc-100 p-2 flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="max-h-full max-w-full object-contain mix-blend-multiply"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-400">
                              {item.category || 'Product'}
                            </p>
                            <h3 className="mt-1 text-base sm:text-[17px] font-semibold text-zinc-900 leading-snug">
                              {item.name}
                            </h3>
                            <p className="mt-1 text-sm text-zinc-500">${item.price.toFixed(2)} each</p>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="shrink-0 rounded-full p-2 text-zinc-400 hover:bg-white hover:text-red-500 transition"
                            aria-label={`Remove ${item.name}`}
                          >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-3">
                          <div className="inline-flex items-center rounded-full border border-zinc-200 bg-white p-1">
                            <button
                              onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                              className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 hover:bg-zinc-100 active:scale-95 transition"
                              aria-label={`Decrease quantity of ${item.name}`}
                            >
                              −
                            </button>
                            <span className="w-9 text-center text-sm font-semibold text-zinc-900">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 hover:bg-zinc-100 active:scale-95 transition"
                              aria-label={`Increase quantity of ${item.name}`}
                            >
                              +
                            </button>
                          </div>
                          <p className="text-base sm:text-lg font-semibold text-zinc-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* Delivery */}
              <section className={panelClass}>
                <div className="mb-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-600">Step 1</p>
                  <h2 className="mt-2 text-lg font-semibold text-zinc-900">Delivery details</h2>
                  <p className="mt-1 text-sm text-zinc-500">Choose how you want to receive your order.</p>
                </div>

                <div className="flex gap-3 overflow-x-auto pb-1">
                  {['Standard', 'Express', 'Pickup'].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setShippingMethod(method)}
                      className={choiceClass(shippingMethod === method)}
                    >
                      {method}
                    </button>
                  ))}
                </div>

                <div className="mt-5">
                  {shippingMethod === 'Pickup' ? (
                    <div className="rounded-2xl bg-zinc-50 border border-zinc-200 px-4 py-4 text-sm text-zinc-600">
                      <p className="font-semibold text-zinc-900">In-store pickup</p>
                      <p className="mt-1 leading-6">Your order will be ready for pickup. We&apos;ll confirm the details after payment.</p>
                    </div>
                  ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label className={labelClass} htmlFor="address">Street address</label>
                        <input
                          id="address"
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="123 Main Street"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor="city">City</label>
                        <input
                          id="city"
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Accra"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor="postalCode">Postal code</label>
                        <input
                          id="postalCode"
                          type="text"
                          value={postalCode}
                          onChange={(e) => setPostalCode(e.target.value)}
                          placeholder="00233"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor="country">Country</label>
                        <input
                          id="country"
                          type="text"
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          placeholder="Country"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor="phone">Phone number</label>
                        <input
                          id="phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+233 00 000 0000"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* Payment */}
              <section className={panelClass}>
                <div className="mb-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-600">Step 2</p>
                  <h2 className="mt-2 text-lg font-semibold text-zinc-900">Payment</h2>
                  <p className="mt-1 text-sm text-zinc-500">Select a payment method and enter your details.</p>
                </div>

                <div className="flex gap-3 overflow-x-auto pb-1">
                  {paymentOptions.map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setPaymentMethod(opt.label)}
                      className={choiceClass(paymentMethod === opt.label)}
                    >
                      <span className="mr-2" aria-hidden="true">{opt.icon}</span>
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="mt-5">
                  {paymentMethod === 'Credit Card' ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label className={labelClass} htmlFor="cardName">Cardholder name</label>
                        <input
                          id="cardName"
                          type="text"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          placeholder="Name on card"
                          className={inputClass}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelClass} htmlFor="cardNumber">Card number</label>
                        <input
                          id="cardNumber"
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="0000 0000 0000 0000"
                          maxLength="19"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor="expiry">Expiry date</label>
                        <input
                          id="expiry"
                          type="text"
                          value={expiry}
                          onChange={(e) => setExpiry(e.target.value)}
                          placeholder="MM/YY"
                          maxLength="5"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor="cvc">CVC</label>
                        <input
                          id="cvc"
                          type="password"
                          value={cvc}
                          onChange={(e) => setCvc(e.target.value)}
                          placeholder="123"
                          maxLength="4"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-zinc-50 border border-zinc-200 px-4 py-4 text-sm text-zinc-600 leading-6">
                      <p className="font-semibold text-zinc-900">{paymentMethod} selected</p>
                      <p className="mt-1">You&apos;ll confirm this payment method at checkout.</p>
                    </div>
                  )}
                </div>
              </section>
            </main>

            {/* Summary */}
            <aside className="lg:sticky lg:top-24">
              <div className={`${panelClass} lg:p-7`}>
                <h2 className="text-lg font-semibold text-zinc-900">Order summary</h2>
                <p className="mt-1 text-sm text-zinc-500">Shipping is free on orders over $150 (standard).</p>

                <div className="mt-6">
                  <label className={labelClass} htmlFor="promo">Promo code</label>
                  <div className="flex gap-3">
                    <input
                      id="promo"
                      value={promoCode}
                      onChange={(event) => {
                        setPromoCode(event.target.value);
                        if (promoError) setPromoError('');
                      }}
                      placeholder="Enter code"
                      className={`${inputClass} ${promoApplied ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : ''}`}
                      disabled={promoApplied}
                    />
                    <button
                      type="button"
                      onClick={handlePromoApply}
                      disabled={!promoCode.trim() || promoApplied}
                      className="rounded-2xl border border-zinc-200 bg-white px-5 py-3.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50 disabled:opacity-50"
                    >
                      {promoApplied ? 'Applied' : 'Apply'}
                    </button>
                  </div>
                  {promoError && <p className="mt-2 text-sm text-red-500">{promoError}</p>}
                  {promoApplied && <p className="mt-2 text-sm text-emerald-600">Promo applied: 40% off subtotal.</p>}
                </div>

                <div className="mt-6 space-y-3 border-t border-zinc-100 pt-5 text-[15px]">
                  <div className="flex items-center justify-between text-zinc-500">
                    <span>Subtotal</span>
                    <span className="font-medium text-zinc-900">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-500">
                    <span>Shipping</span>
                    <span className="font-medium text-zinc-900">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex items-center justify-between text-emerald-600">
                      <span>Discount (40%)</span>
                      <span className="font-medium">-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex items-end justify-between border-t border-zinc-100 pt-4">
                    <div>
                      <p className="text-sm text-zinc-500">Total</p>
                      <p className="text-xs text-zinc-400 mt-1">Including shipping and discounts</p>
                    </div>
                    <p className="text-3xl font-semibold tracking-tight text-zinc-900">${orderTotal.toFixed(2)}</p>
                  </div>
                </div>

                {paymentError && (
                  <div className="mt-5 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                    {paymentError}
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleReviewOrder}
                  disabled={isCartEmpty || isSubmitting}
                  className="mt-6 hidden w-full rounded-2xl bg-zinc-900 px-6 py-4 text-[15px] font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 lg:block"
                >
                  {isSubmitting ? 'Processing...' : 'Review & pay'}
                </button>

                <p className="mt-4 text-xs leading-5 text-zinc-400 text-center">
                  By placing your order, you agree to Babstore&apos;s store terms.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>

      {/* Mobile sticky checkout bar */}
      {!isCartEmpty && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-6xl items-center gap-4">
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">Total</p>
              <p className="text-xl font-semibold tracking-tight text-zinc-900">${orderTotal.toFixed(2)}</p>
            </div>
            <button
              type="button"
              onClick={handleReviewOrder}
              disabled={isSubmitting}
              className="ml-auto inline-flex min-w-[160px] items-center justify-center rounded-2xl bg-zinc-900 px-6 py-4 text-[15px] font-semibold text-white transition hover:bg-zinc-800 disabled:opacity-60"
            >
              {isSubmitting ? 'Processing...' : 'Review & pay'}
            </button>
          </div>
        </div>
      )}

      {/* Confirmation modal */}
      {showConfirmation && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-zinc-900/40 p-0 sm:p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-t-[28px] sm:rounded-[32px] bg-white p-6 sm:p-8 shadow-2xl">
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-zinc-200 sm:hidden" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-600">Confirm order</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900">Ready to place it?</h2>
              </div>
              <div className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600">
                {totalItems} items
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-zinc-50 border border-zinc-100 p-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-zinc-500">Order</span>
                <span className="font-medium text-zinc-900">{orderId}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-zinc-500">Delivery</span>
                <span className="font-medium text-zinc-900">{shippingMethod}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-zinc-500">Payment</span>
                <span className="font-medium text-zinc-900">{paymentMethod}</span>
              </div>
              <div className="flex justify-between gap-4 border-t border-zinc-200 pt-3">
                <span className="font-medium text-zinc-900">Total</span>
                <span className="text-lg font-semibold text-zinc-900">${orderTotal.toFixed(2)}</span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-zinc-500">
              Confirm to complete your Babstore purchase. This demo checkout will clear your cart.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setShowConfirmation(false)}
                className="w-full rounded-2xl bg-zinc-100 px-5 py-4 text-[15px] font-semibold text-zinc-900 transition hover:bg-zinc-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmPayment}
                className="w-full rounded-2xl bg-zinc-900 px-5 py-4 text-[15px] font-semibold text-white transition hover:bg-zinc-800"
              >
                Confirm & pay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
