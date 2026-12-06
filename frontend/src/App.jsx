
import { useEffect, useState } from 'react';
import { getStages } from './services/stageService';
import './App.css';

function App() {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function chargerStages() {
      try {
        const data = await getStages();
        setStages(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    chargerStages();
  }, []);

  if (loading) {
    return <p>Chargement des stages...</p>;
  }

  if (error) {
    return <p>Erreur : {error}</p>;
  }

  return (
    <div className="container">
      <h1>SmartStage</h1>
      <h2>Liste des offres de stage</h2>

      {stages.length === 0 ? (
        <p>Aucune offre disponible.</p>
      ) : (
        <div className="stages-list">
          {stages.map((stage) => (
            <div className="stage-card" key={stage.id}>
              <h3>{stage.titre}</h3>
              <p><strong>Entreprise :</strong> {stage.entreprise}</p>
              <p><strong>Ville :</strong> {stage.ville}</p>
              <p><strong>Domaine :</strong> {stage.domaine}</p>
              <p><strong>Durée :</strong> {stage.duree}</p>
              <p><strong>Description :</strong> {stage.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
