import { useState } from "react";

export default function C07_MultiStepForm() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", address: "" });

  const next = () => setStep(s => s + 1);
  const back = () => setStep(s => s - 1);

  const isStepValid = () => {
    if (step === 1) return form.name.trim().length > 0;
    if (step === 2) return form.address.trim().length > 0;
    return true;
  };

  return (
    <div>
      <p>Step {step} of 3</p>
      {step === 1 && (
        <div className="field">
          <label>Personal</label>
          <input
            placeholder="Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
        </div>
      )}
      {step === 2 && (
        <div className="field">
          <label>Address</label>
          <input
            placeholder="Address"
            value={form.address}
            onChange={e => setForm({ ...form, address: e.target.value })}
          />
        </div>
      )}
      {step === 3 && <pre>{JSON.stringify(form, null, 2)}</pre>}
      <div className="row">
        {step > 1 && <button className="btn" onClick={back}>Back</button>}
        {step < 3 && (
          <button className="btn" disabled={!isStepValid()} onClick={next}>
            Next
          </button>
        )}
      </div>
    </div>
  );
}
