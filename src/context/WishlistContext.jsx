import { createContext, useState, useEffect, useContext } from "react";
import { UserContext } from "./UserContext";

export const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const { user } = useContext(UserContext);
  const [wishlist, setWishlist] = useState([]);

  const storageKey = user ? `wishlist_${user.email}` : "wishlist_guest";

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(storageKey)) || [];
    setWishlist(saved);
  }, [user]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(wishlist));
  }, [wishlist, storageKey]);

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
      return [...prev, product];
    });
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}