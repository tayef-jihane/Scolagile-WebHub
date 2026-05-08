import { query } from '../db';
import bcrypt from 'bcryptjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { login, pass, nom } = req.body;
  if (!login || !pass || !nom) return res.json({ success: false, message: 'Champs manquants' });

  try {
    const existing = await query('SELECT id FROM etudiants WHERE login = ?', [login]);
    if (existing.length > 0) return res.json({ success: false, message: 'Ce login est déjà utilisé' });

    const hashed = await bcrypt.hash(pass, 10);
    await query(
      'INSERT INTO etudiants (login, pass, nom, note1, note2, moyenne, longitude, latitude) VALUES (?, ?, ?, 0, 0, 0, 0, 0)',
      [login, hashed, nom]
    );
    return res.json({ success: true });
  } catch (e) {
    return res.json({ success: false, message: 'Erreur serveur: ' + e.message });
  }
}
