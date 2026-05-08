import { useEffect, useRef, useState } from 'react';
import { getSession } from '../../api/auth';

export default function StatsPage() {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  const [etudiants, setEtudiants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/etudiants/list')
      .then(r => r.json())
      .then(data => {
        setEtudiants(data.etudiants || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (loading || !chartRef.current) return;

    const loadChart = async () => {
      const { Chart, registerables } = await import('chart.js');
      Chart.register(...registerables);

      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const labels = etudiants.length > 0
        ? etudiants.map(e => e.nom)
        : ['Ahmed', 'Sara', 'Anouar', 'Amine', 'Badr'];

      const moyennes = etudiants.length > 0
        ? etudiants.map(e => parseFloat(e.moyenne) || 0)
        : [10, 12, 10, 14, 15.5];

      const colors = [
        'rgba(30, 100, 200, 0.8)',
        'rgba(140, 50, 160, 0.8)',
        'rgba(0, 160, 130, 0.8)',
        'rgba(232, 120, 130, 0.8)',
        'rgba(232, 0, 13, 0.8)',
      ];

      chartInstance.current = new Chart(chartRef.current, {
        type: 'bar',
        data: {
          labels,
          datasets: [{
            label: 'Moyenne des étudiants du Master RSI',
            data: moyennes,
            backgroundColor: labels.map((_, i) => colors[i % colors.length]),
            borderColor: labels.map((_, i) => colors[i % colors.length].replace('0.8', '1')),
            borderWidth: 1,
            borderRadius: 2,
          }],
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false },
            title: {
              display: true,
              text: 'Moyenne des étudiants du Master RSI',
              color: '#ffffff',
              font: { size: 14, family: 'Rajdhani' },
            },
          },
          scales: {
            x: {
              ticks: { color: '#888888', font: { family: 'Space Mono', size: 11 } },
              grid: { color: 'rgba(255,255,255,0.05)' },
            },
            y: {
              min: 0,
              max: 20,
              ticks: { color: '#888888', font: { family: 'Space Mono', size: 11 } },
              grid: { color: 'rgba(255,255,255,0.05)' },
            },
          },
        },
      });
    };

    loadChart();

    return () => {
      if (chartInstance.current) chartInstance.current.destroy();
    };
  }, [etudiants, loading]);

  return (
    <div className="page-content">
      <div className="page-title">Statistiques <span>ChartJS</span></div>
      <div className="page-subtitle">Projet 5 — Visualisation des moyennes étudiants</div>

      <div className="card">
        <div className="card-title">Moyenne des étudiants — Master RSI</div>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <span className="loader"></span>
          </div>
        ) : (
          <div style={{ position: 'relative', height: '400px' }}>
            <canvas ref={chartRef}></canvas>
          </div>
        )}
      </div>

      {etudiants.length > 0 && (
        <div className="card">
          <div className="card-title">Tableau des moyennes</div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Note 1</th>
                <th>Note 2</th>
                <th>Moyenne</th>
              </tr>
            </thead>
            <tbody>
              {etudiants.map(e => (
                <tr key={e.id}>
                  <td>{e.nom}</td>
                  <td>{e.note1}</td>
                  <td>{e.note2}</td>
                  <td>
                    <span className="badge badge-red">{parseFloat(e.moyenne || 0).toFixed(2)}</span>
                  </td>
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
