import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { isLoggedIn } from '../_lib/auth';
import { loginAction } from '../_lib/actions';
import { BASE } from '../_lib/menu';

export const metadata: Metadata = {
  title: 'Masuk - Data Dashboard',
  robots: { index: false, follow: false },
};
export const dynamic = 'force-dynamic';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isLoggedIn()) redirect(BASE);
  const sp = await searchParams;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-950 p-4">
      <form
        action={loginAction}
        className="w-full max-w-sm space-y-4 rounded-xl border border-white/10 bg-neutral-900 p-6"
      >
        <h1 className="text-lg font-semibold text-white">Data Dashboard</h1>
        <div className="space-y-1">
          <label htmlFor="password" className="text-sm text-neutral-400">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoFocus
            autoComplete="current-password"
            className="w-full rounded-md border border-white/10 bg-neutral-950 px-3 py-2 text-sm text-white outline-none focus:border-white/30"
          />
        </div>
        {sp.error && <p className="text-sm text-red-400">Password salah.</p>}
        <button
          type="submit"
          className="w-full rounded-md bg-white px-3 py-2 text-sm font-medium text-neutral-900 hover:bg-neutral-200"
        >
          Masuk
        </button>
      </form>
    </div>
  );
}
