import { useEffect, useState } from "react";

export default function C14_AbortController() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);

    fetch(`https://jsonplaceholder.typicode.com/posts?title_like=${encodeURIComponent(query)}`,
      { signal: controller.signal }
    )
      .then(res => res.json())
      .then(data => setResults(data.slice(0, 5)))
      .catch(err => {
        if (err.name !== "AbortError") {
          setResults([]);
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [query]);

  return (
    <div>
      <div className="field">
        <label>Search posts</label>
        <input value={query} onChange={e => setQuery(e.target.value)} />
      </div>
      {loading && <p>Loading...</p>}
      <ul className="list">
        {results.map(post => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}
