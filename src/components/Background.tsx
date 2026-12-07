'use client';

import LiquidEther from './reactbits/LiquidEther';
import { PetalSVG } from './FlowerIcons';

const BACKGROUND_PETALS = [
  { x: 7, y: 16, size: 25, angle: -32 },
  { x: 20, y: 40, size: 17, angle: 24 },
  { x: 12, y: 73, size: 34, angle: 55 },
  { x: 32, y: 88, size: 19, angle: -35 },
  { x: 39, y: 8, size: 22, angle: 18 },
  { x: 57, y: 91, size: 31, angle: 35 },
  { x: 69, y: 20, size: 28, angle: -50 },
  { x: 76, y: 64, size: 18, angle: 32 },
  { x: 89, y: 79, size: 36, angle: -20 },
  { x: 91, y: 32, size: 23, angle: 47 },
];

/**
 * Fondo fijo para toda la app: LiquidEther (React Bits) sobre un degradado de respaldo,
 * más una viñeta para que los textos siempre se lean sin necesidad de cajas.
 */
export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-night" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(70% 55% at 50% 0%, rgba(245,158,11,0.20), transparent 70%), radial-gradient(60% 50% at 100% 100%, rgba(244,63,94,0.13), transparent 70%)',
        }}
      />
      <LiquidEther
        colors={['#b45309', '#e11d48', '#fbbf24']}
        intensity={0.65}
        resolution={0.35}
        maxDevicePixelRatio={1}
        clickBurst={false}
        className="motion-reduce:hidden"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 50% 45%, transparent 35%, rgba(10,12,19,0.75) 100%), linear-gradient(to bottom, transparent 55%, rgba(10,12,19,0.7))',
        }}
      />
      {BACKGROUND_PETALS.map(({ x, y, size, angle }) => (
        <span
          key={x}
          className="absolute text-amber-100/[0.09]"
          style={{ left: `${x}%`, top: `${y}%`, width: size, transform: `rotate(${angle}deg)` }}
        >
          <PetalSVG className="w-full" />
        </span>
      ))}
    </div>
  );
}
