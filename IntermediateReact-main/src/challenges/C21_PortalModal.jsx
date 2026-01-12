import { useState } from "react";
import PortalModal from "../ui/PortalModal";

export default function C21_PortalModal() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button className="btn" onClick={() => setOpen(true)}>Open Modal</button>
      <PortalModal isOpen={open} onClose={() => setOpen(false)}>
        <h3>Portal Modal</h3>
        <p>Press ESC or click outside to close.</p>
        <button className="btn" onClick={() => setOpen(false)}>Close</button>
      </PortalModal>
    </div>
  );
}
