import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import Carousel from "../components/Carousel";
import { BiSearch } from "react-icons/bi";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    fetch("https://dzshop-backend1.onrender.com/api/products?limit=100")
      .then((res) => {
        if (!res.ok) {
          throw new Error("API ERROR");
        }
        return res.json();
      })
      .then((data) => {
        console.log("API RESPONSE:", data);
        setProducts(data);
      })
      .catch((err) => {
        console.log("FETCH ERROR:", err);
      });
  }, []);

  const categories = ["all", "men", "women", "shoes", "cosmetics"];

  // 🔹 حماية من crash
  let filteredProducts = Array.isArray(products) ? products : [];

  // 🔹 filter by category
  filteredProducts =
    category === "all"
      ? filteredProducts
      : filteredProducts.filter((p) => p.category === category);

  // 🔹 search
  if (search.trim() !== "") {
    const lowerSearch = search.toLowerCase();

    filteredProducts = filteredProducts.filter((p) =>
      p?.title?.toLowerCase?.().includes(lowerSearch),
    );
  }

  // 🔹 sort
  if (sort === "price-asc") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sort === "alpha-asc") {
    filteredProducts = [...filteredProducts].sort((a, b) =>
      a.title.localeCompare(b.title),
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 dark:text-gray-100 min-h-screen">
      {/* SEARCH + SORT */}
      <div className="p-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-6 items-center justify-between">
        {/* Search */}
        <div className="relative w-full max-w-lg">
          <input
            type="text"
            placeholder="ابحث عن المنتج..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-full py-4 pl-14 pr-6 text-lg"
          />
          <BiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-green-500 text-2xl" />
        </div>

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-full py-4 px-6 text-lg"
        >
          <option value="default">افتراضي</option>
          <option value="price-asc">الأرخص</option>
          <option value="price-desc">الأغلى</option>
          <option value="alpha-asc">A-Z</option>
        </select>
      </div>

      {/* Carousel */}
      <Carousel />

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-4 mt-8 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-6 py-3 rounded-full ${
              category === cat ? "bg-green-600 text-white" : "bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PRODUCTS */}
      <div className="p-8 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <ProductCard key={item?.id} product={item} />
          ))
        ) : (
          <p className="text-center col-span-full">لم يتم العثور على منتجات</p>
        )}
      </div>
    </div>
  );
}
