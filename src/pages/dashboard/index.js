import Link from 'next/link';
import { getSession } from '../api/auth';

const PROJECTS = [
  { num: '01', href: '/dashboard/projets/matrices', label: 'Manipulation de Matrices', tech: 'JavaScript' },
  { num: '02', href: '/dashboard/projets/formulaire', label: 'Formulaire & Fichiers', tech: 'PHP / Next.js API' },
  { num: '03', href: '/dashboard/projets/images', label: "Insertion d'Images en BD", tech: 'MySQL / Next.js' },
  { num: '04', href: '/dashboard/projets/quiz', label: 'Quiz Interactif', tech: 'JavaScript / MySQL' },
  { num: '05', href: '/dashboard/projets/stats', label: 'Statistiques ChartJS', tech: 'Chart.js' },
  { num: '06', href: '/dashboard/projets/geoloc', label: 'Géolocalisation', tech: 'Google Maps API' },
];

export default function Dashboard({ user }) {
  return (
    <div>
      <div className="home-hero">
        <div className="home-welcome">
          Bienvenue,<br /><span>{user?.nom || user?.login}</span>
        </div>
        <p className="home-desc">
          Plateforme de gestion du module Langage du Web — Master RSI 2025/2026
        </p>
      </div>

      <div style={{ padding: '2.5rem 2.5rem 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', letterSpacing: '3px', color: 'var(--white)' }}>MES PROJETS</span>
          <span className="badge badge-red">{PROJECTS.length} modules</span>
        </div>
      </div>

      <div className="projects-grid">
        {PROJECTS.map(p => (
          <Link key={p.href} href={p.href} className="project-card">
            <div className="project-num">{p.num}</div>
            <div className="project-name">{p.label}</div>
            <div className="project-tech">{p.tech}</div>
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
