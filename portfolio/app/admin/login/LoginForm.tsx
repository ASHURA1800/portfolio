'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      let data: { error?: string } = {};
      try { data = await res.json(); } catch { /* non-JSON response body */ }

      if (res.status === 429) {
        setError('Too many attempts. Please wait before trying again.');
        setLoading(false);
        return;
      }

      if (!res.ok) {
        setError(data.error ?? 'Login failed. Please try again.');
        setLoading(false);
        return;
      }

      const raw = searchParams.get('redirectTo') ?? '';
      const destination =
        raw.startsWith('/admin') && !raw.includes('//') ? raw : '/admin';

      router.push(destination);
      router.refresh();
    } catch {
      setError('Network error. Please check your connection and try again.');
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(180deg, #7ac5f7 0%, #a8d8a8 50%, #7cb342 100%)',
        padding: '1rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Drifting clouds (same as public site) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: 0.6,
        }}
      >
        <style>{`
          @keyframes drift-cloud {
            from { transform: translateX(-200px); }
            to { transform: translateX(calc(100vw + 200px)); }
          }
        `}</style>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: `${10 + i * 20}%`,
              width: `${120 + i * 40}px`,
              height: '40px',
              background: 'white',
              borderRadius: '50px',
              opacity: 0.5,
              animation: `drift-cloud ${30 + i * 10}s linear infinite`,
              animationDelay: `${i * 5}s`,
            }}
          />
        ))}
      </div>

      <div style={{ width: '100%', maxWidth: '400px', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          {/* Pokeball Icon */}
          <div
            style={{
              width: '80px',
              height: '80px',
              margin: '0 auto 1.5rem',
              position: 'relative',
              background: 'linear-gradient(180deg, #e3350d 0%, #e3350d 50%, white 50%, white 100%)',
              borderRadius: '50%',
              border: '4px solid #2b3560',
              boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '24px',
                height: '24px',
                background: 'white',
                border: '4px solid #2b3560',
                borderRadius: '50%',
                boxShadow: '0 0 0 3px white',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: 0,
                right: 0,
                height: '4px',
                background: '#2b3560',
                transform: 'translateY(-50%)',
              }}
            />
          </div>

          <h1
            style={{
              fontSize: '2rem',
              fontWeight: 800,
              color: '#2b3560',
              margin: '0 0 0.5rem',
              letterSpacing: '-0.02em',
              textShadow: '0 2px 8px rgba(255,255,255,0.5)',
            }}
          >
            Trainer Login
          </h1>
          <p
            style={{
              fontSize: '0.95rem',
              color: '#4a5568',
              margin: 0,
              fontWeight: 500,
            }}
          >
            Welcome back! Sign in to your Pokédex.
          </p>
        </div>

        {/* Form Card */}
        <div
          style={{
            background: 'rgba(255, 254, 247, 0.95)',
            borderRadius: '24px',
            padding: '2rem',
            border: '3px solid #2b3560',
            boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {error && (
              <div
                role="alert"
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '12px',
                  background: 'rgba(227, 53, 13, 0.1)',
                  border: '2px solid rgba(227, 53, 13, 0.3)',
                  color: '#c42d0b',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                }}
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                style={{
                  display: 'block',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#2b3560',
                  marginBottom: '0.5rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                autoComplete="email"
                disabled={loading}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  borderRadius: '12px',
                  border: '2px solid rgba(43, 53, 96, 0.2)',
                  background: 'white',
                  fontSize: '0.95rem',
                  color: '#2b3560',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  boxSizing: 'border-box',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#e3350d')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(43, 53, 96, 0.2)')}
                placeholder="your@email.com"
                // FORCE REBUILD: Pokemon theme applied
              />
            </div>

            <div>
              <label
                htmlFor="password"
                style={{
                  display: 'block',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#2b3560',
                  marginBottom: '0.5rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                required
                autoComplete="current-password"
                disabled={loading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  borderRadius: '12px',
                  border: '2px solid rgba(43, 53, 96, 0.2)',
                  background: 'white',
                  fontSize: '0.95rem',
                  color: '#2b3560',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  boxSizing: 'border-box',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#e3350d')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(43, 53, 96, 0.2)')}
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '1rem',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #e3350d 0%, #ff4d2a 100%)',
                color: 'white',
                fontSize: '1rem',
                fontWeight: 700,
                border: 'none',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'transform 0.15s, box-shadow 0.15s',
                boxShadow: '0 4px 16px rgba(227, 53, 13, 0.3)',
                opacity: loading ? 0.7 : 1,
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(227, 53, 13, 0.4)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(227, 53, 13, 0.3)';
              }}
            >
              {loading ? 'Signing in…' : 'Enter the Pokédex'}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p
          style={{
            textAlign: 'center',
            marginTop: '1.5rem',
            fontSize: '0.85rem',
            color: '#4a5568',
            fontWeight: 500,
          }}
        >
          Gotta catch &apos;em all! 🎮
        </p>
      </div>
    </div>
  );
}
