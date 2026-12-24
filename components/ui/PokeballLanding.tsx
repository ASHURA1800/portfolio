'use client';

import { useState, useEffect } from 'react';

export default function PokeballLanding() {
  const [stage, setStage] = useState<'idle' | 'shake' | 'spin' | 'open' | 'flash' | 'done'>('idle');

  useEffect(() => {
    const played = sessionStorage.getItem('pokeball-played');
    if (played) {
      setStage('done');
    }
  }, []);

  const handleClick = () => {
    if (stage !== 'idle') return;
    
    setStage('shake');
    setTimeout(() => setStage('spin'), 1000); // after 2 shakes (0.5s * 2)
    setTimeout(() => setStage('open'), 1700); // after spin (0.7s)
    setTimeout(() => setStage('flash'), 2200); // 0.5s after open starts
    setTimeout(() => {
      setStage('done');
      sessionStorage.setItem('pokeball-played', 'true');
    }, 2800); // after flash
  };

  if (stage === 'done') return null;

  return (
    <div id="poke-home" onClick={handleClick}>
      <div className="wind" />
      <div className="home-inner">
        <div className="bloom" />
        <div className="poke-stage">
          <button 
            className={`pokeball ${stage === 'shake' ? 'shake' : ''} ${stage === 'spin' ? 'spin' : ''} ${stage === 'open' || stage === 'flash' ? 'open' : ''}`}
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
        <p className="hint">Tap to meet Sagar</p>
      </div>
      <div className={`flash ${stage === 'flash' ? 'go' : ''}`} />
    </div>
  );
}