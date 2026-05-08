import { query } from '../db';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { quizNum, note, userId } = req.body;

  if (!userId) return res.json({ success: false, message: 'Non authentifié' });

  try {
    if (quizNum === 1) {
      await query('UPDATE etudiants SET note1 = ?, moyenne = (note1 + note2) / 2 WHERE id = ?', [note, userId]);
    } else {
      await query('UPDATE etudiants SET note2 = ?, moyenne = (note1 + note2) / 2 WHERE id = ?', [note, userId]);
    }
    // Recalculate average
    await query('UPDATE etudiants SET moyenne = (note1 + note2) / 2 WHERE id = ?', [userId]);
    return res.json({ success: true });
  } catch (e) {
    return res.json({ success: false, message: 'Erreur DB: ' + e.message });
  }
}
