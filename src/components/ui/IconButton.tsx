import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  children: ReactNode;
}

/** Botón de icono sin fondo ni borde: solo el icono flotando sobre el fondo. */
export default function IconButton({ label, children, className = '', ...rest }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`grid h-11 w-11 place-items-center rounded-full text-amber-100/70 transition-colors hover:text-amber-300 disabled:opacity-30 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
