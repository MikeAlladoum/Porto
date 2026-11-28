import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getAdminSessionFromRequest } from '@/lib/server-auth';

const DATA_DIR = path.join(process.cwd(), 'data');
const STATE_FILE = path.join(DATA_DIR, 'portfolio-state.json');

interface PortfolioServerState {
  projects?: any[];
  certifications?: any[];
  education?: any[];
  cvs?: any[];
  testimonials?: any[];
  skillCategories?: any[];
  services?: any[];
  faqs?: any[];
  settings?: Record<string, any>;
  analytics?: Record<string, any>;
  messages?: any[];
  updatedAt?: string;
}

function readLocalServerState(): PortfolioServerState {
  try {
    if (fs.existsSync(STATE_FILE)) {
      const raw = fs.readFileSync(STATE_FILE, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error reading local portfolio-state.json:', err);
  }
  return {};
}

function writeLocalServerState(state: PortfolioServerState): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing local portfolio-state.json:', err);
  }
}

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || url.includes('YOUR_PROJECT_ID')) return null;
  return { url: url.replace(/\/$/, '') };
}

function getSupabaseReaderKey(): string | null {
  return process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || null;
}

function getSupabaseAdminKey(): string | null {
  return process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || null;
}

async function supabaseFetch(
  endpoint: string,
  options: RequestInit = {},
  timeoutMs = 3500
): Promise<Response | null> {
  const cfg = getSupabaseConfig();
  const key = getSupabaseAdminKey() || getSupabaseReaderKey();
  if (!cfg || !key) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${cfg.url}/rest/v1/${endpoint}`, {
      ...options,
      signal: controller.signal,
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
        ...(options.headers || {}),
      },
    });
    return res;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function pullFromSupabase(): Promise<PortfolioServerState | null> {
  const cfg = getSupabaseConfig();
  if (!cfg) return null;

  // Check analytics table first (stores full rich JSON snapshot in monthly_activity if available)
  const analyticsRes = await supabaseFetch('analytics?select=*&order=id.desc&limit=1');
  if (!analyticsRes || !analyticsRes.ok) {
    return null;
  }

  const state: PortfolioServerState = {};

  try {
    const analyticsRows = await analyticsRes.json();
    if (Array.isArray(analyticsRows) && analyticsRows[0]) {
      const row = analyticsRows[0];
      const snapshot = row.monthly_activity;
      if (snapshot && typeof snapshot === 'object' && !Array.isArray(snapshot) && snapshot.__fullPortfolioState) {
        return snapshot.__fullPortfolioState as PortfolioServerState;
      }
      state.analytics = {
        pageViews: row.page_views ?? 1250,
        cvDownloads: row.cv_downloads ?? 124,
        uniqueVisitors: row.unique_visitors ?? 842,
        sessionDuration: row.session_duration ?? '2m 45s',
        monthlyActivity: Array.isArray(row.monthly_activity) ? row.monthly_activity : [65, 78, 90, 81, 96, 112],
      };
    }
  } catch {
    // ignore
  }

  // Also pull individual relational tables if they have rows
  const [projRes, certRes, eduRes, cvRes, testRes] = await Promise.all([
    supabaseFetch('projects?select=*&order=id.asc'),
    supabaseFetch('certifications?select=*&order=id.asc'),
    supabaseFetch('education?select=*&order=id.asc'),
    supabaseFetch('cvs?select=*&order=id.desc'),
    supabaseFetch('testimonials?select=*&order=id.desc'),
  ]);

  if (projRes?.ok) {
    const rows = await projRes.json();
    const realRows = Array.isArray(rows)
      ? rows.filter((r: any) => r.title !== 'Test Project from API')
      : [];
    if (realRows.length > 0) {
      state.projects = realRows.map((r: any) => ({
        id: Number(r.id),
        title: r.title,
        description: r.description,
        descriptionFr: r.description,
        stack: Array.isArray(r.tech) ? r.tech : [],
        tech: Array.isArray(r.tech) ? r.tech : [],
        github: r.github,
        demo: r.live,
        live: r.live,
        featured: Boolean(r.featured),
        status: 'Completed',
        archived: Boolean(r.archived),
      }));
    }
  }

  if (certRes?.ok) {
    const rows = await certRes.json();
    if (Array.isArray(rows) && rows.length > 0) {
      state.certifications = rows.map((r: any) => ({
        id: Number(r.id),
        title: r.title,
        issuer: r.issuer,
        organization: r.issuer,
        date: String(r.year || '2024'),
        year: Number(r.year || 2024),
        description: r.description || '',
        url: r.url || '',
        category: 'certification',
        archived: Boolean(r.archived),
      }));
    }
  }

  if (eduRes?.ok) {
    const rows = await eduRes.json();
    if (Array.isArray(rows) && rows.length > 0) {
      state.education = rows.map((r: any) => ({
        id: Number(r.id),
        title: r.title,
        institution: r.institution,
        startYear: Number(r.start_year || 2022),
        endYear: String(r.end_year || 'Présent'),
        description: r.description || '',
        archived: Boolean(r.archived),
      }));
    }
  }

  if (cvRes?.ok) {
    const rows = await cvRes.json();
    if (Array.isArray(rows) && rows.length > 0) {
      state.cvs = rows.map((r: any) => ({
        id: String(r.id),
        filename: r.filename,
        size: Number(r.size || 0),
        uploadDate: r.upload_date ? String(r.upload_date).split('T')[0] : '',
        contentType: r.content_type || 'application/pdf',
        base64: r.base64,
        active: Boolean(r.active),
      }));
    }
  }

  if (testRes?.ok) {
    const rows = await testRes.json();
    if (Array.isArray(rows) && rows.length > 0) {
      state.testimonials = rows.map((r: any) => ({
        id: r.id,
        name: r.author,
        author: r.author,
        role: 'Collaborateur / Client',
        content: r.text,
        text: r.text,
        status: r.status || 'approved',
        createdAt: r.created_at || new Date().toISOString(),
        archived: Boolean(r.archived),
      }));
    }
  }

  return Object.keys(state).length > 0 ? state : null;
}

async function pushToSupabase(fullState: PortfolioServerState): Promise<boolean> {
  const cfg = getSupabaseConfig();
  const secretKey = getSupabaseAdminKey();
  if (!cfg || !secretKey) return false;

  try {
    // 1. Save full rich state inside analytics.monthly_activity JSONB so 100% of fields (images, skills, services, FAQ, settings) are preserved in Supabase
    const checkRes = await supabaseFetch('analytics?select=id&order=id.desc&limit=1');
    if (!checkRes || !checkRes.ok) {
      return false;
    }
    const existing = await checkRes.json();
    const payload = {
      page_views: fullState.analytics?.pageViews ?? 1250,
      cv_downloads: fullState.analytics?.cvDownloads ?? 124,
      unique_visitors: fullState.analytics?.uniqueVisitors ?? 842,
      session_duration: fullState.analytics?.sessionDuration ?? '2m 45s',
      monthly_activity: {
        __fullPortfolioState: fullState,
      },
      last_updated: new Date().toISOString(),
    };

    if (Array.isArray(existing) && existing[0]?.id) {
      await supabaseFetch(`analytics?id=eq.${existing[0].id}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
    } else {
      await supabaseFetch('analytics', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }

    // 2. Also sync relational tables for SQL compatibility
    if (Array.isArray(fullState.projects)) {
      for (const p of fullState.projects) {
        const row = {
          id: Number(p.id),
          title: p.title || 'Projet',
          description: p.descriptionFr || p.description || '',
          tech: Array.isArray(p.stack) ? p.stack : [],
          github: p.github || null,
          live: p.demo || p.live || null,
          featured: Boolean(p.featured),
          archived: Boolean(p.archived),
        };
        await supabaseFetch('projects', {
          method: 'POST',
          headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
          body: JSON.stringify(row),
        });
      }
    }

    if (Array.isArray(fullState.certifications)) {
      for (const c of fullState.certifications) {
        const row = {
          id: Number(c.id),
          title: c.title || '',
          issuer: c.issuer || c.organization || '',
          year: Number(c.year || parseInt(String(c.date), 10) || 2024),
          description: c.description || '',
          url: c.url || null,
          archived: Boolean(c.archived),
        };
        await supabaseFetch('certifications', {
          method: 'POST',
          headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
          body: JSON.stringify(row),
        });
      }
    }

    if (Array.isArray(fullState.education)) {
      for (const e of fullState.education) {
        const row = {
          id: Number(e.id),
          title: e.title || '',
          institution: e.institution || '',
          start_year: Number(e.startYear || 2022),
          end_year: String(e.endYear || 'Présent'),
          description: e.description || '',
          archived: Boolean(e.archived),
        };
        await supabaseFetch('education', {
          method: 'POST',
          headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
          body: JSON.stringify(row),
        });
      }
    }

    return true;
  } catch {
    return false;
  }
}

