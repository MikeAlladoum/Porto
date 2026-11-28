import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import {
  ADMIN_SESSION_COOKIE,
  createAdminSession,
  getAdminPassword,
  getAdminSessionFromRequest,
  hashPassword,
  isAuthorizedAdminEmail,
  verifyPassword,
} from '@/lib/server-auth';

const DATA_DIR = path.join(process.cwd(), 'data');
const CREDENTIALS_FILE = path.join(DATA_DIR, 'admin-credentials.json');

const DEFAULT_ALLOWED_EMAILS = [
  ...(process.env.ADMIN_EMAIL ? [process.env.ADMIN_EMAIL.toLowerCase()] : []),
  'mikealladoum@gmail.com',
  'damlegend48@gmail.com',
];

interface StoredAdminCredentials {
  emails: string[];
  password?: string;
  updatedAt?: string;
}

const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function readAdminCredentials(): StoredAdminCredentials {
  try {
    if (fs.existsSync(CREDENTIALS_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(CREDENTIALS_FILE, 'utf-8'));
      if (parsed && Array.isArray(parsed.emails)) {
        return {
          emails: Array.from(
            new Set([
              ...DEFAULT_ALLOWED_EMAILS,
              ...parsed.emails.map((e: string) => e.trim().toLowerCase()).filter(Boolean),
            ])
          ),
          password: parsed.password,
          updatedAt: parsed.updatedAt,
        };
      }
    }
  } catch {
    // ignore read error
  }
  return {
    emails: Array.from(new Set(DEFAULT_ALLOWED_EMAILS)),
  };
}

function writeAdminCredentials(creds: StoredAdminCredentials): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(CREDENTIALS_FILE, JSON.stringify(creds, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save admin credentials:', err);
  }
}


export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, email, password, remember } = body;

    if (action === 'login') {
      const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
        || request.headers.get('x-real-ip')
        || 'local';
      const now = Date.now();
      const attempt = loginAttempts.get(ip);
      if (attempt && attempt.resetAt > now && attempt.count >= 5) {
        return NextResponse.json({ success: false, error: 'Too many login attempts. Try again later.' }, { status: 429 });
      }
      if (!attempt || attempt.resetAt <= now) {
        loginAttempts.set(ip, { count: 0, resetAt: now + 15 * 60 * 1000 });
      }
    }

    if (action === 'logout') {
      const res = NextResponse.json({ success: true, authenticated: false });
      res.cookies.delete(ADMIN_SESSION_COOKIE);
      return res;
    }

    if (action === 'register') {
      return NextResponse.json(
        {
          success: false,
          authenticated: false,
          error: 'Public registration is strictly disabled. Single administrator account only.',
        },
        { status: 403 }
      );
    }

    const normalizedEmail = String(email || '').trim().toLowerCase();
    const creds = readAdminCredentials();

    const isEmailAllowed = creds.emails.includes(normalizedEmail) && isAuthorizedAdminEmail(normalizedEmail);

    const configuredPassword = getAdminPassword();
    const submittedPassword = String(password || '');
    const isPasswordValid = creds.password
      ? creds.password.startsWith('scrypt$')
        ? verifyPassword(submittedPassword, creds.password)
        : submittedPassword === creds.password
      : configuredPassword
        ? submittedPassword === configuredPassword
        : false;

    if (!isEmailAllowed || !isPasswordValid) {
      const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
        || request.headers.get('x-real-ip')
        || 'local';
      const attempt = loginAttempts.get(ip);
      if (attempt && attempt.resetAt > Date.now()) {
        attempt.count += 1;
      } else {
        loginAttempts.set(ip, { count: 1, resetAt: Date.now() + 15 * 60 * 1000 });
      }
      return NextResponse.json(
        {
          success: false,
          authenticated: false,
          error: 'Adresse e-mail ou mot de passe administrateur incorrect.',
        },
        { status: 401 }
      );
    }

    if (creds.password && !creds.password.startsWith('scrypt$')) {
      writeAdminCredentials({ ...creds, password: hashPassword(creds.password), updatedAt: new Date().toISOString() });
    }

    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
      || request.headers.get('x-real-ip')
      || 'local';
    loginAttempts.delete(ip);

    const token = createAdminSession(normalizedEmail, remember !== false);
    const response = NextResponse.json({
      success: true,
      authenticated: true,
      user: {
        email: normalizedEmail,
        name: 'Mike Alladoum',
        role: 'admin',
      },
      token,
    });

    response.cookies.set(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: remember === false ? 60 * 60 * 24 : 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      { success: false, authenticated: false, error: 'Invalid request payload' },
      { status: 400 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const auth = getAdminSessionFromRequest(request);
    if (!auth.valid || !auth.email || !isAuthorizedAdminEmail(auth.email)) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { newPassword, emails } = body;

    if (!newPassword || String(newPassword).trim().length < 6) {
      return NextResponse.json(
        {
          success: false,
          error: 'Le nouveau mot de passe doit contenir au moins 6 caractères.',
        },
        { status: 400 }
      );
    }

    const current = readAdminCredentials();
    const updatedEmails = Array.isArray(emails)
      ? Array.from(
          new Set([
            'mikealladoum@gmail.com',
            'damlegend48@gmail.com',
            'damlegend48@gamil.com',
            ...emails.map((e: string) => String(e).trim().toLowerCase()).filter(Boolean),
          ])
        )
      : current.emails;

    const nextCreds: StoredAdminCredentials = {
      emails: updatedEmails,
      password: hashPassword(String(newPassword).trim()),
      updatedAt: new Date().toISOString(),
    };

    writeAdminCredentials(nextCreds);

    return NextResponse.json({
      success: true,
      emails: nextCreds.emails,
      updatedAt: nextCreds.updatedAt,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Impossible de mettre à jour les identifiants.' },
      { status: 400 }
    );
  }
}

export async function GET(request: NextRequest) {
  const verification = getAdminSessionFromRequest(request);
  const creds = readAdminCredentials();

  if (!verification.valid) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  return NextResponse.json({
    authenticated: true,
    user: {
      email: verification.email,
      name: 'Mike Alladoum',
      role: 'admin',
      allowedEmails: creds.emails,
    },
  });
}

export async function DELETE() {
  const response = NextResponse.json({
    success: true,
    authenticated: false,
  });
  response.cookies.delete(ADMIN_SESSION_COOKIE);
  return response;
}
