import type { ReactNode } from 'react';
import KeyCap from './KeyCap';

/** Muestra el texto "de escritorio" o "de móvil" según el tipo de puntero (CSS puro, sin parpadeos). */
const Pointer = ({ desktop, touch }: { desktop: ReactNode; touch: ReactNode }) => (
  <>
    <span className="[@media(pointer:coarse)]:hidden">{desktop}</span>
    <span className="hidden [@media(pointer:coarse)]:inline">{touch}</span>
  </>
);

const TOKENS: Record<string, ReactNode> = {
  keys: (
    <Pointer
      desktop={
        <>
          Usa <KeyCap>←</KeyCap>
          <KeyCap>↑</KeyCap>
          <KeyCap>↓</KeyCap>
          <KeyCap>→</KeyCap> o <KeyCap>W</KeyCap>
          <KeyCap>A</KeyCap>
          <KeyCap>S</KeyCap>
          <KeyCap>D</KeyCap>.
        </>
      }
      touch="Desliza el dedo sobre la pantalla."
    />
  ),
  undoKeys: (
    <Pointer
      desktop={
        <>
          Pulsa <KeyCap>U</KeyCap> o <KeyCap>Ctrl</KeyCap>+<KeyCap>Z</KeyCap>, o toca «Deshacer».
        </>
      }
      touch="Toca «Deshacer»."
    />
  ),
  soundKeys: (
    <Pointer
      desktop={
        <>
          Pulsa <KeyCap>M</KeyCap> o toca «FX» para activar o silenciar los efectos.
        </>
      }
      touch="Toca «FX» para activar o silenciar los efectos."
    />
  ),
};

/** Reemplaza {tokens} del texto por contenido React. */
export default function BodyText({ text }: { text: string }) {
  const parts = text.split(/(\{\w+\})/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\{(\w+)\}$/);
        if (m && TOKENS[m[1]]) return <span key={i}>{TOKENS[m[1]]}</span>;
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
