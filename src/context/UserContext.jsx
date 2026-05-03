import { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("currentUser")) || null;
  });

  const login = (email, password) => {
    // Admin credentials
    if (email === "admin@dzshop.dz" && password === "123456") {
      const admin = { email, role: "admin" };
      setUser(admin);
      localStorage.setItem("currentUser", JSON.stringify(admin));
      return { success: true };
    }
    // أي زبون عادي
    const customer = { email, role: "customer" };
    setUser(customer);
    localStorage.setItem("currentUser", JSON.stringify(customer));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}