import { useState } from "react";

export default function C11_CopyClipboard() {
  const [text, setText] = useState("Hello from React");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setError("");
      setTimeout(() => setCopied(false), 1000);
    } catch (err) {
      setError("Copy failed");
    }
  };

  return (
    <div>
      <div className="field">
        <label>Text to copy</label>
        <input value={text} onChange={e => setText(e.target.value)} />
      </div>
      <button className="btn" onClick={copy}>{copied ? "Copied!" : "Copy"}</button>
      {error && <p>{error}</p>}
    </div>
  );
}
