# ShopSquare (Frontend)

ShopSquare is a scalable multi-vendor marketplace frontend built with React + TypeScript and styled-components. It includes customer flows (browsing, cart, checkout, orders), vendor dashboards, and admin management pages.

## Tech Stack
- React 18 + TypeScript
- React Router v6
- styled-components
- lucide-react (icons)

## Getting Started

### Prerequisites
- Node.js 18+ (or 20+)
- npm 9+

### Install
```bash
npm install
```

### Run Dev Server
```bash
npm start
```
If port 3000 is busy:
```bash
PORT=3001 npm start
```

### Build
```bash
npm run build
```

## Project Structure
```text
src/
  components/
    Button.tsx
    Card.tsx
    Input.tsx
    Layout.tsx
  pages/
    auth/
      Login.tsx
      Register.tsx
      Profile.tsx
    customer/
      Home.tsx
      ShopDetails.tsx
      ProductDetails.tsx
      Cart.tsx
      Checkout.tsx
      MyOrders.tsx
    vendor/
      Dashboard.tsx
      ShopSetup.tsx
      ProductManagement.tsx
      OrdersManagement.tsx
    admin/
      Dashboard.tsx
      ManageUsers.tsx
      ManageShops.tsx
      Transactions.tsx
  styles/
    GlobalStyles.ts
    theme.ts
  App.tsx
  index.tsx
```

## Features
- Dark theme with custom colors
- Reusable UI components (Button, Input, Card, Layout)
- Customer pages: Home, Shop Details, Product Details, Cart, Checkout, My Orders
- Vendor pages: Dashboard, Shop Setup, Product Management, Orders Management
- Admin pages: Dashboard, Manage Users, Manage Shops, Transactions
- Routing with React Router v6
- Responsive design

## Environment
No environment variables required for the static frontend demo.

## Roadmap
- Connect to backend (Node.js + MySQL + JWT)
- Global state management for auth/cart
- API integration and error states
- Unit and integration tests

## License
MIT

## Collaborators
To add collaborators on GitHub:
1. Go to the repository page on GitHub.
2. Click Settings → Collaborators & teams (or Manage access).
3. Add people by GitHub username or email.

If you need me to pre-populate collaborators, share their GitHub usernames.
