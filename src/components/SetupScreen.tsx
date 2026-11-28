import { Database } from 'lucide-react';

/** Shown instead of the site in a production build without Supabase settings. */
export function SetupScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-white via-brand-50/40 to-white px-6">
      <div className="card max-w-lg p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
          <Database size={22} />
        </div>
        <h1 className="display-heading mt-6 text-2xl">This website isn't connected to its database yet.</h1>
        <p className="mt-2 text-sm text-ink-600">
          Site owner: add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your hosting environment
          variables, then redeploy.
        </p>
      </div>
    </div>
  );
}
