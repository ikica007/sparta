/// <reference types="node" />
/**
 * SPARTA — serverski dio admin panela (Vercel Function).
 *
 * Sve /api/* adrese se preko vercel.json preusmjeravaju ovdje:
 *   GET  /api/content            → sadržaj sajta (javno, keširano; keš se briše pri svakom čuvanju)
 *   GET  /api/content?fresh=1    → najnoviji sadržaj (samo za prijavljenog admina)
 *   PUT  /api/content            → čuvanje sadržaja (admin)
 *   GET  /api/admin/status       → { configured } — da li je admin nalog napravljen
 *   POST /api/admin/setup        → prvo pravljenje admin naloga (samo ako ne postoji)
 *   POST /api/admin/login        → prijava, vraća token
 *   GET  /api/admin/me           → provjera tokena
 *   POST /api/admin/upload       → dozvola za upload slike/snimka direktno u Vercel Blob
 *
 * Podaci se čuvaju u Vercel Blob storage-u (env: BLOB_READ_WRITE_TOKEN).
 * Opciono: ADMIN_EMAIL + ADMIN_PASSWORD u Vercel env varijablama zamjenjuju nalog iz setup-a.
 */
import {
  createHash,
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { del, get, list, put } from '@vercel/blob';
import { dangerouslyDeleteByTag } from '@vercel/functions';
import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';

const CONTENT_PATH = 'site/content.json';
const ADMIN_PREFIX = 'private/admin-';
const CONTENT_CACHE_TAG = 'sparta-content';
const BACKUP_PREFIX = 'backups/content-';
const BACKUPS_TO_KEEP = 15;
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000;
const MAX_CONTENT_BYTES = 1_000_000;
const MAX_UPLOAD_BYTES = 150 * 1024 * 1024;
const ALLOWED_UPLOAD_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
  'video/mp4',
  'video/webm',
  'video/quicktime',
];

/* ------------------------------------------------------------------ */
/*  Storage: Vercel Blob na Vercelu, lokalni folder za testiranje       */
/* ------------------------------------------------------------------ */

interface StoredFile {
  pathname: string;
  url: string;
  uploadedAt: Date;
}

interface Store {
  kind: 'blob' | 'local';
  readText(urlOrPathname: string, fresh: boolean): Promise<string | null>;
  writeText(
    pathname: string,
    text: string,
    options: { overwrite: boolean; randomSuffix: boolean; cacheSeconds: number }
  ): Promise<void>;
  listFiles(prefix: string): Promise<StoredFile[]>;
  remove(urls: string[]): Promise<void>;
}

const blobStore: Store = {
  kind: 'blob',
  async readText(urlOrPathname, fresh) {
    const result = await get(urlOrPathname, { access: 'public', useCache: !fresh });
    if (!result || result.statusCode !== 200 || !result.stream) return null;
    return await new Response(result.stream).text();
  },
  async writeText(pathname, text, options) {
    await put(pathname, text, {
      access: 'public',
      addRandomSuffix: options.randomSuffix,
      allowOverwrite: options.overwrite,
      contentType: 'application/json',
      cacheControlMaxAge: options.cacheSeconds,
    });
  },
  async listFiles(prefix) {
    const files: StoredFile[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix, cursor, limit: 1000 });
      for (const blob of page.blobs) {
        files.push({ pathname: blob.pathname, url: blob.url, uploadedAt: new Date(blob.uploadedAt) });
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return files;
  },
  async remove(urls) {
    if (urls.length > 0) await del(urls);
  },
};

