import { useState, useEffect } from 'react';
import { getSession } from '../../api/auth';

export default function GeolocPage({ user }) {
  const [location, setLocation] = useState(null);
  const [etudiants, setEtudiants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/etudiants/list')
      .then(r => r.json())
      .then(data => setEtudiants((data.etudiants || []).filter(e => e.latitude && e.longitude)));
  }, []);

  const getLocation = () => {
    setLoading(true);
    setError('');
    if (!navigator.geolocation) {
      setError('La géolocalisation n\'est pas supportée par votre navigateur.');
      setLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLoading(false);
      },
      () => {
        setError('Impossible d\'obtenir votre position. Activez la géolocalisation.');
        setLoading(false);
      }
    );
  };

  const saveLocation = async () => {
    if (!location) return;
    const res = await fetch('/api/etudiants/update-location', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user?.id, lat: location.lat, lng: location.lng }),
    });
    const data = await res.json();
    if (data.success) {
      setSaved(true);
      setEtudiants(prev => {
        const filtered = prev.filter(e => e.id !== user?.id);
        return [...filtered, { ...user, latitude: location.lat, longitude: location.lng }];
      });
    }
  };

  const mapSrc = etudiants.length > 0
    ? `https://maps.google.com/maps?q=${etudiants[0].latitude},${etudiants[0].longitude}&z=8&output=embed`
    : `https://maps.google.com/maps?q=Settat,Maroc&z=8&output=embed`;

  return (
    <div className="page-content">
      <div className="page-title">Géo<span>localisation</span></div>
      <div className="page-subtitle">Projet 6 — Positions des étudiants sur Google Maps</div>

      {error && <div className="alert alert-error">{error}</div>}
      {saved && <div className="alert alert-success">Position enregistrée en base de données !</div>}

      <div className="card">
        <div className="card-title">Ma position</div>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.5rem' }}>
          <button className="btn btn-primary" onClick={getLocation} disabled={loading}>
            {loading ? <span className="loader"></span> : '📍 Obtenir ma position'}
          </button>
          {location && !saved && (
            <button className="btn btn-outline" onClick={saveLocation}>
              Enregistrer en base de données
            </button>
          )}
        </div>
        {location && (
          <div style={{ display: 'flex', gap: '2rem', marginBottom: '1rem' }}>
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--gray)', letterSpacing: '2px' }}>LATITUDE</span>
              <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--red)', fontSize: '1.1rem', marginTop: '0.25rem' }}>{location.lat.toFixed(6)}</div>
            </div>
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--gray)', letterSpacing: '2px' }}>LONGITUDE</span>
              <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--red)', fontSize: '1.1rem', marginTop: '0.25rem' }}>{location.lng.toFixed(6)}</div>
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-title">Carte des étudiants</div>
        <div className="map-placeholder">
          <iframe
            src={mapSrc}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps"
          />
        </div>
      </div>

      {etudiants.length > 0 && (
        <div className="card">
          <div className="card-title">Positions enregistrées</div>
          <table className="data-table">
            <thead>
              <tr><th>Étudiant</th><th>Latitude</th><th>Longitude</th></tr>
            </thead>
            <tbody>
              {etudiants.map(e => (
                <tr key={e.id}>
                  <td>{e.nom}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>{parseFloat(e.latitude).toFixed(4)}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>{parseFloat(e.longitude).toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
