import { Link } from "react-router-dom";
import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";
import { ThemeContext } from "../context/ThemeContext";
import logo from "../assets/logo.png"; // استدعاء الصورة
import { FaHome, FaHeart, FaShoppingCart, FaUser, FaSignInAlt, FaUserPlus } from "react-icons/fa";
import { MdAdminPanelSettings } from "react-icons/md";
import { IoSunny, IoMoon } from "react-icons/io5";
export default function Navbar() {
  const { wishlist } = useContext(WishlistContext);
  const { totalItems } = useContext(CartContext);
  const { darkMode, toggleDarkMode } = useContext(ThemeContext);

  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("role");
    window.location.reload();
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow-md sticky top-0 z-50 dark:bg-gray-900 dark:text-gray-100">

      {/* Logo + Store */}
      <div className="flex items-center gap-4">
        {/* Logo image */}
        <Link to="/">
    <img 
      src={logo} 
      alt="Logo" 
      className="w-24 h-24 object-cover rounded-full border-4 border-green-900 shadow-lg"
    />
  </Link>

        {/* Store Name + Subtitle */}
        <div className="flex flex-col">
          <Link to="/" className="text-3xl font-bold italic flex gap-1">
            <span className="text-green-700">𝓔́𝓵𝓮́𝓰𝓪𝓷𝓬𝓮 -𝓑𝓸𝓾𝓽𝓲𝓺𝓾𝓮</span>
          </Link>
          <span className="text-sm text-red-700">𝑶𝒏𝒍𝒊𝒏𝒆 𝑺𝒉𝒐𝒑𝒑𝒊𝒏𝒈</span>
        </div>
      </div>

      {/* Links + Buttons */}
      <div className="flex items-center gap-4">
      {/* Dark Mode */}
  <button 
    onClick={toggleDarkMode} 
    className="p-2 rounded-full bg-green-100 dark:bg-gray-700 text-green-600 text-2xl hover:scale-110 transition"
  >
    {darkMode ? <IoSunny /> : <IoMoon />}
  </button>

  {/* Home */}
  <Link 
    to="/" 
    className="p-2 rounded-full bg-green-100 dark:bg-gray-700 text-green-600 text-2xl hover:scale-110 transition"
  >
    <FaHome />
  </Link>

  {/* Wishlist */}
  <Link 
    to="/wishlist" 
    className="relative p-2 rounded-full bg-green-100 dark:bg-gray-700 text-green-600 text-2xl hover:scale-110 transition"
  >
    <FaHeart />
    {wishlist.length > 0 && (
      <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
        {wishlist.length}
      </span>
    )}
  </Link>

  {/* Cart */}
  <Link 
    to="/cart" 
    className="relative p-2 rounded-full bg-green-100 dark:bg-gray-700 text-green-600 text-2xl hover:scale-110 transition"
  >
    <FaShoppingCart />
    {totalItems > 0 && (
      <span className="absolute -top-1 -right-1 bg-orange-600 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
        {totalItems}
      </span>
    )}
  </Link>

  {/* Admin */}
  {role === "admin" && (
    <Link 
      to="/admin" 
      className="p-2 rounded-full bg-green-100 dark:bg-gray-700 text-green-600 text-2xl hover:scale-110 transition"
    >
      <MdAdminPanelSettings />
    </Link>
  )}

  {/* User */}
  {role === "user" && (
    <div className="p-2 rounded-full bg-green-100 dark:bg-gray-700 text-green-600 text-2xl flex items-center justify-center">
      <FaUser />
    </div>
  )}

  {/* Login/Register */}
  {!role && (
    <>
      <Link 
        to="/login" 
        className="p-2 rounded-full bg-green-100 dark:bg-gray-700 text-green-600 text-2xl hover:scale-110 transition"
      >
        <FaSignInAlt />
      </Link>

      <Link 
        to="/register" 
        className="p-2 rounded-full bg-green-100 dark:bg-gray-700 text-green-600 text-2xl hover:scale-110 transition"
      >
        <FaUserPlus />
      </Link>
    </>
  )}


        {/* Logout */}
        {role && <button onClick={handleLogout} className="text-red-500">Logout</button>}

      </div>
    </nav>
  );
}