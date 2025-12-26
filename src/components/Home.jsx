import { useGame, ACTIVITIES, PETS } from '../context/GameContext';
import { Axolotl, BananaSlug, Bee } from './animals';
import './Home.css';

const petComponents = {
  Axolotl,
  BananaSlug,
  Bee,
};

export default function Home() {
  const {
    goToLocation,
    coins,
    petHappiness,
    currentActivityIndex,
    totalActivities,
    currentActivity,
    completedActivities,
  } = useGame();

  return (
    <div className="home">
      {/* Header */}
      <header className="home-header">
        <div className="coin-display">
          <span>🪙</span> {coins}
        </div>
        <h1>🏠 Home</h1>
        <button className="town-button" onClick={() => goToLocation('town')}>
          🏘️ Town
        </button>
      </header>

      {/* Pets display */}
      <div className="home-pets">
        {PETS.map(pet => {
          const PetComponent = petComponents[pet.type];
          const happiness = petHappiness[pet.id];
          const mood = happiness >= 70 ? 'happy' : happiness >= 40 ? 'neutral' : 'sad';

          return (
            <div key={pet.id} className="home-pet">
              <div className="home-pet-avatar">
                <PetComponent mood={mood} animate={mood === 'happy'} />
              </div>
              <div className="home-pet-info">
                <span className="home-pet-name">{pet.name}</span>
                <div className="happiness-bar-container">
                  <div
                    className={`happiness-bar-fill ${mood}`}
                    style={{ width: `${happiness}%` }}
                  />
                </div>
                <span className="mood-label">
                  {mood === 'happy' ? '😊 Happy!' : mood === 'neutral' ? '😐 Okay' : '😢 Sad'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Daily schedule */}
      <div className="daily-schedule">
        <h2>Today's Schedule</h2>
        <div className="schedule-list">
          {ACTIVITIES.map((activity, index) => {
            const isCompleted = completedActivities.includes(activity.id);
            const isCurrent = index === currentActivityIndex;
            const isLocked = index > currentActivityIndex;

            return (
              <div
                key={activity.id}
                className={`schedule-item ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''} ${isLocked ? 'locked' : ''}`}
              >
                <span className="schedule-icon">
                  {isCompleted ? '✅' : activity.icon}
                </span>
                <span className="schedule-name">{activity.name}</span>
                {isCurrent && (
                  <button
                    className="start-button"
                    onClick={() => goToLocation('activity')}
                  >
                    Start →
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Progress */}
      <div className="home-progress">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(completedActivities.length / totalActivities) * 100}%` }}
          />
        </div>
        <span className="progress-text">
          {completedActivities.length} of {totalActivities} activities done
        </span>
      </div>
    </div>
  );
}
