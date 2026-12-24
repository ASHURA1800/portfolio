'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { LogIn } from 'lucide-react';
import { Input } from '@/components/admin/ui/Input';
import { PasswordInput } from '@/components/admin/ui/PasswordInput';
import { Checkbox } from '@/components/admin/ui/Checkbox';
import { Button } from '@/components/admin/ui/Button';
import { Alert } from '@/components/admin/ui/Alert';

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailRef = useRef<HTMLInputElement>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, rememberMe }),
      });

      let data: { error?: string } = {};
      try {
        data = await res.json();
      } catch {
        /* non-JSON response body */
      }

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
      const destination = raw.startsWith('/admin') && !raw.includes('//') ? raw : '/admin';

      setSuccess(true);
      setTimeout(() => {
        router.push(destination);
        router.refresh();
      }, 500);
    } catch {
      setError('Network error. Please check your connection and try again.');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" aria-label="Sign in">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h2 
          className="text-3xl font-black" 
          style={{ 
            color: '#1a1a2e',
            fontFamily: 'Poppins, sans-serif',
          }}
        >
          Trainer Login
        </h2>
        <p 
          className="text-sm" 
          style={{ color: '#6c7791' }}
        >
          Enter your Pokédex to access the console
        </p>
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <Alert variant="error" key="login-error">
            {error}
          </Alert>
        )}
      </AnimatePresence>

      <Input
        ref={emailRef}
        id="email"
        label="Email"
        type="email"
        name="email"
        required
        autoComplete="email"
        disabled={loading || success}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="trainer@pokemon.com"
      />

      <PasswordInput
        id="password"
        label="Password"
        name="password"
        required
        autoComplete="current-password"
        disabled={loading || success}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
      />

      <div className="flex items-center justify-between">
        <Checkbox
          label="Remember me"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          disabled={loading || success}
        />
        <Link
          href="/admin/forgot-password"
          className="text-sm font-semibold transition-colors"
          style={{ 
            color: '#e3350d',
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#c42d0b'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#e3350d'}
        >
          Forgot password?
        </Link>
      </div>

      <Button
        type="submit"
        variant="primary"
        fullWidth
        loading={loading}
        disabled={success}
        icon={success ? undefined : <LogIn size={18} />}
      >
        {success ? (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2"
          >
            ✓ Signed in
          </motion.span>
        ) : loading ? (
          'Signing in…'
        ) : (
          'Sign In'
        )}
      </Button>

      <p className="text-center text-xs pt-2" style={{ color: '#9aa3b4' }}>
        Press{' '}
        <kbd 
          className="px-2 py-1 rounded font-mono text-xs" 
          style={{
            background: 'rgba(255,255,255,0.8)',
            border: '1px solid rgba(26,26,46,0.2)',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
          }}
        >
          Enter
        </kbd>{' '}
        to submit
      </p>
    </form>
  );
}
