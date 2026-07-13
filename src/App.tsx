/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SplashScreen from './components/SplashScreen';
import Layout from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductPage from './pages/ProductPage';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import Checkout from './pages/Checkout';
import CategoriesPage from './pages/CategoriesPage';
import NewArrivals from './pages/NewArrivals';
import StoresPage from './pages/StoresPage';
import Search from './pages/Search';
import SharedWishlist from './pages/SharedWishlist';
import { CartProvider } from './context/CartContext';

export default function App() {
  const [isReady, setIsReady] = useState(false);

  return (
    <Router>
      <CartProvider>
        {!isReady && <SplashScreen onComplete={() => setIsReady(true)} />}
        
        {isReady && (
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="shop" element={<Shop />} />
                <Route path="new-arrivals" element={<NewArrivals />} />
                <Route path="product/:id" element={<ProductPage />} />
                <Route path="checkout" element={<Checkout />} />
                <Route path="profile" element={<Profile />} />
                <Route path="admin" element={<Admin />} />
                <Route path="categories" element={<CategoriesPage />} /> 
                <Route path="stores" element={<StoresPage />} /> 
                <Route path="search" element={<Search />} />
                <Route path="shared-wishlist" element={<SharedWishlist />} />
              </Route>
            </Routes>
          )}
      </CartProvider>
    </Router>
  );
}
