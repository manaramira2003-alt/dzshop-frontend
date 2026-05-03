import { FaHome, FaKey, FaUserShield, FaShoppingCart, FaHeart, 
  FaCog, FaQuestionCircle, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope 
} from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-800 text-white py-12 mt-auto">
      
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">

        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
            𝓔́𝓵𝓮́𝓰𝓪𝓷𝓬𝓮 𝓑𝓸𝓾𝓽𝓲𝓺𝓾𝓮
          </h2>
          <p className="text-gray-400 mt-2 text-sm md:text-base">
            😉​كن أول من يعرف عن أفضل عروضنا
          </p>
        </div>

        {/* My Account */}
        <div>
          <h3 className="font-semibold text-lg mb-3">My Account</h3>
          <ul className="text-gray-400 text-sm space-y-2">
            {[
              { icon: <FaHome />, label: "Home" },
              { icon: <FaKey />, label: "Login" },
              { icon: <FaUserShield />, label: "Admin Login" },
              { icon: <FaShoppingCart />, label: "Cart" },
              { icon: <FaHeart />, label: "Favorites" },
              { icon: <FaCog />, label: "Profile Settings" },
              { icon: <FaQuestionCircle />, label: "Help / Support" },
            ].map((item, idx) => (
              <li
                key={idx}
                className="flex items-center gap-3 cursor-pointer hover:text-green-500 transition-colors duration-300"
              >
                <span className="text-green-500 text-lg">{item.icon}</span>
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Contact</h3>
          <div className="space-y-3 text-gray-400 text-sm">
            <div className="flex items-start gap-3 justify-center md:justify-start">
              <FaMapMarkerAlt className="text-green-500 mt-1" />
              <p>Centre old mila N 04 Mila</p>
            </div>
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <FaPhoneAlt className="text-green-500" />
              <p>0770838812 | 0770838812</p>
            </div>
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <FaEnvelope className="text-green-500" />
              <p>contact@Boutique-elegence.com</p>
            </div>
          </div>
        </div>

      </div>

      {/* Social Media */}
      <div className="border-t border-gray-800 mt-10 pt-6 text-center">
        <p className="text-gray-400 text-sm mb-4">
          تابعنا على مواقع التواصل لمعرفة كل جديد والعروض اليومية
        </p>
        <div className="flex justify-center gap-5 text-green-500 text-xl">
          {[ 
            { icon: <FaFacebookF />, link: "https://www.facebook.com" },
            { icon: <FaInstagram />, link: "https://www.instagram.com" },
            { icon: <FaTwitter />, link: "https://www.twitter.com" },
            { icon: <FaYoutube />, link: "https://www.youtube.com" },
          ].map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-400 hover:scale-125 transition-transform duration-300"
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="text-gray-500 text-xs text-center mt-6">
        &copy; {new Date().getFullYear()} elegence-boutique. All rights reserved.
      </div>
    </footer>
  );
}