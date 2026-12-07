import { RotateCcw } from 'lucide-react';
import { SunflowerSVG } from '../FlowerIcons';
import StarBorder from '../reactbits/StarBorder';
import TextButton from '../ui/TextButton';

interface GameOverlayProps {
  gameOver: boolean;
  gameWon: boolean;
  score: number;
  onContinue: () => void;
  onRestart: () => void;
}

/** Cortina sobre el tablero: texto que se funde con el fondo, sin tarjeta. */
export default function GameOverlay({ gameOver, gameWon, score, onContinue, onRestart }: GameOverlayProps) {
  const showContinue = gameWon && !gameOver;

  return (
    <div className="absolute inset-0 z-40 flex animate-pop-in flex-col items-center justify-center gap-[2.2cqw] rounded-[5cqw] bg-night/70 text-center backdrop-blur-md">
      <SunflowerSVG className="h-[18cqw] w-[18cqw] animate-spin-slow" />
      <h2 className="font-display text-[8.5cqw] font-black leading-none text-amber-300">
        {showContinue ? '¡Has ganado!' : 'Juego terminado'}
      </h2>
      <p className="text-[4.2cqw] text-slate-300">
        Puntaje final <span className="font-bold text-amber-300">{score}</span>
      </p>

      <div className="mt-[1cqw] flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        {showContinue && <TextButton onClick={onContinue}>Seguir jugando</TextButton>}
        <StarBorder
          onClick={onRestart}
          radius={999}
          duration={3}
          color="#fbbf24"
          backgroundColor="linear-gradient(135deg,#f59e0b,#ea580c)"
          textColor="#1c1003"
          className="px-6 py-3 text-base font-bold"
        >
          <RotateCcw className="h-4 w-4" />
          Jugar de nuevo
        </StarBorder>
      </div>
    </div>
  );
}
