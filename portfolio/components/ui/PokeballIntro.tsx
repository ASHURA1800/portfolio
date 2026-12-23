'use client';

import { useEffect, useState, useCallback } from 'react';

/**
 * Pokémon-themed intro animation
 * - Grass field background with drifting clouds
 * - Floating Pokéball with heartbeat pulse
 * - Click to trigger: shake → spin → split → beam → flash → reveal
 * - Plays once per session (sessionStorage)
 * - Respects prefers-reduced-motion
 * - Pure CSS animations (lightweight for mobile)
 */
export function PokeballIntro() {
  const [phase, setPhase] = useState<'idle' | 'opening' | 'done'>('idle');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasPlayed = sessionStorage.getItem('pokeball-intro-played');

    if (!prefersReducedMotion && !hasPlayed) {
      setVisible(true);
      sessionStorage.setItem('pokeball-intro-played', 'true');
    }
  }, []);

  const handleClick = useCallback(() => {
    if (phase === 'idle') {
      setPhase('opening');
      // After animation completes (~2.5s), mark as done and hide
      setTimeout(() => {
        setPhase('done');
        setTimeout(() => setVisible(false), 400);
      }, 2500);
    }
  }, [phase]);

  if (!visible) return null;

  return (
    <div
      className={`pokeball-intro-overlay ${phase}`}
      onClick={phase === 'idle' ? handleClick : undefined}
      role="button"
      tabIndex={phase === 'idle' ? 0 : -1}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleClick();
      }}
      aria-label="Click to enter portfolio"
    >
      {/* Sky gradient background */}
      <div className="pokeball-sky" />

      {/* Drifting clouds */}
      <div className="pokeball-clouds">
        <div className="pokeball-cloud cloud-1" />
        <div className="pokeball-cloud cloud-2" />
        <div className="pokeball-cloud cloud-3" />
      </div>

      {/* Grass field at bottom */}
      <div className="pokeball-grass" />

      {/* The Pokéball */}
      <div className={`pokeball ${phase}`}>
        <div className="pokeball-top" />
        <div className="pokeball-band" />
        <div className="pokeball-center">
          <div className="pokeball-button" />
        </div>
        <div className="pokeball-bottom" />
      </div>

      {/* Beam of light when opening */}
      {phase === 'opening' && <div className="pokeball-beam" />}

      {/* White flash */}
      {phase === 'opening' && <div className="pokeball-flash" />}

      {/* Click prompt */}
      {phase === 'idle' && (
        <div className="pokeball-prompt">
          <span>Click the Pokéball!</span>
        </div>
      )}
    </div>
  );
}
