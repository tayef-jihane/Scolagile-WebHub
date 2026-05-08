import Link from 'next/link';
import { getSession } from '../api/auth';

const PROJECTS = [
  { num: 1, href: '/dashboard/projets/matrices', label: 'Manipulation de matrices avec Javascript', tech: 'JS' },
  { num: 2, href: '/dashboard/projets/formulaire', label: 'Manipulation de formulaires avec les fichiers (en PHP)', tech: 'API' },
  { num: 3, href: '/dashboard/projets/images', label: "Insertion et affichage d'images dans une base de données", tech: 'MySQL' },
  { num: 4, href: '/dashboard/projets/quiz', label: 'Quiz', tech: 'JS+DB' },
  { num: 5, href: '/dashboard/projets/stats', label: 'Statistiques avec chartJS', tech: 'Chart.js' },
  { num: 6, href: '/dashboard/projets/geoloc', label: 'Géolocalisation', tech: 'Maps' },
];

export default function ProjetsPage() {
  return (
    <div className="page-content">
      <div className="page-title">Mes <span>Projets</span></div>
      <div className="page-subtitle">Module Langage du Web — 6 travaux pratiques</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {PROJECTS.map(p => (
          <Link key={p.href} href={p.href} style={{ textDecoration: 'none' }}>
            <div style={{
              background: 'var(--black-2)',
              border: '1px solid var(--black-4)',
              borderRadius: '2px',
              padding: '1.5rem 2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '2rem',
              transition: 'all 0.2s ease',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--red)';
                e.currentTarget.style.transform = 'translateX(4px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--black-4)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2.5rem',
                color: 'rgba(232,0,13,0.3)',
                lineHeight: 1,
                minWidth: '60px',
              }}>{String(p.num).padStart(2, '0')}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-body)', fontWeight: '700', fontSize: '1rem', color: 'var(--white)', marginBottom: '0.25rem' }}>
                  {p.label}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--red)', letterSpacing: '1px', textTransform: 'uppercase' }}>
                  {p.tech}
                </div>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', color: 'var(--red)' }}>→</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export async function getServerSideProps({ req }) {
  const session = getSession(req);
  if (!session) return { redirect: { destination: '/', permanent: false } };
  return { props: { user: session } };
}
