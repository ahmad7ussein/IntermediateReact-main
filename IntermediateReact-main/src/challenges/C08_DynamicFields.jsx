import { useState } from "react";

const makeId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return String(Date.now() + Math.random());
};

export default function C08_DynamicFields() {
  const [skills, setSkills] = useState([]);

  const addSkill = () => {
    setSkills(prev => [...prev, { id: makeId(), name: "" }]);
  };

  const updateSkill = (id, value) => {
    setSkills(prev => prev.map(skill => (skill.id === id ? { ...skill, name: value } : skill)));
  };

  const removeSkill = id => {
    setSkills(prev => prev.filter(skill => skill.id !== id));
  };

  return (
    <div>
      {skills.map(skill => (
        <div key={skill.id} className="row">
          <input
            value={skill.name}
            onChange={e => updateSkill(skill.id, e.target.value)}
            placeholder="Skill"
          />
          <button className="btn" onClick={() => removeSkill(skill.id)}>Remove</button>
        </div>
      ))}
      <button className="btn" onClick={addSkill}>Add Skill</button>
    </div>
  );
}
