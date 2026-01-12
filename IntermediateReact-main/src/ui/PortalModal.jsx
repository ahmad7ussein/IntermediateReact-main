import { useEffect } from "react";
import { createPortal } from "react-dom";

export default function PortalModal({ isOpen, onClose, children }) {
  useEffect(() => {
    if (!isOpen) return;
    const handler = event => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  const target = document.getElementById("modal-root") || document.body;

  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={event => event.stopPropagation()}>
        {children}
      </div>
    </div>,
    target
  );
}
