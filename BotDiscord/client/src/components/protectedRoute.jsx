import { useAuth } from "../services/useAuth";
import { Navigate } from "react-router-dom";

// Composant de route protégée
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return null;

  // Dès que user devient null → redirection automatique
  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
}
