import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const { wishlist } = useContext(WishlistContext);

  return (
    <div className="p-8 max-w-7xl mx-auto dark:text-gray-100 bg-white dark:bg-gray-900 ">
  <h1 className="text-2xl font-bold mb-6">المنتجات المفضلة ❤️</h1>

  {wishlist.length === 0 ? (
    <p className="text-gray-500 dark:text-gray-400">لم تضف أي منتج بعد.</p>
  ) : (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {wishlist.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )}
</div>
  );
}