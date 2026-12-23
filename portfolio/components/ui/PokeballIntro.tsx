"use client";

import { useEffect, useState } from "react";

/**
 * Pokéball intro animation overlay
 * - Plays once per session (uses sessionStorage to track)
 * - Respects prefers-reduced-motion
 * - Automatically disappears after ~4 seconds
 */
export function PokeballIntro() {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Check if we've already played the intro this session
    const hasPlayed = sessionStorage.getItem("pokeball-intro-played");

    if (!prefersReducedMotion && !hasPlayed) {
      setShouldShow(true);

      // Mark as played for this session
      sessionStorage.setItem("pokeball-intro-played", "true");

      // Hide after animation completes (~4 seconds)
      const timer = setTimeout(() => {
        setShouldShow(false);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, []);

  if (!shouldShow) return null;

  return (
    <div className="pokeball-intro-overlay" aria-hidden="true">
      <div className="pokeball">
        <div className="pokeball-top" />
        <div className="pokeball-center" />
        <div className="pokeball-bottom" />
      </div>
    </div>
  );
}
