'use client';

/**
 * Ultra-polished Pokémon-themed login background
 * Features: Dynamic sky gradient, floating clouds, animated Pokéballs, 
 * subtle particle effects, and gym badge decorations
 */
export function LoginBackground() {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      aria-hidden="true"
      style={{
        background: `
          linear-gradient(180deg, 
            #87CEEB 0%, 
            #B0E0E6 20%, 
            #98D8C8 45%, 
            #7BC47F 70%, 
            #5A9C68 100%
          )
        `,
      }}
    >
      {/* Animated gradient overlay for depth */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `
            radial-gradient(ellipse at 20% 50%, rgba(255,255,255,0.4) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(227,53,13,0.1) 0%, transparent 50%)
          `,
        }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(26,26,46,0.3) 60px, rgba(26,26,46,0.3) 61px),
            repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(26,26,46,0.3) 60px, rgba(26,26,46,0.3) 61px)
          `,
        }}
      />

      {/* Drifting clouds */}
      <div className="absolute inset-0 overflow-hidden">
        {[
          { top: '8%', size: 140, opacity: 0.7, duration: 80, delay: 0 },
          { top: '22%', size: 100, opacity: 0.5, duration: 95, delay: -15 },
          { top: '38%', size: 120, opacity: 0.6, duration: 70, delay: -30 },
          { top: '55%', size: 90, opacity: 0.45, duration: 85, delay: -45 },
        ].map((cloud, idx) => (
          <div
            key={idx}
            className="absolute"
            style={{
              top: cloud.top,
              left: '-10%',
              animation: `drift-cloud ${cloud.duration}s linear infinite`,
              animationDelay: `${cloud.delay}s`,
            }}
          >
            <div
              style={{
                width: cloud.size,
                height: cloud.size * 0.5,
                background: 'rgba(255,255,255,0.85)',
                borderRadius: '50%',
                filter: `blur(3px) drop-shadow(0 10px 20px rgba(120,150,180,.3))`,
                opacity: cloud.opacity,
              }}
            />
          </div>
        ))}
      </div>

      {/* Floating Pokéballs with glow effects */}
      <div className="absolute inset-0 overflow-hidden">
        {[
          { top: '12%', right: '8%', size: 50, delay: 0, duration: 10 },
          { top: '35%', right: '15%', size: 35, delay: 2, duration: 12 },
          { top: '58%', right: '5%', size: 45, delay: 4, duration: 11 },
          { top: '75%', right: '20%', size: 40, delay: 1, duration: 9 },
        ].map((ball, idx) => (
          <div
            key={idx}
            className="absolute"
            style={{
              top: ball.top,
              right: ball.right,
              animation: `float-pokeball ${ball.duration}s ease-in-out infinite`,
              animationDelay: `${ball.delay}s`,
            }}
          >
            <div className="relative">
              {/* Glow effect */}
              <div
                className="absolute inset-0 rounded-full blur-xl opacity-30"
                style={{
                  background: 'radial-gradient(circle, #e3350d 0%, transparent 70%)',
                  transform: 'scale(1.5)',
                }}
              />
              {/* Pokéball SVG */}
              <svg
                width={ball.size}
                height={ball.size}
                viewBox="0 0 200 200"
                xmlns="http://www.w3.org/2000/svg"
                style={{ opacity: 0.2 }}
              >
                <circle cx="100" cy="100" r="95" fill="none" stroke="#1a1a2e" strokeWidth="4" />
                <path d="M5,100 A95,95 0 0,1 195,100 Z" fill="#e3350d" stroke="#1a1a2e" strokeWidth="4" />
                <rect x="5" y="96" width="190" height="8" fill="#1a1a2e" />
                <circle cx="100" cy="100" r="22" fill="#fff" stroke="#1a1a2e" strokeWidth="4" />
                <circle cx="100" cy="100" r="10" fill="#fff" stroke="#1a1a2e" strokeWidth="2" />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* Gym badges in corners */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-between px-16 pb-12">
        {/* Boulder Badge */}
        <div style={{ opacity: 0.12 }}>
          <svg width="70" height="70" viewBox="0 0 100 100">
            <polygon 
              points="50,10 90,40 75,90 25,90 10,40" 
              fill="url(#boulder-gradient)" 
              stroke="#1a1a2e" 
              strokeWidth="3"
            />
            <defs>
              <linearGradient id="boulder-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a0826d" />
                <stop offset="100%" stopColor="#8b7355" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        {/* Cascade Badge */}
        <div style={{ opacity: 0.12 }}>
          <svg width="70" height="70" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#4a90e2" strokeWidth="8" />
            <circle cx="50" cy="50" r="25" fill="url(#cascade-gradient)" />
            <defs>
              <radialGradient id="cascade-gradient">
                <stop offset="0%" stopColor="#6bb6ff" />
                <stop offset="100%" stopColor="#4a90e2" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Particle effects (floating sparkles) */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, idx) => (
          <div
            key={idx}
            className="absolute"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: '4px',
              height: '4px',
              background: 'rgba(255,255,255,0.6)',
              borderRadius: '50%',
              animation: `sparkle ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes drift-cloud {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(calc(100vw + 100%));
          }
        }

        @keyframes float-pokeball {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
            transform: scale(0.5);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
