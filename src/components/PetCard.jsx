import { useState } from 'react';
import { Axolotl, BananaSlug, Bee } from './animals';
import { useGame } from '../context/GameContext';
import './PetCard.css';

const petComponents = {
  Axolotl,
  BananaSlug,
  Bee,
};

export default function PetCard({ pet }) {
  const { petsInteracted, interactWithPet, currentActivity } = useGame();
  const [isAnimating, setIsAnimating] = useState(false);
  const [showHeart, setShowHeart] = useState(false);

  const PetComponent = petComponents[pet.type];
  const hasInteracted = petsInteracted.has(pet.id);

  const handleClick = () => {
    if (hasInteracted) return;

    setIsAnimating(true);
    setShowHeart(true);

    setTimeout(() => {
      interactWithPet(pet.id);
      setIsAnimating(false);
    }, 800);

    setTimeout(() => {
      setShowHeart(false);
    }, 1000);
  };

  const getMood = () => {
    if (isAnimating) {
      if (['feed', 'dinner'].includes(currentActivity.id)) return 'eating';
      return 'happy';
    }
    return hasInteracted ? 'happy' : 'neutral';
  };

  return (
    <div
      className={`pet-card ${hasInteracted ? 'completed' : ''} ${isAnimating ? 'animating' : ''}`}
      onClick={handleClick}
    >
      <div className="pet-avatar">
        <PetComponent mood={getMood()} animate={isAnimating} />
        {showHeart && (
          <div className="heart-animation">
            <span>💕</span>
          </div>
        )}
        {hasInteracted && (
          <div className="check-mark">✓</div>
        )}
      </div>
      <div className="pet-name">{pet.name}</div>
      <div className="pet-type">{pet.type === 'BananaSlug' ? 'Banana Slug' : pet.type}</div>
      {!hasInteracted && (
        <div className="tap-hint">Tap to {currentActivity.id}!</div>
      )}
    </div>
  );
}
