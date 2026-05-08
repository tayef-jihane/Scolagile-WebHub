import { useState } from 'react';
import { useRouter } from 'next/router';
import { getSession } from './api/auth';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ login: '', pass: '', nom: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (data.success) {
      router.push('/');
    } else {
      setError(data.message || 'Erreur lors de l\'inscription');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <div className="auth-title">Inscription</div>
        <div className="auth-subtitle">Créer un compte Master RSI</div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nom complet</label>
            <input
              type="text"
              placeholder="Votre nom"
              value={form.nom}
              onChange={e => setForm({ ...form, nom: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Login</label>
            <input
              type="text"
              placeholder="Choisissez un login"
              value={form.login}
              onChange={e => setForm({ ...form, login: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              placeholder="Choisissez un mot de passe"
              value={form.pass}
              onChange={e => setForm({ ...form, pass: e.target.value })}
              required
            />
          </div>
          <button className="btn btn-primary" type="submit" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
            {loading ? <span className="loader"></span> : "S'inscrire"}
          </button>
        </form>

        <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--black-4)' }}>
          <a href="/" style={{ fontFamily: 'var(--font-body)', fontWeight: '600', fontSize: '0.9rem' }}>
            ← Retour à la connexion
          </a>
        </div>
      </div>
    </div>
  );
}

export async function getServerSideProps({ req }) {
  const session = getSession(req);
  if (session) return { redirect: { destination: '/dashboard', permanent: false } };
  return { props: {} };
}
