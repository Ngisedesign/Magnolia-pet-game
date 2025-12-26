import { useGame, PETS } from '../context/GameContext';
import { Axolotl, BananaSlug, Bee } from './animals';
import './DayComplete.css';

const petComponents = {
  Axolotl,
  BananaSlug,
  Bee,
};

export default function DayComplete() {
  const { resetDay, getDreamStatus, petHappiness, goToLocation } = useGame();

  const handleNewDay = () => {
    resetDay();
    goToLocation('world');
  };
  const dreamStatus = getDreamStatus();

  const allGoodDreams = Object.values(dreamStatus).every(s => s === 'good');
  const allBadDreams = Object.values(dreamStatus).every(s => s === 'bad');

  return (
    <div className={`day-complete ${allBadDreams ? 'nightmare' : ''}`}>
      {/* Background decorations */}
      <div className="dream-background">
        {allGoodDreams ? (
          // Good dream stars
          [...Array(25)].map((_, i) => (
            <div
              key={i}
              className="star good"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 60}%`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            >
              ✨
            </div>
          ))
        ) : allBadDreams ? (
          // Bad dream clouds
          [...Array(10)].map((_, i) => (
            <div
              key={i}
              className="cloud bad"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 40}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            >
              ☁️
            </div>
          ))
        ) : (
          // Mixed - some stars
          [...Array(15)].map((_, i) => (
            <div
              key={i}
              className="star mixed"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 60}%`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            >
              {Math.random() > 0.5 ? '✨' : '💫'}
            </div>
          ))
        )}
      </div>

      {/* Moon */}
      <div className={`moon ${allBadDreams ? 'sad' : 'happy'}`}>
        {allBadDreams ? '🌑' : '🌙'}
      </div>

      {/* Title */}
      <h1 className="dream-title">
        {allGoodDreams
          ? '🌟 Sweet Dreams! 🌟'
          : allBadDreams
          ? '😰 Restless Night... 😰'
          : '💭 Time for Bed 💭'}
      </h1>

      {/* Pets in bed */}
      <div className="sleeping-pets">
        {PETS.map((pet, index) => {
          const PetComponent = petComponents[pet.type];
          const dream = dreamStatus[pet.id];
          const happiness = petHappiness[pet.id];

          return (
            <div
              key={pet.id}
              className={`sleeping-pet ${dream}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Dream bubble */}
              <div className={`dream-bubble ${dream}`}>
                {dream === 'good' ? (
                  <span className="dream-content">
                    {pet.id === 'axolotl' ? '🐚🌊' : pet.id === 'slug' ? '🍄🌿' : '🌻🍯'}
                  </span>
                ) : (
                  <span className="dream-content">😰💭</span>
                )}
              </div>

              {/* Zzz or distress */}
              <div className={`sleep-indicator ${dream}`}>
                {dream === 'good' ? (
                  <>
                    <span>z</span>
                    <span>z</span>
                    <span>z</span>
                  </>
                ) : (
                  <>
                    <span>!</span>
                    <span>?</span>
                    <span>!</span>
                  </>
                )}
              </div>

              {/* Pet */}
              <div className="pet-in-bed">
                <PetComponent mood={dream === 'good' ? 'happy' : 'neutral'} />
              </div>

              {/* Blanket */}
              <div className={`blanket ${dream}`} />

              {/* Name and status */}
              <div className="pet-bed-info">
                <span className="pet-name-tag">{pet.name}</span>
                <span className="happiness-indicator">
                  {dream === 'good' ? '😴💕' : '😣💭'}
                </span>
                <span className="happiness-value">{happiness}%</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Message */}
      <div className="day-complete-message">
        {allGoodDreams ? (
          <p>All your pets are happy and having wonderful dreams!</p>
        ) : allBadDreams ? (
          <p>
            Your pets are feeling neglected and having bad dreams...
            <br />
            Try giving them items they love tomorrow!
          </p>
        ) : (
          <p>
            Some pets could use more attention tomorrow.
            <br />
            Visit the shops to find items they'll love!
          </p>
        )}

        <button className="new-day-button" onClick={handleNewDay}>
          Start a New Day ☀️
        </button>
      </div>
    </div>
  );
}
