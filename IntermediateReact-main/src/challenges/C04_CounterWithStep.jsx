import { useMemo, useState } from "react";

export default function C04_CounterWithStep() {
  const [count, setCount] = useState(0);
  const [stepInput, setStepInput] = useState("1");

  const step = useMemo(() => {
    const num = Number(stepInput);
    if (!Number.isFinite(num) || num <= 0) return 1;
    return num;
  }, [stepInput]);

  const onStepChange = event => {
    const value = event.target.value;
    if (/^\d*$/.test(value)) {
      setStepInput(value);
    }
  };

  return (
    <div>
      <div className="field">
        <label>Step</label>
        <input type="text" value={stepInput} onChange={onStepChange} />
      </div>
      <div className="row">
        <button className="btn" onClick={() => setCount(c => c - step)}>-</button>
        <button className="btn" onClick={() => setCount(c => c + step)}>+</button>
      </div>
      <p>Count: {count}</p>
    </div>
  );
}