function localStore(rootDir: string): Store {
  const resolve = (p: string) => {
    const clean = p.replace(/^local:\/\//, '');
    const full = path.resolve(rootDir, clean);
    if (!full.startsWith(path.resolve(rootDir))) throw new Error('Nedozvoljena putanja');
    return full;
  };
  return {
    kind: 'local',
    async readText(p) {
      try {
        return await fs.readFile(resolve(p), 'utf8');
      } catch {
        return null;
      }
    },
    async writeText(pathname, text, options) {
      let finalPath = pathname;
      if (options.randomSuffix) {
        const ext = path.extname(pathname);
        finalPath = `${pathname.slice(0, -ext.length || undefined)}-${randomBytes(8).toString('hex')}${ext}`;
      }
      const full = resolve(finalPath);
      if (!options.overwrite) {
        const exists = await fs.stat(full).then(() => true, () => false);
        if (exists) throw new Error('Fajl već postoji');
      }
      await fs.mkdir(path.dirname(full), { recursive: true });
      await fs.writeFile(full, text, 'utf8');
    },
    async listFiles(prefix) {
      const dir = resolve(path.posix.dirname(prefix));
      const base = path.posix.basename(prefix);
      const names = await fs.readdir(dir).catch(() => [] as string[]);
      const files: StoredFile[] = [];
      for (const name of names) {
        if (!name.startsWith(base)) continue;
        const pathname = `${path.posix.dirname(prefix)}/${name}`;
        const stat = await fs.stat(resolve(pathname));
        files.push({ pathname, url: `local://${pathname}`, uploadedAt: stat.mtime });
      }
      return files;
    },
    async remove(urls) {
      for (const url of urls) await fs.rm(resolve(url), { force: true });
    },
  };
}

function getStore(): Store | null {
  if (process.env.SPARTA_LOCAL_STORE_DIR) return localStore(process.env.SPARTA_LOCAL_STORE_DIR);
  if (process.env.BLOB_READ_WRITE_TOKEN) return blobStore;
  return null;
}

/* ------------------------------------------------------------------ */
/*  Pomoćne funkcije                                                   */
/* ------------------------------------------------------------------ */

function json(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...headers,
    },
  });
}

const STORAGE_MISSING =
  'Skladište nije povezano. U Vercelu otvorite projekat → Storage → napravite Blob (Public) i povežite ga sa ovim projektom, pa uradite Redeploy.';

function b64url(input: Buffer | string): string {
  return Buffer.from(input).toString('base64url');
}

function tokenSecret(): string | null {
  return (
    process.env.AUTH_SECRET ||
    process.env.BLOB_READ_WRITE_TOKEN ||
    (process.env.SPARTA_LOCAL_STORE_DIR ? 'sparta-local-dev-secret' : null)
  );
}

function signToken(email: string): { token: string; expiresAt: number } {
  const secret = tokenSecret();
  if (!secret) throw new Error(STORAGE_MISSING);
  const expiresAt = Date.now() + TOKEN_TTL_MS;
  const payload = b64url(JSON.stringify({ email, exp: expiresAt }));
  const signature = createHmac('sha256', `sparta-admin:${secret}`).update(payload).digest('base64url');
  return { token: `${payload}.${signature}`, expiresAt };
}

function verifyToken(token: string | null | undefined): string | null {
  const secret = tokenSecret();
  if (!secret || !token || typeof token !== 'string') return null;
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return null;
  const expected = createHmac('sha256', `sparta-admin:${secret}`).update(payload).digest();
  const given = Buffer.from(signature, 'base64url');
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (typeof data.email !== 'string' || typeof data.exp !== 'number' || data.exp < Date.now()) {
      return null;
    }
    return data.email;
  } catch {
    return null;
  }
}

function bearer(request: Request): string | null {
  const header = request.headers.get('authorization') || '';
  return header.toLowerCase().startsWith('bearer ') ? header.slice(7).trim() : null;
}

function normalizeEmail(value: unknown): string {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

function hashPassword(password: string, salt: string): string {
  return scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 }).toString('hex');
}

function safeEqual(a: string, b: string): boolean {
  const ha = createHash('sha256').update(a).digest();
  const hb = createHash('sha256').update(b).digest();
  return timingSafeEqual(ha, hb);
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

interface AdminRecord {
  email: string;
  salt: string;
  hash: string;
  createdAt: string;
}

function envAdmin(): { email: string; password: string } | null {
  const email = normalizeEmail(process.env.ADMIN_EMAIL);
  const password = process.env.ADMIN_PASSWORD || '';
  return email && password ? { email, password } : null;
}

async function readAdminRecord(store: Store): Promise<AdminRecord | null> {
  const files = await store.listFiles(ADMIN_PREFIX);
  if (files.length === 0) return null;
  files.sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime());
  const text = await store.readText(files[0].url, true);
  if (!text) return null;
  try {
    const record = JSON.parse(text) as AdminRecord;
    return record.email && record.salt && record.hash ? record : null;
  } catch {
    return null;
  }
}

