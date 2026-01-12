import { useState } from "react";
import { initialProfile } from "../data/sampleData";

export default function C18_OptimisticProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [draft, setDraft] = useState(initialProfile);
  const [saving, setSaving] = useState(false);
  const [shouldFail, setShouldFail] = useState(false);
  const [status, setStatus] = useState("");

  const save = async () => {
    const prevProfile = profile;
    setSaving(true);
    setStatus("");
    setProfile(draft);

    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (shouldFail) reject(new Error("Fail"));
          else resolve();
        }, 800);
      });
      setStatus("Saved successfully");
    } catch {
      setProfile(prevProfile);
      setStatus("Save failed, reverted");
    } finally {
      setSaving(false);
      setShouldFail(false);
    }
  };

  return (
    <div>
      <div className="field">
        <label>Name</label>
        <input
          value={draft.name}
          onChange={e => setDraft({ ...draft, name: e.target.value })}
        />
      </div>
      <div className="field">
        <label>Email</label>
        <input
          value={draft.email}
          onChange={e => setDraft({ ...draft, email: e.target.value })}
        />
      </div>
      <div className="field">
        <label>City</label>
        <input
          value={draft.city}
          onChange={e => setDraft({ ...draft, city: e.target.value })}
        />
      </div>
      <div className="row">
        <button className="btn" onClick={save} disabled={saving}>Save</button>
        <label>
          <input
            type="checkbox"
            checked={shouldFail}
            onChange={e => setShouldFail(e.target.checked)}
          />
          Fail next save
        </label>
      </div>
      <p>Current profile: {profile.name} / {profile.email} / {profile.city}</p>
      {status && <p>{status}</p>}
    </div>
  );
}
