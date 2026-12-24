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
    badgeColor: '#ffcb05',
    badgeShape: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)', // Diamond
  },
  { 
    icon: Zap, 
    label: 'Fast & focused',
    description: 'No bloat, just your content',
    badgeColor: '#e3350d',
    badgeShape: 'circle(50% at 50% 50%)', // Circle
  },
  { 
    icon: ShieldCheck, 
    label: 'Hardened auth',
    description: 'Rate-limited, secure endpoints',
    badgeColor: '#3d7dca',
    badgeShape: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)', // Pentagon
  },
] as const;

/**
 * Ultra-polished Pokémon Trainer Card style branding panel.
 * Features gym badges, better typography, and more visual depth.
 */
export function LoginBranding({ name, title }: LoginBrandingProps) {
  const displayName = name.trim() || 'Portfolio Admin';

  return (
    <div className="flex flex-col gap-10 p-12">
      {/* Header with Pokéball logo */}
      <div className="flex items-center gap-5">
        <div
          className="relative shrink-0"
          style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            background:
              'linear-gradient(180deg, #e3350d 0% 44%, #17181c 44% 56%, #fff 56% 100%)',
            border: '4px solid #1a1a2e',
            boxShadow:
              '0 12px 32px rgba(227, 53, 13, 0.4), 0 0 0 6px rgba(255,255,255,0.3) inset',
          }}
        >
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: 24,
              height: 24,
              background:
                'radial-gradient(circle at 42% 38%, #ffffff 0%, #ececec 62%, #cfcfcf 100%)',
              border: '4px solid #1a1a2e',
              boxShadow: '0 0 0 4px rgba(255,255,255,0.5) inset',
            }}
          />
        </div>
        <div className="flex flex-col gap-1">
          <span
            className="text-xs font-black tracking-[0.3em] uppercase"
            style={{ color: '#6c7791' }}
          >
            Trainer Portal
          </span>
          <span
            className="text-2xl font-black leading-tight"
            style={{ 
              color: '#1a1a2e', 
              fontFamily: 'Poppins, sans-serif',
              textShadow: '0 2px 4px rgba(0,0,0,0.1)',
            }}
          >
            {displayName}
          </span>
        </div>
      </div>

      {/* Main heading */}
      <div className="flex flex-col gap-4">
        <h1
          className="text-5xl font-black leading-[1.1]"
          style={{ 
            color: '#1a1a2e', 
            fontFamily: 'Poppins, sans-serif',
            textShadow: '0 4px 8px rgba(0,0,0,0.15)',
          }}
        >
          Gotta manage
          <br />
          <span 
            style={{ 
              color: '#e3350d',
              textShadow: '0 4px 12px rgba(227,53,13,0.3)',
            }}
          >
            &apos;em all.
          </span>
        </h1>
        <p 
          className="text-base leading-relaxed" 
          style={{ color: '#4a5568', maxWidth: 420 }}
        >
          {title
            ? `${title} — sign in to update projects, skills, and everything else.`
            : 'Sign in to update projects, skills, and everything else.'}
        </p>
      </div>

      {/* Gym badges (feature indicators) */}
      <div className="flex flex-col gap-4">
        {GYM_BADGES.map(({ icon: Icon, label, description, badgeColor, badgeShape }, idx) => (
          <div
            key={label}
            className="flex items-start gap-4 rounded-2xl p-5 transition-all hover:scale-[1.02]"
            style={{
              background: 'rgba(255,255,255,0.85)',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.08), 0 0 0 1px rgba(255,255,255,0.5) inset',
            }}
          >
            {/* Gym badge icon */}
            <div
              className="relative shrink-0 flex items-center justify-center"
              style={{
                width: 56,
                height: 56,
                background: badgeColor,
                clipPath: badgeShape,
                boxShadow: `0 4px 12px ${badgeColor}66`,
              }}
            >
              <div
                className="absolute inset-2 flex items-center justify-center rounded-full bg-white"
                style={{ clipPath: badgeShape }}
              >
                <Icon size={20} style={{ color: badgeColor }} strokeWidth={2.5} />
              </div>
            </div>
            
            {/* Text content */}
            <div className="flex flex-col gap-1 pt-1">
              <span
                className="text-base font-bold"
                style={{ color: '#1a1a2e' }}
              >
                {label}
              </span>
              <span
                className="text-sm leading-snug"
                style={{ color: '#6c7791' }}
              >
                {description}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
