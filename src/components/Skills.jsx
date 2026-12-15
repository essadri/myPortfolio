import { useState } from "react";

function Skills(props) {
  const [skills, setSkills] = useState(props.skills);
  const [newSkill, setNewSkill] = useState("");
  const [showForm, setShowForm] = useState(false);

  function handleAdd(e) {
    e.preventDefault();
    if (newSkill === "") return;
    setSkills([...skills, newSkill]);
    setNewSkill("");
    setShowForm(false);
  }

  return (
    <div className="Skills">
      <h1>Compétences</h1>
      {skills.map((skill, index) => (
        <p key={index}>{skill}</p>
      ))}
      <button type="button" onClick={() => setShowForm(true)}>
        Ajouter une compétence
      </button>
      {showForm && (
        <form onSubmit={handleAdd}>
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
          />
          <button type="submit">Ajouter</button>
        </form>
      )}
    </div>
  );
}

export default Skills;