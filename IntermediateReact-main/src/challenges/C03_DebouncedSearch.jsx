import { useEffect, useMemo, useState } from "react";
import { searchItems } from "../data/sampleData";

export default function C03_DebouncedSearch() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const id = setTimeout(() => setDebouncedQuery(query), 400);
    return () => clearTimeout(id);
  }, [query]);

  const results = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return searchItems;
    return searchItems.filter(item => item.toLowerCase().includes(q));
  }, [debouncedQuery]);

  return (
    <div>
      <div className="field">
        <label>Search</label>
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Type to search" />
      </div>
      <p>Debounced Query: {debouncedQuery || "-"}</p>
      <ul className="list">
        {results.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
