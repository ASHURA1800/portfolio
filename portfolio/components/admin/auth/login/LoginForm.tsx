'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { LogIn, Mail, Lock } from 'lucide-react';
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
      {/* Header with Pokéball accent */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          {/* Small Pokéball icon */}
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: 'linear-gradient(180deg, #e3350d 0% 50%, #ffffff 50% 100%)',
              border: '3px solid #1a1a2e',
              position: 'relative',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#ffffff',
                border: '2px solid #1a1a2e',
              }}
            />
          </div>
          <h2
            className="text-2xl font-black tracking-tight"
            style={{
              color: '#1a1a2e',
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            Trainer Login
          </h2>
        </div>
        <p
          className="text-sm pl-11"
          style={{ color: '#6c7791' }}
        >
          Enter your credentials to access the Pokédex
        </p>
      </div>

      {/* Divider */}
      <div
        style={{
          height: 2,
          background: 'linear-gradient(90deg, transparent, rgba(26, 26, 46, 0.1), transparent)',
          margin: '4px 0',
        }}
      />

      <AnimatePresence mode="wait">
        {error && (
          <Alert variant="error" key="login-error">
            {error}
          </Alert>
        )}
      </AnimatePresence>

      {/* Email field with icon */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="email"
          className="text-sm font-semibold flex items-center gap-2"
          style={{ color: '#1a1a2e' }}
        >
          <Mail size={14} style={{ color: '#e3350d' }} />
          Email
        </label>
        <Input
          ref={emailRef}
          id="email"
          type="email"
          name="email"
          required
          autoComplete="email"
          disabled={loading || success}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="trainer@pokemon.com"
          className="!border-2 !border-[#1a1a2e]/20 !rounded-lg !h-12 !text-base focus:!border-[#e3350d] focus:!ring-2 focus:!ring-[#e3350d]/20"
        />
      </div>

      {/* Password field with icon */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="password"
          className="text-sm font-semibold flex items-center gap-2"
          style={{ color: '#1a1a2e' }}
        >
          <Lock size={14} style={{ color: '#3d7dca' }} />
          Password
        </label>
        <PasswordInput
          id="password"
          name="password"
          required
          autoComplete="current-password"
          disabled={loading || success}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="!border-2 !border-[#1a1a2e]/20 !rounded-lg !h-12 !text-base focus:!border-[#3d7dca] focus:!ring-2 focus:!ring-[#3d7dca]/20"
        />
      </div>

      <div className="flex items-center justify-between">
        <Checkbox
          label="Remember me"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          disabled={loading || success}
        />
        <Link
          href="/admin/forgot-password"
          className="text-sm font-semibold transition-colors text-[#3d7dca] hover:text-[#2c6bb5]"
        >
          Forgot password?
        </Link>
      </div>

      {/* Submit button with Pokéball styling */}
      <Button
        type="submit"
        variant="primary"
        fullWidth
        loading={loading}
        disabled={success}
        icon={success ? undefined : <LogIn size={18} />}
        className="!h-12 !text-base !font-bold !rounded-lg !border-2 !border-[#1a1a2e]"
        style={{
          background: success
            ? 'linear-gradient(180deg, #2fa36b 0%, #268a58 100%)'
            : 'linear-gradient(180deg, #e3350d 0%, #c42d0b 100%)',
          boxShadow: '0 4px 12px rgba(227, 53, 13, 0.3), inset 0 1px 0 rgba(255,255,255,0.2)',
        }}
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

      {/* Footer hint */}
      <p className="text-center text-xs pt-2" style={{ color: '#9aa3b4' }}>
        Press{' '}
        <kbd
          className="px-2 py-1 rounded font-mono text-xs"
          style={{
            background: '#f6f8fa',
            border: '2px solid #1a1a2e',
            boxShadow: '0 2px 0 #1a1a2e',
          }}
        >
          Enter
        </kbd>{' '}
        to submit
      </p>
    </form>
  );
}
