import { useEffect, useState } from "react";

export default function C12_ThemeToggle() {
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.body.className = dark ? "dark" : "";
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div>
      <p>Theme: {dark ? "Dark" : "Light"}</p>
      <button className="btn" onClick={() => setDark(d => !d)}>Toggle Theme</button>
    </div>
  );
}
