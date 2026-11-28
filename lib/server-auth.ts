import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'crypto';
import { NextRequest } from 'next/server';

const COOKIE_NAME = 'ma_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (!secret || secret.length < 32) {
    throw new Error('ADMIN_SESSION_SECRET must contain at least 32 characters');
  }
  return secret;
}

export function createAdminSession(email: string, remember = true): string {
  const payload = Buffer.from(JSON.stringify({
    email: email.toLowerCase(),
    role: 'admin',
    exp: Date.now() + (remember ? SESSION_TTL_SECONDS : 60 * 60 * 24) * 1000,
    nonce: randomBytes(16).toString('hex'),
  })).toString('base64url');
  const signature = createHmac('sha256', getSessionSecret()).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

export function verifyAdminSession(token?: string | null): { valid: boolean; email?: string } {
  if (!token) return { valid: false };
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return { valid: false };
    const [payload, signature] = parts;
    const expected = createHmac('sha256', getSessionSecret()).update(payload).digest('base64url');
    const signatureBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expected);
    if (signatureBuffer.length !== expectedBuffer.length || !timingSafeEqual(signatureBuffer, expectedBuffer)) {
      return { valid: false };
    }
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (data.role !== 'admin' || typeof data.email !== 'string' || Number(data.exp) <= Date.now()) {
      return { valid: false };
    }
    return { valid: true, email: data.email.toLowerCase() }; 
  } catch {
    return { valid: false };
  }
}

export function getAdminSessionFromRequest(request: NextRequest): { valid: boolean; email?: string } {
  const cookieToken = request.cookies.get(COOKIE_NAME)?.value;
  const authHeader = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '').trim();
  return verifyAdminSession(cookieToken || authHeader);
}

export function isAuthorizedAdminEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  const allowed = new Set([
    ...(process.env.ADMIN_EMAIL ? [process.env.ADMIN_EMAIL.toLowerCase()] : []),
    'mikealladoum@gmail.com',
    'damlegend48@gmail.com',
  ]);
  return allowed.has(normalized);
}

export function getAdminPassword(): string | null {
  const password = process.env.ADMIN_PASSWORD?.trim();
  return password && password.length >= 12 ? password : null;
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, expectedHex] = parts;
  const expected = Buffer.from(expectedHex, 'hex');
  const actual = scryptSync(password, salt, 64);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export const ADMIN_SESSION_COOKIE = COOKIE_NAME;
