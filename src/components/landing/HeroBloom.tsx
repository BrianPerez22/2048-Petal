import { DaisyPetalSVG, SunflowerSVG } from '../FlowerIcons';

const ORBIT = [
  { cls: 'left-[4%] top-[8%] h-[16%] w-[16%]', delay: '0s', daisy: true },
  { cls: 'right-[2%] top-[22%] h-[12%] w-[12%]', delay: '0.6s', daisy: true },
  { cls: 'bottom-[10%] left-[10%] h-[11%] w-[11%]', delay: '1.1s', daisy: true },
  { cls: 'bottom-[4%] right-[14%] h-[15%] w-[15%]', delay: '0.3s', daisy: true },
];

/** Ilustración del héroe: girasol giratorio con resplandor y margaritas flotando alrededor. */
export default function HeroBloom({ className = '' }: { className?: string }) {
  return (
    <div className={`relative aspect-square ${className}`} aria-hidden="true">
      <div className="absolute inset-[8%] rounded-full bg-amber-400/25 blur-3xl" />
      <SunflowerSVG className="absolute inset-[14%] h-[72%] w-[72%] animate-spin-slow drop-shadow-[0_0_40px_rgba(251,191,36,0.55)]" />
      {ORBIT.map((o, i) => (
        <div key={i} className={`absolute animate-bob ${o.cls}`} style={{ animationDelay: o.delay }}>
          <DaisyPetalSVG className="h-full w-full text-amber-50 opacity-80" />
        </div>
      ))}
    </div>
  );
}
