'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    await new Promise(resolve => setTimeout(resolve, 1000));

    if (email === 'broker@luxeestates.com' && password === 'broker123') {
      localStorage.setItem('brokerAuth', 'true');
      router.push('/portal/dashboard');
    } else {
      setError('Invalid credentials. Try broker@luxeestates.com / broker123');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f1a] px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif text-white mb-2">
            Broker <span className="text-[#c9a959]">Portal</span>
          </h1>
          <p className="text-[#a0a0b0]">Sign in to manage your properties</p>
        </div>

        <div className="bg-[#1f1f35] rounded-xl p-8 border border-white/5">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a2e] border border-white/10 rounded-lg text-white placeholder-[#a0a0b0] focus:outline-none focus:border-[#c9a959]"
                placeholder="broker@luxeestates.com"
                required
              />
            </div>

            <div>
              <label className="block text-white text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a2e] border border-white/10 rounded-lg text-white placeholder-[#a0a0b0] focus:outline-none focus:border-[#c9a959]"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-[#c9a959] text-[#1a1a2e] font-semibold rounded-lg hover:bg-[#d4b86a] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/5">
            <p className="text-[#a0a0b0] text-sm text-center">
              Demo: broker@luxeestates.com / broker123
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <a href="/" className="text-[#c9a959] text-sm hover:underline">
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
