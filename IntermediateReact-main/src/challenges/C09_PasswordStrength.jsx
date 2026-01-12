import { useMemo, useState } from "react";

export default function C09_PasswordStrength() {
  const [password, setPassword] = useState("");

  const { score, label } = useMemo(() => {
    let nextScore = 0;
    if (password.length >= 8) nextScore += 1;
    if (/\d/.test(password)) nextScore += 1;
    if (/\W/.test(password)) nextScore += 1;
    const labels = ["Weak", "Medium", "Strong", "Very Strong"];
    return { score: nextScore, label: labels[nextScore] || "Weak" };
  }, [password]);

  return (
    <div>
      <div className="field">
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Type a password"
        />
      </div>
      <p>Strength: {label} (score: {score})</p>
    </div>
  );
}
