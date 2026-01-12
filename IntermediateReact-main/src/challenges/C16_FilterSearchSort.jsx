import { useMemo, useState } from "react";
import { productList } from "../data/sampleData";

export default function C16_FilterSearchSort() {
  const [search, setSearch] = useState("");
  const [activeOnly, setActiveOnly] = useState(false);

  const filtered = useMemo(() => {
    const activeFiltered = productList.filter(item => (activeOnly ? item.active : true));
    const searched = activeFiltered.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
    return searched.slice().sort((a, b) => a.name.localeCompare(b.name));
  }, [search, activeOnly]);

  return (
    <div>
      <div className="row">
        <input
          placeholder="Search"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <label>
          <input
            type="checkbox"
            checked={activeOnly}
            onChange={e => setActiveOnly(e.target.checked)}
          />
          Active only
        </label>
      </div>
      <ul className="list">
        {filtered.map(item => (
          <li key={item.id}>
            {item.name} {item.active ? "(active)" : "(inactive)"}
          </li>
        ))}
      </ul>
    </div>
  );
}
