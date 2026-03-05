// Mock API endpoint – simulates a backend that returns cart data
// In a real app this would query a database or external service

const MOCK_CART_DATA = {
    cartItems: [
        {
            product_id: 101,
            product_name: 'Bamboo Toothbrush (Pack of 4)',
            product_price: 299,
            quantity: 2,
            image: 'https://via.placeholder.com/150',
            emoji: '🪥',
            category: 'Personal Care',
            sustainable: true,
        },
        {
            product_id: 102,
            product_name: 'Reusable Cotton Produce Bags',
            product_price: 450,
            quantity: 1,
            image: 'https://via.placeholder.com/150',
            emoji: '🛍️',
            category: 'Kitchen & Storage',
            sustainable: true,
        },
    ],
    shipping_fee: 50,
    discount_applied: 0,
};

export async function GET(request) {
    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 150));

    return Response.json(MOCK_CART_DATA, {
        headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store',
        },
    });
}
