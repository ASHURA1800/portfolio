import { Sparkles, Zap, ShieldCheck } from 'lucide-react';

export interface LoginBrandingProps {
  name: string;
  title: string;
}

const FEATURES = [
  { icon: Sparkles, label: 'Curated project showcase, kept current in one place' },
  { icon: Zap, label: 'Fast, focused admin — no bloat, just your content' },
  { icon: ShieldCheck, label: 'Session-based auth with rate-limited, hardened endpoints' },
] as const;

/**
 * Pokémon Trainer Card style branding panel.
 * Pokéball logo, Pokémon palette (red / blue / gold / grass green),
 * real profile name + title, and a short feature list.
 */
export function LoginBranding({ name, title }: LoginBrandingProps) {
  const displayName = name.trim() || 'Portfolio Admin';

  return (
    <div className="flex flex-col gap-8 max-w-md">
      {/* Pokéball logo + name */}
      <div className="flex items-center gap-4">
        <div
          className="relative w-14 h-14 rounded-full shrink-0"
          style={{
            background:
              'linear-gradient(180deg, #e3350d 0% 44%, #17181c 44% 56%, #fff 56% 100%)',
            border: '3px solid #1a1a2e',
            boxShadow:
              '0 8px 20px rgba(227, 53, 13, 0.3), 0 0 0 4px #fff inset',
          }}
          aria-hidden="true"
        >
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: 18,
              height: 18,
              background:
                'radial-gradient(circle at 42% 38%, #ffffff 0%, #ececec 62%, #cfcfcf 100%)',
              border: '3px solid #1a1a2e',
              boxShadow: '0 0 0 3px #fff inset',
            }}
          />
        </div>
        <div className="flex flex-col">
          <span
            className="text-[10px] font-black tracking-[0.25em] uppercase"
            style={{ color: '#9aa3b4' }}
          >
            Trainer Portal
          </span>
          <span
            className="font-bold text-lg leading-tight"
            style={{ color: '#2b3560', fontFamily: 'Poppins, sans-serif' }}
          >
            {displayName}
          </span>
        </div>
      </div>

      {/* Heading */}
      <div className="flex flex-col gap-3">
        <h1
          className="text-4xl font-bold leading-tight"
          style={{ color: '#2b3560', fontFamily: 'Poppins, sans-serif' }}
        >
          Gotta manage
          <br />
          <span style={{ color: '#e3350d' }}>&apos;em all.</span>
        </h1>
        <p className="text-sm leading-relaxed" style={{ color: '#6c7791' }}>
          {title
            ? `${title} — sign in to update projects, skills, and everything else.`
            : 'Sign in to update projects, skills, and everything else.'}
        </p>
      </div>

      {/* Feature chips */}
      <ul className="flex flex-col gap-3">
        {FEATURES.map(({ icon: Icon, label }, idx) => {
          const chipColors = [
            { bg: '#fce4e1', fg: '#b4250a', ring: 'rgba(227,53,13,0.2)' },
            { bg: '#dcebf8', fg: '#2f5a9c', ring: 'rgba(61,125,202,0.2)' },
            { bg: '#e6f0d7', fg: '#4c6a2c', ring: 'rgba(47,163,107,0.2)' },
          ];
          const c = chipColors[idx % chipColors.length];
          return (
            <li
              key={label}
              className="flex items-start gap-3 rounded-2xl px-4 py-3"
              style={{ background: c.bg }}
            >
              <span
                className="mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{
                  background: '#fff',
                  boxShadow: `0 0 0 1px ${c.ring}`,
                }}
              >
                <Icon size={15} style={{ color: c.fg }} />
              </span>
              <span
                className="text-sm leading-snug pt-1.5"
                style={{ color: '#3b456a' }}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
