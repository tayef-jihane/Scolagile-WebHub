import { query } from '../db';

export default async function handler(req, res) {
  const { id } = req.query;
  try {
    const rows = await query('SELECT bin_img, type FROM images WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).end();
    const img = rows[0];
    res.setHeader('Content-Type', `image/${img.type || 'jpeg'}`);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.send(img.bin_img);
  } catch (e) {
    return res.status(500).end();
  }
}
