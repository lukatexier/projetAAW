import { useEffect, useState } from "react";
import { useParams, useNavigate } from 'react-router-dom';
import { fetchEDT, setCours, fetchStudents } from '../services/api';
import { useAuth } from "../services/useAuth";
import "../styles/modifier.css";

function ModifierEDT() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAuth();

  const [edt, setEdt] = useState([]);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState([]);

  const [jour, setJour] = useState(0);
  const [heure, setHeure] = useState(8);
  const [cours, setCoursInput] = useState("");

  useEffect(() => {
    const loadStudents = async () => {
      try {
        const data = await fetchStudents();
        setStudents(data);
      } catch (err) {
        console.error("Erreur chargement étudiants :", err);
      }
    };
    loadStudents();
  }, []);

  useEffect(() => {
    const loadEdt = async () => {
      try {
        const data = await fetchEDT(id);
        setEdt(data.edt || []);
        setLastUpdate(data.lastUpdate || null);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadEdt();
  }, [id]);


  if (authLoading) return <p>Chargement de l'utilisateur...</p>;

  if (!user) {
    return <p>Vous devez être connecté pour modifier un emploi du temps.</p>;
  }


  if (!user.is_admin && user.discord_id !== id) {
    return <p>Accès refusé. Vous ne pouvez modifier que votre propre emploi du temps.</p>;
  }

  if (loading) return <p>Chargement...</p>;

  async function enregistrer() {
    try {
      await setCours(id, jour, heure, cours);

      const data = await fetchEDT(id);
      setEdt(data.edt || []);
      setLastUpdate(data.lastUpdate || null);

      setCoursInput("");
    } catch (error) {
      console.error("Erreur lors de l’enregistrement :", error);
    }
  }

  return (
    <div className="modifier-container">

      <div className="modifier-table-container">
        <h2 className="modifier-title">Emploi du temps — Étudiant {id}</h2>

        {/* Sélecteur d'étudiants (visible seulement pour admin) */}
        {user.is_admin && (
          <div className="modifier-select-container">
            <label>Choisir un étudiant :</label>
            <select
              className="modifier-select"
              value={id}
              onChange={(e) => navigate(`/modifier/${e.target.value}`)}
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {lastUpdate && (
          <p className="modifier-last-update">
            Dernière modification : {lastUpdate}
          </p>
        )}

        <table className="modifier-table">
          <thead>
            <tr>
              <th>Heure</th>
              <th>Lundi</th>
              <th>Mardi</th>
              <th>Mercredi</th>
              <th>Jeudi</th>
              <th>Vendredi</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 10 }, (_, h) => (
              <tr key={h}>
                <td>{h + 8}h</td>
                {Array.from({ length: 5 }, (__, j) => (
                  <td key={j}>
                    {edt.find(c => c.heure === h + 8 && c.jour === j)?.cours || ''}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="modifier-form">
        <h3 className="modifier-form-title">Modifier un créneau</h3>

        <label className="modifier-label">Jour</label>
        <select className="modifier-input" value={jour} onChange={(e) => setJour(Number(e.target.value))}>
          <option value={0}>Lundi</option>
          <option value={1}>Mardi</option>
          <option value={2}>Mercredi</option>
          <option value={3}>Jeudi</option>
          <option value={4}>Vendredi</option>
        </select>

        <label className="modifier-label">Heure</label>
        <select className="modifier-input" value={heure} onChange={(e) => setHeure(Number(e.target.value))}>
          {Array.from({ length: 10 }, (_, h) => (
            <option key={h} value={h + 8}>{h + 8}h</option>
          ))}
        </select>

        <label className="modifier-label">Matière</label>
        <input
          className="modifier-input"
          type="text"
          value={cours}
          onChange={(e) => setCoursInput(e.target.value)}
        />

        <button className="modifier-button" onClick={enregistrer}>
          Enregistrer
        </button>
      </div>

    </div>
  );
}

export default ModifierEDT;
