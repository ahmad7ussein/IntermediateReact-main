import { useState } from "react";
import ToastHost from "../ui/ToastHost";

export default function C10_ToastNotifications() {
  const [toasts, setToasts] = useState([]);

  const addToast = () => {
    const id = Date.now();
    setToasts(prev => [
      ...prev,
      { id, message: `Toast #${prev.length + 1}` }
    ]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  return (
    <div>
      <button className="btn" onClick={addToast}>Show Toast</button>
      <ToastHost toasts={toasts} />
    </div>
  );
}
