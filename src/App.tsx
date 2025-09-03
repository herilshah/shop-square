import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { GlobalStyles } from './styles/GlobalStyles';
import { theme } from './styles/theme';
import { Layout } from './components/Layout';

// Auth & Profile Pages
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { Profile } from './pages/auth/Profile';

// Customer Pages
import { Home } from './pages/customer/Home';
import { ShopDetails } from './pages/customer/ShopDetails';
import { ProductDetails } from './pages/customer/ProductDetails';
import { Cart } from './pages/customer/Cart';
import { Checkout } from './pages/customer/Checkout';
import { MyOrders } from './pages/customer/MyOrders';

// Vendor Pages
import { VendorDashboard } from './pages/vendor/Dashboard';
import { ShopSetup } from './pages/vendor/ShopSetup';
import { ProductManagement } from './pages/vendor/ProductManagement';
import { OrdersManagement } from './pages/vendor/OrdersManagement';

// Admin Pages
import { AdminDashboard } from './pages/admin/Dashboard';
import { ManageUsers } from './pages/admin/ManageUsers';
import { ManageShops } from './pages/admin/ManageShops';
import { Transactions } from './pages/admin/Transactions';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Router>
        <Layout>
          <Routes>
            {/* Auth & Profile Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            
            {/* Customer Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/shop/:id" element={<ShopDetails />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/orders" element={<MyOrders />} />

            {/* Vendor Routes */}
            <Route path="/vendor" element={<VendorDashboard />} />
            <Route path="/vendor/shop-setup" element={<ShopSetup />} />
            <Route path="/vendor/products" element={<ProductManagement />} />
            <Route path="/vendor/orders" element={<OrdersManagement />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<ManageUsers />} />
            <Route path="/admin/shops" element={<ManageShops />} />
            <Route path="/admin/transactions" element={<Transactions />} />
            
            {/* Catch all route */}
            <Route path="*" element={<Home />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;