import { useGame, PETS } from '../context/GameContext';
import { Axolotl, BananaSlug, Bee } from './animals';
import './TownHub.css';

const petComponents = {
  Axolotl,
  BananaSlug,
  Bee,
};

export default function TownHub() {
  const {
    goToLocation,
    coins,
    petHappiness,
    currentActivityIndex,
    totalActivities,
  } = useGame();

  const locations = [
    { id: 'home', name: 'Home', icon: '🏠', x: 50, y: 70, color: '#FFB6C1' },
    { id: 'store_sea', name: "Ocean's Treasures", icon: '🐚', x: 20, y: 35, color: '#87CEEB' },
    { id: 'store_nature', name: 'Forest Friends', icon: '🌿', x: 80, y: 35, color: '#90EE90' },
    { id: 'store_bee', name: 'Honey Hive', icon: '🍯', x: 50, y: 20, color: '#FFD700' },
  ];

  return (
    <div className="town-hub">
      {/* Header with coins and progress */}
      <header className="town-header">
        <div className="coin-display">
          <span className="coin-icon">🪙</span>
          <span className="coin-amount">{coins}</span>
        </div>
        <h1 className="town-title">🏘️ Magnolia Town</h1>
        <div className="day-progress">
          Activity {currentActivityIndex + 1}/{totalActivities}
        </div>
      </header>

      {/* Pet happiness bar */}
      <div className="pets-status-bar">
        {PETS.map(pet => {
          const PetComponent = petComponents[pet.type];
          const happiness = petHappiness[pet.id];
          const mood = happiness >= 70 ? 'happy' : happiness >= 40 ? 'neutral' : 'sad';

          return (
            <div key={pet.id} className="pet-status">
              <div className="pet-mini-avatar">
                <PetComponent mood={mood} />
              </div>
              <div className="pet-status-info">
                <span className="pet-status-name">{pet.name}</span>
                <div className="happiness-bar">
                  <div
                    className={`happiness-fill ${mood}`}
                    style={{ width: `${happiness}%` }}
                  />
                </div>
              </div>
              <span className="mood-emoji">
                {mood === 'happy' ? '😊' : mood === 'neutral' ? '😐' : '😢'}
              </span>
            </div>
          );
        })}
      </div>

      {/* Town Map */}
      <div className="town-map">
        {/* Background illustration */}
        <svg viewBox="0 0 100 100" className="town-bg-svg">
          {/* Sky */}
          <rect width="100" height="100" fill="#87CEEB" />

          {/* Sun */}
          <circle cx="85" cy="15" r="8" fill="#FFD93D" />

          {/* Clouds */}
          <ellipse cx="20" cy="12" rx="8" ry="4" fill="white" opacity="0.9" />
          <ellipse cx="26" cy="10" rx="6" ry="3" fill="white" opacity="0.9" />
          <ellipse cx="60" cy="8" rx="7" ry="3.5" fill="white" opacity="0.9" />

          {/* Grass */}
          <rect x="0" y="50" width="100" height="50" fill="#90EE90" />

          {/* Paths */}
          <path d="M50 100 L50 70 L20 35" stroke="#DEB887" strokeWidth="4" fill="none" />
          <path d="M50 70 L80 35" stroke="#DEB887" strokeWidth="4" fill="none" />
          <path d="M50 70 L50 20" stroke="#DEB887" strokeWidth="4" fill="none" />

          {/* Trees */}
          <g transform="translate(10, 60)">
            <rect x="-2" y="5" width="4" height="8" fill="#8B4513" />
            <ellipse cx="0" cy="0" rx="8" ry="10" fill="#228B22" />
          </g>
          <g transform="translate(90, 55)">
            <rect x="-2" y="5" width="4" height="8" fill="#8B4513" />
            <ellipse cx="0" cy="0" rx="7" ry="9" fill="#228B22" />
          </g>
          <g transform="translate(35, 45)">
            <rect x="-1.5" y="4" width="3" height="6" fill="#8B4513" />
            <ellipse cx="0" cy="0" rx="5" ry="7" fill="#2E8B57" />
          </g>

          {/* Flowers */}
          <text x="15" y="85" fontSize="4">🌸</text>
          <text x="75" y="80" fontSize="3">🌼</text>
          <text x="45" y="90" fontSize="3">🌷</text>
          <text x="85" y="88" fontSize="4">🌻</text>
        </svg>

        {/* Location buttons */}
        {locations.map(loc => (
          <button
            key={loc.id}
            className="location-button"
            style={{
              left: `${loc.x}%`,
              top: `${loc.y}%`,
              '--location-color': loc.color,
            }}
            onClick={() => goToLocation(loc.id)}
          >
            <span className="location-icon">{loc.icon}</span>
            <span className="location-name">{loc.name}</span>
          </button>
        ))}
      </div>

      {/* Quick action hint */}
      <div className="town-hint">
        Tap a location to visit! Shop for items your pets will love.
      </div>
    </div>
  );
}
