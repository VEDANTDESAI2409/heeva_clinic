'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { KeyRound, Mail } from 'lucide-react';
import { api, setToken } from '@/lib/api';
import Spinner from '@/components/ui/Spinner';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api<{ accessToken: string; user: any }>('/auth/login', {
        method: 'POST',
        body: { email, password },
      });
      setToken(res.accessToken);
      router.push('/admin');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center text-white">
          <span className="mx-auto flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-lift">
            <Image src="/images/logo.webp" alt="HEEVA Clinic" width={64} height={64} className="h-full w-full object-contain" />
          </span>
          <h1 className="mt-4 font-display text-2xl font-extrabold">HEEVA Clinic Admin</h1>
          <p className="mt-1 text-sm text-brand-200">Sign in to manage your clinic</p>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-5 p-8">
          <div>
            <label className="label-field" htmlFor="email">
              <Mail className="mr-1 inline h-3.5 w-3.5" /> Email
            </label>
            <input
              id="email" type="email" required className="input-field"
              placeholder="admin@heeva.in" value={email} onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="label-field" htmlFor="password">
              <KeyRound className="mr-1 inline h-3.5 w-3.5" /> Password
            </label>
            <input
              id="password" type="password" required className="input-field"
              placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? <Spinner className="!py-0 text-white" label="Signing in…" /> : 'Sign In'}
          </button>

          <div className="rounded-xl bg-ink-50 p-4 text-xs leading-relaxed text-ink-500">
            <strong className="text-ink-600">Demo credentials:</strong>
            <br />admin@heeva.in / Heeva@2025
            <br />
            <em>Change immediately in production (Volume 11).</em>
          </div>
        </form>
      </div>
    </div>
  );
}
