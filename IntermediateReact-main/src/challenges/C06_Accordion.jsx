import { useState } from "react";
import { faqItems } from "../data/sampleData";

export default function C06_Accordion() {
  const [openId, setOpenId] = useState(null);

  return (
    <div>
      {faqItems.map(item => (
        <div key={item.id}>
          <h4
            role="button"
            onClick={() => setOpenId(openId === item.id ? null : item.id)}
          >
            {item.question}
          </h4>
          {openId === item.id && <p>{item.answer}</p>}
        </div>
      ))}
    </div>
  );
}
