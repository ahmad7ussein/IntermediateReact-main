import { useMemo, useState } from "react";
import { cartItems } from "../data/sampleData";

export default function C01_DerivedTotal() {
  const [cart] = useState(cartItems);

  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }, [cart]);

  return (
    <div>
      <ul className="list">
        {cart.map(item => (
          <li key={item.id}>
            {item.name} - ${item.price} x {item.qty}
          </li>
        ))}
      </ul>
      <strong>Total: ${total}</strong>
    </div>
  );
}
