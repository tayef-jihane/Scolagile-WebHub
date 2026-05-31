import { query } from '../db';
import { getSession } from '../auth';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  // Vérifier la session côté serveur
  const session = getSession(req);
  if (!session) {
    return res.status(401).json({ error: 'Non autorisé' });
  }

  const { latitude, longitude, userId } = req.body;
  if (!latitude || !longitude) {
    return res.status(400).json({ error: 'Latitude et longitude sont requis.' });
  }

  try {
    // Mettre à jour la position de l'utilisateur
    await query(
      'UPDATE etudiants SET latitude = ?, longitude = ? WHERE id = ?',
      [latitude, longitude, userId || session.id] // Utilise userId ou session.id
    );

    // Récupérer les données mises à jour
    const [updatedUser] = await query('SELECT * FROM etudiants WHERE id = ?', [userId || session.id]);
    res.json({ data: updatedUser[0] });
  } catch (error) {
    console.error('Erreur lors de la mise à jour de la position :', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
}