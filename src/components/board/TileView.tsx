import type { Tile } from '../../types';
import { DaisyPetalSVG, SunflowerSVG } from '../FlowerIcons';
import { getTileStyle, tileFontSize } from '../../lib/tileStyles';

/** Lado de una casilla: (ancho útil − 3 separaciones) / 4. --gap lo define BoardView. */
const CELL = 'calc((100% - 3 * var(--gap)) / 4)';

/** Desplazamiento de n casillas. En translate(), el 100% es el tamaño de la propia ficha. */
const offset = (n: number) => `calc(${n} * (100% + var(--gap)))`;

export default function TileView({ tile }: { tile: Tile }) {
  return (
    <div
      className="absolute left-0 top-0 transition-transform duration-[var(--tile-move-duration,150ms)] ease-out will-change-transform"
      style={{
        width: CELL,
        height: CELL,
        transform: `translate(${offset(tile.col)}, ${offset(tile.row)})`,
        zIndex: tile.merged ? 20 : 10,
      }}
    >
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden transition-[box-shadow,transform] duration-150 [animation-delay:var(--tile-pop-delay,0ms)] [animation-fill-mode:both] ${
          tile.isNew ? 'animate-pop-in [animation-duration:var(--tile-pop-duration,180ms)]' : ''
        } ${tile.merged ? 'animate-pulse-fast [animation-duration:var(--tile-pop-duration,250ms)]' : ''}`}
        style={{ borderRadius: '16%', ...getTileStyle(tile.value, tile.merged) }}
      >
        {tile.value >= 128 &&
          (tile.value >= 512 ? (
            <SunflowerSVG className="absolute h-[78%] w-[78%] opacity-25" />
          ) : (
            <DaisyPetalSVG className="absolute h-[78%] w-[78%] text-white opacity-25" />
          ))}
        <span
          className="relative font-display font-black leading-none tracking-tight"
          style={{ fontSize: tileFontSize(tile.value), textShadow: '0 1px 0 rgba(0,0,0,0.12)' }}
        >
          {tile.value}
        </span>
      </div>
    </div>
  );
}
