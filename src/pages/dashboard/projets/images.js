import { useState, useRef } from 'react';
import { getSession } from '../../api/auth';

export default function ImagesPage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [images, setImages] = useState([]);
  const [showImages, setShowImages] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const fileRef = useRef();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setSelectedFile(file);
  };

  const handleInsert = async () => {
    if (!selectedFile) return setError('Veuillez sélectionner une image.');
    setLoading(true);
    setError('');
    setMessage('');
    const formData = new FormData();
    formData.append('image', selectedFile);
    const res = await fetch('/api/images/upload', { method: 'POST', body: formData });
    const data = await res.json();
    if (data.success) {
      setMessage('Image insérée avec succès dans la base de données !');
      setSelectedFile(null);
      if (fileRef.current) fileRef.current.value = '';
    } else {
      setError(data.message || "Erreur lors de l'insertion.");
    }
    setLoading(false);
  };

  const handleShowAll = async () => {
    const res = await fetch('/api/images/list');
    const data = await res.json();
    setImages(data.images || []);
    setShowImages(true);
  };

  return (
    <div className="page-content">
      <div className="page-title">Images & <span>Base de Données</span></div>
      <div className="page-subtitle">Projet 3 — Insertion et affichage d'images</div>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <div className="card-title">Manipulation d'images avec les bases de données</div>

        <div className="form-group">
          <label>Choix d'une image à insérer</label>
          <div className="file-upload-zone" onClick={() => fileRef.current.click()}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            <p>{selectedFile ? selectedFile.name : 'Cliquez pour choisir une image (JPG, PNG, GIF)'}</p>
            <input type="file" ref={fileRef} accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={handleInsert} disabled={loading || !selectedFile}>
            {loading ? <span className="loader"></span> : 'Insérer Image'}
          </button>
          <button className="btn btn-outline" onClick={handleShowAll}>
            Afficher toutes les images
          </button>
        </div>
      </div>

      {showImages && (
  <div className="card">
    <div className="card-title">Images stockées en base de données</div>
    {images.length === 0 ? (
      <div className="alert alert-info">Aucune image enregistrée en base de données.</div>
    ) : (
      <div className="image-grid">
        {images.map((img) => (
          <div className="image-item" key={img.id}>
            <img
              src={`/api/images/${img.id}`}
              alt={img.name}
              style={{
                width: '100%',
                height: '180px',
                objectFit: 'cover',
                borderRadius: '8px',
                display: 'block',
              }}
              onError={e => { e.target.style.display = 'none'; }}
            />
            <div className="image-item-info">
              <div className="image-item-name">{img.name}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--red)', marginTop: '0.25rem' }}>
                {img.type} — {(img.size / 1024).toFixed(1)} Ko
              </div>
            </div>
          </div>
        ))}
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
