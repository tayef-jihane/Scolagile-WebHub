// lib/auth.js
import { serialize, parse } from 'cookie';

export function setSessionCookie(res, user) {
  const session = Buffer.from(JSON.stringify({ id: user.id, login: user.login, nom: user.nom })).toString('base64');
  res.setHeader('Set-Cookie', serialize('session', session, {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24,
    sameSite: 'lax',
  }));
}

export function clearSessionCookie(res) {
  res.setHeader('Set-Cookie', serialize('session', '', { path: '/', maxAge: 0 }));
}

export function getSession(req) {
  try {
    const cookies = parse(req.headers.cookie || '');
    if (!cookies.session) return null;
    return JSON.parse(Buffer.from(cookies.session, 'base64').toString('utf8'));
  } catch {
    return null;
  }
}
