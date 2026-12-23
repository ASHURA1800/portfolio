'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Send } from 'lucide-react';
import type { Profile, Social } from '@/types';

interface PokemonContactProps {
  profile: Profile;
  socials: Social[];
}

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  email: Mail,
};

export function PokemonContact({ profile, socials }: PokemonContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <motion.section
      className="pokemon-contact"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 style={{
        fontSize: '2rem',
        fontWeight: 800,
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem'
      }}>
        <span>📮</span>
        Send a Message!
      </h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
        <input
          type="text"
          placeholder="Your Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="pokemon-input"
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="pokemon-input"
          required
        />

        <textarea
          placeholder="Your Message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="pokemon-input"
          rows={5}
          required
          style={{ resize: 'vertical' }}
        />

        <button
          type="submit"
          className="pokemon-button"
          disabled={status === 'sending'}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}
        >
          {status === 'sending' ? (
            'Sending...'
          ) : status === 'success' ? (
            '✓ Message Sent!'
          ) : status === 'error' ? (
            '✗ Try Again'
          ) : (
            <>
              <Send size={20} />
              Send Message
            </>
          )}
        </button>
      </form>

      {socials.length > 0 && (
        <div>
          <h3 style={{
            fontSize: '1.3rem',
            fontWeight: 700,
            marginBottom: '1rem'
          }}>
            Or Find Me On:
          </h3>

          <div style={{
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap'
          }}>
            {socials.map((social) => {
              const Icon = iconMap[social.icon];
              if (!Icon) return null;

              return (
                <a
                  key={social.platform}
                  href={social.href}
                  target={social.platform === 'email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'rgba(255,255,255,0.2)',
                    border: '3px solid rgba(255,255,255,0.3)',
                    borderRadius: '12px',
                    padding: '0.75rem 1.25rem',
                    color: 'white',
                    textDecoration: 'none',
                    fontWeight: 600,
                    transition: 'all 0.3s ease'
                  }}
                >
                  <Icon size={20} />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </motion.section>
  );
}
