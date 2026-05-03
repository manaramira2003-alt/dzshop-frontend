import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { WishlistProvider } from "./context/WishlistContext";
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from "./context/ToastContext";
import { ThemeProvider } from "./context/ThemeContext";
import { UserProvider } from "./context/UserContext"; 
const root = createRoot(document.getElementById("root"));
root.render(
  <UserProvider>
  <ThemeProvider>
  <CartProvider>
  <WishlistProvider>
    <ToastProvider>
    <App />
    </ToastProvider>
  </WishlistProvider>
  </CartProvider>
  </ThemeProvider>
  </UserProvider>
);