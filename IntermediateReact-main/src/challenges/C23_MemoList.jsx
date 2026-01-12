import { memo, useCallback, useMemo, useState } from "react";
import { memoItems } from "../data/sampleData";

const ItemRow = memo(function ItemRow({ item, onClick }) {
  console.log("Render item", item.id);
  return (
    <li className="row">
      <span>{item.label}</span>
      <button className="btn" onClick={onClick}>Select</button>
    </li>
  );
});

export default function C23_MemoList() {
  const [selected, setSelected] = useState(null);
  const [count, setCount] = useState(0);

  const handleSelect = useCallback(id => {
    setSelected(id);
  }, []);

  const handlers = useMemo(() => {
    return Object.fromEntries(
      memoItems.map(item => [item.id, () => handleSelect(item.id)])
    );
  }, [handleSelect]);

  return (
    <div>
      <button className="btn" onClick={() => setCount(c => c + 1)}>
        Re-render parent ({count})
      </button>
      <ul className="list">
        {memoItems.map(item => (
          <ItemRow key={item.id} item={item} onClick={handlers[item.id]} />
        ))}
      </ul>
      <p>Selected: {selected ?? "None"}</p>
    </div>
  );
}
