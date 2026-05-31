import { query } from '../db';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  try {
    const students = await query(
      'SELECT id, nom, login, latitude, longitude FROM etudiants WHERE latitude IS NOT NULL AND longitude IS NOT NULL'
    );
    res.json({ data: students });
  } catch (error) {
    console.error('Erreur lors de la récupération des étudiants :', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
}