import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Layout({ children, user }) {
  const router = useRouter();
  const isAuth = !!user;

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };

  const sidebarLinks = [
    { num: '01', href: '/dashboard', label: 'Accueil' },
    { num: '02', href: '/dashboard/about', label: 'About Me' },
    { num: '03', href: '/dashboard/projets', label: 'Mes Projets' },
    { num: '04', href: '/dashboard/projets/matrices', label: 'Matrices JS' },
    { num: '05', href: '/dashboard/projets/formulaire', label: 'Formulaire' },
    { num: '06', href: '/dashboard/projets/images', label: 'Images DB' },
    { num: '07', href: '/dashboard/projets/quiz', label: 'Quiz' },
    { num: '08', href: '/dashboard/projets/stats', label: 'Statistiques' },
    { num: '09', href: '/dashboard/projets/geoloc', label: 'Géolocalisation' },
  ];

  if (!isAuth) {
    return (
      <div className="app-wrapper">
        <header className="site-header">
          <div className="header-logo">
            <div className="logo-icon">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="white">
                <polygon points="10,2 18,7 18,13 10,18 2,13 2,7" />
              </svg>
            </div>
            <span className="logo-text">SCOLAGILE<span>FST</span></span>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--gray)', letterSpacing: '2px' }}>
            PLATEFORME POUR LES ETUDIENTS — 2025/2026
          </div>
        </header>
        <main className="main-content">{children}</main>
        <footer className="site-footer">
          <span>SCOLAGILE FST SETTAT</span> — Université Hassan 1er — Faculté des Sciences et Techniques Settat — <span>2025/2026</span>
        </footer>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <header className="site-header">
        <div className="header-logo">
          <div className="logo-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="white">
              <polygon points="10,2 18,7 18,13 10,18 2,13 2,7" />
            </svg>
          </div>
          <span className="logo-text">SCOLAGILE<span>FST</span></span>
        </div>
        <div className="header-user">
          <span>▸ {user.nom || user.login}</span>
          <button className="btn btn-danger" style={{ padding: '0.4rem 1rem', fontSize: '0.75rem' }} onClick={handleLogout}>
            Déconnecter
          </button>
        </div>
      </header>
      <main className="main-content">
        <div className="dashboard-layout">
          <aside className="sidebar">
            <div className="sidebar-title">Navigation</div>
            <nav>
              {sidebarLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={router.pathname === link.href ? 'active' : ''}
                >
                  <span className="nav-num">{link.num}</span>
                  {link.label}
                </Link>
              ))}
            </nav>
          </aside>
          <div style={{ minWidth: 0 }}>{children}</div>
        </div>
      </main>
      <footer className="site-footer">
        <span>SCOLAGILE FST</span> — Université Hassan 1er — Faculté des Sciences et Techniques Settat — <span>2025/2026</span>
      </footer>
    </div>
  );
}
