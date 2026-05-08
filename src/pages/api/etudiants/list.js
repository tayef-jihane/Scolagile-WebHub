import { query } from '../db';

export default async function handler(req, res) {
  try {
    const etudiants = await query(
      'SELECT id, nom, login, note1, note2, moyenne, longitude, latitude FROM etudiants ORDER BY nom'
    );
    return res.json({ etudiants });
  } catch (e) {
    return res.json({ etudiants: [], error: e.message });
  }
}
