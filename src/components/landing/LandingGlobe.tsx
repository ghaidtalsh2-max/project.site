'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/context/I18nContext';
import { useTheme } from '@/context/ThemeContext';

interface Star {
  x: number;
  y: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  twinkleOffset: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

interface Hub {
  lat: number;
  lng: number;
  name: string;
  size: number;
}

interface LandingGlobeProps {
  onStartJourney: () => void;
}

const HUBS: Hub[] = [
  { lat: 24.7136, lng: 46.6753, name: 'Riyadh', size: 3.5 },
  { lat: 21.5433, lng: 39.1728, name: 'Jeddah', size: 2.5 },
  { lat: 25.2048, lng: 55.2708, name: 'Dubai', size: 3 },
  { lat: 30.0444, lng: 31.2357, name: 'Cairo', size: 2.5 },
  { lat: 35.6762, lng: 139.6503, name: 'Tokyo', size: 3.5 },
  { lat: 37.5665, lng: 126.978, name: 'Seoul', size: 2.5 },
  { lat: 1.3521, lng: 103.8198, name: 'Singapore', size: 2.5 },
  { lat: 51.5074, lng: -0.1278, name: 'London', size: 3 },
  { lat: 48.8566, lng: 2.3522, name: 'Paris', size: 2.5 },
  { lat: 41.0082, lng: 28.9784, name: 'Istanbul', size: 3 },
  { lat: 40.7128, lng: -74.006, name: 'New York', size: 3 },
  { lat: 37.7749, lng: -122.4194, name: 'San Francisco', size: 2 },
  { lat: -33.8688, lng: 151.2093, name: 'Sydney', size: 2.5 },
  { lat: 52.52, lng: 13.405, name: 'Berlin', size: 2 },
  { lat: 3.139, lng: 101.6869, name: 'Kuala Lumpur', size: 2 },
];

export function LandingGlobe({ onStartJourney }: LandingGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedMode, reducedMotion } = useTheme();
  const { t, isRTL } = useI18n();
  const [visible, setVisible] = useState(false);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Stars
    const stars: Star[] = [];
    for (let i = 0; i < 200; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.8 + 0.3,
        alpha: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
      });
    }

    // Particles
    const particles: Particle[] = [];
    const particleColors = ['rgba(230,95,145', 'rgba(128,103,199', 'rgba(168,216,192'];
    for (let i = 0; i < 60; i++) {
      const c = particleColors[Math.floor(Math.random() * particleColors.length)];
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: Math.random() * 2.5 + 0.8,
        alpha: Math.random() * 0.45 + 0.1,
        color: c,
      });
    }

    const project = (lat: number, lng: number) => {
      const x = ((lng + 180) / 360) * width * 0.85 + width * 0.075;
      const latRad = (lat * Math.PI) / 180;
      const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2));
      const y = height / 2 - (mercN / Math.PI) * (height * 0.4);
      return { x, y };
    };

    let time = 0;
    let arcProgress = 0;

    // Connection pairs for ambient arcs
    const arcPairs: [Hub, Hub][] = [
      [HUBS[0], HUBS[4]], // Riyadh → Tokyo
      [HUBS[0], HUBS[7]], // Riyadh → London
      [HUBS[4], HUBS[10]], // Tokyo → New York
      [HUBS[2], HUBS[8]], // Dubai → Paris
      [HUBS[9], HUBS[7]], // Istanbul → London
    ];

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.008;
      arcProgress = (Math.sin(time * 0.5) + 1) / 2;

      const isDark = resolvedMode === 'dark';

      // Stars
      stars.forEach((star) => {
        const twinkle = Math.sin(time * star.twinkleSpeed * 100 + star.twinkleOffset);
        const alpha = star.alpha * (0.5 + 0.5 * twinkle);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Floating particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
        ctx.fillStyle = `${p.color}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Grid lines (subtle)
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.02)' : 'rgba(16,24,47,0.025)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 80) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 80) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Connection arcs between hubs
      arcPairs.forEach(([fromHub, toHub], i) => {
        const from = project(fromHub.lat, fromHub.lng);
        const to = project(toHub.lat, toHub.lng);
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const mid = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 - dist * 0.25 };

        // Ghost arc
        ctx.setLineDash([3, 8]);
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(16,24,47,0.05)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.quadraticCurveTo(mid.x, mid.y, to.x, to.y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated glow on arcs (each arc at different phase)
        const phase = (arcProgress + i * 0.2) % 1;
        const t2 = phase;
        const cx = (1 - t2) * (1 - t2) * from.x + 2 * (1 - t2) * t2 * mid.x + t2 * t2 * to.x;
        const cy = (1 - t2) * (1 - t2) * from.y + 2 * (1 - t2) * t2 * mid.y + t2 * t2 * to.y;

        // Traveling dot
        ctx.shadowColor = '#E65F91';
        ctx.shadowBlur = 10;
        ctx.fillStyle = 'rgba(230,95,145,0.9)';
        ctx.beginPath();
        ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Hub nodes
      HUBS.forEach((hub) => {
        const { x, y } = project(hub.lat, hub.lng);
        if (x < 0 || x > width || y < 0 || y > height) return;

        // Outer pulse
        const pulse = Math.sin(time * 2 + hub.lat) * 0.3 + 0.7;
        ctx.fillStyle = isDark
          ? `rgba(230, 95, 145, ${0.1 * pulse})`
          : `rgba(16, 24, 47, ${0.08 * pulse})`;
        ctx.beginPath();
        ctx.arc(x, y, hub.size * 3, 0, Math.PI * 2);
        ctx.fill();

        // Inner node
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.35)' : 'rgba(16,24,47,0.25)';
        ctx.beginPath();
        ctx.arc(x, y, hub.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [resolvedMode, reducedMotion]);

  return (
    <div className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-center">
      {/* Canvas background */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Static reduced-motion background */}
      {reducedMotion && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: resolvedMode === 'dark'
              ? 'radial-gradient(ellipse at 60% 30%, rgba(230,95,145,0.15) 0%, transparent 60%), radial-gradient(ellipse at 20% 70%, rgba(128,103,199,0.2) 0%, transparent 55%)'
              : 'radial-gradient(ellipse at 60% 30%, rgba(230,95,145,0.1) 0%, transparent 60%), radial-gradient(ellipse at 20% 70%, rgba(128,103,199,0.1) 0%, transparent 55%)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Ambient radial glow overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: resolvedMode === 'dark'
            ? 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(128,103,199,0.18) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 80% 10%, rgba(230,95,145,0.12) 0%, transparent 60%)'
            : 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(128,103,199,0.1) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 80% 10%, rgba(230,95,145,0.08) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* Hero Content */}
      <div className={`relative z-10 text-center px-4 flex flex-col items-center gap-6 sm:gap-8 max-w-3xl mx-auto ${visible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-700`}>
        {/* Badge */}
        <div
          className="animate-fadeInUp"
          style={{ animationDelay: '100ms' }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border border-cosmic-rose/25 bg-cosmic-rose/8 text-cosmic-rose dark:border-cosmic-rose/20 dark:bg-cosmic-rose/10 dark:text-[#F5A7C6]">
            <span className="w-1.5 h-1.5 rounded-full bg-cosmic-rose animate-pulse" />
            {t.landing.badge}
          </span>
        </div>

        {/* Main Title */}
        <div
          className="animate-fadeInUp"
          style={{ animationDelay: '200ms' }}
        >
          <h1 className="font-display font-extrabold leading-[1.08] tracking-tight">
            <span className="block text-5xl sm:text-6xl lg:text-7xl text-cosmic-navy dark:text-white mb-2">
              WASL
            </span>
            <span
              className="block text-3xl sm:text-4xl lg:text-5xl"
              style={{
                background: 'linear-gradient(135deg, #E65F91 0%, #8067C7 60%, #A8D8C0 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              وصل
            </span>
          </h1>
        </div>

        {/* Tagline */}
        <div
          className="animate-fadeInUp"
          style={{ animationDelay: '350ms' }}
        >
          <p className="text-lg sm:text-xl lg:text-2xl text-cosmic-navy/70 dark:text-white/60 font-light max-w-lg mx-auto leading-relaxed">
            {t.brand.tagline}
          </p>
        </div>

        {/* CTA Button */}
        <div
          className="animate-fadeInUp"
          style={{ animationDelay: '500ms' }}
        >
          <button
            onClick={onStartJourney}
            className={`
              group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl
              text-base sm:text-lg font-bold text-white
              overflow-hidden
              transition-all duration-300
              hover:scale-105 hover:shadow-glow-lg
              focus:outline-none focus:ring-2 focus:ring-cosmic-rose focus:ring-offset-2 focus:ring-offset-transparent
            `}
            style={{
              background: 'linear-gradient(135deg, #E65F91 0%, #8067C7 100%)',
              boxShadow: '0 8px 32px -8px rgba(230, 95, 145, 0.5)',
            }}
            id="landing-start-journey"
          >
            <span>{t.brand.cta}</span>
            <span
              className={`text-xl transition-transform duration-300 ${isRTL ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`}
            >
              {t.brand.ctaArrow}
            </span>

            {/* Shimmer */}
            <span
              className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none"
              aria-hidden
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-white/15" />
            </span>
          </button>
        </div>

        {/* Scroll indicator */}
        <div
          className="animate-fadeInUp absolute -bottom-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
          style={{ animationDelay: '800ms' }}
          aria-hidden="true"
        >
          <span className="text-[11px] uppercase tracking-widest text-cosmic-navy dark:text-white/60 font-medium">
            {t.landing.scroll}
          </span>
          <div className="w-5 h-8 rounded-full border border-current flex items-start justify-center pt-1">
            <div
              className="w-1 h-2 rounded-full bg-current animate-bounce"
              style={{ animationDuration: '1.5s' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
