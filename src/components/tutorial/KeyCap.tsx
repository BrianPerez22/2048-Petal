import type { ReactNode } from 'react';

/** Tecla inline, ligera: solo un contorno fino para sugerir que es una tecla. */
export default function KeyCap({ children }: { children: ReactNode }) {
  return (
    <kbd className="mx-0.5 inline-grid h-[1.55em] min-w-[1.55em] place-items-center rounded-md border border-white/25 px-1.5 align-middle font-sans text-[0.78em] font-bold leading-none text-amber-100">
      {children}
    </kbd>
  );
}
