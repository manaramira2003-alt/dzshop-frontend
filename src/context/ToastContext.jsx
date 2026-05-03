import { createContext, useContext, useState } from "react";

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toast, setToast] = useState({ message: "", visible: false });

  const showToast = (message) => {
    setToast({ message, visible: true });
    setTimeout(() => setToast({ message: "", visible: false }), 1500); // يختفي بعد 1.5 ثانية
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* ⚡ Toast مركزي في نص الصفحة */}
      {toast.visible && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="bg-black text-white px-6 py-3 rounded-xl shadow-lg text-lg opacity-90 animate-fade">
            {toast.message}
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);