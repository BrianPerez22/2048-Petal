'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { createInitialState, gameReducer, type GameState } from './reducer';
import { playMilestoneSound, playTileSound, resetMergeRhythm } from '../lib/audio';
import { saveBestScore, saveRecords } from '../lib/storage';
import type { Direction } from '../types';

interface GameApi {
  state: GameState;
  move: (direction: Direction) => void;
  undo: () => void;
  newGame: () => void;
  setMaxUndos: (value: number) => void;
  toggleSound: () => void;
  dismissWin: () => void;
}

const GameContext = createContext<GameApi | null>(null);

/**
 * La partida vive en el layout: al ir al tutorial y volver, el tablero sigue como lo dejaste.
 */
export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, undefined, createInitialState);

  // Récord, historial y primer tablero se cargan una sola vez en el cliente.
  useEffect(() => {
    dispatch({ type: 'HYDRATE' });
  }, []);

  useEffect(() => {
    if (state.ready) saveBestScore(state.bestScore);
  }, [state.bestScore, state.ready]);

  useEffect(() => {
    if (state.ready) saveRecords(state.records);
  }, [state.records, state.ready]);

  // El reducer emite un evento de sonido numerado; se reproduce una vez por evento.
  useEffect(() => {
    if (!state.sound || !state.soundEnabled) return;
    if (state.sound.milestone) playMilestoneSound(state.sound.milestone);
    else playTileSound(state.sound.kind === 'merge');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.sound?.seq]);

  const move = useCallback((direction: Direction) => dispatch({ type: 'MOVE', direction }), []);
  const undo = useCallback(() => dispatch({ type: 'UNDO' }), []);
  const newGame = useCallback(() => {
    resetMergeRhythm();
    dispatch({ type: 'NEW_GAME' });
  }, []);
  const setMaxUndos = useCallback((value: number) => dispatch({ type: 'SET_MAX_UNDOS', value }), []);
  const toggleSound = useCallback(() => dispatch({ type: 'TOGGLE_SOUND' }), []);
  const dismissWin = useCallback(() => dispatch({ type: 'DISMISS_WIN' }), []);

  const api = useMemo(
    () => ({ state, move, undo, newGame, setMaxUndos, toggleSound, dismissWin }),
    [state, move, undo, newGame, setMaxUndos, toggleSound, dismissWin]
  );

  return <GameContext.Provider value={api}>{children}</GameContext.Provider>;
}

export function useGame(): GameApi {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame debe usarse dentro de <GameProvider>');
  return ctx;
}
