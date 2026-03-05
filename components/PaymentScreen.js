'use client';

import { useState } from 'react';
import { useCheckout } from '@/context/CheckoutContext';

const PAYMENT_METHODS = [
    {
        id: 'upi',
        label: 'UPI',
        icon: '⚡',
        description: 'Pay with any UPI app',
        badge: 'Recommended',
    },
    {
        id: 'card',
        label: 'Credit / Debit Card',
        icon: '💳',
        description: 'Visa, Mastercard, RuPay',
        badge: null,
    },
    {
        id: 'netbanking',
        label: 'Net Banking',
        icon: '🏦',
        description: 'All major Indian banks',
        badge: null,
    },
    {
        id: 'cod',
        label: 'Cash on Delivery',
        icon: '💵',
        description: 'Pay when it arrives',
        badge: null,
    },
];

function PaymentMethodCard({ method, selected, onSelect }) {
    return (
        <div
            onClick={() => onSelect(method.id)}
            style={{
                padding: '16px',
                border: `2px solid ${selected ? '#2D7D46' : '#E5E7EB'}`,
                borderRadius: '12px',
                cursor: 'pointer',
                background: selected ? '#F0FDF4' : 'white',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                boxShadow: selected ? '0 0 0 4px rgba(45,125,70,0.1)' : 'none',
            }}
            role="radio"
            aria-checked={selected}
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelect(method.id)}
            id={`payment-${method.id}`}
        >
            {/* Radio circle */}
            <div
                style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    border: `2px solid ${selected ? '#2D7D46' : '#D1D5DB'}`,
                    background: selected ? '#2D7D46' : 'white',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s',
                }}
            >
                {selected && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white' }} />}
            </div>

            <span style={{ fontSize: '22px' }}>{method.icon}</span>

            <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontWeight: '700', fontSize: '14px', color: '#111827' }}>{method.label}</span>
                    {method.badge && (
                        <span
                            style={{
                                fontSize: '10px',
                                fontWeight: '700',
                                background: '#2D7D46',
                                color: 'white',
                                borderRadius: '100px',
                                padding: '2px 7px',
                                letterSpacing: '0.05em',
                            }}
                        >
                            {method.badge}
                        </span>
                    )}
                </div>
                <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '2px' }}>{method.description}</div>
            </div>
        </div>
    );
}

function UpiForm() {
    const [upiId, setUpiId] = useState('');
    const [verified, setVerified] = useState(false);
    const [verifying, setVerifying] = useState(false);

    const handleVerify = () => {
        setVerifying(true);
        setTimeout(() => { setVerifying(false); setVerified(true); }, 1200);
    };

    return (
        <div style={{ marginTop: '12px', padding: '16px', background: '#F0FDF4', borderRadius: '10px', border: '1px solid #D1FAE5' }}>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
                UPI ID
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
                <input
                    className="form-input"
                    placeholder="yourname@upi"
                    value={upiId}
                    onChange={(e) => { setUpiId(e.target.value); setVerified(false); }}
                    style={{ flex: 1 }}
                />
                <button
                    type="button"
                    onClick={handleVerify}
                    disabled={!upiId || verifying}
                    className="btn-secondary"
                    style={{ whiteSpace: 'nowrap', padding: '8px 14px', fontSize: '13px' }}
                >
                    {verifying ? '⏳' : verified ? '✓ Verified' : 'Verify'}
                </button>
            </div>
            {verified && (
                <div className="animate-fade-in" style={{ fontSize: '12px', color: '#2D7D46', marginTop: '6px', fontWeight: '600' }}>
                    ✅ UPI ID verified successfully!
                </div>
            )}
        </div>
    );
}

