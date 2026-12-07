'use client';

import Link from 'next/link';
import { BookOpen, Play } from 'lucide-react';
import FadeContent from '../reactbits/FadeContent';
import StarBorder from '../reactbits/StarBorder';
import { DaisyPetalSVG } from '../FlowerIcons';

/** Dos botones grandes: Jugar y Tutorial. */
export default function CtaSection() {
  return (
    <section className="relative flex min-h-[88dvh] flex-col items-center justify-center gap-[5dvh] px-[max(1.5rem,env(safe-area-inset-left))] pb-8 pt-10 text-center">
      <FadeContent blur duration={900}>
        <h2 className="font-display text-[clamp(2.2rem,min(9vw,8dvh),4.4rem)] font-black leading-[1.02] text-amber-50">
          ¿Listo para florecer?
        </h2>
        <p className="mt-2 text-base text-slate-400">Empieza ya o aprende los trucos paso a paso.</p>
      </FadeContent>

      <div className="flex w-full max-w-3xl flex-col gap-5 landscape:flex-row landscape:gap-8">
        <Link href="/jugar" className="block min-w-0 flex-1 rounded-full" aria-label="Jugar">
          <StarBorder
            as="div"
            radius={999}
            duration={3}
            stars={2}
            glow={0.9}
            color="#fde68a"
            backgroundColor="linear-gradient(135deg,#fbbf24,#f97316)"
            textColor="#1c1003"
            className="w-full !py-[clamp(1.1rem,3.4dvh,1.9rem)] text-[clamp(1.5rem,5vw,2.2rem)] font-extrabold"
          >
            <Play className="h-[1.1em] w-[1.1em] fill-current" />
            Jugar
          </StarBorder>
        </Link>

        <Link href="/tutorial" className="block min-w-0 flex-1 rounded-full" aria-label="Tutorial">
          <StarBorder
            as="div"
            radius={999}
            duration={4}
            color="#fb923c"
            backgroundColor="rgba(255,255,255,0.04)"
            textColor="#fef3c7"
            className="w-full !py-[clamp(1.1rem,3.4dvh,1.9rem)] text-[clamp(1.5rem,5vw,2.2rem)] font-extrabold backdrop-blur-md"
          >
            <BookOpen className="h-[1.1em] w-[1.1em]" />
            Tutorial
          </StarBorder>
        </Link>
      </div>

      <p className="flex items-center gap-2 pb-[max(0rem,env(safe-area-inset-bottom))] text-xs text-slate-500">
        <DaisyPetalSVG className="h-3.5 w-3.5 text-amber-400" />
        Flechas, WASD o desliza el dedo para mover las fichas
      </p>
    </section>
  );
}
