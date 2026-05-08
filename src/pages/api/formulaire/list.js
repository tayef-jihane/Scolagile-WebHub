import fs from 'fs';
import path from 'path';

const FILE_PATH = path.join(process.cwd(), 'master_rsi2020.txt');

export default function handler(req, res) {
  try {
    if (!fs.existsSync(FILE_PATH)) {
      return res.json({ etudiants: [] });
    }
    const content = fs.readFileSync(FILE_PATH, 'utf8');
    const etudiants = content.trim().split('\n').filter(Boolean).map(line => {
      const parts = line.split('|');
      return { cne: parts[0], nom: parts[1], prenom: parts[2], module1: parts[3], module2: parts[4], module3: parts[5] };
    });
    return res.json({ etudiants });
  } catch (e) {
    return res.json({ etudiants: [], error: e.message });
  }
}
