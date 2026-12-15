import './portfolio.css';
import profileImage from './assets/profile.jpg';

import About from './components/About';
import Header from './components/Header';
import Footer from './components/Footer';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';

function App() {
  const user_info = {
    name: "jawad",
    age: 22,
    specialite: "full stack",
    description: "Passionné par la sécurité web.",
    image: profileImage
  };

  const skills = ["React", "PHP", "Python", "Java"];

  const experiences = [
    "Stage en sécurité web chez Attawfiq Micro-Finance",
    "Stage en réseaux informatiques à STS El Jadida"
  ];

  const projects = [
    {
      id: 1,
      name: "Audit de sécurité d'une application web",
      desc: "Analyse des vulnérabilités courantes (XSS, injection SQL) et mise en place de mesures de protection."
    },
    {
      id: 2,
      name: "Projet 2 : Gestionnaire de tâches web",
      desc: "Application web permettant de créer, modifier et organiser des tâches quotidiennes avec authentification."
    }
  ];

  return (
    <div>
      <Header title="Portfolio de Jawad" />
      <About user_info={user_info} />
      <Skills skills={skills} />
      <Experience experiences={experiences} />
      <Projects projects={projects} />
      <Footer text="© 2026 Jawad — Mon Portfolio" />
    </div>
  );
}

export default App;