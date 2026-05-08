import { query } from '../db';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { userId, lat, lng } = req.body;

  if (!userId) return res.json({ success: false, message: 'Non authentifié' });

  try {
    await query('UPDATE etudiants SET latitude = ?, longitude = ? WHERE id = ?', [lat, lng, userId]);
    return res.json({ success: true });
  } catch (e) {
    return res.json({ success: false, message: 'Erreur DB: ' + e.message });
  }
}
