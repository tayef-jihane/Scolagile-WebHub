import fs from 'fs';
import path from 'path';

const FILE_PATH = path.join(process.cwd(), 'master_rsi2020.txt');

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { nom, prenom, cne, module1, module2, module3 } = req.body;

  if (!nom || !prenom || !cne) {
    return res.json({ success: false, message: 'Champs obligatoires manquants' });
  }

  try {
    // Read existing entries to check for duplicate CNE
    let entries = [];
    if (fs.existsSync(FILE_PATH)) {
      const content = fs.readFileSync(FILE_PATH, 'utf8');
      entries = content.trim().split('\n').filter(Boolean).map(line => {
        const parts = line.split('|');
        return { cne: parts[0], nom: parts[1], prenom: parts[2], module1: parts[3], module2: parts[4], module3: parts[5] };
      });
    }

    // Remove existing entry with same CNE (update)
    entries = entries.filter(e => e.cne !== cne);
    entries.push({ cne, nom, prenom, module1: module1 || '0', module2: module2 || '0', module3: module3 || '0' });

    const content = entries.map(e => `${e.cne}|${e.nom}|${e.prenom}|${e.module1}|${e.module2}|${e.module3}`).join('\n');
    fs.writeFileSync(FILE_PATH, content, 'utf8');

    return res.json({ success: true });
  } catch (e) {
    return res.json({ success: false, message: 'Erreur fichier: ' + e.message });
  }
}
