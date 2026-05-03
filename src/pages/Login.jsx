import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();

  const newErrors = {};

  if (!email.includes("@")) {
    newErrors.email = "Email غير صالح";
  }

  if (password.length < 6) {
    newErrors.password = "كلمة السر لازم 6 حروف";
  }

  setErrors(newErrors);
  if (Object.keys(newErrors).length > 0) return;

  try {
    const res = await fetch("https://dzshop-backend1.onrender.com/api/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error);
      return;
    }

    // 🔥 أهم سطر
    localStorage.setItem("token", data.token);

    localStorage.setItem("role", "user");

    navigate("/");

  } catch (err) {
    console.log("LOGIN ERROR:", err);
  }
};
  return (
    <div className="flex justify-center items-center h-[70vh] bg-gray-50 dark:bg-gray-900 dark:text-gray-100">
      
      <form onSubmit={handleLogin} className="bg-white dark:bg-gray-800 p-8 shadow-lg rounded-lg w-96">
        
        <h2 className="text-2xl font-bold mb-6 text-center text-green-600">
          Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full border p-2 mb-2 rounded"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full border p-2 mb-2 rounded"
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

        <button className="w-full bg-green-600 text-white py-2 rounded mt-4 hover:bg-green-700">
          Login
        </button>

      </form>
    </div>
  );
}