'use client';

/**
 * Pokemon-themed login background
 * Features: Sky-to-grass gradient, drifting clouds, subtle Pokéball decorations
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
            #B0E0E6 25%, 
            #98D8C8 50%, 
            #7BC47F 75%, 
            #5A9C68 100%
          )
        `,
      }}
    >
      {/* Subtle grid pattern for depth */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 80px, rgba(26,26,46,0.4) 80px, rgba(26,26,46,0.4) 81px),
            repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(26,26,46,0.4) 80px, rgba(26,26,46,0.4) 81px)
          `,
        }}
      />

      {/* Drifting clouds */}
      <div className="absolute inset-0 overflow-hidden">
        {[
          { top: '10%', size: 160, opacity: 0.8, duration: 90, delay: 0 },
          { top: '25%', size: 120, opacity: 0.6, duration: 110, delay: -20 },
          { top: '45%', size: 140, opacity: 0.7, duration: 80, delay: -40 },
          { top: '65%', size: 100, opacity: 0.5, duration: 100, delay: -60 },
        ].map((cloud, idx) => (
          <div
            key={idx}
            className="absolute"
            style={{
              top: cloud.top,
              left: '-15%',
              animation: `drift-cloud ${cloud.duration}s linear infinite`,
              animationDelay: `${cloud.delay}s`,
            }}
          >
            <div
              style={{
                width: cloud.size,
                height: cloud.size * 0.5,
                background: 'rgba(255,255,255,0.9)',
                borderRadius: '50%',
                filter: `blur(4px) drop-shadow(0 8px 16px rgba(120,150,180,.25))`,
                opacity: cloud.opacity,
              }}
            />
          </div>
        ))}
      </div>

      {/* Floating Pokéballs with glow */}
      <div className="absolute inset-0 overflow-hidden">
        {[
          { top: '15%', right: '10%', size: 60, delay: 0, duration: 12 },
          { top: '40%', right: '18%', size: 45, delay: 3, duration: 14 },
          { top: '65%', right: '8%', size: 55, delay: 1, duration: 11 },
          { top: '80%', right: '25%', size: 40, delay: 2, duration: 13 },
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
                className="absolute inset-0 rounded-full blur-2xl opacity-25"
                style={{
                  background: 'radial-gradient(circle, #e3350d 0%, transparent 70%)',
                  transform: 'scale(1.8)',
                }}
              />
              {/* Pokéball SVG */}
              <svg
                width={ball.size}
                height={ball.size}
                viewBox="0 0 200 200"
                xmlns="http://www.w3.org/2000/svg"
                style={{ opacity: 0.18 }}
              >
                <circle cx="100" cy="100" r="95" fill="none" stroke="#1a1a2e" strokeWidth="5" />
                <path d="M5,100 A95,95 0 0,1 195,100 Z" fill="#e3350d" stroke="#1a1a2e" strokeWidth="5" />
                <rect x="5" y="95" width="190" height="10" fill="#1a1a2e" />
                <circle cx="100" cy="100" r="24" fill="#fff" stroke="#1a1a2e" strokeWidth="5" />
                <circle cx="100" cy="100" r="12" fill="#fff" stroke="#1a1a2e" strokeWidth="3" />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* Subtle gym badges in corners */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-between px-20 pb-16">
        {/* Boulder Badge */}
        <div style={{ opacity: 0.1 }}>
          <svg width="80" height="80" viewBox="0 0 100 100">
            <polygon
              points="50,10 90,40 75,90 25,90 10,40"
              fill="#a0826d"
              stroke="#1a1a2e"
              strokeWidth="4"
            />
          </svg>
        </div>
        {/* Cascade Badge */}
        <div style={{ opacity: 0.1 }}>
          <svg width="80" height="80" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#4a90e2" strokeWidth="8" />
            <circle cx="50" cy="50" r="25" fill="#4a90e2" />
          </svg>
        </div>
      </div>

      {/* Sparkle particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 15 }).map((_, idx) => (
          <div
            key={idx}
            className="absolute"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: '4px',
              height: '4px',
              background: 'rgba(255,255,255,0.7)',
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
            transform: translateY(-25px) rotate(8deg);
          }
        }

        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
            transform: scale(0.5);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }
      `}</style>
    </div>
  );
}
