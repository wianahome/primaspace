'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { checkPassword, COOKIE_NAME, createSessionValue, MAX_AGE } from './auth';
import { BASE } from './menu';

export async function loginAction(formData: FormData): Promise<void> {
  const password = String(formData.get('password') ?? '');

  if (!checkPassword(password)) {
    // jeda 1 detik untuk memperlambat tebak-tebakan password
    await new Promise((resolve) => setTimeout(resolve, 1000));
    redirect(`${BASE}/login?error=1`);
  }

  (await cookies()).set(COOKIE_NAME, createSessionValue(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: BASE,
    maxAge: MAX_AGE,
  });
  redirect(BASE);
}

export async function logout(): Promise<void> {
  (await cookies()).delete({ name: COOKIE_NAME, path: BASE });
  redirect(`${BASE}/login`);
}
