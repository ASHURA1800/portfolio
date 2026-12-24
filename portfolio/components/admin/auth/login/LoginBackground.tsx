'use client';

/**
 * Pokémon-themed login background — sky-to-grass gradient with
 * drifting clouds. Reuses the exact palette + cloud aesthetic from
 * the public landing page so the admin feels like one cohesive site.
 *
 * Entirely decorative and aria-hidden. Respects prefers-reduced-motion
 * (clouds stop drifting).
 */
export function LoginBackground() {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      aria-hidden="true"
      style={{
        background:
          'linear-gradient(180deg, #cdeaf8 0%, #dceff3 30%, #e8f2ec 52%, #dcecd4 74%, #c7e2bb 100%)',
      }}
    >
      {/* Drifting cloud layer — same animation timing as public page */}
      <div className="absolute inset-0 overflow-hidden">
        <span className="admin-cloud c1" style={{ position: 'absolute', width: 46, height: 46, background: '#fff', borderRadius: '50%', filter: 'drop-shadow(0 8px 10px rgba(120,150,180,.18))' }} />
        <span className="admin-cloud c2" style={{ position: 'absolute', width: 46, height: 46, background: '#fff', borderRadius: '50%', filter: 'drop-shadow(0 8px 10px rgba(120,150,180,.18))' }} />
        <span className="admin-cloud c3" style={{ position: 'absolute', width: 46, height: 46, background: '#fff', borderRadius: '50%', filter: 'drop-shadow(0 8px 10px rgba(120,150,180,.18))' }} />
        <span className="admin-cloud c4" style={{ position: 'absolute', width: 46, height: 46, background: '#fff', borderRadius: '50%', filter: 'drop-shadow(0 8px 10px rgba(120,150,180,.18))' }} />
      </div>

      {/* Pokéball watermark — low-opacity, purely decorative */}
      <div
        className="absolute -bottom-24 -right-24 opacity-[0.07]"
        aria-hidden="true"
      >
        <svg width="380" height="380" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="95" fill="none" stroke="#1a1a2e" strokeWidth="4" />
          <path d="M5,100 A95,95 0 0,1 195,100 Z" fill="#e3350d" stroke="#1a1a2e" strokeWidth="4" />
          <rect x="5" y="96" width="190" height="8" fill="#1a1a2e" />
          <circle cx="100" cy="100" r="22" fill="#fff" stroke="#1a1a2e" strokeWidth="4" />
          <circle cx="100" cy="100" r="10" fill="#fff" stroke="#1a1a2e" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}
