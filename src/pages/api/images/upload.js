import formidable from 'formidable';
import fs from 'fs';
import { query } from '../db';

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const form = formidable({ maxFileSize: 5 * 1024 * 1024 });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.json({ success: false, message: 'Erreur de parsing: ' + err.message });

    const file = files.image?.[0] || files.image;
    if (!file) return res.json({ success: false, message: 'Aucun fichier reçu' });

    try {
      const filePath = file.filepath || file.path;
      const binData = fs.readFileSync(filePath);

      // ✅ Fix: forcer le cast en Buffer pour que mysql2 traite les données comme binaires
      const buffer = Buffer.from(binData);

      const name = file.originalFilename || file.name;
      const type = (file.mimetype || file.type || '').replace('image/', '');
      const size = file.size;

      await query(
        'INSERT INTO images (name, type, size, bin_img) VALUES (?, ?, ?, ?)',
        [name, type, size, buffer]
      );

      return res.json({ success: true });
    } catch (e) {
      return res.json({ success: false, message: 'Erreur DB: ' + e.message });
    }
  });
}