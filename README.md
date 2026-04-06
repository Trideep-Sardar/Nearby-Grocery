# 🛒 Nearby Grocery

A **hyperlocal grocery ordering app** built for Indian kirana (neighbourhood) stores.
Customers can browse nearby shops, add items, place pickup/delivery orders, and track their status.
Shop owners can manage incoming orders directly from their phone.

> **MVP with mock data** — Full backend integration points are marked with `// TODO (Backend):` comments throughout.

---

## 📱 Features

### Customer Flow
| Screen | Description |
|---|---|
| Welcome | App intro with dual entry (Customer / Owner) |
| Customer Login | Phone + PIN authentication (demo creds) |
| Home | Nearby shops list with category filter chips |
| Shop Detail | Product listing with add/remove cart controls |
| Cart | Item management, bill summary, pickup encourage nudge |
| Checkout | Pickup/Delivery selector, order summary, place order |
| Order Success | Animated confirmation with order details |
| My Orders | Full order history |
| Order Detail | Step-by-step visual status tracker |
| Profile | User info and logout |

### Owner Flow
| Screen | Description |
|---|---|
| Owner Login | Separate login for shop owners |
| Dashboard | Stats (new, in-progress, completed, revenue) |
| Incoming Orders | Filtered list (All / New / Active / Done) |
| Owner Order Detail | Order items, bill, and status update action buttons |
| My Shop | Shop profile and settings |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your phone **OR** Android/iOS emulator

### Install & Run
```bash
cd nearby-grocery
npm install
npx expo start
```

Then scan the QR code with Expo Go (Android) or the Camera app (iOS).

---

## 🔑 Demo Credentials

| Role | Phone | PIN |
|---|---|---|
| Customer | 9876543210 | 1234 |
| Shop Owner | 9812345678 | 5678 |

---

## 📁 Project Structure

```
src/
├── types/          # TypeScript interfaces (User, Shop, Product, Order…)
├── constants/      # Design tokens (colors, fonts, spacing, business rules)
├── data/           # Mock JSON/TS data (users, shops, products, orders, categories)
├── store/          # Zustand stores (authStore, cartStore, orderStore)
├── components/
│   └── common/     # Button, Input, ShopCard, ProductCard, OrderCard
├── screens/
│   ├── customer/   # Welcome, Login, Home, ShopDetail, Cart, Checkout, OrderSuccess, MyOrders, OrderDetail, Profile
│   └── owner/      # OwnerLogin, Dashboard, IncomingOrders, OwnerOrderDetail, OwnerProfile
└── navigation/     # AppNavigator (Stack + Bottom Tabs for Customer and Owner)
```

---

## 🏗️ Tech Stack

| Library | Purpose |
|---|---|
| React Native + Expo | App framework |
| TypeScript | Type safety |
| Zustand | State management (auth, cart, orders) |
| React Navigation | Stack + Bottom Tab navigation |
| Expo Vector Icons | Tab bar icons |

---

## 💡 Business Rules Implemented

- **Pickup is the default** recommendation (shown with ⚡ badge)
- **Orders < ₹100** trigger a pickup encourage nudge in the cart
- **Platform fee (₹5)** shown separately on cart and checkout
- **Delivery note** ("may take time depending on availability") shown when delivery is selected
- **Cross-shop cart guard** — adding from a different shop clears the existing cart with a warning

---

## 🔌 Backend Integration Guide

All integration points are marked `// TODO (Backend):` in the code. Key areas:

### Authentication
- `src/store/authStore.ts` → Replace `loginAsCustomer` / `loginAsOwner` with Firebase Auth phone OTP or Supabase Auth

### Database
- `src/store/orderStore.ts` → Replace mock array with Firestore/Supabase real-time orders collection
- `src/data/shops.ts` / `products.ts` → Replace with Firestore/Supabase queries

### Push Notifications
- `src/screens/owner/OwnerOrderDetailScreen.tsx` → Send FCM push to customer on `updateOrderStatus`
- `src/screens/customer/OrderSuccessScreen.tsx` → Register FCM token after order placement

### Payments
- `src/screens/customer/CheckoutScreen.tsx` → Integrate Razorpay / UPI payment gateway

### Search
- `src/screens/customer/HomeScreen.tsx` → Connect search bar to Algolia or Firestore full-text search

---

## 🎨 Design System

All design tokens are in `src/constants/index.ts`:
- **Primary colour**: Deep green `#2E7D32` (kirana / nature feel)
- **Secondary**: Warm amber `#FF8F00` (energy / price highlights)
- **Typography**: System font with defined scale (xs → xxxl)
- **Spacing**: 4-step scale (xs=4, sm=8, md=12, lg=16, xl=24, xxl=32)

---

## 📌 Roadmap (Post-MVP)

- [ ] OTP-based login (Firebase Phone Auth)
- [ ] Real-time order status via Firestore listeners
- [ ] Push notifications (FCM)
- [ ] Razorpay / UPI payment integration  
- [ ] Shop-side product management
- [ ] Customer address book
- [ ] Analytics dashboard for owners
- [ ] Multi-language support (Hindi)

---

*Built as a hyperlocal kirana MVP — April 2026*
