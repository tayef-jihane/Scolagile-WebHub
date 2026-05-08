import { query } from '../db';
import { setSessionCookie } from '../auth';
import bcrypt from 'bcryptjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { login, pass } = req.body;
  if (!login || !pass) return res.json({ success: false, message: 'Champs manquants' });

  try {
    const users = await query('SELECT * FROM etudiants WHERE login = ?', [login]);
    if (users.length === 0) return res.json({ success: false, message: 'Login ou mot de passe incorrect' });

    const user = users[0];
    const valid = await bcrypt.compare(pass, user.pass);
    if (!valid) return res.json({ success: false, message: 'Login ou mot de passe incorrect' });

    setSessionCookie(res, user);
    return res.json({ success: true });
  } catch (e) {
    return res.json({ success: false, message: 'Erreur serveur: ' + e.message });
  }
}
