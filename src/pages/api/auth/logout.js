import { clearSessionCookie } from '../auth';

export default function handler(req, res) {
  clearSessionCookie(res);
  res.json({ success: true });
}
