import { createHash, createHmac, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { BASE } from './menu';

export const COOKIE_NAME = 'dash_session';
export const MAX_AGE = 60 * 60 * 24 * 7; // sesi login berlaku 7 hari

function secret(): string {
  const s = process.env.DASHBOARD_SECRET;
  if (!s || s.length < 16) {
    throw new Error('DASHBOARD_SECRET belum diatur di .env.local (minimal 16 karakter)');
  }
  return s;
}

function sign(value: string): string {
  return createHmac('sha256', secret()).update(value).digest('hex');
}

function safeEqual(a: string, b: string): boolean {
  const ha = createHash('sha256').update(a).digest();
  const hb = createHash('sha256').update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function checkPassword(input: string): boolean {
  const expected = process.env.DASHBOARD_PASSWORD;
  if (!expected) return false;
  return safeEqual(input, expected);
}

export function createSessionValue(): string {
  const exp = String(Date.now() + MAX_AGE * 1000);
  return `${exp}.${sign(exp)}`;
}

export async function isLoggedIn(): Promise<boolean> {
  const raw = (await cookies()).get(COOKIE_NAME)?.value;
  if (!raw) return false;
  const [exp, sig] = raw.split('.');
  if (!exp || !sig) return false;
  if (Number(exp) < Date.now()) return false;
  return safeEqual(sig, sign(exp));
}

// Panggil di layout DAN di setiap halaman yang membaca data.
export async function requireAuth(): Promise<void> {
  if (!(await isLoggedIn())) redirect(`${BASE}/login`);
}
