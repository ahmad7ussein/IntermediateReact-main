import { useMemo, useState } from "react";
import challenges from "./challenges/index.js";

export default function App() {
  const [selectedId, setSelectedId] = useState(challenges[0].id);
  const [resetSeed, setResetSeed] = useState(0);

  const selected = useMemo(
    () => challenges.find(challenge => challenge.id === selectedId),
    [selectedId]
  );

  const SelectedComponent = selected.Component;

  return (
    <div className="app">
      <aside className="sidebar">
        <h1>Intermediate React</h1>
        <div className="challenge-list">
          {challenges.map(challenge => (
            <button
              key={challenge.id}
              className={challenge.id === selectedId ? "active" : ""}
              onClick={() => setSelectedId(challenge.id)}
            >
              {challenge.title}
            </button>
          ))}
        </div>
      </aside>
      <main className="main">
        <div className="panel">
          <div className="header">
            <div>
              <h2>{selected.title}</h2>
              <p className="instructions">{selected.description}</p>
            </div>
            <button className="btn" onClick={() => setResetSeed(s => s + 1)}>
              Reset Challenge
            </button>
          </div>
          <SelectedComponent key={`${selected.id}-${resetSeed}`} />
        </div>
      </main>
    </div>
  );
}