function CardForm() {
    return (
        <div style={{ marginTop: '12px', padding: '16px', background: '#F0FDF4', borderRadius: '10px', border: '1px solid #D1FAE5' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
                        Card Number
                    </label>
                    <input className="form-input" placeholder="•••• •••• •••• ••••" maxLength={19} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
                            Expiry
                        </label>
                        <input className="form-input" placeholder="MM / YY" maxLength={5} />
                    </div>
                    <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
                            CVV
                        </label>
                        <input className="form-input" placeholder="•••" maxLength={3} type="password" />
                    </div>
                </div>
                <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
                        Cardholder Name
                    </label>
                    <input className="form-input" placeholder="As printed on card" />
                </div>
            </div>
        </div>
    );
}

export default function PaymentScreen({ onNext, onBack }) {
    const { cartItems, shippingAddress, subtotal, shippingFee, discount, grandTotal, paymentMethod, setPaymentMethod, placeOrder } = useCheckout();
    const [processing, setProcessing] = useState(false);

    const handlePay = () => {
        setProcessing(true);
        setTimeout(() => {
            placeOrder();
            setProcessing(false);
            onNext();
        }, 2500);
    };

    return (
        <div style={{ paddingTop: '28px', maxWidth: '900px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#1B5E32', marginBottom: '6px', textAlign: 'center', letterSpacing: '-0.02em' }}>
                Payment &amp; Review 💳
            </h1>
            <p style={{ textAlign: 'center', color: '#6B7280', marginBottom: '28px', fontSize: '14px' }}>
                Your checkout is secured with 256-bit SSL encryption 🔒
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 340px', gap: '24px', alignItems: 'start' }} className="pay-grid">

                {/* Left side */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                    {/* Shipping Address Card */}
                    <div className="eco-card" style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                            <h2 style={{ margin: 0, fontSize: '16px', fontWeight: '700', color: '#1B5E32' }}>📦 Delivering To</h2>
                            <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#2D7D46', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}>Edit</button>
                        </div>
                        {shippingAddress && (
                            <div style={{ fontSize: '14px', color: '#374151', lineHeight: '1.6' }}>
                                <div style={{ fontWeight: '700', fontSize: '15px', color: '#111827' }}>{shippingAddress.fullName}</div>
                                <div>{shippingAddress.address}</div>
                                <div>{shippingAddress.city}, {shippingAddress.state} – {shippingAddress.pincode}</div>
                                <div style={{ color: '#6B7280', marginTop: '4px' }}>📱 {shippingAddress.phone} &nbsp;|&nbsp; ✉️ {shippingAddress.email}</div>
                            </div>
                        )}
                    </div>

                    {/* Order Items */}
                    <div className="eco-card" style={{ padding: '20px' }}>
                        <h2 style={{ margin: '0 0 14px', fontSize: '16px', fontWeight: '700', color: '#1B5E32' }}>🛒 Order Items</h2>
                        {cartItems.map((item) => {
                            const emojis = { 101: '🪥', 102: '🛍️' };
                            return (
                                <div key={item.product_id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid #F3F4F6' }}>
                                    <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'linear-gradient(135deg, #D1FAE5, #A7F3D0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>
                                        {emojis[item.product_id] || '📦'}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>{item.product_name}</div>
                                        <div style={{ fontSize: '12px', color: '#9CA3AF' }}>Qty: {item.quantity}</div>
                                    </div>
                                    <div style={{ fontWeight: '700', color: '#2D7D46', fontSize: '15px' }}>
                                        ₹{(item.product_price * item.quantity).toLocaleString('en-IN')}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Payment Methods */}
                    <div className="eco-card" style={{ padding: '20px' }}>
                        <h2 style={{ margin: '0 0 14px', fontSize: '16px', fontWeight: '700', color: '#1B5E32' }}>Select Payment Method</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {PAYMENT_METHODS.map((m) => (
                                <PaymentMethodCard key={m.id} method={m} selected={paymentMethod === m.id} onSelect={setPaymentMethod} />
                            ))}
                        </div>

                        {/* Dynamic sub-form based on method */}
                        {paymentMethod === 'upi' && <UpiForm />}
                        {paymentMethod === 'card' && <CardForm />}
                        {(paymentMethod === 'netbanking' || paymentMethod === 'cod') && (
                            <div style={{ marginTop: '12px', padding: '14px', background: '#F0FDF4', borderRadius: '10px', border: '1px solid #D1FAE5', fontSize: '13px', color: '#065F46' }}>
                                {paymentMethod === 'netbanking'
                                    ? '🏦 You will be redirected to your bank\'s secure login page after clicking Pay.'
                                    : '💵 Pay in cash upon delivery. No extra charges.'}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right – Final Summary & CTA */}
                <div style={{ position: 'sticky', top: '88px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

                    {/* Payment Card Visual */}
                    <div className="payment-card">
                        <div style={{ fontSize: '12px', opacity: 0.7, letterSpacing: '0.1em', marginBottom: '16px', position: 'relative', zIndex: 1 }}>
                            ECOYAAN SECURE CHECKOUT
                        </div>
                        <div style={{ fontSize: '28px', fontWeight: '800', position: 'relative', zIndex: 1 }}>
                            ₹{grandTotal.toLocaleString('en-IN')}
                        </div>
                        <div style={{ fontSize: '12px', opacity: 0.7, marginTop: '4px', position: 'relative', zIndex: 1 }}>
                            Total Amount · Inc. all taxes
                        </div>
                        <div style={{ display: 'flex', gap: '12px', marginTop: '20px', position: 'relative', zIndex: 1 }}>
                            <div style={{ fontSize: '12px', opacity: 0.8 }}>🌱 Plants 1 tree</div>
                            <div style={{ fontSize: '12px', opacity: 0.8 }}>🔒 SSL Secured</div>
                        </div>
                    </div>

                    {/* Breakdown */}
                    <div className="eco-card" style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#4B5563' }}>
                                <span>Subtotal</span>
                                <span style={{ fontWeight: '600', color: '#111827' }}>₹{subtotal.toLocaleString('en-IN')}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#4B5563' }}>
                                <span>Shipping</span>
                                <span style={{ fontWeight: '600', color: '#111827' }}>₹{shippingFee}</span>
                            </div>
                            {discount > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2D7D46' }}>
                                    <span>Discount</span>
                                    <span style={{ fontWeight: '600' }}>−₹{discount}</span>
                                </div>
                            )}
                            <div style={{ borderTop: '2px dashed #D1FAE5', paddingTop: '10px', display: 'flex', justifyContent: 'space-between' }}>
                                <strong style={{ fontSize: '15px' }}>Grand Total</strong>
                                <strong style={{ fontSize: '20px', color: '#2D7D46' }}>₹{grandTotal.toLocaleString('en-IN')}</strong>
                            </div>
                        </div>

                        {/* Pay Button */}
                        <button
                            className="btn-primary"
                            onClick={handlePay}
                            disabled={processing}
                            style={{ width: '100%', marginTop: '16px', padding: '18px', fontSize: '17px' }}
                            id="pay-securely-btn"
                        >
                            {processing ? (
                                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span style={{ display: 'inline-block', width: '20px', height: '20px', border: '3px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin-slow 0.8s linear infinite' }} />
                                    Processing...
                                </span>
                            ) : (
                                '🔒 Pay Securely'
                            )}
                        </button>

                        {processing && (
                            <div className="animate-fade-in" style={{ textAlign: 'center', fontSize: '12px', color: '#6B7280', marginTop: '10px' }}>
                                Connecting to payment gateway...
                            </div>
                        )}
                    </div>

                    {/* Security badges */}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                        {['🔐 256-bit SSL', '✅ PCI DSS', '🛡️ Fraud Protected'].map((b) => (
                            <div key={b} style={{ fontSize: '11px', color: '#6B7280', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                {b}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '16px' }}>
                <button onClick={onBack} className="btn-secondary" style={{ fontSize: '14px' }} id="back-to-address-btn">
                    ← Back to Address
                </button>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .pay-grid { grid-template-columns: 1fr !important; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
}
