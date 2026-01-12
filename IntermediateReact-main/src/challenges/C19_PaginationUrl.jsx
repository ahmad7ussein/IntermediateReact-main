import { useEffect, useMemo, useState } from "react";
import { paginatedItems } from "../data/sampleData";

const PAGE_SIZE = 5;

export default function C19_PaginationUrl() {
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = Number(params.get("page"));
    if (Number.isFinite(fromUrl) && fromUrl > 0) {
      setPage(fromUrl);
    }

    const onPopState = () => {
      const next = Number(new URLSearchParams(window.location.search).get("page"));
      setPage(Number.isFinite(next) && next > 0 ? next : 1);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set("page", String(page));
    window.history.replaceState(null, "", `?${params.toString()}`);
  }, [page]);

  const pageCount = Math.ceil(paginatedItems.length / PAGE_SIZE);

  const pageItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return paginatedItems.slice(start, start + PAGE_SIZE);
  }, [page]);

  return (
    <div>
      <ul className="list">
        {pageItems.map(item => (
          <li key={item.id}>{item.label}</li>
        ))}
      </ul>
      <div className="row">
        <button className="btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
          Prev
        </button>
        <span>Page {page} / {pageCount}</span>
        <button className="btn" onClick={() => setPage(p => Math.min(pageCount, p + 1))} disabled={page === pageCount}>
          Next
        </button>
      </div>
    </div>
  );
}
