import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";

export default function ProductCard({ product }) {
  console.log("PRODUCT:", product);
  const { addToCart } = useContext(CartContext);
  const { wishlist, toggleWishlist } = useContext(WishlistContext);
  const { showToast } = useToast();

  const [isHeartAnimating, setIsHeartAnimating] = useState(false);
  const [isCartAnimating, setIsCartAnimating] = useState(false);

  const isLiked = wishlist.some((item) => item.id === product.id);

  // ✅ إضافة للـ Cart + Animation
  const handleAddToCart = () => {
    addToCart(product);
    showToast("Added to cart ✅");

    setIsCartAnimating(true);
    setTimeout(() => setIsCartAnimating(false), 300); // 0.3 ثانية
  };

  // ❤️ Toggle Wishlist + Animation
  const handleToggleWishlist = () => {
    toggleWishlist(product);

    if (isLiked) {
      showToast("Removed from favorites 💔");
    } else {
      showToast("Added to favorites ❤️");
    }

    setIsHeartAnimating(true);
    setTimeout(() => setIsHeartAnimating(false), 300);
  };

  return (
<div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-md transition duration-200 flex flex-col">

  {/* Image */}
  <div className="w-full h-50 bg-white dark:bg-gray-900 flex items-center justify-center p-2">
    <img
      src={`https://dzshop-backend1.onrender.com${product.image}`}
      alt={product.title}
    className="max-h-full max-w-full object-contain"
    />
  </div>
  <div className="p-2 flex flex-col gap-1 flex-grow">
    <h3 className="text-xs font-medium line-clamp-2">
      {product.title}
    </h3>
    <p className="text-gray-500 dark:text-gray-400">{product.category}</p>
    <p className="text-green-600 font-bold text-sm">
      {product.price} DA
    </p>

    <div className="mt-auto flex justify-between items-center">
      <button
        onClick={handleAddToCart}
        className={`bg-green-700 text-white px-3 py-1 rounded hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 transition-transform duration-300 ${isCartAnimating ? "scale-110" : "scale-100"}`}
      >
        Add to Cart
      </button>

      <button
        onClick={handleToggleWishlist}
        className={`text-2xl transition-transform duration-300 ${
          isLiked ? "text-red-500" : "text-gray-300 hover:text-gray-500 dark:text-gray-400 dark:hover:text-gray-200"
        } ${isHeartAnimating ? "scale-125" : "scale-100"}`}
      >
        ❤️
      </button>
    </div>
  </div>
</div>
  );
}