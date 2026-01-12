import { useEffect, useRef, useState } from "react";

export default function C17_KeyboardShortcut() {
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const handler = event => {
      if (event.ctrlKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
        setTimeout(() => inputRef.current && inputRef.current.focus(), 0);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div>
      <button className="btn" onClick={() => setOpen(true)}>Open Search</button>
      {open && (
        <div className="field">
          <label>Search (Ctrl + K)</label>
          <input ref={inputRef} placeholder="Type..." />
        </div>
      )}
    </div>
  );
}
