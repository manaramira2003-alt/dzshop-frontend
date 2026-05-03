import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './layouts/Footer';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Login from './pages/Login';
import Admin from './pages/Admin';
import Register from "./pages/Register";
import { useState } from 'react';

export default function App() {
  // هنا عرف state باش search و sort يمشيو
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');

  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-gray-50">
          {/* مرر search و sort لـ Navbar */}
          <Navbar search={search} setSearch={setSearch} sort={sort} setSort={setSort} />

          <main className="flex-grow">
            <Routes>
              {/* مرر search و sort لـ Home */}
              <Route
                path="/"
                element={<Home search={search} setSearch={setSearch} sort={sort} setSort={setSort} />}
              />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/register" element={<Register />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}