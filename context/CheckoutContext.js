'use client';

import { createContext, useContext, useState, useCallback } from 'react';

const CheckoutContext = createContext(null);

export function CheckoutProvider({ children, initialCart }) {
    const [cartItems, setCartItems] = useState(initialCart?.cartItems || []);
    const [shippingFee] = useState(initialCart?.shipping_fee || 50);
    const [discount] = useState(initialCart?.discount_applied || 0);
    const [shippingAddress, setShippingAddress] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState('upi');
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [orderId, setOrderId] = useState(null);

    const updateQuantity = useCallback((productId, delta) => {
        setCartItems((prev) =>
            prev
                .map((item) =>
                    item.product_id === productId
                        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
                        : item
                )
        );
    }, []);

    const removeItem = useCallback((productId) => {
        setCartItems((prev) => prev.filter((item) => item.product_id !== productId));
    }, []);

    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.product_price * item.quantity,
        0
    );
    const grandTotal = subtotal + shippingFee - discount;

    const placeOrder = useCallback(() => {
        const id = `ECO-${Date.now().toString(36).toUpperCase()}`;
        setOrderId(id);
        setOrderPlaced(true);
        return id;
    }, []);

    return (
        <CheckoutContext.Provider
            value={{
                cartItems,
                shippingFee,
                discount,
                subtotal,
                grandTotal,
                shippingAddress,
                setShippingAddress,
                paymentMethod,
                setPaymentMethod,
                orderPlaced,
                orderId,
                placeOrder,
                updateQuantity,
                removeItem,
            }}
        >
            {children}
        </CheckoutContext.Provider>
    );
}

export function useCheckout() {
    const ctx = useContext(CheckoutContext);
    if (!ctx) throw new Error('useCheckout must be used within CheckoutProvider');
    return ctx;
}
