import { useState } from 'react';
import { getSession } from '../../api/auth';

export default function FormulaireePage() {
  const [form, setForm] = useState({ nom: '', prenom: '', cne: '', module1: '', module2: '', module3: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [liste, setListe] = useState(null);
  const [showListe, setShowListe] = useState(false);

  const handleSubmit = async () => {
    if (!form.nom || !form.prenom || !form.cne) {
      setError('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    setLoading(true);
    setError('');
    setMessage('');
    const res = await fetch('/api/formulaire/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (data.success) {
      setMessage('Données enregistrées avec succès dans master_rsi2020.txt !');
      setForm({ nom: '', prenom: '', cne: '', module1: '', module2: '', module3: '' });
    } else {
      setError(data.message || 'Erreur lors de l\'enregistrement.');
    }
    setLoading(false);
  };

  const handleConsulter = async () => {
    const res = await fetch('/api/formulaire/list');
    const data = await res.json();
    setListe(data.etudiants || []);
    setShowListe(true);
  };

  const handleModifier = (etudiant) => {
    setForm({
      nom: etudiant.nom,
      prenom: etudiant.prenom,
      cne: etudiant.cne,
      module1: etudiant.module1,
      module2: etudiant.module2,
      module3: etudiant.module3,
    });
    setShowListe(false);
  };

  return (
    <div className="page-content">
      <div className="page-title">Gestion de <span>Formulaire</span></div>
      <div className="page-subtitle">Projet 2 — Manipulation avec les fichiers</div>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <div className="card-title">1. Informations</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label>Nom *</label>
            <input type="text" placeholder="Nom" value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Prénom *</label>
            <input type="text" placeholder="Prénom" value={form.prenom} onChange={e => setForm({ ...form, prenom: e.target.value })} />
          </div>
          <div className="form-group" style={{ gridColumn: '1/-1' }}>
            <label>CNE *</label>
            <input type="text" placeholder="Code national étudiant" value={form.cne} onChange={e => setForm({ ...form, cne: e.target.value })} />
          </div>
        </div>

        <div className="card-title" style={{ marginTop: '1.5rem' }}>2. Notes des modules</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          {['module1', 'module2', 'module3'].map((m, i) => (
            <div className="form-group" key={m}>
              <label>Module {i + 1}</label>
              <input type="number" min="0" max="20" placeholder="Note /20"
                value={form[m]} onChange={e => setForm({ ...form, [m]: e.target.value })} />
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '1rem' }}>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? <span className="loader"></span> : 'Valider'}
          </button>
          <button className="btn btn-outline" onClick={handleConsulter}>
            Consulter la liste
          </button>
        </div>
      </div>

      {showListe && liste && (
        <div className="card">
          <div className="card-title">Liste des étudiants enregistrés dans le fichier</div>
          {liste.length === 0 ? (
            <div className="alert alert-info">Aucun étudiant enregistré.</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>CNE</th>
                    <th>Nom</th>
                    <th>Prénom</th>
                    <th>Module 1</th>
                    <th>Module 2</th>
                    <th>Module 3</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {liste.map((e, i) => (
                    <tr key={i}>
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>{e.cne}</td>
                      <td>{e.nom}</td>
                      <td>{e.prenom}</td>
                      <td>{e.module1}</td>
                      <td>{e.module2}</td>
                      <td>{e.module3}</td>
                      <td>
                        <button className="btn btn-outline" style={{ padding: '0.3rem 0.75rem', fontSize: '0.75rem' }}
                          onClick={() => handleModifier(e)}>
                          Modifier
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export async function getServerSideProps({ req }) {
  const session = getSession(req);
  if (!session) return { redirect: { destination: '/', permanent: false } };
  return { props: { user: session } };
}