async function readJsonBody(request: Request): Promise<Record<string, unknown>> {
  const text = await request.text();
  if (text.length > MAX_CONTENT_BYTES) throw new HttpError(413, 'Sadržaj je prevelik.');
  try {
    const data = JSON.parse(text || '{}');
    if (typeof data !== 'object' || data === null || Array.isArray(data)) throw new Error();
    return data as Record<string, unknown>;
  } catch {
    throw new HttpError(400, 'Neispravan zahtjev.');
  }
}

class HttpError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
  }
}

/* ------------------------------------------------------------------ */
/*  Rute                                                               */
/* ------------------------------------------------------------------ */

async function getContent(request: Request, store: Store, url: URL): Promise<Response> {
  const wantsFresh = url.searchParams.has('fresh');
  if (wantsFresh && !verifyToken(bearer(request))) {
    return json({ error: 'Niste prijavljeni.' }, 401);
  }
  // Uvijek čitamo najnoviju verziju iz skladišta; posjetioce opslužuje CDN keš,
  // koji se briše čim admin sačuva izmjene (vidi purgeContentCache).
  const text = await store.readText(CONTENT_PATH, true);
  const cacheHeaders: Record<string, string> = wantsFresh
    ? { 'Cache-Control': 'no-store' }
    : {
        'Cache-Control': 'public, max-age=0, s-maxage=300',
        'Vercel-Cache-Tag': CONTENT_CACHE_TAG,
      };
  if (!text) {
    // Još nije ništa sačuvano — sajt koristi podrazumijevani sadržaj.
    return json({ error: 'Nema sačuvanog sadržaja.' }, 404, { 'Cache-Control': 'no-store' });
  }
  return new Response(text, {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...cacheHeaders },
  });
}

/** Briše keširani sadržaj na CDN-u da posjetioci odmah vide izmjene. */
async function purgeContentCache(): Promise<boolean> {
  if (!process.env.VERCEL) return false;
  try {
    await dangerouslyDeleteByTag(CONTENT_CACHE_TAG);
    return true;
  } catch (error) {
    console.warn('[sparta] Brisanje keša nije uspjelo:', error);
    return false;
  }
}

async function saveContent(request: Request, store: Store): Promise<Response> {
  const email = verifyToken(bearer(request));
  if (!email) return json({ error: 'Sesija je istekla. Prijavite se ponovo.' }, 401);

  const body = await readJsonBody(request);
  const content = (body.content ?? body) as Record<string, unknown>;
  const required = ['orgInfo', 'home', 'about', 'mission', 'teams', 'media', 'contact'];
  for (const key of required) {
    if (typeof content[key] !== 'object' || content[key] === null) {
      return json({ error: `Neispravan sadržaj (fali dio "${key}").` }, 400);
    }
  }

  const saved = { ...content, updatedAt: new Date().toISOString(), updatedBy: email };
  const text = JSON.stringify(saved);

  await store.writeText(CONTENT_PATH, text, { overwrite: true, randomSuffix: false, cacheSeconds: 60 });

  const live = await purgeContentCache();

  // Rezervna kopija svakog čuvanja (čuva se zadnjih 15).
  try {
    const stamp = saved.updatedAt.replace(/[:.]/g, '-');
    await store.writeText(`${BACKUP_PREFIX}${stamp}.json`, text, {
      overwrite: true,
      randomSuffix: false,
      cacheSeconds: 60,
    });
    const backups = await store.listFiles(BACKUP_PREFIX);
    backups.sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime());
    await store.remove(backups.slice(BACKUPS_TO_KEEP).map((b) => b.url));
  } catch (error) {
    console.warn('[sparta] Rezervna kopija nije uspjela:', error);
  }

  return json({ ok: true, live, content: saved });
}

async function adminStatus(store: Store): Promise<Response> {
  const configured = Boolean(envAdmin()) || Boolean(await readAdminRecord(store));
  return json({ configured });
}

async function adminSetup(request: Request, store: Store): Promise<Response> {
  if (envAdmin() || (await readAdminRecord(store))) {
    return json({ error: 'Admin nalog već postoji. Prijavite se.' }, 409);
  }
  const body = await readJsonBody(request);
  const email = normalizeEmail(body.email);
  const password = typeof body.password === 'string' ? body.password : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: 'Unesite ispravnu email adresu.' }, 400);
  }
  if (password.length < 8) {
    return json({ error: 'Lozinka mora imati najmanje 8 karaktera.' }, 400);
  }
  const salt = randomBytes(16).toString('hex');
  const record: AdminRecord = {
    email,
    salt,
    hash: hashPassword(password, salt),
    createdAt: new Date().toISOString(),
  };
  // Nasumičan sufiks u imenu fajla — adresa se ne može pogoditi.
  await store.writeText(`${ADMIN_PREFIX}account.json`, JSON.stringify(record), {
    overwrite: false,
    randomSuffix: true,
    cacheSeconds: 60,
  });
  const { token, expiresAt } = signToken(email);
  return json({ token, email, expiresAt, created: true });
}

