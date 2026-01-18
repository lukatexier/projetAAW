import { useEffect } from "react";

// Composant de callback d'authentification
export default function AuthCallback() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");

    if (code) {

      window.location.href = `http://localhost:3000/oauth2/callback?code=${code}`;
    }
  }, []);

  return <p>Connexion en cours...</p>;
}
