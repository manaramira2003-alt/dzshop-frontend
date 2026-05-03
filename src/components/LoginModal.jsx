// src/components/LoginModal.jsx
import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function LoginModal({ isOpen, onClose }) {
  const { login } = useContext(UserContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // Admin
    if (email === "admin@dzshop.dz" && password === "123456") {
      login(email, true);
      alert("Welcome Admin!");
      onClose();
      return;
    }
    // أي زبون عادي
    if (email && password) {
      login(email, false);
      alert("Welcome Customer!");
      onClose();
      return;
    }
    alert("Invalid credentials!");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <form onSubmit={handleLogin} className="bg-white dark:bg-gray-800 p-6 rounded-lg w-80 flex flex-col gap-4">
        <h2 className="text-xl font-bold text-center text-orange-600">Login</h2>
        <input type="email" placeholder="Email" required value={email} onChange={e => setEmail(e.target.value)}
               className="border p-2 rounded" />
        <input type="password" placeholder="Password" required value={password} onChange={e => setPassword(e.target.value)}
               className="border p-2 rounded" />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Login</button>
        </div>
      </form>
    </div>
  );
}