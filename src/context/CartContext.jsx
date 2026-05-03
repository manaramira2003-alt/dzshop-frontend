import { createContext, useState, useEffect, useContext } from "react";
import { UserContext } from "./UserContext";
export const CartContext = createContext();

export function CartProvider({ children }) {
  const { user } = useContext(UserContext);
  const [cart, setCart] = useState([]);

  const storageKey = user ? `cart_${user.email}` : "cart_guest";

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(storageKey)) || [];
    setCart(saved);
  }, [user]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(cart));
  }, [cart, storageKey]);

 const addToCart = (product) => {
  setCart((prev) => {
    const exists = prev.find((p) => p.productId === product.id);

    if (exists) {
      return prev.map((p) =>
        p.productId === product.id
          ? { ...p, quantity: Number(p.quantity) + 1 }
          : p
      );
    } else {
      return [...prev, {
        productId: product.id,
        title: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      }];
    }
  });
};

 const removeFromCart = (id) => {
  setCart((prev) => prev.filter((p) => p.productId !== id));
};

  const clearCart = () => setCart([]);

  
  const updateQuantity = (id, amount) => {
    setCart((prev) =>
      prev.map((p) =>
        p.productId === id
          ? { ...p, quantity: Math.max(1, Number(p.quantity) + amount) } // يمنع <1
          : p
      )
    );
  };

  const totalItems = cart.reduce((sum, p) => sum + Number(p.quantity), 0);
  const totalPrice = cart.reduce((sum, p) => sum + Number(p.quantity) * p.price, 0);
  const checkout = async () => {
  try {
    if (!user) {
      alert("You must be logged in to checkout");
      return;
    }

    const token = localStorage.getItem("token");

const response = await fetch("http://localhost:3000/api/orders", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
  },
  body: JSON.stringify({
    userId: user.id || 1,
    totalPrice: totalPrice
  })
});

    const data = await response.json();

    if (response.ok) {
      alert("Order created successfully ✔");
      clearCart();
      console.log(data);
    } else {
      alert(data.error);
    }

  } catch (error) {
    console.log("Checkout error:", error);
  }
};
  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        updateQuantity, // 
        totalItems,
        totalPrice,
        checkout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}