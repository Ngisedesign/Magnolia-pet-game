import { PETS } from '../../context/GameContext';
import { Axolotl, BananaSlug, Bee } from '../animals';
import './GameHUD.css';

const petComponents = {
  Axolotl,
  BananaSlug,
  Bee,
};

export default function GameHUD({ coins, petHappiness }) {
  return (
    <div className="game-hud">
      {/* Coins */}
      <div className="hud-coins">
        <span className="coin-icon">🪙</span>
        <span className="coin-amount">{coins}</span>
      </div>

      {/* Pet status */}
      <div className="hud-pets">
        {PETS.map(pet => {
          const PetComponent = petComponents[pet.type];
          const happiness = petHappiness[pet.id];
          const mood = happiness >= 70 ? 'happy' : happiness >= 40 ? 'neutral' : 'sad';

          return (
            <div key={pet.id} className={`hud-pet ${mood}`}>
              <div className="hud-pet-avatar">
                <PetComponent mood={mood} />
              </div>
              <div className="hud-pet-bar">
                <div
                  className="hud-pet-fill"
                  style={{ width: `${happiness}%` }}
                />
              </div>
              <span className="hud-pet-mood">
                {mood === 'happy' ? '😊' : mood === 'neutral' ? '😐' : '😢'}
              </span>
            </div>
          );
        })}
      </div>

      {/* Menu button placeholder */}
      <button className="hud-menu-btn">☰</button>
    </div>
  );
}
