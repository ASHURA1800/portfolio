'use client';

/**
 * Enhanced Pokémon-themed login background — sky-to-grass gradient with
 * drifting clouds, floating Pokéballs, and gym badge accents.
 * Inspired by actual Pokémon game UI and trainer card aesthetics.
 */
export function LoginBackground() {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      aria-hidden="true"
      style={{
        background:
          'linear-gradient(180deg, #a8d8ea 0%, #c7e8f3 25%, #d4ecd6 50%, #b8e0a8 75%, #9ed490 100%)',
      }}
    >
      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(26,26,46,0.4) 40px, rgba(26,26,46,0.4) 41px),
            repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(26,26,46,0.4) 40px, rgba(26,26,46,0.4) 41px)
          `,
        }}
      />

      {/* Drifting cloud layer */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute animate-drift-cloud"
          style={{
            top: '10%',
            left: '-10%',
            animation: 'drift-cloud 60s linear infinite',
          }}
        >
          <span
            className="block"
            style={{
              width: 120,
              height: 60,
              background: 'rgba(255,255,255,0.8)',
              borderRadius: '60px 60px 40px 40px',
              filter: 'blur(2px) drop-shadow(0 8px 16px rgba(120,150,180,.25))',
            }}
          />
        </div>
        <div
          className="absolute animate-drift-cloud"
          style={{
            top: '30%',
            left: '-15%',
            animation: 'drift-cloud 75s linear infinite',
            animationDelay: '-20s',
          }}
        >
          <span
            className="block"
            style={{
              width: 90,
              height: 45,
              background: 'rgba(255,255,255,0.7)',
              borderRadius: '45px 45px 30px 30px',
              filter: 'blur(2px) drop-shadow(0 6px 12px rgba(120,150,180,.2))',
            }}
          />
        </div>
        <div
          className="absolute animate-drift-cloud"
          style={{
            top: '60%',
            left: '-12%',
            animation: 'drift-cloud 65s linear infinite',
            animationDelay: '-35s',
          }}
        >
          <span
            className="block"
            style={{
              width: 100,
              height: 50,
              background: 'rgba(255,255,255,0.75)',
              borderRadius: '50px 50px 35px 35px',
              filter: 'blur(2px) drop-shadow(0 7px 14px rgba(120,150,180,.22))',
            }}
          />
        </div>
      </div>

      {/* Floating Pokéballs (decorative) */}
      <div className="absolute inset-0 overflow-hidden">
        {[
          { top: '15%', right: '10%', size: 40, delay: 0, duration: 8 },
          { top: '45%', right: '5%', size: 30, delay: 2, duration: 10 },
          { top: '70%', right: '15%', size: 35, delay: 4, duration: 9 },
        ].map((ball, idx) => (
          <div
            key={idx}
            className="absolute animate-float-pokeball"
            style={{
              top: ball.top,
              right: ball.right,
              animation: `float-pokeball ${ball.duration}s ease-in-out infinite`,
              animationDelay: `${ball.delay}s`,
            }}
          >
            <svg
              width={ball.size}
              height={ball.size}
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity: 0.15 }}
            >
              <circle cx="100" cy="100" r="95" fill="none" stroke="#1a1a2e" strokeWidth="4" />
              <path d="M5,100 A95,95 0 0,1 195,100 Z" fill="#e3350d" stroke="#1a1a2e" strokeWidth="4" />
              <rect x="5" y="96" width="190" height="8" fill="#1a1a2e" />
              <circle cx="100" cy="100" r="22" fill="#fff" stroke="#1a1a2e" strokeWidth="4" />
              <circle cx="100" cy="100" r="10" fill="#fff" stroke="#1a1a2e" strokeWidth="2" />
            </svg>
          </div>
        ))}
      </div>

      {/* Gym badges (decorative, bottom corners) */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-between px-12 pb-8">
        {/* Boulder Badge */}
        <div style={{ opacity: 0.08 }}>
          <svg width="60" height="60" viewBox="0 0 100 100">
            <polygon points="50,10 90,40 75,90 25,90 10,40" fill="#8b7355" stroke="#1a1a2e" strokeWidth="3" />
          </svg>
        </div>
        {/* Cascade Badge */}
        <div style={{ opacity: 0.08 }}>
          <svg width="60" height="60" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#4a90e2" strokeWidth="8" />
            <circle cx="50" cy="50" r="25" fill="#4a90e2" />
          </svg>
        </div>
      </div>
    </div>
  );
}
