'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [stage, setStage] = useState<'idle' | 'shake' | 'spin' | 'open' | 'flash' | 'done'>('idle');
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReduceMotion(prefersReducedMotion);
  }, []);

  const handleClick = () => {
    if (stage !== 'idle' || reduceMotion) {
      router.push('/details');
      return;
    }

    setStage('shake');
    setTimeout(() => setStage('spin'), 1000);
    setTimeout(() => setStage('open'), 1700);
    setTimeout(() => setStage('flash'), 2200);
    setTimeout(() => {
      setStage('done');
      router.push('/details');
    }, 2750);
  };

  if (reduceMotion) {
    return (
      <main id="home" className="view is-active" onClick={handleClick} style={{ cursor: 'pointer' }}>
        <div className="home-inner">
          <p className="hint">Tap to enter portfolio</p>
        </div>
      </main>
    );
  }

  return (
    <main id="home" className="view is-active" style={{ position: 'fixed', inset: 0, overflow: 'hidden', cursor: 'pointer' }} onClick={handleClick}>
      <div className="home-inner">
        <div className="bloom" />
        <div className="poke-stage">
          <button 
            className={`pokeball ${stage === 'shake' ? 'shake' : ''} ${stage === 'spin' ? 'spin' : ''} ${stage === 'open' ? 'open' : ''}`}
            aria-label="Open portfolio"
          >
            <span className="pb-top" />
            <span className="pb-bottom" />
            <span className="pb-band" />
            <span className="pb-button" />
            <span className="pb-shine" />
            <span className="pb-sparkle" />
          </button>
        </div>
        <p className="hint">Click to meet Sagar</p>
      </div>
      
      {stage === 'flash' && (
        <div className="flash go" />
      )}
    </main>
  );
}