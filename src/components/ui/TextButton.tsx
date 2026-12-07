import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface TextButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode;
  tone?: 'gold' | 'soft';
}

/** Botón-texto: sin caja, solo palabra + icono. Se subraya con una línea fina al pasar encima. */
export default function TextButton({ icon, tone = 'soft', className = '', children, ...rest }: TextButtonProps) {
  return (
    <button
      type="button"
      className={`group relative inline-flex min-h-11 items-center gap-2 px-2 text-[0.95rem] font-semibold tracking-wide transition-colors disabled:pointer-events-none disabled:opacity-30 ${
        tone === 'gold' ? 'text-amber-300' : 'text-slate-200/80 hover:text-amber-200'
      } ${className}`}
      {...rest}
    >
      {icon}
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-amber-300/70 transition-transform duration-300 group-hover:scale-x-100" />
      </span>
    </button>
  );
}
