"use client";

import { useEffect, useRef, useState } from "react";
import { PokemonThemeToggle } from "@/components/ui/PokemonThemeToggle";

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const homeRef = useRef<HTMLElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [isHoverDevice, setIsHoverDevice] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setIsHoverDevice(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (reduceMotion || !isHoverDevice) return;

    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, t0 = 0;
    const home = homeRef.current;
    const v = videoRef.current;

    const onMove = (e: MouseEvent) => {
      if (!home || !v) return;
      const r = home.getBoundingClientRect();
      tx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
      ty = (e.clientY - r.top - r.height / 2) / (r.height / 2);
    };

    const recentre = () => { tx = 0; ty = 0; };

    const loop = (now: number) => {
      if (!v) return;
      if (!t0) t0 = now;
      const bob = Math.sin((now - t0) / 3400 * 6.2832) * 1.1;
      cx += (tx - cx) * 0.09;
      cy += (ty - cy) * 0.09;
      const X = (cx * 2.2).toFixed(2);
      const Y = (bob + cy * 1.6).toFixed(2);
      const rot = (cx * 1.8).toFixed(2);
      v.style.transform = `scale(1.08) translate(${X}%,${Y}%) rotate(${rot}deg)`;
      raf = requestAnimationFrame(loop);
    };

    if (home) {
      home.addEventListener("mousemove", onMove);
      home.addEventListener("mouseleave", recentre);
      raf = requestAnimationFrame(loop);
    }

    return () => {
      if (home) {
        home.removeEventListener("mousemove", onMove);
        home.removeEventListener("mouseleave", recentre);
      }
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduceMotion, isHoverDevice]);

  const handleClick = () => {
    if (isPlaying) return;
    setIsPlaying(true);

    const home = homeRef.current;
    const v = videoRef.current;

    if (home) home.classList.add("playing");

    if (reduceMotion) {
      window.location.href = "/details";
      return;
    }

    if (v) {
      const playPromise = v.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(() => {
          window.location.href = "/details";
        });
      }
      setTimeout(() => {
        window.location.href = "/details";
      }, 900);
    }
  };

  return (
    <section 
      ref={homeRef}
      id="home" 
      onClick={handleClick}
      className="home-section"
    >
      <video 
        ref={videoRef}
        id="v"
        muted 
        playsInline 
        preload="auto" 
        poster="/poster.png"
      >
        <source src="/home.mp4" type="video/mp4" />
      </video>
      <div className="pdx-home-toggle">
        <PokemonThemeToggle />
      </div>
      <p className="hint">Tap to meet Sagar</p>
      
      <style jsx global>{`
        *, *::before, *::after { box-sizing: border-box; }
        html, body { height: 100%; }
        body { font-family: "Inter", "Segoe UI", system-ui, sans-serif; }

        .home-section {
          position: fixed; inset: 0; overflow: hidden;
          background: #9ccb6a;
          cursor: pointer;
        }
        .pdx-home-toggle {
          position: fixed; top: 18px; right: 18px; z-index: 6;
          cursor: default;
        }
        #v {
          position: absolute; inset: 0;
          width: 100%; height: 100%;
          object-fit: cover; object-position: center;
          display: block; pointer-events: none;
          transform: scale(1.08);
          will-change: transform;
        }
        .hint {
          position: absolute; left: 50%; bottom: 8%;
          z-index: 3; margin: 0;
          display: inline-flex; align-items: center; gap: 9px; white-space: nowrap;
          padding: 10px 20px;
          color: #234f28; font-weight: 700; font-size: 14px; letter-spacing: .01em;
          background: linear-gradient(180deg, rgba(255,255,255,.82), rgba(255,255,255,.64));
          border: 1px solid rgba(255,255,255,.9); border-radius: 999px;
          box-shadow: 0 12px 28px rgba(26,60,28,.26), inset 0 1px 0 rgba(255,255,255,.95);
          -webkit-backdrop-filter: blur(10px) saturate(1.3);
          backdrop-filter: blur(10px) saturate(1.3);
          transform: translate(-50%, 0);
          animation: hintFloat 2.8s ease-in-out infinite;
        }
        .home-section.playing .hint {
          opacity: 0; transform: translate(-50%, 10px);
          transition: opacity .25s ease, transform .25s ease;
        }
        @keyframes hintFloat {
          0%, 100% { transform: translate(-50%, 0); }
          50%      { transform: translate(-50%, -5px); }
        }
        @media (prefers-reduced-motion: reduce) { .hint, #v { animation: none; } }

        @media (max-aspect-ratio: 5/8) {
          .home-section { background: #9ccb6a center center / cover no-repeat url("/grass.jpg"); }
          #v {
            inset: auto; left: 50%; top: 50%;
            width: 175vw; height: auto;
            object-fit: fill;
            transform: translate(-50%, -50%) !important;
            animation: none !important;
            -webkit-mask: linear-gradient(to bottom, transparent 0, #000 15%, #000 85%, transparent 100%);
                    mask: linear-gradient(to bottom, transparent 0, #000 15%, #000 85%, transparent 100%);
          }
        }
      `}</style>
    </section>
  );
}