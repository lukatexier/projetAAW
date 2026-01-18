import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchEDT, fetchStudents } from '../services/api';
import "../styles/edt.css";

// Composant de l'emploi du temps
function Edt() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [edt, setEdt] = useState([]);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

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
        const { edt, lastUpdate } = await fetchEDT(id);
        setEdt(edt);
        setLastUpdate(lastUpdate);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadEdt();
  }, [id]);

  if (loading) return <p>Chargement...</p>;

  return (
    <div className="edt-container">
      <h2 className="edt-title">Emploi du temps de l'étudiant {id}</h2>

      <div className="edt-select-container">
        <label>Choisir un étudiant :</label>
        <select
          className="edt-select"
          value={id}
          onChange={(e) => navigate(`/edt/${e.target.value}`)}
        >
          {students.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {lastUpdate && (
        <p className="edt-last-update">
          Dernière mise à jour : {lastUpdate}
        </p>
      )}

      <table className="edt-table">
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
  );
}

export default Edt;
