import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchStudents, adminLogoutUser } from "../services/api";
import { useAuth } from "../services/useAuth";
import "../styles/etudiants.css";


// Composant de la page des étudiants
const Etudiants = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    const loadData = async () => {
      try {
        const studentsData = await fetchStudents();
        setStudents(studentsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  async function deconnecter(studentId) {
    try {
      await adminLogoutUser(studentId);
      alert("Utilisateur déconnecté !");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la déconnexion.");
    }
  }

  if (loading || authLoading) return <p>Chargement...</p>;
  if (error) return <p>Erreur : {error}</p>;

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="etudiants-container">
      <h2 className="etudiants-title">Liste des étudiants</h2>

      <input
        type="text"
        placeholder="Filtrer par nom..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="etudiants-search"
      />

      <ul className="etudiants-list">
        {filteredStudents.length === 0 && <li>Aucun étudiant trouvé</li>}

        {filteredStudents.map((student) => (
          <li key={student.id} className="etudiants-item">
            {student.name}{" "}
            <Link to={`/edt/${student.id}`}>Voir EDT</Link>

            {user?.is_admin && (
              <>
                {" | "}
                <Link to={`/modifier/${student.id}`}>Modifier EDT</Link>
                {" | "}
                <button
                  onClick={() => deconnecter(student.id)}
                  className="etudiants-deconnecter"
                >
                  Déconnecter
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Etudiants;
