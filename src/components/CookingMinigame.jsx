import { useState, useEffect, useCallback } from 'react';
import './CookingMinigame.css';

export default function CookingMinigame({ recipe, onComplete, onCancel }) {
  const [phase, setPhase] = useState('ready'); // 'ready', 'cooking', 'done'
  const [indicatorPos, setIndicatorPos] = useState(0);
  const [direction, setDirection] = useState(1);
  const [attempts, setAttempts] = useState([]);
  const [currentAttempt, setCurrentAttempt] = useState(0);

  const TOTAL_ATTEMPTS = 3;
  const SPEED = 3; // pixels per frame
  const BAR_WIDTH = 300;

  // Perfect zone is in the middle (green)
  const PERFECT_START = 120;
  const PERFECT_END = 180;
  // Good zone is around perfect (yellow)
  const GOOD_START = 80;
  const GOOD_END = 220;

  // Animate the indicator
  useEffect(() => {
    if (phase !== 'cooking') return;

    const interval = setInterval(() => {
      setIndicatorPos(prev => {
        let next = prev + SPEED * direction;

        // Bounce at edges
        if (next >= BAR_WIDTH - 10) {
          setDirection(-1);
          next = BAR_WIDTH - 10;
        } else if (next <= 0) {
          setDirection(1);
          next = 0;
        }

        return next;
      });
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, [phase, direction]);

  // Handle spacebar press
  useEffect(() => {
    if (phase !== 'cooking') return;

    const handleKeyDown = (e) => {
      if (e.key === ' ') {
        e.preventDefault();

        // Determine hit quality
        let quality;
        if (indicatorPos >= PERFECT_START && indicatorPos <= PERFECT_END) {
          quality = 'perfect';
        } else if (indicatorPos >= GOOD_START && indicatorPos <= GOOD_END) {
          quality = 'good';
        } else {
          quality = 'burnt';
        }

        setAttempts(prev => [...prev, quality]);
        setCurrentAttempt(prev => prev + 1);

        // Check if done
        if (currentAttempt + 1 >= TOTAL_ATTEMPTS) {
          setPhase('done');
        } else {
          // Reset for next attempt
          setIndicatorPos(0);
          setDirection(1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, indicatorPos, currentAttempt]);

  // Calculate final quality when done
  useEffect(() => {
    if (phase === 'done') {
      const perfectCount = attempts.filter(a => a === 'perfect').length;
      const goodCount = attempts.filter(a => a === 'good').length;

      let finalQuality;
      if (perfectCount >= 2) {
        finalQuality = 'perfect';
      } else if (perfectCount + goodCount >= 2) {
        finalQuality = 'good';
      } else {
        finalQuality = 'burnt';
      }

      // Small delay before completing
      setTimeout(() => {
        onComplete(finalQuality);
      }, 1500);
    }
  }, [phase, attempts, onComplete]);

  const handleStart = () => {
    setPhase('cooking');
  };

  const getQualityEmoji = (quality) => {
    switch (quality) {
      case 'perfect': return '⭐';
      case 'good': return '✨';
      case 'burnt': return '💨';
      default: return '⬜';
    }
  };

  const getFinalMessage = () => {
    const perfectCount = attempts.filter(a => a === 'perfect').length;
    const goodCount = attempts.filter(a => a === 'good').length;

    if (perfectCount >= 2) {
      return { emoji: '⭐', text: 'Perfect Cook!', color: '#FFD700' };
    } else if (perfectCount + goodCount >= 2) {
      return { emoji: '✨', text: 'Good Job!', color: '#4CAF50' };
    } else {
      return { emoji: '💨', text: 'A bit burnt...', color: '#9E9E9E' };
    }
  };

  return (
    <div className="cooking-minigame-overlay">
      <div className="cooking-minigame">
        {/* Recipe info */}
        <div className="cooking-recipe-info">
          <span className="cooking-emoji">{recipe.emoji}</span>
          <span className="cooking-name">Cooking: {recipe.name}</span>
        </div>

        {phase === 'ready' && (
          <div className="cooking-ready">
            <p>Press SPACE when the marker is in the green zone!</p>
            <p className="cooking-hint">Hit it 3 times - more greens = better quality!</p>
            <button className="start-cooking-btn" onClick={handleStart}>
              Start Cooking!
            </button>
            <button className="cancel-cooking-btn" onClick={onCancel}>
              Cancel
            </button>
          </div>
        )}

        {phase === 'cooking' && (
          <div className="cooking-active">
            {/* Timing bar */}
            <div className="timing-bar-container">
              <div className="timing-bar">
                {/* Zones */}
                <div className="zone burnt-zone left" style={{ width: GOOD_START }} />
                <div className="zone good-zone left" style={{ left: GOOD_START, width: PERFECT_START - GOOD_START }} />
                <div className="zone perfect-zone" style={{ left: PERFECT_START, width: PERFECT_END - PERFECT_START }} />
                <div className="zone good-zone right" style={{ left: PERFECT_END, width: GOOD_END - PERFECT_END }} />
                <div className="zone burnt-zone right" style={{ left: GOOD_END, width: BAR_WIDTH - GOOD_END }} />

                {/* Moving indicator */}
                <div
                  className="timing-indicator"
                  style={{ left: indicatorPos }}
                />
              </div>
            </div>

            <p className="press-hint">Press SPACE!</p>

            {/* Attempt indicators */}
            <div className="attempts-display">
              {[...Array(TOTAL_ATTEMPTS)].map((_, i) => (
                <span key={i} className={`attempt-dot ${attempts[i] || 'pending'}`}>
                  {attempts[i] ? getQualityEmoji(attempts[i]) : '○'}
                </span>
              ))}
            </div>
          </div>
        )}

        {phase === 'done' && (
          <div className="cooking-done">
            <div
              className="result-display"
              style={{ color: getFinalMessage().color }}
            >
              <span className="result-emoji">{getFinalMessage().emoji}</span>
              <span className="result-text">{getFinalMessage().text}</span>
            </div>
            <div className="attempts-final">
              {attempts.map((a, i) => (
                <span key={i} className={`attempt-result ${a}`}>
                  {getQualityEmoji(a)}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
