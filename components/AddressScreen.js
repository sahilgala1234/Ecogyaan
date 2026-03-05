'use client';

import { useState } from 'react';
import { useCheckout } from '@/context/CheckoutContext';

const FIELD_CONFIG = [
    {
        id: 'fullName',
        label: 'Full Name',
        placeholder: 'Rahul Sharma',
        type: 'text',
        icon: '👤',
        colSpan: 1,
        validate: (v) => (v.trim().length < 3 ? 'Please enter your full name (min 3 characters)' : ''),
    },
    {
        id: 'email',
        label: 'Email Address',
        placeholder: 'rahul@example.com',
        type: 'email',
        icon: '✉️',
        colSpan: 1,
        validate: (v) =>
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Please enter a valid email address' : '',
    },
    {
        id: 'phone',
        label: 'Phone Number',
        placeholder: '9876543210',
        type: 'tel',
        icon: '📱',
        colSpan: 1,
        validate: (v) => (!/^\d{10}$/.test(v.replace(/\s/g, '')) ? 'Enter a valid 10-digit phone number' : ''),
    },
    {
        id: 'address',
        label: 'Street Address',
        placeholder: 'Flat 12B, Green Towers, MG Road',
        type: 'text',
        icon: '🏠',
        colSpan: 2,
        validate: (v) => (v.trim().length < 5 ? 'Please enter your complete address' : ''),
    },
    {
        id: 'pincode',
        label: 'PIN Code',
        placeholder: '560001',
        type: 'text',
        icon: '📍',
        colSpan: 1,
        validate: (v) => (!/^\d{6}$/.test(v.trim()) ? 'Enter a valid 6-digit PIN code' : ''),
    },
    {
        id: 'city',
        label: 'City',
        placeholder: 'Bengaluru',
        type: 'text',
        icon: '🏙️',
        colSpan: 1,
        validate: (v) => (v.trim().length < 2 ? 'Please enter your city' : ''),
    },
    {
        id: 'state',
        label: 'State',
        placeholder: 'Karnataka',
        type: 'text',
        icon: '🗺️',
        colSpan: 1,
        validate: (v) => (v.trim().length < 2 ? 'Please enter your state' : ''),
    },
];

const INDIAN_STATES = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Delhi', 'Puducherry', 'Chandigarh',
];

