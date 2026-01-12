import useToggle from "../hooks/useToggle";

function ToggleBadge() {
  const [on, toggle] = useToggle(false);
  return (
    <div className="row">
      <span>Status: {on ? "On" : "Off"}</span>
      <button className="btn" onClick={toggle}>Toggle</button>
    </div>
  );
}

function TogglePanel() {
  const [open, toggle, setOn, setOff] = useToggle(true);
  return (
    <div>
      <div className="row">
        <button className="btn" onClick={toggle}>Toggle Panel</button>
        <button className="btn" onClick={setOn}>Open</button>
        <button className="btn" onClick={setOff}>Close</button>
      </div>
      {open && <p>Panel is visible.</p>}
    </div>
  );
}

export default function C20_UseToggle() {
  return (
    <div>
      <ToggleBadge />
      <TogglePanel />
    </div>
  );
}
