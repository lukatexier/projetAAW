import React from 'react';
import { useAuth } from "../services/useAuth";
import "../styles/Home.css";


// Composant de la page d'accueil
function Home() {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Chargement...</p>;
  }

  return (
    <div className="home-container">
      <h1 className="home-title">Bienvenue sur le gestionnaire d'emploi du temps</h1>
      <p className="home-subtitle">Ceci est votre page d'accueil.</p>

      {user ? (
        <div className="home-user-info">
          <p><strong>Connecté en tant que :</strong> {user.username}</p>
          <p><strong>Rôle :</strong> {user.is_admin ? "Administrateur" : "Étudiant"}</p>
        </div>
      ) : (
        <p className="home-subtitle">
          Vous n'êtes pas connecté.
        </p>
      )}
    </div>
  );
}

export default Home;
