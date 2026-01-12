import { useEffect, useState } from "react";

export default function C13_EffectDependencies() {
  const [userId, setUserId] = useState(1);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError("");
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(res => res.json())
      .then(user => {
        if (isMounted) setData(user);
      })
      .catch(() => {
        if (isMounted) setError("Failed to load user");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [userId]);

  return (
    <div>
      <div className="field">
        <label>User</label>
        <select value={userId} onChange={e => setUserId(Number(e.target.value))}>
          {[1, 2, 3, 4, 5].map(id => (
            <option key={id} value={id}>User {id}</option>
          ))}
        </select>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {data && !loading && (
        <div>
          <p>Name: {data.name}</p>
          <p>Email: {data.email}</p>
        </div>
      )}
    </div>
  );
}
