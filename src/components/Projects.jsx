import { useState } from "react";

function Projects(props) {
  const [projects, setProjects] = useState(props.projects);
  const [newProject, setNewProject] = useState("");
  const [showForm, setShowForm] = useState(false);

  function handleAdd(e) {
    e.preventDefault();
    if (newProject === "") return;
    setProjects([...projects, newProject]);
    setNewProject("");
    setShowForm(false);
  }

  return (
    <div className="Projects">
      <h1>Projets</h1>
      {projects.map((project, index) => (
        <p key={index}>
          {typeof project === "string"
            ? project
            : `${project.name} - ${project.desc}`}
        </p>
      ))}
      <button type="button" onClick={() => setShowForm(true)}>
        Ajouter un projet
      </button>
      {showForm && (
        <form onSubmit={handleAdd}>
          <input
            type="text"
            value={newProject}
            onChange={(e) => setNewProject(e.target.value)}
          />
          <button type="submit">Ajouter</button>
        </form>
      )}
    </div>
  );
}

export default Projects;