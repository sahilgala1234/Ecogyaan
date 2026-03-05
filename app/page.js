// This is a SERVER COMPONENT – data is fetched at request time (SSR)
// demonstrating Next.js 13+ App Router server-side data fetching

import CheckoutShell from '@/components/CheckoutShell';
import Header from '@/components/Header';

// SSR: This async function runs on the server for every request
async function getCartData() {
  // Fetch from our local API route – runs server-side during SSR
  // In production this could be any backend endpoint
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000');

  try {
    const res = await fetch(`${baseUrl}/api/cart`, {
      cache: 'no-store', // Always fresh – no caching (SSR behaviour)
    });

    if (!res.ok) throw new Error('Failed to fetch cart data');
    return res.json();
  } catch (err) {
    // Fallback to static data if fetch fails (e.g., cold start)
    return {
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
  }
}

// Server Component – fetches data, passes to client shell
export default async function HomePage() {
  const cartData = await getCartData();

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #F0FDF4 0%, #ECFDF5 60%, #F0FDF4 100%)' }}>
      <Header />
      {/* Hand off SSR data to client-side interactive shell */}
      <CheckoutShell initialCart={cartData} />
    </div>
  );
}
