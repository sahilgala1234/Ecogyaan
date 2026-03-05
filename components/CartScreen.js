'use client';

import { useCheckout } from '@/context/CheckoutContext';

function ProductCard({ item, onIncrement, onDecrement, onRemove }) {
    const emojis = { 101: '🪥', 102: '🛍️' };
    const colors = {
        101: 'linear-gradient(135deg, #D1FAE5, #A7F3D0)',
        102: 'linear-gradient(135deg, #FEF3C7, #FDE68A)',
    };

    return (
        <div
            className="animate-fade-in-up"
            style={{
                display: 'flex',
                gap: '16px',
                padding: '20px',
                background: 'white',
                borderRadius: '16px',
                border: '1px solid #D1FAE5',
                alignItems: 'center',
                boxShadow: '0 2px 8px rgba(45,125,70,0.06)',
                transition: 'all 0.3s ease',
            }}
        >
            {/* Product Image */}
            <div
                style={{
                    width: '88px',
                    height: '88px',
                    borderRadius: '12px',
                    background: colors[item.product_id] || 'linear-gradient(135deg, #D1FAE5, #A7F3D0)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '36px',
                    flexShrink: 0,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                }}
            >
                {emojis[item.product_id] || '📦'}
            </div>

            {/* Product Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                    <div>
                        <h3 style={{ margin: 0, fontSize: '15px', fontWeight: '700', color: '#111827', lineHeight: '1.3' }}>
                            {item.product_name}
                        </h3>
                        <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                            {item.sustainable && (
                                <span className="eco-badge">
                                    🌱 Eco-Friendly
                                </span>
                            )}
                            {item.category && (
                                <span className="eco-badge" style={{ background: '#FFFBEB', color: '#92400E', borderColor: '#FDE68A' }}>
                                    {item.category}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Remove button */}
                    <button
                        onClick={() => onRemove(item.product_id)}
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: '#9CA3AF',
                            fontSize: '18px',
                            padding: '4px',
                            borderRadius: '6px',
                            lineHeight: '1',
                            flexShrink: 0,
                            transition: 'color 0.2s',
                        }}
                        title="Remove item"
                        onMouseEnter={(e) => (e.target.style.color = '#EF4444')}
                        onMouseLeave={(e) => (e.target.style.color = '#9CA3AF')}
                    >
                        ✕
                    </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '12px' }}>
                    {/* Quantity Control */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <button
                            className="qty-btn"
                            onClick={() => onDecrement(item.product_id)}
                            aria-label="Decrease quantity"
                        >
                            −
                        </button>
                        <span style={{ fontWeight: '700', fontSize: '16px', minWidth: '20px', textAlign: 'center', color: '#111827' }}>
                            {item.quantity}
                        </span>
                        <button
                            className="qty-btn"
                            onClick={() => onIncrement(item.product_id)}
                            aria-label="Increase quantity"
                        >
                            +
                        </button>
                    </div>

                    {/* Price */}
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '18px', fontWeight: '800', color: '#2D7D46' }}>
                            ₹{(item.product_price * item.quantity).toLocaleString('en-IN')}
                        </div>
                        <div style={{ fontSize: '12px', color: '#9CA3AF', marginTop: '2px' }}>
                            ₹{item.product_price.toLocaleString('en-IN')} each
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function CartScreen({ onNext }) {
    const { cartItems, subtotal, shippingFee, discount, grandTotal, updateQuantity, removeItem } = useCheckout();

    return (
        <div style={{ paddingTop: '28px' }}>
            <h1
                style={{
                    fontSize: '28px',
                    fontWeight: '800',
                    color: '#1B5E32',
                    marginBottom: '6px',
                    textAlign: 'center',
                    letterSpacing: '-0.02em',
                }}
            >
                Your Eco Cart 🛒
            </h1>
            <p style={{ textAlign: 'center', color: '#6B7280', marginBottom: '28px', fontSize: '14px' }}>
                {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} — All products are sustainably sourced
            </p>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1fr) 340px',
                    gap: '24px',
                    alignItems: 'start',
                }}
                className="cart-grid"
            >
                {/* Left – Product List */}
                <div>
                    {/* Eco Impact Banner */}
                    <div
                        style={{
                            background: 'linear-gradient(135deg, #ECFDF5, #D1FAE5)',
                            border: '1px solid #A7F3D0',
                            borderRadius: '12px',
                            padding: '14px 18px',
                            marginBottom: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                        }}
                    >
                        <span style={{ fontSize: '24px' }}>🌍</span>
                        <div>
                            <div style={{ fontWeight: '700', color: '#065F46', fontSize: '13px' }}>
                                Your cart saves ~0.8 kg of CO₂!
                            </div>
                            <div style={{ fontSize: '12px', color: '#047857' }}>
                                Equivalent to planting 2 saplings 🌱
                            </div>
                        </div>
                    </div>

                    {/* Items */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {cartItems.map((item) => (
                            <ProductCard
                                key={item.product_id}
                                item={item}
                                onIncrement={(id) => updateQuantity(id, 1)}
                                onDecrement={(id) => updateQuantity(id, -1)}
                                onRemove={removeItem}
                            />
                        ))}
                    </div>

                    {/* Free shipping tag */}
                    {subtotal >= 500 && (
                        <div
                            style={{
                                marginTop: '12px',
                                padding: '10px 16px',
                                background: '#ECFDF5',
                                border: '1px dashed #34D399',
                                borderRadius: '10px',
                                fontSize: '13px',
                                color: '#065F46',
                                fontWeight: '600',
                                textAlign: 'center',
                            }}
                        >
                            🎉 You qualify for free shipping on your next order!
                        </div>
                    )}
                </div>

                {/* Right – Order Summary */}
                <div
                    style={{
                        position: 'sticky',
                        top: '88px',
                    }}
                >
                    <div className="eco-card" style={{ padding: '24px' }}>
                        <h2 style={{ margin: '0 0 20px', fontSize: '18px', fontWeight: '800', color: '#1B5E32' }}>
                            Order Summary
                        </h2>

                        {/* Line items */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#4B5563' }}>
                                <span>Subtotal ({cartItems.reduce((a, i) => a + i.quantity, 0)} items)</span>
                                <span style={{ fontWeight: '600', color: '#111827' }}>₹{subtotal.toLocaleString('en-IN')}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#4B5563' }}>
                                <span>Shipping</span>
                                <span style={{ fontWeight: '600', color: shippingFee === 0 ? '#2D7D46' : '#111827' }}>
                                    {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                                </span>
                            </div>
                            {discount > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#2D7D46' }}>
                                    <span>Discount Applied 🎉</span>
                                    <span style={{ fontWeight: '600' }}>−₹{discount}</span>
                                </div>
                            )}

                            <div
                                style={{
                                    borderTop: '2px dashed #D1FAE5',
                                    paddingTop: '14px',
                                    marginTop: '4px',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                }}
                            >
                                <span style={{ fontSize: '16px', fontWeight: '700', color: '#111827' }}>Total</span>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: '24px', fontWeight: '800', color: '#2D7D46' }}>
                                        ₹{grandTotal.toLocaleString('en-IN')}
                                    </div>
                                    <div style={{ fontSize: '11px', color: '#6B7280' }}>Inclusive of all taxes</div>
                                </div>
                            </div>
                        </div>

                        {/* Trust icons */}
                        <div style={{ display: 'flex', gap: '8px', marginTop: '20px', flexWrap: 'wrap' }}>
                            {['🔒 Secure', '🚚 Tracked', '↩️ Easy Returns'].map((t) => (
                                <div key={t} className="trust-badge" style={{ flex: 1, justifyContent: 'center' }}>
                                    {t}
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <button
                            className="btn-primary"
                            onClick={onNext}
                            disabled={cartItems.length === 0}
                            style={{ width: '100%', marginTop: '20px', padding: '16px' }}
                            id="proceed-to-checkout-btn"
                        >
                            Proceed to Checkout →
                        </button>

                        <p style={{ fontSize: '12px', color: '#9CA3AF', textAlign: 'center', marginTop: '12px' }}>
                            🌿 Every purchase plants a tree
                        </p>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .cart-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </div>
    );
}
