# 🌿 EcoYaan Checkout Flow

A premium, eco-themed checkout experience built with **Next.js 15 (App Router)**, **React**, and **Tailwind CSS**, demonstrating SSR, Context API state management, form validation, and a polished multi-step checkout UI.

![EcoYaan Banner](https://via.placeholder.com/1200x400/2D7D46/ffffff?text=EcoYaan+Sustainable+Checkout)

---

## 🚀 Live Demo

> Deploy to Vercel: [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/ecoyaan-checkout)

---

## ✨ Features

| Feature | Implementation |
|---|---|
| **SSR Data Fetching** | Next.js Server Component (`app/page.js`) fetches cart via `fetch()` with `cache: 'no-store'` |
| **Mock API** | Next.js API Route at `/api/cart` returns mock cart JSON |
| **Cart Screen** | Product list, quantity controls, remove items, order summary sidebar |
| **Address Screen** | 7-field form with real-time validation, state dropdown, live form progress |
| **Payment Screen** | 4 payment methods, UPI verification flow, simulated processing |
| **Success Screen** | Confetti animation, eco-impact banner, delivery timeline, receipt print |
| **Responsive Design** | Mobile-first, CSS Grid with responsive breakpoints |
| **Context API** | Shared cart + address state across all screens |

---

## 🏗️ Architecture

```
ecoyaan-checkout/
├── app/
│   ├── layout.js          # Root layout with SEO metadata & Google Fonts
│   ├── page.js            # 🔑 SERVER COMPONENT – SSR cart data fetch
│   ├── globals.css        # Global styles, eco design tokens, animations
│   └── api/cart/route.js  # Mock API route returning cart JSON
├── components/
│   ├── CheckoutShell.js   # Client boundary + step router (wraps Context)
│   ├── Header.js          # Sticky glassmorphism header
│   ├── ProgressBar.js     # Animated 3-step progress indicator
│   ├── CartScreen.js      # Step 1 – Cart review with quantity controls
│   ├── AddressScreen.js   # Step 2 – Address form with validation
│   ├── PaymentScreen.js   # Step 3 – Payment selection & order review
│   └── SuccessScreen.js   # Step 4 – Order confirmation with confetti
└── context/
    └── CheckoutContext.js # Context API: cart state, address, order actions
```

### Key Architectural Decisions

1. **Server / Client Split**: `app/page.js` is a pure Server Component that fetches cart data at request time (`cache: 'no-store'`), ensuring fresh data on every visit. It passes the data to `CheckoutShell`, which is the Client Component boundary.

2. **Context API for State**: `CheckoutContext` holds all mutable state (cart items with quantities, shipping address, payment method, order ID). This allows any screen to read/write shared data without prop drilling.

3. **API Route as Mock Backend**: `app/api/cart/route.js` uses the Web `Response` API (Next.js 13+ style), with an artificial 150ms delay to simulate a real server call.

4. **Progressive Validation**: The address form uses a `touched` map – individual fields only show errors once the user has interacted with them. On submit, all fields are marked touched simultaneously.

5. **CSS-First Design**: All styling uses custom CSS classes defined in `globals.css` (not inline Tailwind). This keeps component JSX clean and makes global theme changes trivial.

---

## 🛠️ Local Setup

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/ecoyaan-checkout.git
cd ecoyaan-checkout

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
open http://localhost:3000
```

### Environment Variables (optional)

```env
# .env.local
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

> On Vercel, `VERCEL_URL` is automatically set, so no env config is needed.

---

## 📱 Responsive Breakpoints

- **Desktop** (> 768px): Two-column grid layout (content + sticky sidebar)
- **Mobile** (≤ 768px): Single-column stacked layout for all screens

---

## 🎨 Design System

The EcoYaan design uses a nature-inspired green palette:

| Token | Value | Usage |
|---|---|---|
| `--eco-green` | `#2D7D46` | Primary actions, headings |
| `--eco-green-dark` | `#1B5E32` | Hover states, dark accents |
| `--eco-leaf` | `#86EFAC` | Badges, light accents |
| `--eco-bg` | `#F0FDF4` | Page background |

---

## 🧪 Mock Data (from requirements)

```json
{
  "cartItems": [
    { "product_id": 101, "product_name": "Bamboo Toothbrush (Pack of 4)", "product_price": 299, "quantity": 2 },
    { "product_id": 102, "product_name": "Reusable Cotton Produce Bags", "product_price": 450, "quantity": 1 }
  ],
  "shipping_fee": 50,
  "discount_applied": 0
}
```

---

## 📦 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS + Custom CSS
- **State**: React Context API
- **Fonts**: Google Fonts (Inter via `next/font`)
- **Deployment**: Vercel (recommended)

---

*Built with 💚 for Ecoyaan — sustainable living, one checkout at a time.*
