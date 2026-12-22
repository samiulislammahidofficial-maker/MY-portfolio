import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CORPORATE_SPONSORS } from '../data/portfolioData';

function SponsorLogoBox({ sponsor, isHighlighted }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [sponsor.logo]);

  return (
    <div
      className={`w-28 h-16 sm:w-36 sm:h-20 bg-white border rounded-md px-3.5 py-2.5 flex items-center justify-center transition-all duration-300 ${
        isHighlighted
          ? 'border-black/40 shadow-[0_12px_28px_rgba(0,0,0,0.16)]'
          : 'border-black/15 shadow-sm'
      }`}
    >
      {!imgFailed && sponsor.logo ? (
        <img
          src={sponsor.logo}
          alt={`${sponsor.name} logo`}
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-contain select-none transition-all duration-300 ${
            isHighlighted ? 'grayscale-0 opacity-100' : 'grayscale opacity-75'
          }`}
        />
      ) : (
        <span
          className={`font-heading font-black text-[11px] sm:text-xs tracking-[0.1em] uppercase text-center leading-tight select-none transition-colors duration-300 ${
            isHighlighted ? 'text-black' : 'text-[#555555]'
          }`}
        >
          {sponsor.monogram}
        </span>
      )}
    </div>
  );
}

export default function SponsorMarquee() {
  const total = CORPORATE_SPONSORS.length;
  const stepAngle = 360 / total;

  const [wheelAngle, setWheelAngle] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [radius, setRadius] = useState(380);

  const reducedMotionRef = useRef(false);
  const pausedRef = useRef(false);
  pausedRef.current = isPaused;

  // Responsive semicircle radius
  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 640) setRadius(215);
      else if (w < 1024) setRadius(310);
      else setRadius(390);
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  // Continuous smooth clockwise orbital rotation (~40s per full 360deg revolution)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;

    let rafId;
    let lastTime = performance.now();
    const degPerMs = 360 / 40000;

    const tick = (now) => {
      const dt = now - lastTime;
      lastTime = now;
      if (!pausedRef.current && !reducedMotionRef.current) {
        setWheelAngle((prev) => (prev + dt * degPerMs) % 360);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Determine which sponsor is closest to the 12 o'clock apex
  let apexSponsor = CORPORATE_SPONSORS[0];
  let minApexDist = 999;

  const positioned = CORPORATE_SPONSORS.map((sponsor, index) => {
    const baseAngle = index * stepAngle;
    const raw = ((baseAngle + wheelAngle) % 360 + 360) % 360;
    const signedDeg = raw > 180 ? raw - 360 : raw;
    const absDist = Math.abs(signedDeg);

    if (absDist < minApexDist) {
      minApexDist = absDist;
      apexSponsor = sponsor;
    }

    const rad = (signedDeg * Math.PI) / 180;
    const x = Math.sin(rad) * radius;
    const y = -Math.cos(rad) * radius;

    // Smooth edge fade as cards descend past 55deg toward 92deg
    let opacity = 1;
    if (absDist > 92) {
      opacity = 0;
    } else if (absDist > 52) {
      opacity = Math.max(0, 1 - (absDist - 52) / 40);
    }

    // Subtle spotlight scale at the 12 o'clock peak
    const normalizedProximity = Math.max(0, 1 - absDist / 75);
    const scale = 0.86 + normalizedProximity * 0.26; // 0.86 at edges -> 1.12 at apex

    return {
      sponsor,
      x,
      y,
      absDist,
      opacity,
      scale,
      visible: absDist <= 96,
    };
  });

  const activeSponsor =
    CORPORATE_SPONSORS.find((s) => s.id === hoveredId) || apexSponsor;

  const handleStep = (dir) => {
    setWheelAngle((prev) => (prev + dir * stepAngle + 360) % 360);
  };

  // Top padding so the apex card has comfortable room for scale-110 + shadow
  const topOffset = 82;
  const centerY = radius + topOffset;

  return (
    <div className="mt-16 pt-12 border-t border-black/10">
      <p className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#6B6B6B] mb-2 text-center">
        Corporate Sponsorships &amp; Collaborations Managed
      </p>

      {/* Semicircle Arch Viewport */}
      <div
        className="relative w-full h-[300px] sm:h-[350px] md:h-[390px] overflow-hidden select-none"
        aria-label="Corporate sponsorships and collaborations semicircular carousel"
      >
        {/* Subtle Dashed Semicircular Arc Guide SVG */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <circle
            cx="50%"
            cy={centerY}
            r={radius}
            fill="none"
            stroke="#D4D4D4"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <circle
            cx="50%"
            cy={centerY}
            r={radius - 58}
            fill="none"
            stroke="#E5E5E5"
            strokeWidth="1"
          />
        </svg>

        {/* Orbiting Upright Logo Cards */}
        <div
          className="absolute left-1/2 pointer-events-none"
          style={{ top: `${centerY}px` }}
        >
          {positioned.map(({ sponsor, x, y, absDist, opacity, scale, visible }) => {
            if (!visible) return null;
            const isHovered = hoveredId === sponsor.id;
            const isApex = absDist < 16;
            const isHighlighted = isHovered || isApex;

            return (
              <div
                key={sponsor.id}
                onMouseEnter={() => {
                  setIsPaused(true);
                  setHoveredId(sponsor.id);
                }}
                onMouseLeave={() => {
                  setIsPaused(false);
                  setHoveredId(null);
                }}
                className="absolute pointer-events-auto cursor-pointer flex flex-col items-center"
                style={{
                  left: 0,
                  top: 0,
                  transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${
                    isHovered ? 1.14 : scale
                  })`,
                  opacity: isHovered ? 1 : opacity,
                  zIndex: isHovered ? 30 : isApex ? 20 : Math.round(10 - absDist / 10),
                  transition: 'opacity 150ms linear',
                }}
              >
                <SponsorLogoBox sponsor={sponsor} isHighlighted={isHighlighted} />
                <span
                  className={`mt-2 font-heading text-[10px] sm:text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-opacity duration-200 ${
                    isHighlighted ? 'text-black opacity-100' : 'text-[#6B6B6B] opacity-75'
                  }`}
                >
                  {sponsor.name}
                </span>
              </div>
            );
          })}
        </div>

        {/* Soft Left & Right Edge Fade Overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-24 bg-gradient-to-r from-[#F5F5F5] to-transparent z-30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-24 bg-gradient-to-l from-[#F5F5F5] to-transparent z-30"
        />

        {/* Center Inner Caption & Manual Step Controls */}
        <div className="absolute inset-x-0 bottom-4 sm:bottom-6 z-40 flex flex-col items-center text-center px-4">
          <span className="font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-[#6B6B6B] mb-1">
            Partnering With Leading Brands
          </span>
          <p className="font-heading font-extrabold text-base sm:text-lg uppercase tracking-[0.1em] text-black mb-3">
            {activeSponsor.name}
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Previous partner"
              className="w-8 h-8 bg-white border border-black/20 hover:bg-black hover:text-white text-black flex items-center justify-center transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Next partner"
              className="w-8 h-8 bg-white border border-black/20 hover:bg-black hover:text-white text-black flex items-center justify-center transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
