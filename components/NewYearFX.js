'use client';

const SPARKLES = [
  { left: '5%', size: 4, dur: '11s', delay: '-1s', op: 0.55, color: '#fbbf24' },
  { left: '13%', size: 3, dur: '15s', delay: '-5s', op: 0.45, color: '#fde68a' },
  { left: '22%', size: 5, dur: '13s', delay: '-3s', op: 0.5, color: '#f59e0b' },
  { left: '31%', size: 3, dur: '17s', delay: '-9s', op: 0.4, color: '#60a5fa' },
  { left: '40%', size: 4, dur: '12s', delay: '-2s', op: 0.55, color: '#fbbf24' },
  { left: '49%', size: 5, dur: '16s', delay: '-7s', op: 0.45, color: '#fde68a' },
  { left: '58%', size: 3, dur: '14s', delay: '-4s', op: 0.4, color: '#a78bfa' },
  { left: '67%', size: 5, dur: '12s', delay: '-10s', op: 0.55, color: '#fbbf24' },
  { left: '76%', size: 4, dur: '18s', delay: '-6s', op: 0.4, color: '#fde68a' },
  { left: '85%', size: 3, dur: '13s', delay: '-8s', op: 0.5, color: '#f59e0b' },
  { left: '93%', size: 5, dur: '15s', delay: '-11s', op: 0.5, color: '#fbbf24' },
];

export default function NewYearFX() {
  return (
    <>
      {/* Subtle 2027 Champagne Gold top shimmer bar */}
      <div className="ny-top-garland" aria-hidden="true" />

      {/* Gentle rising champagne & firework sparkles */}
      <div className="ny-sparkle-layer" aria-hidden="true">
        {SPARKLES.map((s, i) => (
          <span
            key={i}
            className="ny-sparkle"
            style={{
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDuration: s.dur,
              animationDelay: s.delay,
              opacity: s.op,
              background: s.color,
              boxShadow: `0 0 8px ${s.color}`,
            }}
          />
        ))}
      </div>
    </>
  );
}
