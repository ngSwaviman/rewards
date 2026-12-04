import { useState } from 'react';
import { currency } from '../lib/format.js';

const PALETTE = [
  { fill: '#10307a', text: '#ffffff' },
  { fill: '#f6dfa0', text: '#4a3204' },
  { fill: '#2f5fd0', text: '#ffffff' },
  { fill: '#e9c15c', text: '#4a3204' },
];

export default function SpinWheel({ segments, winningIndex, onFinished }) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [landed, setLanded] = useState(false);

  const total = segments.length;
  const segAngle = 360 / total;
  const radius = 172;
  const cx = 190;
  const cy = 190;

  const polar = (r, angle) => {
    const radians = ((angle - 90) * Math.PI) / 180;
    return [cx + r * Math.cos(radians), cy + r * Math.sin(radians)];
  };

  const arcPath = (start, end) => {
    const [x1, y1] = polar(radius, start);
    const [x2, y2] = polar(radius, end);
    const large = end - start > 180 ? 1 : 0;
    return `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${large} 1 ${x2} ${y2} Z`;
  };

  const startSpin = () => {
    if (spinning || landed) return;
    setSpinning(true);
    const turns = 6;
    const target = turns * 360 - (winningIndex * segAngle + segAngle / 2);
    setRotation(target);
    window.setTimeout(() => {
      setSpinning(false);
      setLanded(true);
      onFinished?.();
    }, 5200);
  };

  return (
    <div className="wheel">
      <div className="wheel-stage">
        <div className="wheel-pointer" aria-hidden="true" />
        <div
          className={`wheel-disc ${spinning ? 'is-spinning' : ''}`}
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          <svg viewBox="0 0 380 380" role="img" aria-label="Prize wheel">
            <defs>
              <radialGradient id="wheelInner" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.12" />
              </radialGradient>
            </defs>
            {segments.map((value, index) => {
              const color = PALETTE[index % PALETTE.length];
              const mid = index * segAngle + segAngle / 2;
              return (
                <g key={`${value}-${index}`}>
                  <path
                    d={arcPath(index * segAngle, (index + 1) * segAngle)}
                    fill={color.fill}
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="1"
                  />
                  <text
                    x={cx}
                    y={cy - radius * 0.62}
                    fill={color.text}
                    fontSize="15"
                    fontWeight="700"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${mid} ${cx} ${cy})`}
                    style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                  >
                    {currency(value)}
                  </text>
                </g>
              );
            })}
            <circle cx={cx} cy={cy} r={radius} fill="url(#wheelInner)" pointerEvents="none" />
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke="#f2c14e"
              strokeWidth="8"
            />
            <circle cx={cx} cy={cy} r="26" fill="#ffffff" opacity="0.15" />
          </svg>
        </div>
        <div className="wheel-hub" aria-hidden="true">
          <span>MB</span>
          <small>REWARDS</small>
        </div>
      </div>

      <div className="wheel-actions">
        <button
          type="button"
          className="btn btn-gold btn-lg wheel-spin"
          onClick={startSpin}
          disabled={spinning || landed}
        >
          {landed ? 'Reward locked in' : spinning ? 'Spinning…' : 'SPIN THE WHEEL'}
        </button>
        <p className="wheel-hint">
          {landed
            ? 'Your reward was decided securely on our server before the wheel moved.'
            : 'The wheel always lands on the reward allocated to your verified order.'}
        </p>
      </div>
    </div>
  );
}
