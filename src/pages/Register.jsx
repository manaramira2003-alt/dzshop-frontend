import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!email.includes("@")) newErrors.email = "Email غير صالح";
    if (password.length < 6) newErrors.password = "كلمة السر لازم 6 حروف";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find(u => u.email === email)) {
      alert("هذا الإيميل مسجل من قبل");
      return;
    }

    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("تم إنشاء الحساب!");
    navigate("/login");
  };

  return (
    <div className="flex justify-center items-center h-[70vh] bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <form 
        onSubmit={handleRegister} 
        className="bg-white dark:bg-gray-800 p-8 shadow rounded w-96 transition-colors duration-300"
      >
        <h2 className="text-2xl mb-6 text-center text-orange-600">Register</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 transition-colors duration-300"
          onChange={e => setEmail(e.target.value)}
        />
        {errors.email && <p className="text-red-500">{errors.email}</p>}

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 transition-colors duration-300"
          onChange={e => setPassword(e.target.value)}
        />
        {errors.password && <p className="text-red-500">{errors.password}</p>}

        <button className="w-full bg-green-600 dark:bg-green-500 text-white py-2 mt-4 transition-colors duration-300">
          Register
        </button>
      </form>
    </div>
  );
}