async function adminLogin(request: Request, store: Store): Promise<Response> {
  const body = await readJsonBody(request);
  const email = normalizeEmail(body.email);
  const password = typeof body.password === 'string' ? body.password : '';

  let ok = false;
  const fromEnv = envAdmin();
  if (fromEnv) {
    ok = safeEqual(email, fromEnv.email) && safeEqual(password, fromEnv.password);
  } else {
    const record = await readAdminRecord(store);
    if (!record) {
      return json({ error: 'Admin nalog još nije napravljen.' }, 409);
    }
    ok = safeEqual(email, record.email) && safeEqual(hashPassword(password, record.salt), record.hash);
  }

  if (!ok) {
    await sleep(700);
    return json({ error: 'Pogrešan email ili lozinka.' }, 401);
  }
  const { token, expiresAt } = signToken(email);
  return json({ token, email, expiresAt });
}

async function adminUpload(request: Request, store: Store): Promise<Response> {
  if (store.kind !== 'blob') {
    return json({ error: 'Upload radi samo na Vercelu (Vercel Blob).' }, 501);
  }
  const body = (await request.json()) as HandleUploadBody;
  const result = await handleUpload({
    body,
    request,
    onBeforeGenerateToken: async (pathname, clientPayload) => {
      const email = verifyToken(clientPayload);
      if (!email) throw new HttpError(401, 'Sesija je istekla. Prijavite se ponovo.');
      if (!pathname.startsWith('media/') || pathname.includes('..')) {
        throw new HttpError(400, 'Nedozvoljena putanja fajla.');
      }
      return {
        allowedContentTypes: ALLOWED_UPLOAD_TYPES,
        maximumSizeInBytes: MAX_UPLOAD_BYTES,
        addRandomSuffix: true,
        cacheControlMaxAge: 60 * 60 * 24 * 365,
        tokenPayload: JSON.stringify({ email }),
      };
    },
  });
  return json(result);
}

/* ------------------------------------------------------------------ */
/*  Ulazna tačka                                                       */
/* ------------------------------------------------------------------ */

async function handle(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const route = (url.searchParams.get('route') || url.pathname.replace(/^\/api\/?/, ''))
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase();
  const method = request.method.toUpperCase();

  const store = getStore();
  if (!store) {
    if (route === 'content' && method === 'GET') {
      return json({ error: 'Nema sačuvanog sadržaja.' }, 404);
    }
    return json({ error: STORAGE_MISSING }, 503);
  }

  try {
    if (route === 'content' && method === 'GET') return await getContent(request, store, url);
    if (route === 'content' && (method === 'PUT' || method === 'POST')) {
      return await saveContent(request, store);
    }
    if (route === 'admin/status' && method === 'GET') return await adminStatus(store);
    if (route === 'admin/setup' && method === 'POST') return await adminSetup(request, store);
    if (route === 'admin/login' && method === 'POST') return await adminLogin(request, store);
    if (route === 'admin/me' && method === 'GET') {
      const email = verifyToken(bearer(request));
      return email ? json({ email }) : json({ error: 'Niste prijavljeni.' }, 401);
    }
    if (route === 'admin/upload' && method === 'POST') return await adminUpload(request, store);
    return json({ error: 'Nepoznata adresa.' }, 404);
  } catch (error) {
    if (error instanceof HttpError) return json({ error: error.message }, error.status);
    const message = error instanceof Error ? error.message : String(error);
    console.error('[sparta] API greška:', route, message);
    if (/suspended|limit/i.test(message)) {
      return json({ error: 'Vercel Blob je privremeno blokiran (prekoračen besplatni limit).' }, 503);
    }
    if (/private/i.test(message)) {
      return json(
        { error: 'Blob skladište mora biti "Public". Napravite novi Public Blob store u Vercelu.' },
        500
      );
    }
    return json({ error: 'Greška na serveru. Pokušajte ponovo.' }, 500);
  }
}

export default {
  fetch: handle,
};
