function About(props) {
  const user_info = props.user_info;

  return (
    <div className="About">
      <h1>À propos de moi</h1>

      <img
        src={user_info.image}
        alt={`Photo de ${user_info.name}`}
        className="profile-image"
      />

      <p>
        Je suis {user_info.name}, un développeur web de {user_info.age} ans,
        spécialisé dans le développement {user_info.specialite}.{" "}
        {user_info.description}
      </p>
    </div>
  );
}

export default About;