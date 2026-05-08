import { useState } from 'react';
import { useRouter } from 'next/router';
import { getSession } from '../pages/api/auth';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ login: '', pass: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (data.success) {
      router.push('/dashboard');
    } else {
      setError(data.message || 'Identifiants invalides');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <div className="auth-title">Connexion</div>
        <div className="auth-subtitle">Accès plateforme Master RSI</div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Login</label>
            <input
              type="text"
              placeholder="Votre login"
              value={form.login}
              onChange={e => setForm({ ...form, login: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              placeholder="Votre mot de passe"
              value={form.pass}
              onChange={e => setForm({ ...form, pass: e.target.value })}
              required
            />
          </div>
          <button className="btn btn-primary" type="submit" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
            {loading ? <span className="loader"></span> : 'Se connecter'}
          </button>
        </form>

        <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--black-4)' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--gray)', letterSpacing: '1px', marginBottom: '0.5rem' }}>
            PAS ENCORE DE COMPTE ?
          </p>
          <a href="/register" style={{ fontFamily: 'var(--font-body)', fontWeight: '600', fontSize: '0.9rem' }}>
            Créer un compte →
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
