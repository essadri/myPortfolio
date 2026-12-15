import { useState } from "react";

function Experience(props) {
  const [experiences, setExperiences] = useState(props.experiences);
  const [newExperience, setNewExperience] = useState("");
  const [showForm, setShowForm] = useState(false);

  function handleAdd(e) {
    e.preventDefault();
    if (newExperience === "") return;
    setExperiences([...experiences, newExperience]);
    setNewExperience("");
    setShowForm(false);
  }

  return (
    <div className="Experience">
      <h1>Expérience professionnelle</h1>
      {experiences.map((experience, index) => (
        <p key={index}>{experience}</p>
      ))}
      <button type="button" onClick={() => setShowForm(true)}>
        Ajouter une expérience
      </button>
      {showForm && (
        <form onSubmit={handleAdd}>
          <input
            type="text"
            value={newExperience}
            onChange={(e) => setNewExperience(e.target.value)}
          />
          <button type="submit">Ajouter</button>
        </form>
      )}
    </div>
  );
}

export default Experience;