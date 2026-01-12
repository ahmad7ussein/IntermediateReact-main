import { useState } from "react";
import { dragItems } from "../data/sampleData";

const reorder = (list, from, to) => {
  const next = list.slice();
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
};

export default function C24_DragDropList() {
  const [items, setItems] = useState(dragItems);
  const [dragIndex, setDragIndex] = useState(null);

  const onDragStart = index => () => setDragIndex(index);
  const onDragOver = index => event => {
    event.preventDefault();
  };
  const onDrop = index => () => {
    if (dragIndex === null || dragIndex === index) return;
    setItems(prev => reorder(prev, dragIndex, index));
    setDragIndex(null);
  };

  return (
    <ul className="list">
      {items.map((item, index) => (
        <li
          key={item.id}
          draggable
          onDragStart={onDragStart(index)}
          onDragOver={onDragOver(index)}
          onDrop={onDrop(index)}
        >
          {item.label}
        </li>
      ))}
    </ul>
  );
}
