import { useState, useEffect } from 'react';
import { getSession } from '../../api/auth'; // ✅ Fix bug 2 : bon chemin

export default function GeolocPage({ user: initialUser }) {
  const [user, setUser] = useState(initialUser);
  const [etudiants, setEtudiants] = useState([]);
  const [loadingMap, setLoadingMap] = useState(true);   // ✅ Fix bug 1 : état séparé pour le chargement de la liste
  const [loadingDetect, setLoadingDetect] = useState(false); // ✅ état séparé pour la détection GPS
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [myPos, setMyPos] = useState(null);

  useEffect(() => {
    fetchGeolocations();
  }, []);

  const fetchGeolocations = async () => {
    setLoadingMap(true);
    setErr('');
    try {
      const res = await fetch('/api/etudiants/list');
      if (!res.ok) throw new Error(`Erreur HTTP : ${res.status}`);
      const data = await res.json();
      setEtudiants(data.data || []);

      if (user && data.data) {
        const userWithPos = data.data.find(e => e.id === user.id);
        if (userWithPos) {
          setUser(prev => ({ ...prev, latitude: userWithPos.latitude, longitude: userWithPos.longitude }));
        }
      }
    } catch (error) {
      console.error('Erreur de chargement des géolocalisations:', error);
      setErr('Erreur de chargement des géolocalisations.');
    } finally {
      setLoadingMap(false);
    }
  };


  const detectLocation = () => {
    if (!navigator.geolocation) {
      setErr("La géolocalisation n'est pas supportée par votre navigateur.");
      return;
    }
    setLoadingDetect(true);
    setErr('');
    setMsg('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const newPos = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        };
        setMyPos(newPos);
        setMsg(`Position détectée : ${newPos.latitude.toFixed(6)}, ${newPos.longitude.toFixed(6)}`);
        setLoadingDetect(false);
      },
      (error) => {
        setErr('Impossible de détecter votre position. ' + error.message);
        setLoadingDetect(false);
      }
    );
  };

  const saveLocation = async () => {
    if (!myPos) {
      setErr('Détectez d\'abord votre position.');
      return;
    }
    if (!user) {
      setErr('Vous devez être connecté pour enregistrer une position.');
      return;
    }
    setSaving(true);
    setErr('');
    try {
      const res = await fetch('/api/etudiants/update-location', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          latitude: myPos.latitude,
          longitude: myPos.longitude,
          userId: user.id,
        }),
      });
      if (!res.ok) throw new Error(`Erreur HTTP : ${res.status}`);
      setMsg('Position enregistrée avec succès !');
      setUser(prev => ({ ...prev, latitude: myPos.latitude, longitude: myPos.longitude }));
      fetchGeolocations();
    } catch (error) {
      console.error("Erreur lors de l'enregistrement:", error);
      setErr("Erreur lors de l'enregistrement de la position.");
    } finally {
      setSaving(false);
    }
  };

  const buildMapUrl = () => {
    if (etudiants.length === 0) {
      return `https://www.google.com/maps?q=Settat,Maroc&z=8&output=embed`;
    }
    const first = etudiants[0];
    return `https://www.google.com/maps?q=${first.latitude},${first.longitude}&z=8&output=embed`;
  };

  return (
    <div className="page-content">
      <div className="page-title">GÉO<span>LOCALISATION</span></div>
      <div className="page-subtitle">Projet 6 — Positions des étudiants sur Google Maps</div>

      {msg && <div className="alert alert-success">{msg}</div>}
      {err && <div className="alert alert-error">{err}</div>}

      <div className="card">
        <div className="card-title">Ma position</div>
        <p style={{ color: 'var(--gray)', marginBottom: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
          {user
            ? `Bonjour, ${user.nom || user.login} ! Cliquez sur "Obtenir ma position" pour détecter votre position GPS, puis "Enregistrer en base de données" pour la sauvegarder.`
            : 'Vous devez être connecté pour utiliser cette fonctionnalité.'}
        </p>

        {user?.latitude && user?.longitude && (
          <div className="alert alert-info" style={{ marginBottom: '1rem' }}>
            Position actuelle enregistrée : {Number(user.latitude).toFixed(6)}, {Number(user.longitude).toFixed(6)}
          </div>
        )}

        {myPos && (
          <div className="alert alert-success" style={{ marginBottom: '1rem' }}>
            Nouvelle position détectée : {myPos.latitude.toFixed(6)}, {myPos.longitude.toFixed(6)}
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.5rem' }}>
          {/* ✅ Fix bug 1 : disabled sur loadingDetect uniquement, pas sur loadingMap */}
          <button className="btn btn-primary" onClick={detectLocation} disabled={loadingDetect || !user}>
            {loadingDetect ? <span className="loader"></span> : '📍 Obtenir ma position'}
          </button>
          {myPos && user && (
            <button className="btn btn-outline" onClick={saveLocation} disabled={saving}>
              {saving ? <span className="loader"></span> : 'Enregistrer en base de données'}
            </button>
          )}
        </div>

        {myPos && (
          <div style={{ display: 'flex', gap: '2rem', marginBottom: '1rem' }}>
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--gray)', letterSpacing: '2px' }}>
                LATITUDE
              </span>
              <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--red)', fontSize: '1.1rem', marginTop: '0.25rem' }}>
                {myPos.latitude.toFixed(6)}
              </div>
            </div>
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--gray)', letterSpacing: '2px' }}>
                LONGITUDE
              </span>
              <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--red)', fontSize: '1.1rem', marginTop: '0.25rem' }}>
                {myPos.longitude.toFixed(6)}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-title">Carte des étudiants</div>
        <div className="map-placeholder">
          <iframe
            src={buildMapUrl()}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps"
            style={{ width: '100%', height: '400px', border: 'none', borderRadius: '0.5rem' }}
          />
        </div>
      </div>

      {loadingMap ? (
        <div className="alert alert-info">Chargement des positions...</div>
      ) : etudiants.length > 0 ? (
        <div className="card">
          <div className="card-title">Positions enregistrées</div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Étudiant</th>
                <th>Latitude</th>
                <th>Longitude</th>
                <th>Voir sur Maps</th>
              </tr>
            </thead>
            <tbody>
              {etudiants.map((e) => (
                <tr key={e.id || e.login}>
                  <td>{e.nom || e.login || 'Anonyme'}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                    {parseFloat(e.latitude).toFixed(6)}
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                    {parseFloat(e.longitude).toFixed(6)}
                  </td>
                  <td>
                    <a
                      href={`https://www.google.com/maps?q=${e.latitude},${e.longitude}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline"
                      style={{ padding: '0.3rem 0.75rem', fontSize: '0.75rem' }}
                    >
                      Voir
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="alert alert-info">Aucun étudiant n'a encore enregistré sa position.</div>
      )}
    </div>
  );
}

export async function getServerSideProps(ctx) {
  const user = getSession(ctx.req); // ✅ utilise maintenant lib/auth correctement
  if (!user) {
    return { redirect: { destination: '/', permanent: false } };
  }
  return { props: { user } };
}