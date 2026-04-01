import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Collection from "./pages/Collection";
import ProductDetail from "./pages/ProductDetail";
import AdminDashboard from "./pages/AdminDashboard";
import Auth from "./pages/Auth";
import Cart from "./pages/Cart";
import { Product, CartItem } from "./types";
import { PRODUCTS as INITIAL_PRODUCTS } from "./constants";

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("sneaker_products");
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    localStorage.setItem("sneaker_products", JSON.stringify(products));
  }, [products]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === productId) {
          const newQuantity = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQuantity };
        }
        return item;
      }),
    );
  };

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {/* 🔥 TEST TAILWIND */}
        <h1 className="text-red-500 text-5xl text-center mt-5">
          TEST TAILWIND
        </h1>

        <Navbar
          cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  products={products}
                  addToCart={addToCart}
                  searchQuery={searchQuery}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                />
              }
            />
            <Route
              path="/shop"
              element={
                <Shop
                  products={products}
                  addToCart={addToCart}
                  searchQuery={searchQuery}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                />
              }
            />
            <Route
              path="/collection"
              element={
                <Collection
                  products={products}
                  addToCart={addToCart}
                  searchQuery={searchQuery}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                />
              }
            />
            <Route
              path="/product/:id"
              element={
                <ProductDetail
                  products={products}
                  addToCart={addToCart}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                />
              }
            />
            <Route
              path="/cart"
              element={
                <Cart
                  cart={cart}
                  removeFromCart={removeFromCart}
                  updateQuantity={updateQuantity}
                />
              }
            />
            <Route path="/login" element={<Auth />} />
            <Route path="/admin" element={<Auth />} />
            <Route
              path="/dashboard"
              element={
                <AdminDashboard products={products} setProducts={setProducts} />
              }
            />
          </Routes>
        </main>

        <footer className="py-8 text-center text-slate-500 text-sm">
          © 2026 SneakerStore. Bảo lưu mọi quyền.
        </footer>
      </div>
    </Router>
  );
};

export default App;