export async function GET() {
  const localState = readLocalServerState();
  const supabaseState = await pullFromSupabase();

  if (supabaseState) {
    const merged: PortfolioServerState = {
      ...localState,
      ...supabaseState,
      updatedAt: new Date().toISOString(),
    };
    writeLocalServerState(merged);
    return NextResponse.json({
      source: 'supabase+server',
      supabaseConnected: true,
      state: merged,
    });
  }

  return NextResponse.json({
    source: 'server',
    supabaseConnected: false,
    state: localState,
  });
}

export async function POST(request: NextRequest) {
  try {
    const auth = getAdminSessionFromRequest(request);
    if (!auth.valid || !auth.email) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const rawBody = await request.text();
    if (rawBody.length > 2_000_000) {
      return NextResponse.json({ success: false, error: 'Payload too large' }, { status: 413 });
    }

    let body: any;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({ success: false, error: 'Invalid JSON' }, { status: 400 });
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ success: false, error: 'Invalid payload' }, { status: 400 });
    }

    if (body.section !== undefined) {
      const allowedSections = new Set([
        'projects', 'certifications', 'education', 'cvs', 'testimonials',
        'skillCategories', 'services', 'faqs', 'settings', 'analytics', 'messages',
      ]);
      if (!allowedSections.has(String(body.section))) {
        return NextResponse.json({ success: false, error: 'Invalid section' }, { status: 400 });
      }
      if (body.data === undefined) {
        return NextResponse.json({ success: false, error: 'Missing section data' }, { status: 400 });
      }
    }

    const current = readLocalServerState();

    const nextState: PortfolioServerState = {
      ...current,
      ...(body.section && body.data !== undefined
        ? { [body.section]: body.data }
        : body.state || body),
      updatedAt: new Date().toISOString(),
    };

    writeLocalServerState(nextState);
    const syncedToSupabase = await pushToSupabase(nextState);

    return NextResponse.json({
      success: true,
      supabaseSynced: syncedToSupabase,
      updatedAt: nextState.updatedAt,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Invalid payload' },
      { status: 400 }
    );
  }
}
