import { useCallback, useEffect, useRef, useState } from 'react';
import { currency } from '../lib/format.js';

const REVEAL_THRESHOLD = 0.45;

export default function ScratchCard({ amount, reference, onRevealed }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const doneRef = useRef(false);
  const [revealed, setRevealed] = useState(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setRevealed(true);
    if (canvasRef.current) canvasRef.current.classList.add('is-cleared');
    onRevealed?.();
  }, [onRevealed]);

  const paintGold = useCallback(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap || doneRef.current) return;
    const rect = wrap.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, rect.width, rect.height);

    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, '#fbe08a');
    gradient.addColorStop(0.28, '#e7bb4a');
    gradient.addColorStop(0.5, '#fff4c9');
    gradient.addColorStop(0.72, '#d9a93b');
    gradient.addColorStop(1, '#b8862b');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    for (let i = 0; i < 160; i += 1) {
      ctx.fillStyle = `rgba(255,255,255,${0.04 + Math.random() * 0.22})`;
      ctx.beginPath();
      ctx.arc(
        Math.random() * rect.width,
        Math.random() * rect.height,
        Math.random() * 2.2,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }

    const shine = ctx.createLinearGradient(0, rect.height, rect.width, 0);
    shine.addColorStop(0, 'rgba(255,255,255,0)');
    shine.addColorStop(0.42, 'rgba(255,255,255,0.55)');
    shine.addColorStop(0.55, 'rgba(255,255,255,0.05)');
    shine.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = shine;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(90,60,8,0.72)';
    ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('SCRATCH HERE', rect.width / 2, rect.height / 2 - 4);
    ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Touch or drag the card to reveal', rect.width / 2, rect.height / 2 + 18);
  }, []);

  useEffect(() => {
    paintGold();
    const handleResize = () => {
      if (!doneRef.current) paintGold();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [paintGold]);

  const scratchStroke = useCallback((x, y) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const scratchLine = useCallback(
    (from, to) => {
      const distance = Math.hypot(to.x - from.x, to.y - from.y);
      const steps = Math.max(1, Math.ceil(distance / 9));
      for (let i = 1; i <= steps; i += 1) {
        scratchStroke(
          from.x + ((to.x - from.x) * i) / steps,
          from.y + ((to.y - from.y) * i) / steps,
        );
      }
    },
    [scratchStroke],
  );

  const checkProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * 6) {
      total += 1;
      if (data[i] === 0) cleared += 1;
    }
    if (total > 0 && cleared / total >= REVEAL_THRESHOLD) finish();
  }, [finish]);

  const pointFromEvent = (event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const handlePointerDown = (event) => {
    if (doneRef.current) return;
    event.preventDefault();
    canvasRef.current?.setPointerCapture?.(event.pointerId);
    drawingRef.current = true;
    const point = pointFromEvent(event);
    lastPointRef.current = point;
    scratchStroke(point.x, point.y);
  };

  const handlePointerMove = (event) => {
    if (!drawingRef.current || doneRef.current) return;
    event.preventDefault();
    const point = pointFromEvent(event);
    if (lastPointRef.current) scratchLine(lastPointRef.current, point);
    lastPointRef.current = point;
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    checkProgress();
  };

  return (
    <div className="scratch">
      <div className="scratch-card" ref={wrapRef}>
        <div className="scratch-under">
          <span className="scratch-eyebrow">You have won</span>
          <strong className="scratch-amount">{currency(amount)}</strong>
          {reference ? <span className="scratch-ref">Ref · {reference}</span> : null}
        </div>
        <canvas
          ref={canvasRef}
          className="scratch-canvas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label="Scratch card. Scratch the gold surface to reveal your reward."
          role="img"
        />
      </div>
      <div className="scratch-foot">
        <span className="scratch-hint">
          {revealed ? 'Reward revealed — congratulations!' : 'Scratch at least half of the card'}
        </span>
        {!revealed ? (
          <button type="button" className="link-button" onClick={finish}>
            Can&apos;t scratch? Reveal now
          </button>
        ) : null}
      </div>
    </div>
  );
}
