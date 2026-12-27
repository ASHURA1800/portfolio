'use client';

import { useState } from 'react';
import { skillLogoUrl } from '@/lib/skill-logo';

interface SkillLogoProps {
  icon?: string | null;
  name: string;
  size?: number;
  className?: string;
}

/**
 * Shows a skill logo: saved image URL, emoji, guessed logo from the name,
 * or a letter badge as the last fallback.
 */
export function SkillLogo({ icon, name, size = 20, className = '' }: SkillLogoProps) {
  const raw = (icon ?? '').trim();
  const isLink = /^(https?:\/\/|\/)/i.test(raw);
  const isEmoji = raw.length > 0 && raw.length <= 4 && !isLink;
  const [failed, setFailed] = useState(false);

  if (isEmoji) {
    return (
      <span
        className={className}
        aria-hidden="true"
        style={{ fontSize: size * 0.85, lineHeight: 1 }}
      >
        {raw}
      </span>
    );
  }

  const url = failed ? null : skillLogoUrl(icon, name);
  if (url) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={url}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        onError={() => setFailed(true)}
        className={className}
        style={{ width: size, height: size, objectFit: 'contain', display: 'block' }}
      />
    );
  }

  return (
    <span
      className={className}
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '50%',
        border: '1.5px solid currentColor',
        fontSize: size * 0.55,
        fontWeight: 800,
        lineHeight: 1,
      }}
    >
      {name.trim().charAt(0).toUpperCase() || '?'}
    </span>
  );
}
