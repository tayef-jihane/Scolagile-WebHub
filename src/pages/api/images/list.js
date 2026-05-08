import { query } from '../db';

export default async function handler(req, res) {
  try {
    const images = await query('SELECT id, name, type, size FROM images ORDER BY id DESC');
    return res.json({ images });
  } catch (e) {
    return res.json({ images: [], error: e.message });
  }
}
