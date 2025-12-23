import { useGame, PETS } from '../context/GameContext';
import { Axolotl, BananaSlug, Bee } from './animals';
import './DayComplete.css';

const petComponents = {
  Axolotl,
  BananaSlug,
  Bee,
};

export default function DayComplete() {
  const { resetDay } = useGame();

  return (
    <div className="day-complete">
      <div className="stars-background">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            ✨
          </div>
        ))}
      </div>

      <div className="moon">🌙</div>

      <div className="sleeping-pets">
        {PETS.map((pet, index) => {
          const PetComponent = petComponents[pet.type];
          return (
            <div key={pet.id} className="sleeping-pet" style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="zzz">
                <span>z</span>
                <span>z</span>
                <span>z</span>
              </div>
              <div className="pet-in-bed">
                <PetComponent mood="happy" />
              </div>
              <div className="blanket" />
              <div className="pet-name-tag">{pet.name}</div>
            </div>
          );
        })}
      </div>

      <div className="day-complete-message">
        <h1>Sweet Dreams!</h1>
        <p>Your pets had a wonderful day thanks to you!</p>
        <button className="new-day-button" onClick={resetDay}>
          Start a New Day ☀️
        </button>
      </div>
    </div>
  );
}
