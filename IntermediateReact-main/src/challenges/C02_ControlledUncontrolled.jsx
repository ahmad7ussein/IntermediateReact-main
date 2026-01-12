import { useRef, useState } from "react";

export default function C02_ControlledUncontrolled() {
  const [controlled, setControlled] = useState("");
  const uncontrolledRef = useRef(null);
  const [readout, setReadout] = useState({ controlled: "", uncontrolled: "" });

  const readValues = () => {
    setReadout({
      controlled,
      uncontrolled: uncontrolledRef.current ? uncontrolledRef.current.value : ""
    });
  };

  return (
    <div>
      <div className="field">
        <label>Controlled</label>
        <input value={controlled} onChange={e => setControlled(e.target.value)} />
      </div>
      <div className="field">
        <label>Uncontrolled</label>
        <input ref={uncontrolledRef} />
      </div>
      <button className="btn" onClick={readValues}>Read Both</button>
      <p>
        Controlled: {readout.controlled || "-"} | Uncontrolled: {readout.uncontrolled || "-"}
      </p>
    </div>
  );
}
