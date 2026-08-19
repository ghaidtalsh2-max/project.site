'use client';

import React, { useEffect, useRef } from 'react';
import { JourneyMode } from '@/types';
import { useTheme } from '@/context/ThemeContext';

interface WorldBackgroundProps {
  origin?: { lat: number; lng: number; name?: string };
  destination?: { lat: number; lng: number; name?: string };
  mode?: JourneyMode;
  minimal?: boolean;
}

const MAJOR_HUBS = [
  { lat: 24.7136, lng: 46.6753 },
  { lat: 21.5433, lng: 39.1728 },
  { lat: 25.2048, lng: 55.2708 },
  { lat: 30.0444, lng: 31.2357 },
  { lat: 35.6762, lng: 139.6503 },
  { lat: 37.5665, lng: 126.978 },
  { lat: 1.3521, lng: 103.8198 },
  { lat: 51.5074, lng: -0.1278 },
  { lat: 48.8566, lng: 2.3522 },
  { lat: 41.0082, lng: 28.9784 },
  { lat: 52.52, lng: 13.405 },
  { lat: 40.7128, lng: -74.006 },
  { lat: 37.7749, lng: -122.4194 },
  { lat: -33.8688, lng: 151.2093 },
];

export default function WorldBackground({
  origin,
  destination,
  mode = 'idle',
  minimal = false,
}: WorldBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedMode, reducedMotion, destinationTheme } = useTheme();

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animFrameId: number;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particles
    const particles: Array<{
      x: number; y: number; vx: number; vy: number; size: number; alpha: number;
    }> = [];
    for (let i = 0; i < (minimal ? 20 : 50); i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    const project = (lat: number, lng: number) => {
      const x = ((lng + 180) / 360) * width * 0.85 + width * 0.075;
      const latRad = (lat * Math.PI) / 180;
      const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2));
      const y = height / 2 - (mercN / Math.PI) * (height * 0.42);
      return { x, y };
    };

    let flightProgress = 0;
    let pulseAngle = 0;
    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.01;

      const isDark = resolvedMode === 'dark';
      const tokens = isDark ? destinationTheme.tokens.dark : destinationTheme.tokens.light;
      const accentColor = tokens.accent;
      const secondaryColor = tokens.secondary;

      // Grid
      if (!minimal) {
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.02)' : 'rgba(16,24,47,0.025)';
        ctx.lineWidth = 1;
        for (let x = 0; x < width; x += 80) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
        }
        for (let y = 0; y < height; y += 80) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
        }
      }

      // Particles
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
        ctx.fillStyle = isDark
          ? `rgba(200,180,255,${p.alpha * 0.5})`
          : `rgba(230,95,145,${p.alpha * 0.3})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Hub nodes
      if (!minimal) {
        MAJOR_HUBS.forEach((hub) => {
          const { x, y } = project(hub.lat, hub.lng);
          if (x < 0 || x > width || y < 0 || y > height) return;
          ctx.fillStyle = isDark ? 'rgba(255,255,255,0.15)' : 'rgba(16,24,47,0.12)';
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Origin / Destination
      const origCoords = origin || { lat: 24.7136, lng: 46.6753 };
      const destCoords = destination || { lat: 35.6762, lng: 139.6503 };

      const pOrigin = project(origCoords.lat, origCoords.lng);
      const pDest = project(destCoords.lat, destCoords.lng);

      // Origin dot
      ctx.shadowColor = '#E65F91';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#E65F91';
      ctx.beginPath();
      ctx.arc(pOrigin.x, pOrigin.y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = 'rgba(230,95,145,0.25)';
      ctx.beginPath();
      ctx.arc(pOrigin.x, pOrigin.y, 11, 0, Math.PI * 2);
      ctx.fill();

      // Arc control point
      const dx = pDest.x - pOrigin.x;
      const dy = pDest.y - pOrigin.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const midX = (pOrigin.x + pDest.x) / 2;
      const midY = (pOrigin.y + pDest.y) / 2 - Math.min(dist * 0.32, 200);

      // Ghost arc track
      ctx.save();
      ctx.setLineDash([5, 8]);
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(16,24,47,0.09)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pOrigin.x, pOrigin.y);
      ctx.quadraticCurveTo(midX, midY, pDest.x, pDest.y);
      ctx.stroke();
      ctx.restore();

      // Flight progress
      if (mode === 'traveling') {
        flightProgress = Math.min(flightProgress + 0.015, 1);
      } else if (mode === 'arrived') {
        flightProgress = 1;
      } else {
        flightProgress = (Math.sin(time * 0.6) + 1) / 2;
      }

      // Animated trail
      if (flightProgress > 0) {
        const t = flightProgress;
        const cx = (1 - t) * (1 - t) * pOrigin.x + 2 * (1 - t) * t * midX + t * t * pDest.x;
        const cy = (1 - t) * (1 - t) * pOrigin.y + 2 * (1 - t) * t * midY + t * t * pDest.y;

        // Glow trail
        ctx.shadowColor = accentColor;
        ctx.shadowBlur = 8;
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pOrigin.x, pOrigin.y);
        ctx.quadraticCurveTo(
          (1 - t) * pOrigin.x + t * midX,
          (1 - t) * pOrigin.y + t * midY,
          cx, cy
        );
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Traveling photon
        ctx.shadowColor = accentColor;
        ctx.shadowBlur = 20;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Destination node
      pulseAngle += 0.045;
      const pulseScale = 1 + Math.sin(pulseAngle) * 0.25;
      const haloR = 16 * pulseScale;

      ctx.fillStyle = isDark
        ? `rgba(245,167,198,0.15)`
        : `rgba(230,95,145,0.12)`;
      ctx.beginPath();
      ctx.arc(pDest.x, pDest.y, haloR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isDark
        ? `rgba(245,167,198,0.3)`
        : `rgba(230,95,145,0.3)`;
      ctx.beginPath();
      ctx.arc(pDest.x, pDest.y, 9, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowColor = accentColor;
      ctx.shadowBlur = 15;
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.arc(pDest.x, pDest.y, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(pDest.x, pDest.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      animFrameId = requestAnimationFrame(render);
    };

    render();
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animFrameId);
    };
  }, [origin, destination, mode, resolvedMode, reducedMotion, destinationTheme, minimal]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Destination atmosphere gradient — transitions smoothly */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{
          background: `
            radial-gradient(ellipse 70% 50% at 75% 20%, var(--dest-grad-1, rgba(230,95,145,0.12)) 0%, transparent 65%),
            radial-gradient(ellipse 60% 40% at 20% 80%, var(--dest-grad-2, rgba(128,103,199,0.14)) 0%, transparent 60%)
          `,
        }}
      />

      {/* Static fallback for reduced motion */}
      {reducedMotion ? (
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] dark:bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:28px_28px]" />
      ) : (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      )}
    </div>
  );
}
