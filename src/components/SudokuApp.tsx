'use client';
import { useState, useEffect } from 'react';
import { loadPuzzles } from '@/lib/boardData';
import { useSudokuGame } from '@/hooks/useSudokuGame';
import HomeScreen from '@/components/home/HomeScreen';
import GameScreen from '@/components/game/GameScreen';
import type { BoardData, Difficulty } from '@/lib/types';

type Screen = 'home' | 'game';

export default function SudokuApp() {
  const [screen, setScreen] = useState<Screen>('home');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const game = useSudokuGame();

  useEffect(() => { loadPuzzles(); }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const handleStart = (difficulty: Difficulty, boardData: BoardData) => {
    game.startNewGame(difficulty, boardData);
    setScreen('game');
  };

  const content = screen === 'game' ? (
    <GameScreen
      game={game}
      isDarkMode={isDarkMode}
      onToggleDark={() => setIsDarkMode(d => !d)}
      onBack={() => setScreen('home')}
    />
  ) : (
    <HomeScreen
      onStart={handleStart}
      isDarkMode={isDarkMode}
      onToggleDark={() => setIsDarkMode(d => !d)}
    />
  );

  return (
    <div className="app-outer">
      <div className="phone-frame">
        <span className="phone-btn phone-btn-action" aria-hidden="true" />
        <span className="phone-btn phone-btn-vol-up" aria-hidden="true" />
        <span className="phone-btn phone-btn-vol-down" aria-hidden="true" />
        <span className="phone-btn phone-btn-power" aria-hidden="true" />
        <div className="phone-screen">
          {content}
          <span className="phone-island" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
