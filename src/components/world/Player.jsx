import { useState, useEffect, useCallback } from 'react';
import './Player.css';

export default function Player({ x, y, onMove, canMove }) {
  const [direction, setDirection] = useState('down');
  const [isMoving, setIsMoving] = useState(false);
  const [frame, setFrame] = useState(0);

  // Animation frame cycling
  useEffect(() => {
    if (!isMoving) return;

    const interval = setInterval(() => {
      setFrame(f => (f + 1) % 4);
    }, 150);

    return () => clearInterval(interval);
  }, [isMoving]);

  // Keyboard controls
  useEffect(() => {
    const keys = new Set();
    const SPEED = 5;

    const handleKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(e.key)) {
        e.preventDefault();
        keys.add(e.key.toLowerCase());
      }
    };

    const handleKeyUp = (e) => {
      keys.delete(e.key.toLowerCase());
      if (keys.size === 0) {
        setIsMoving(false);
      }
    };

    const gameLoop = setInterval(() => {
      let dx = 0;
      let dy = 0;

      if (keys.has('arrowup') || keys.has('w')) {
        dy = -SPEED;
        setDirection('up');
      }
      if (keys.has('arrowdown') || keys.has('s')) {
        dy = SPEED;
        setDirection('down');
      }
      if (keys.has('arrowleft') || keys.has('a')) {
        dx = -SPEED;
        setDirection('left');
      }
      if (keys.has('arrowright') || keys.has('d')) {
        dx = SPEED;
        setDirection('right');
      }

      if (dx !== 0 || dy !== 0) {
        setIsMoving(true);
        if (canMove) {
          onMove(dx, dy);
        }
      }
    }, 1000 / 60); // 60 FPS

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      clearInterval(gameLoop);
    };
  }, [onMove, canMove]);

  return (
    <div
      className={`player direction-${direction} ${isMoving ? 'walking' : ''}`}
      style={{
        left: x,
        top: y,
      }}
    >
      {/* Simple character - a cute person */}
      <svg viewBox="0 0 32 48" className="player-sprite">
        {/* Body */}
        <ellipse cx="16" cy="38" rx="10" ry="8" fill="#FF7EB3" />

        {/* Head */}
        <circle cx="16" cy="16" r="12" fill="#FFDAB9" />

        {/* Hair */}
        <ellipse cx="16" cy="10" rx="11" ry="8" fill="#8B4513" />
        <ellipse cx="10" cy="14" rx="3" ry="4" fill="#8B4513" />
        <ellipse cx="22" cy="14" rx="3" ry="4" fill="#8B4513" />

        {/* Eyes */}
        {direction === 'up' ? null : (
          <>
            <ellipse cx="12" cy="16" rx="2" ry="2.5" fill="#2C1810" />
            <ellipse cx="20" cy="16" rx="2" ry="2.5" fill="#2C1810" />
            <circle cx="13" cy="15" r="0.8" fill="white" />
            <circle cx="21" cy="15" r="0.8" fill="white" />
          </>
        )}

        {/* Cheeks */}
        {direction !== 'up' && (
          <>
            <ellipse cx="8" cy="19" rx="2" ry="1.5" fill="#FFB6C1" opacity="0.6" />
            <ellipse cx="24" cy="19" rx="2" ry="1.5" fill="#FFB6C1" opacity="0.6" />
          </>
        )}

        {/* Smile */}
        {direction !== 'up' && (
          <path d="M 13 21 Q 16 24 19 21" stroke="#2C1810" strokeWidth="1.5" fill="none" />
        )}

        {/* Legs animation */}
        <g className="legs">
          <ellipse cx="12" cy="46" rx="4" ry="3" fill="#2C1810" />
          <ellipse cx="20" cy="46" rx="4" ry="3" fill="#2C1810" />
        </g>
      </svg>

      {/* Walking indicator */}
      {isMoving && (
        <div className="walk-dust">
          <span style={{ animationDelay: '0s' }}>.</span>
          <span style={{ animationDelay: '0.1s' }}>.</span>
          <span style={{ animationDelay: '0.2s' }}>.</span>
        </div>
      )}
    </div>
  );
}
