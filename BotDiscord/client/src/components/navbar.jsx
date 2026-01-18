import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from "../services/useAuth";
import { logout } from "../services/api";
import "../styles/navbar.css";   

// Navbar component
function Navbar() {
  const { user, loading, refresh } = useAuth();
  const navigate = useNavigate();

  if (loading) return null;

  async function handleLogout() {
    await logout();
    await refresh();
    navigate("/");
  }

  return (
    <header className="navbar-header">
      <h2 className="navbar-logo">EDT Promo</h2>

      <nav className="navbar-links">
        <Link className="navbar-link" to="/">Accueil</Link>
        <Link className="navbar-link" to="/etudiants">Étudiants</Link>

        {!user && (
          <a className="navbar-link" href="http://localhost:3000/connexion">
            Connexion
          </a>
        )}

        {user && (
          <Link className="navbar-link" to={`/modifier/${user.discord_id}`}>
            Modifier
          </Link>
        )}

        {user && (
          <Link className="navbar-link" to={`/edt/${user.discord_id}`}>
            Voir EDT
          </Link>
        )}

        {user && (
          <button
            className="navbar-button"
            onClick={handleLogout}
          >
            Déconnexion
          </button>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