function FormField({ config, value, onChange, error, touched }) {
    const [focused, setFocused] = useState(false);

    const isStateField = config.id === 'state';

    return (
        <div style={{ gridColumn: `span ${config.colSpan}` }}>
            <label
                htmlFor={config.id}
                style={{
                    display: 'block',
                    fontSize: '13px',
                    fontWeight: '600',
                    color: focused ? '#2D7D46' : '#374151',
                    marginBottom: '6px',
                    transition: 'color 0.2s',
                }}
            >
                {config.icon} {config.label} <span style={{ color: '#EF4444' }}>*</span>
            </label>

            {isStateField ? (
                <select
                    id={config.id}
                    value={value}
                    onChange={(e) => onChange(config.id, e.target.value)}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    className={`form-input${touched && error ? ' error' : ''}`}
                    style={{ cursor: 'pointer' }}
                >
                    <option value="">Select your state</option>
                    {INDIAN_STATES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                </select>
            ) : (
                <input
                    id={config.id}
                    type={config.type}
                    placeholder={config.placeholder}
                    value={value}
                    onChange={(e) => onChange(config.id, e.target.value)}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    className={`form-input${touched && error ? ' error' : ''}`}
                    autoComplete={
                        config.id === 'email' ? 'email' :
                            config.id === 'phone' ? 'tel' :
                                config.id === 'fullName' ? 'name' :
                                    config.id === 'pincode' ? 'postal-code' :
                                        config.id === 'city' ? 'address-level2' :
                                            'off'
                    }
                    maxLength={config.id === 'phone' ? 10 : config.id === 'pincode' ? 6 : undefined}
                />
            )}

            {touched && error && (
                <div
                    className="animate-fade-in"
                    style={{
                        fontSize: '12px',
                        color: '#EF4444',
                        marginTop: '5px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                    }}
                >
                    ⚠️ {error}
                </div>
            )}
            {touched && !error && value && (
                <div style={{ fontSize: '12px', color: '#2D7D46', marginTop: '5px' }}>
                    ✓ Looks good!
                </div>
            )}
        </div>
    );
}

export default function AddressScreen({ onNext, onBack }) {
    const { shippingAddress, setShippingAddress, subtotal, shippingFee, grandTotal } = useCheckout();

    const [form, setForm] = useState(
        shippingAddress || {
            fullName: '',
            email: '',
            phone: '',
            address: '',
            pincode: '',
            city: '',
            state: '',
        }
    );

    const [touched, setTouched] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const getErrors = (data) => {
        const errs = {};
        FIELD_CONFIG.forEach((f) => {
            const err = f.validate(data[f.id] || '');
            if (err) errs[f.id] = err;
        });
        return errs;
    };

    const errors = getErrors(form);
    const isValid = Object.keys(errors).length === 0;

    const handleChange = (id, value) => {
        setForm((prev) => ({ ...prev, [id]: value }));
        setTouched((prev) => ({ ...prev, [id]: true }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        // Mark all as touched
        const allTouched = {};
        FIELD_CONFIG.forEach((f) => (allTouched[f.id] = true));
        setTouched(allTouched);

        if (isValid) {
            setShippingAddress(form);
            onNext();
        }
    };

    return (
        <div style={{ paddingTop: '28px', maxWidth: '900px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#1B5E32', marginBottom: '6px', textAlign: 'center', letterSpacing: '-0.02em' }}>
                Shipping Address 📦
            </h1>
            <p style={{ textAlign: 'center', color: '#6B7280', marginBottom: '28px', fontSize: '14px' }}>
                We'll deliver your eco-friendly products right to your door
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 320px', gap: '24px', alignItems: 'start' }} className="addr-grid">
                {/* Left – Form */}
                <form onSubmit={handleSubmit} noValidate>
                    <div className="eco-card" style={{ padding: '28px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="form-grid">
                            {FIELD_CONFIG.map((config) => (
                                <FormField
                                    key={config.id}
                                    config={config}
                                    value={form[config.id]}
                                    onChange={handleChange}
                                    error={errors[config.id]}
                                    touched={touched[config.id] || submitted}
                                />
                            ))}
                        </div>

                        {/* Delivery note */}
                        <div
                            style={{
                                marginTop: '20px',
                                padding: '12px 16px',
                                background: '#F0FDF4',
                                borderRadius: '10px',
                                border: '1px solid #D1FAE5',
                                fontSize: '13px',
                                color: '#065F46',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                            }}
                        >
                            🚚 <span><strong>Estimated Delivery:</strong> 3–5 business days · Free returns within 30 days</span>
                        </div>

                        {/* Navigation */}
                        <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                            <button
                                type="button"
                                onClick={onBack}
                                className="btn-secondary"
                                style={{ flex: 1 }}
                                id="back-to-cart-btn"
                            >
                                ← Back to Cart
                            </button>
                            <button
                                type="submit"
                                className="btn-primary"
                                style={{ flex: 2 }}
                                id="continue-to-payment-btn"
                            >
                                Continue to Payment →
                            </button>
                        </div>
                    </div>
                </form>

                {/* Right – Mini Order Summary */}
                <div style={{ position: 'sticky', top: '88px' }}>
                    <div className="eco-card" style={{ padding: '20px' }}>
                        <h3 style={{ margin: '0 0 16px', fontSize: '15px', fontWeight: '700', color: '#1B5E32' }}>
                            Order Summary
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', color: '#4B5563' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>Subtotal</span>
                                <strong style={{ color: '#111827' }}>₹{subtotal.toLocaleString('en-IN')}</strong>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>Shipping</span>
                                <strong style={{ color: '#111827' }}>₹{shippingFee}</strong>
                            </div>
                            <div style={{ borderTop: '2px dashed #D1FAE5', paddingTop: '10px', display: 'flex', justifyContent: 'space-between' }}>
                                <strong style={{ color: '#111827' }}>Total</strong>
                                <strong style={{ color: '#2D7D46', fontSize: '18px' }}>₹{grandTotal.toLocaleString('en-IN')}</strong>
                            </div>
                        </div>

                        {/* Validation progress */}
                        <div style={{ marginTop: '20px' }}>
                            <div style={{ fontSize: '12px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                                Form Progress
                            </div>
                            {FIELD_CONFIG.map((f) => {
                                const hasVal = !!(form[f.id] && form[f.id].trim());
                                const hasErr = !!errors[f.id];
                                return (
                                    <div
                                        key={f.id}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            padding: '5px 0',
                                            fontSize: '12px',
                                            color: hasVal && !hasErr ? '#2D7D46' : hasVal && hasErr ? '#EF4444' : '#9CA3AF',
                                        }}
                                    >
                                        <span>{hasVal && !hasErr ? '✅' : hasVal && hasErr ? '❌' : '⬜'}</span>
                                        <span>{f.label}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .addr-grid { grid-template-columns: 1fr !important; }
          .form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    );
}
