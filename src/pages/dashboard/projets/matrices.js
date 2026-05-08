import { useState } from 'react';
import { getSession } from '../../api/auth';

function generateMatrix(rows, cols) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => Math.floor(Math.random() * 9) + 1)
  );
}

function matrixToString(m) {
  return m.map(row => row.join('  ')).join('\n');
}

function addMatrices(a, b) {
  return a.map((row, i) => row.map((val, j) => val + b[i][j]));
}

function multiplyMatrices(a, b) {
  const rows = a.length, cols = b[0].length, inner = b.length;
  return Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) =>
      Array.from({ length: inner }, (_, k) => a[i][k] * b[k][j]).reduce((s, v) => s + v, 0)
    )
  );
}

export default function MatricesPage() {
  const [m1, setM1] = useState({ rows: '', cols: '', data: null });
  const [m2, setM2] = useState({ rows: '', cols: '', data: null });
  const [sumResult, setSumResult] = useState('');
  const [prodResult, setProdResult] = useState('');
  const [sumError, setSumError] = useState('');
  const [prodError, setProdError] = useState('');

  const generate = (which) => {
    const state = which === 1 ? m1 : m2;
    const setter = which === 1 ? setM1 : setM2;
    const r = parseInt(state.rows), c = parseInt(state.cols);
    if (!r || !c || r < 1 || c < 1 || r > 10 || c > 10) return;
    setter(s => ({ ...s, data: generateMatrix(r, c) }));
    setSumResult('');
    setProdResult('');
    setSumError('');
    setProdError('');
  };

  const calcSum = () => {
    if (!m1.data || !m2.data) return setSumError('Générez les deux matrices d\'abord.');
    if (m1.data.length !== m2.data.length || m1.data[0].length !== m2.data[0].length)
      return setSumError('Les matrices doivent avoir les mêmes dimensions pour l\'addition.');
    setSumError('');
    setSumResult(matrixToString(addMatrices(m1.data, m2.data)));
  };

  const calcProd = () => {
    if (!m1.data || !m2.data) return setProdError('Générez les deux matrices d\'abord.');
    if (m1.data[0].length !== m2.data.length)
      return setProdError('Le nombre de colonnes de M1 doit égaler le nombre de lignes de M2.');
    setProdError('');
    setProdResult(matrixToString(multiplyMatrices(m1.data, m2.data)));
  };

  const MatrixBox = ({ label, state, setter, which }) => (
    <div className="matrix-box">
      <div className="matrix-box-title">{label}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--red)', letterSpacing: '2px', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
        Saisie des dimensions
      </div>
      <div className="form-group">
        <label>Nombres de lignes</label>
        <input type="number" min="1" max="10" placeholder="ex: 3"
          value={state.rows}
          onChange={e => { setter(s => ({ ...s, rows: e.target.value, data: null })); setSumResult(''); setProdResult(''); }} />
      </div>
      <div className="form-group">
        <label>Nombres de colonnes</label>
        <input type="number" min="1" max="10" placeholder="ex: 3"
          value={state.cols}
          onChange={e => { setter(s => ({ ...s, cols: e.target.value, data: null })); setSumResult(''); setProdResult(''); }} />
      </div>
      <button className="btn btn-outline" style={{ marginBottom: '1rem', fontSize: '0.8rem' }} onClick={() => generate(which)}>
        Générer des valeurs aléatoires
      </button>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--gray)', marginBottom: '0.5rem', letterSpacing: '1px' }}>
        Valeurs générées :
      </div>
      <textarea
        className="matrix-output"
        readOnly
        value={state.data ? matrixToString(state.data) : ''}
        placeholder="Les valeurs apparaîtront ici..."
      />
    </div>
  );

  return (
    <div className="page-content">
      <div className="page-title">Manipulation de <span>Matrices</span></div>
      <div className="page-subtitle">Projet 1 — JavaScript</div>

      <div className="matrix-grid">
        <MatrixBox label="Matrice N°1" state={m1} setter={setM1} which={1} />
        <MatrixBox label="Matrice N°2" state={m2} setter={setM2} which={2} />
      </div>

      <div className="matrix-result-grid">
        <div className="matrix-box">
          <button className="btn btn-primary" style={{ marginBottom: '1rem', width: '100%' }} onClick={calcSum}>
            Calculer Somme
          </button>
          {sumError && <div className="alert alert-error" style={{ marginBottom: '1rem' }}>{sumError}</div>}
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--gray)', marginBottom: '0.5rem', letterSpacing: '1px' }}>
            Résultat de la Somme :
          </div>
          <textarea className="matrix-output" readOnly value={sumResult} placeholder="Résultat..." />
        </div>
        <div className="matrix-box">
          <button className="btn btn-primary" style={{ marginBottom: '1rem', width: '100%' }} onClick={calcProd}>
            Calculer Produit
          </button>
          {prodError && <div className="alert alert-error" style={{ marginBottom: '1rem' }}>{prodError}</div>}
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--gray)', marginBottom: '0.5rem', letterSpacing: '1px' }}>
            Résultat du Produit :
          </div>
          <textarea className="matrix-output" readOnly value={prodResult} placeholder="Résultat..." />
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
