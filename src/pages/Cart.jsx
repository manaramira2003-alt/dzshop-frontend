import { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cart, totalPrice, removeFromCart, updateQuantity, clearCart  } = useContext(CartContext);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    cardNumber: ""
  });

  const [errors, setErrors] = useState({});

  const handleCheckout = () => setIsModalOpen(true);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    let newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";
    if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = "Invalid email";
    if (!formData.address.trim()) newErrors.address = "Shipping address is required";
    if (formData.cardNumber.length !== 16) newErrors.cardNumber = "Card must be exactly 16 digits";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const confirmPurchase = async (e) => {
    e.preventDefault();
    if (validateForm()) {
  try {
      const response = await fetch("https://dzshop-backend1.onrender.com/api/orders", {
        method: "POST",
        headers: {
  "Content-Type": "application/json",
  "Authorization": `Bearer ${localStorage.getItem("token")}`
},
 body: JSON.stringify({
  userId: 1,
  items: cart.map(item => ({
    productId: item.productId,
    quantity: item.quantity
  }))
})
      });

      const data = await response.json();
      if (response.ok) {
      clearCart();
      setIsModalOpen(false);
      alert("Purchase successful! Thank you for choosing DZ-Shop.");
      console.log(data);
      setFormData({ fullName: "", email: "", address: "", cardNumber: "" });
      setErrors({});
      } else {
        alert(data.error);
      }
      } catch (error) {
      console.log("Checkout error:", error);
    }
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 dark:text-gray-100 p-20">
        <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
        <Link to="/" className="text-orange-600 font-bold hover:underline">
          ← Go back to shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50 dark:bg-gray-900 dark:text-gray-100">
      <h2 className="text-3xl font-bold mb-8">Shopping Cart</h2>

      {/* Cart Items with Images */}
      <div className="rounded-lg shadow-md p-6 mb-6">
        {cart.map((item) => (
          <div
            key={item.productId}
            className="flex flex-col md:flex-row items-center justify-between border-b pb-4 mb-4 last:border-0 last:pb-0 last:mb-0 gap-4"
          >
            <div className="flex items-center gap-4 w-full md:w-2/5">
             <img
  src={`https://dzshop-backend1.onrender.com${item.image}`}
  alt={item.title}
  className="h-16 w-16 object-contain"
/>
              <h4 className="text-sm font-semibold line-clamp-2">{item.title}</h4>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center justify-center gap-3 w-full md:w-1/5">
              <button
                onClick={() => updateQuantity(item.productId, -1)}
                className="w-8 h-8 flex items-center justify-center bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 font-bold text-gray-600 dark:text-gray-200 transition"
              >-</button>
              <span className="font-bold w-6 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.productId, 1)}
                className="w-8 h-8 flex items-center justify-center bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 font-bold text-gray-600 dark:text-gray-200 transition"
              >+</button>
            </div>

            {/* Price & Remove */}
            <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-2/5 text-right">
              <span className="font-bold text-lg text-orange-600">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
              <button
                onClick={() => removeFromCart(item.productId)}
                className="text-red-500 hover:text-red-700 text-sm font-bold uppercase tracking-wider bg-red-50 dark:bg-red-900 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-800 transition"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total & Checkout */}
      <div className="rounded-lg shadow-md p-6 flex flex-col md:flex-row justify-between items-center gap-4 bg-white dark:bg-gray-800">
        <span className="text-xl font-bold">
          Grand Total: <span className="text-3xl text-orange-600">${totalPrice.toFixed(2)}</span>
        </span>
        <button
          onClick={handleCheckout}
          className="bg-green-600 text-white dark:bg-green-500 dark:hover:bg-green-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-green-700 transition w-full md:w-auto"
        >
          Checkout Now
        </button>
      </div>

      {/* Checkout Modal with Dark Mode & Card Validation */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg w-full max-w-md shadow-xl">

            <h2 className="text-xl font-bold mb-4 text-center text-gray-800 dark:text-gray-100">
              Secure Checkout
            </h2>

            <form onSubmit={confirmPurchase} className="flex flex-col gap-4">

              <div>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full p-2 border rounded bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border-gray-300 dark:border-gray-600"
                />
                {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-2 border rounded bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border-gray-300 dark:border-gray-600"
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
              </div>

              <div>
                <input
                  type="text"
                  name="address"
                  placeholder="Shipping Address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full p-2 border rounded bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border-gray-300 dark:border-gray-600"
                />
                {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}
              </div>

              <div>
                <input
                  type="text"
                  name="cardNumber"
                  placeholder="Card Number (16 digits)"
                  value={formData.cardNumber}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    if (value.length <= 16) {
                      setFormData({ ...formData, cardNumber: value });
                    }
                  }}
                  maxLength={16}
                  className="w-full p-2 border rounded bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border-gray-300 dark:border-gray-600"
                />
                {errors.cardNumber && <p className="text-red-500 text-sm">{errors.cardNumber}</p>}
              </div>

              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-full bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-100 py-2 rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-2 rounded"
                >
                  Pay Now
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}