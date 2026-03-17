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
    <div className="container">
      <h1>Broker Login</h1>
      
      {error && (
        <div className="card" style={{ backgroundColor: '#ffe6e6', borderColor: '#ff9999' }}>
          <p style={{ color: '#cc0000', margin: '0' }}>{error}</p>
        </div>
      )}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
      
      <div className="card">
        <p>Demo credentials:</p>
        <p><code>broker@luxeestates.com</code></p>
        <p><code>broker123</code></p>
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        <a href="/" style={{ color: '#666' }}>← Back to Home</a>
      </div>
    </div>
  );
}
