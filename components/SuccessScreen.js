'use client';

import { useEffect, useState } from 'react';
import { useCheckout } from '@/context/CheckoutContext';

function ConfettiPiece({ style }) {
    return <div className="confetti-piece" style={style} />;
}

const COLORS = ['#2D7D46', '#4CAF6B', '#86EFAC', '#F59E0B', '#FDE68A', '#60A5FA', '#F9A8D4'];

function Confetti() {
    const pieces = Array.from({ length: 60 }, (_, i) => ({
        id: i,
        style: {
            left: `${Math.random() * 100}vw`,
            background: COLORS[Math.floor(Math.random() * COLORS.length)],
            animationDuration: `${2 + Math.random() * 3}s`,
            animationDelay: `${Math.random() * 2}s`,
            width: `${6 + Math.random() * 8}px`,
            height: `${6 + Math.random() * 8}px`,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            transform: `rotate(${Math.random() * 360}deg)`,
        },
    }));

    return (
        <>
            {pieces.map((p) => (
                <ConfettiPiece key={p.id} style={p.style} />
            ))}
        </>
    );
}

function OrderTimeline() {
    const steps = [
        { icon: '✅', label: 'Order Confirmed', time: 'Just now', done: true },
        { icon: '📦', label: 'Packaging', time: 'In 1 hour', done: false },
        { icon: '🚚', label: 'Shipped', time: '2–3 days', done: false },
        { icon: '🏠', label: 'Delivered', time: '3–5 days', done: false },
    ];

    return (
        <div style={{ marginTop: '24px' }}>
            {steps.map((step, i) => (
                <div key={step.label} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', paddingBottom: i < steps.length - 1 ? '16px' : 0 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                        <div
                            style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '50%',
                                background: step.done ? 'linear-gradient(135deg, #2D7D46, #1B5E32)' : '#F3F4F6',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '16px',
                                boxShadow: step.done ? '0 4px 12px rgba(45,125,70,0.3)' : 'none',
                            }}
                        >
                            {step.icon}
                        </div>
                        {i < steps.length - 1 && (
                            <div style={{ width: '2px', flex: 1, minHeight: '20px', background: step.done ? '#2D7D46' : '#E5E7EB', marginTop: '4px' }} />
                        )}
                    </div>
                    <div style={{ paddingTop: '6px' }}>
                        <div style={{ fontWeight: '700', fontSize: '14px', color: step.done ? '#1B5E32' : '#9CA3AF' }}>
                            {step.label}
                        </div>
                        <div style={{ fontSize: '12px', color: '#9CA3AF', marginTop: '2px' }}>{step.time}</div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function SuccessScreen() {
    const { orderId, shippingAddress, cartItems, grandTotal } = useCheckout();
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setShowContent(true), 100);
        return () => clearTimeout(t);
    }, []);

    return (
        <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 16px' }}>
            <Confetti />

            <div style={{ maxWidth: '640px', width: '100%', textAlign: 'center' }}>
                {/* Success Icon */}
                <div
                    style={{
                        width: '100px',
                        height: '100px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #2D7D46, #4CAF6B)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 28px',
                        fontSize: '44px',
                        boxShadow: '0 0 0 16px rgba(45,125,70,0.1), 0 0 0 32px rgba(45,125,70,0.05)',
                        animation: 'bounce-in 0.6s cubic-bezier(0.36, 0.07, 0.19, 0.97) forwards',
                    }}
                    className="animate-bounce-in"
                >
                    🎉
                </div>

                {showContent && (
                    <div className="animate-fade-in-up">
                        <h1 style={{ fontSize: '36px', fontWeight: '800', color: '#1B5E32', marginBottom: '8px', letterSpacing: '-0.02em' }}>
                            Order Successful!
                        </h1>
                        <p style={{ fontSize: '16px', color: '#6B7280', marginBottom: '6px' }}>
                            Thank you for shopping sustainably with EcoYaan! 🌿
                        </p>
                        {orderId && (
                            <div
                                style={{
                                    display: 'inline-block',
                                    background: '#ECFDF5',
                                    border: '1px solid #A7F3D0',
                                    borderRadius: '8px',
                                    padding: '6px 16px',
                                    fontSize: '13px',
                                    fontWeight: '700',
                                    color: '#065F46',
                                    letterSpacing: '0.08em',
                                    marginBottom: '32px',
                                }}
                            >
                                Order ID: {orderId}
                            </div>
                        )}

                        {/* Main card */}
                        <div className="eco-card" style={{ padding: '28px', textAlign: 'left' }}>

                            {/* Eco Impact */}
                            <div
                                style={{
                                    background: 'linear-gradient(135deg, #ECFDF5, #D1FAE5)',
                                    borderRadius: '12px',
                                    padding: '16px 20px',
                                    display: 'flex',
                                    gap: '16px',
                                    alignItems: 'center',
                                    marginBottom: '24px',
                                    border: '1px solid #A7F3D0',
                                }}
                            >
                                <span style={{ fontSize: '36px' }}>🌱</span>
                                <div>
                                    <div style={{ fontWeight: '800', color: '#065F46', fontSize: '15px' }}>
                                        You just made a difference!
                                    </div>
                                    <div style={{ fontSize: '13px', color: '#047857', marginTop: '4px' }}>
                                        Your purchase saves ~0.8 kg CO₂ &amp; helps plant a tree through the EcoYaan initiative.
                                    </div>
                                </div>
                            </div>

                            {/* Order Summary */}
                            <h2 style={{ fontSize: '15px', fontWeight: '700', color: '#1B5E32', margin: '0 0 14px' }}>Order Details</h2>

                            {cartItems.map((item) => {
                                const emojis = { 101: '🪥', 102: '🛍️' };
                                return (
                                    <div key={item.product_id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderTop: '1px solid #F3F4F6' }}>
                                        <div style={{ width: '44px', height: '44px', borderRadius: '8px', background: 'linear-gradient(135deg, #D1FAE5, #A7F3D0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>
                                            {emojis[item.product_id] || '📦'}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontSize: '13px', fontWeight: '600', color: '#111827' }}>{item.product_name}</div>
                                            <div style={{ fontSize: '12px', color: '#9CA3AF' }}>Qty: {item.quantity}</div>
                                        </div>
                                        <div style={{ fontWeight: '700', color: '#2D7D46', fontSize: '14px' }}>₹{(item.product_price * item.quantity).toLocaleString('en-IN')}</div>
                                    </div>
                                );
                            })}

                            <div style={{ borderTop: '2px dashed #D1FAE5', paddingTop: '14px', marginTop: '8px', display: 'flex', justifyContent: 'space-between' }}>
                                <strong style={{ fontSize: '15px', color: '#111827' }}>Total Paid</strong>
                                <strong style={{ fontSize: '20px', color: '#2D7D46' }}>₹{grandTotal.toLocaleString('en-IN')}</strong>
                            </div>

                            {/* Shipping Info */}
                            {shippingAddress && (
                                <div style={{ marginTop: '20px', padding: '14px', background: '#F9FAFB', borderRadius: '10px', border: '1px solid #F3F4F6' }}>
                                    <div style={{ fontSize: '12px', fontWeight: '700', color: '#374151', marginBottom: '6px' }}>📦 DELIVERING TO</div>
                                    <div style={{ fontSize: '13px', color: '#4B5563', lineHeight: '1.6' }}>
                                        <strong>{shippingAddress.fullName}</strong><br />
                                        {shippingAddress.address}, {shippingAddress.city}<br />
                                        {shippingAddress.state} – {shippingAddress.pincode}
                                    </div>
                                </div>
                            )}

                            {/* Delivery timeline */}
                            <h2 style={{ fontSize: '15px', fontWeight: '700', color: '#1B5E32', margin: '24px 0 0' }}>Delivery Timeline</h2>
                            <OrderTimeline />
                        </div>

                        {/* Actions */}
                        <div style={{ display: 'flex', gap: '12px', marginTop: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <button
                                className="btn-primary"
                                onClick={() => window.location.reload()}
                                id="continue-shopping-btn"
                                style={{ padding: '14px 28px' }}
                            >
                                🛒 Continue Shopping
                            </button>
                            <button
                                className="btn-secondary"
                                onClick={() => window.print()}
                                id="download-receipt-btn"
                            >
                                🖨️ Print Receipt
                            </button>
                        </div>

                        <p style={{ fontSize: '13px', color: '#9CA3AF', marginTop: '20px' }}>
                            A confirmation email has been sent to {shippingAddress?.email}
                        </p>
                    </div>
                )}
            </div>

            <style>{`
        @keyframes bounce-in {
          0% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
        </div>
    );
}
