import { getSession } from '../api/auth';
import { useState, useRef } from 'react';

export default function AboutPage({ user }) {
  const [photo, setPhoto] = useState(null);
  const fileRef = useRef();

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setPhoto(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="page-content">
      <div className="page-title">About <span>Me</span></div>
      <div className="page-subtitle">Curriculum Vitae — Master RSI</div>

      <div className="cv-page card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="cv-header">
          <div className="cv-photo-placeholder">
            {photo ? (
              <img src={photo} alt="Photo CV" />
            ) : (
              <div style={{ textAlign: 'center', cursor: 'pointer' }} onClick={() => fileRef.current.click()}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#E8000D" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="4"/>
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                </svg>
                <span>Cliquez pour<br/>ajouter photo</span>
                <input type="file" ref={fileRef} onChange={handlePhotoChange} accept="image/*" style={{ display: 'none' }} />
              </div>
            )}
          </div>
          <div className="cv-info">
            <h1>{user?.nom || 'Votre Nom'}</h1>
            <p className="cv-role">Étudiant · Master RSI · 2025–2026</p>
            <div className="cv-contact-items">
              <span className="cv-contact-item">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,12 2,6"/></svg>
                etudiant@uh1.ac.ma
              </span>
              <span className="cv-contact-item">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.7A2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.16 6.16l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                +212 6XX XXX XXX
              </span>
              <span className="cv-contact-item">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                Settat, Maroc
              </span>
            </div>
          </div>
        </div>

        <div className="cv-body">
          <div className="cv-sidebar">
            <div className="cv-section">
              <div className="cv-section-title">Compétences</div>
              {[
                { label: 'HTML / CSS', pct: 90 },
                { label: 'JavaScript', pct: 80 },
                { label: 'PHP', pct: 75 },
                { label: 'MySQL', pct: 70 },
                { label: 'Next.js', pct: 65 },
                { label: 'React', pct: 65 },
              ].map(s => (
                <div className="skill-bar-wrap" key={s.label}>
                  <div className="skill-bar-label">
                    <span>{s.label}</span>
                    <span>{s.pct}%</span>
                  </div>
                  <div className="skill-bar">
                    <div className="skill-bar-fill" style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="cv-section">
              <div className="cv-section-title">Langues</div>
              <ul>
                <li>Arabe (Natif)</li>
                <li>Français (Courant)</li>
                <li>Anglais (Intermédiaire)</li>
              </ul>
            </div>

            <div className="cv-section">
              <div className="cv-section-title">Outils</div>
              <ul>
                <li>VS Code</li>
                <li>Git / GitHub</li>
                <li>phpMyAdmin</li>
                <li>XAMPP</li>
                <li>Figma</li>
              </ul>
            </div>
          </div>

          <div className="cv-main">
            <div className="cv-section">
              <div className="cv-section-title">Formation</div>
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ fontWeight: '700', color: 'var(--white)', marginBottom: '0.25rem' }}>Master Réseaux & Systèmes Informatiques</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--red)', letterSpacing: '1px' }}>2024 – 2026 · FSTS Settat, Université Hassan 1er</div>
                <p style={{ marginTop: '0.5rem' }}>Spécialisation en développement web, réseaux informatiques et systèmes distribués.</p>
              </div>
              <div>
                <div style={{ fontWeight: '700', color: 'var(--white)', marginBottom: '0.25rem' }}>Licence Sciences Mathématiques et Informatique</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--red)', letterSpacing: '1px' }}>2021 – 2024 · Université Hassan 1er</div>
              </div>
            </div>

            <div className="cv-section">
              <div className="cv-section-title">Projets Académiques</div>
              <ul>
                <li>Manipulation de matrices avec JavaScript</li>
                <li>Système de gestion de formulaires PHP</li>
                <li>Application d'insertion/affichage d'images en base de données MySQL</li>
                <li>Quiz interactif avec stockage des résultats</li>
                <li>Tableau de bord statistiques avec Chart.js</li>
                <li>Application de géolocalisation avec Google Maps API</li>
              </ul>
            </div>

            <div className="cv-section">
              <div className="cv-section-title">Informations</div>
              <p>Module : <strong style={{ color: 'var(--white)' }}>Langage du Web</strong></p>
              <p>Enseignant : <strong style={{ color: 'var(--white)' }}>Pr. Sofia El Amoury</strong></p>
              <p>Année universitaire : <strong style={{ color: 'var(--white)' }}>2025–2026</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function getServerSideProps({ req }) {
  const session = getSession(req);
  if (!session) return { redirect: { destination: '/', permanent: false } };
  return { props: { user: session } };
}
