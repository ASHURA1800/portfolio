'use client';

import { Sparkles, Zap, ShieldCheck } from 'lucide-react';

export interface LoginBrandingProps {
  name: string;
  title: string;
}

const GYM_BADGES = [
  {
    icon: Sparkles,
    label: 'Curated showcase',
    description: 'Projects organized in one place',
    color: '#ffcb05',
    bgColor: 'rgba(255, 203, 5, 0.15)',
  },
  {
    icon: Zap,
    label: 'Fast & focused',
    description: 'No bloat, just your content',
    color: '#e3350d',
    bgColor: 'rgba(227, 53, 13, 0.15)',
  },
  {
    icon: ShieldCheck,
    label: 'Hardened auth',
    description: 'Rate-limited, secure endpoints',
    color: '#3d7dca',
    bgColor: 'rgba(61, 125, 202, 0.15)',
  },
] as const;

/**
 * Pokemon Trainer Card style branding panel.
 * Clean, structured layout with bold borders and authentic game UI feel.
 */
export function LoginBranding({ name, title }: LoginBrandingProps) {
  const displayName = name.trim() || 'Portfolio Admin';

  return (
    <div className="flex flex-col gap-8 max-w-md">
      {/* Header with Pokéball logo */}
      <div className="flex items-center gap-5">
        {/* Large Pokéball */}
        <div
          className="relative shrink-0"
          style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            background: 'linear-gradient(180deg, #e3350d 0% 48%, #1a1a2e 48% 52%, #ffffff 52% 100%)',
            border: '5px solid #1a1a2e',
            boxShadow: '0 8px 24px rgba(227, 53, 13, 0.3), inset 0 2px 4px rgba(255,255,255,0.3)',
          }}
        >
          {/* Center button */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 40% 35%, #ffffff 0%, #e8e8e8 60%, #c8c8c8 100%)',
              border: '4px solid #1a1a2e',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2), inset 0 1px 2px rgba(255,255,255,0.8)',
            }}
          />
        </div>

        <div className="flex flex-col gap-1">
          <span
            className="text-xs font-black tracking-[0.25em] uppercase"
            style={{ color: '#e3350d' }}
          >
            Trainer Portal
          </span>
          <span
            className="text-xl font-black leading-tight"
            style={{
              color: '#1a1a2e',
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            {displayName}
          </span>
        </div>
      </div>

      {/* Main heading with gradient text */}
      <div className="flex flex-col gap-3">
        <h1
          className="text-4xl font-black leading-[1.15]"
          style={{
            color: '#1a1a2e',
            fontFamily: 'Poppins, sans-serif',
          }}
        >
          Gotta manage
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #e3350d 0%, #ffcb05 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            &apos;em all.
          </span>
        </h1>
        <p
          className="text-base leading-relaxed"
          style={{ color: '#4a5568', maxWidth: 380 }}
        >
          {title
            ? `${title} — sign in to update projects, skills, and everything else.`
            : 'Sign in to update projects, skills, and everything else.'}
        </p>
      </div>

      {/* Gym badges (feature indicators) */}
      <div className="flex flex-col gap-3">
        {GYM_BADGES.map(({ icon: Icon, label, description, color, bgColor }) => (
          <div
            key={label}
            className="flex items-start gap-4 rounded-xl p-4 transition-all hover:translate-x-1"
            style={{
              background: 'rgba(255, 255, 255, 0.9)',
              border: '3px solid #1a1a2e',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            }}
          >
            {/* Badge icon */}
            <div
              className="relative shrink-0 flex items-center justify-center rounded-lg"
              style={{
                width: 44,
                height: 44,
                background: bgColor,
                border: `3px solid ${color}`,
              }}
            >
              <Icon size={20} style={{ color }} strokeWidth={2.5} />
            </div>

            {/* Text content */}
            <div className="flex flex-col gap-0.5 pt-1">
              <span
                className="text-sm font-bold"
                style={{ color: '#1a1a2e' }}
              >
                {label}
              </span>
              <span
                className="text-xs leading-snug"
                style={{ color: '#6c7791' }}
              >
                {description}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Decorative bottom element */}
      <div className="flex items-center gap-2 pt-2">
        <div
          style={{
            flex: 1,
            height: 4,
            borderRadius: 2,
            background: 'linear-gradient(90deg, #e3350d, #ffcb05, #3d7dca)',
          }}
        />
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: '50%',
            background: '#1a1a2e',
          }}
        />
        <div
          style={{
            flex: 1,
            height: 4,
            borderRadius: 2,
            background: 'linear-gradient(90deg, #3d7dca, #ffcb05, #e3350d)',
          }}
        />
      </div>
    </div>
  );
}
