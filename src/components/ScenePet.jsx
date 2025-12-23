import { useState, useEffect } from 'react';
import { Axolotl, BananaSlug, Bee } from './animals';
import './ScenePet.css';

const petComponents = {
  Axolotl,
  BananaSlug,
  Bee,
};

export default function ScenePet({
  pet,
  position,
  selectedTool,
  onInteract,
  isComplete,
  currentToolsUsed,
}) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showEffect, setShowEffect] = useState(null);
  const [mood, setMood] = useState('neutral');

  const PetComponent = petComponents[pet.type];
  const canInteract = selectedTool && !currentToolsUsed.has(selectedTool.id);

  useEffect(() => {
    if (isComplete) {
      setMood('happy');
    }
  }, [isComplete]);

  const handleClick = () => {
    if (!canInteract) return;

    setIsAnimating(true);
    setShowEffect(selectedTool);
    setMood('eating');

    // Show the effect animation
    setTimeout(() => {
      setMood('happy');
    }, 500);

    setTimeout(() => {
      setIsAnimating(false);
      setShowEffect(null);
      onInteract(pet.id, selectedTool);
    }, 1200);
  };

  const getEffectAnimation = () => {
    if (!showEffect) return null;

    const effectMap = {
      // Feeding effects
      kibble: ['🥣', '✨', '😋'],
      fruit: ['🍎', '💕', '😊'],
      water: ['💧', '💦', '😌'],
      // Bathing effects
      sponge: ['🧽', '✨', '🫧'],
      soap: ['🧴', '🫧', '🫧'],
      towel: ['🛁', '💨', '😊'],
      // Play effects
      ball: ['🎾', '⭐', '🎉'],
      toy: ['🧸', '💕', '😊'],
      bubbles: ['🫧', '🫧', '✨'],
      // Walk effects
      leash: ['🦮', '💨', '🐾'],
      treat: ['🦴', '💕', '😋'],
      flower: ['🌸', '🦋', '💕'],
      // Dinner effects
      dinner: ['🍽️', '✨', '😋'],
      veggies: ['🥕', '💪', '😊'],
      dessert: ['🍰', '💕', '🤤'],
      // Story effects
      book: ['📖', '✨', '💭'],
      blanket: ['🛋️', '💕', '😌'],
      milk: ['🥛', '😊', '💤'],
      // Bed effects
      pillow: ['🛏️', '💕', '😴'],
      nightlight: ['🌙', '✨', '⭐'],
      lullaby: ['🎵', '💤', '😴'],
    };

    return effectMap[showEffect.id] || ['✨', '💕', '⭐'];
  };

  const effects = getEffectAnimation();

  return (
    <div
      className={`scene-pet ${canInteract ? 'can-interact' : ''} ${isAnimating ? 'animating' : ''} ${isComplete ? 'complete' : ''}`}
      style={{
        left: position.x,
        top: position.y,
        transform: `scale(${position.scale || 1})`,
      }}
      onClick={handleClick}
    >
      <div className="pet-container">
        <PetComponent mood={mood} animate={isAnimating} />

        {/* Interaction hint */}
        {canInteract && !isAnimating && (
          <div className="interact-hint">
            <span className="hint-emoji">{selectedTool.emoji}</span>
          </div>
        )}

        {/* Effect animation */}
        {showEffect && effects && (
          <div className="effect-container">
            {effects.map((emoji, i) => (
              <span
                key={i}
                className="effect-emoji"
                style={{
                  animationDelay: `${i * 0.15}s`,
                  left: `${30 + i * 25}%`,
                }}
              >
                {emoji}
              </span>
            ))}
          </div>
        )}

        {/* Completion indicator */}
        {isComplete && (
          <div className="complete-badge">
            <span>💕</span>
          </div>
        )}
      </div>

      <div className="pet-name-label">{pet.name}</div>
    </div>
  );
}
