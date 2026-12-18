'use client';

const FLAKES = [
  { left: '4%', size: 4, dur: '13s', delay: '-2s', op: 0.45 },
  { left: '11%', size: 3, dur: '17s', delay: '-7s', op: 0.35 },
  { left: '18%', size: 5, dur: '15s', delay: '-4s', op: 0.5 },
  { left: '26%', size: 3, dur: '19s', delay: '-11s', op: 0.3 },
  { left: '34%', size: 4, dur: '14s', delay: '-1s', op: 0.45 },
  { left: '42%', size: 6, dur: '18s', delay: '-9s', op: 0.4 },
  { left: '51%', size: 3, dur: '16s', delay: '-5s', op: 0.35 },
  { left: '59%', size: 5, dur: '14s', delay: '-12s', op: 0.5 },
  { left: '67%', size: 4, dur: '20s', delay: '-3s', op: 0.35 },
  { left: '75%', size: 3, dur: '15s', delay: '-8s', op: 0.45 },
  { left: '83%', size: 5, dur: '17s', delay: '-6s', op: 0.45 },
  { left: '91%', size: 4, dur: '13s', delay: '-10s', op: 0.4 },
  { left: '96%', size: 3, dur: '18s', delay: '-14s', op: 0.3 },
];

export default function ChristmasFX() {
  return (
    <>
      {/* Subtle top winter frost & icicle fringe */}
      <div className="xmas-top-icicles" aria-hidden="true">
        <svg viewBox="0 0 1200 28" preserveAspectRatio="none" className="xmas-icicle-svg">
          <defs>
            <linearGradient id="xmasIceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#bae6fd" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <path
            fill="url(#xmasIceGrad)"
            d="M0,0 L1200,0 L1200,4 Q1185,4 1178,19 Q1172,4 1155,5 Q1135,5 1128,15 Q1122,5 1098,4 Q1070,4 1062,24 Q1054,4 1028,4 Q1002,4 995,14 Q988,4 960,5 Q938,5 930,22 Q922,5 892,4 Q865,4 858,13 Q850,4 820,4 Q795,4 786,25 Q778,4 748,5 Q720,5 712,16 Q705,5 675,4 Q648,4 640,21 Q632,4 600,4 Q572,4 565,14 Q558,4 528,5 Q502,5 494,26 Q486,5 456,4 Q428,4 420,15 Q412,4 382,4 Q355,4 348,22 Q340,4 310,5 Q282,5 275,13 Q268,5 238,4 Q212,4 204,24 Q196,4 168,4 Q142,4 134,15 Q126,4 96,5 Q70,5 62,20 Q54,5 26,4 Q12,4 0,12 Z"
          />
        </svg>
      </div>

      {/* Gentle ambient snowfall */}
      <div className="xmas-snow-layer" aria-hidden="true">
        {FLAKES.map((f, i) => (
          <span
            key={i}
            className="xmas-flake"
            style={{
              left: f.left,
              width: `${f.size}px`,
              height: `${f.size}px`,
              animationDuration: f.dur,
              animationDelay: f.delay,
              opacity: f.op,
            }}
          />
        ))}
      </div>
    </>
  );
}
