import { useGame, PETS } from '../../context/GameContext';
import PetCard from '../PetCard';
import './ActivityScreen.css';

const activityBackgrounds = {
  feed: 'linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)',
  bathe: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
  play: 'linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)',
  walk: 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)',
  dinner: 'linear-gradient(135deg, #fff8e1 0%, #ffecb3 100%)',
  story: 'linear-gradient(135deg, #ede7f6 0%, #d1c4e9 100%)',
  bed: 'linear-gradient(135deg, #e8eaf6 0%, #c5cae9 100%)',
};

export default function ActivityScreen() {
  const {
    currentActivity,
    currentActivityIndex,
    activityProgress,
    isActivityComplete,
    nextActivity,
    totalActivities,
  } = useGame();

  return (
    <div
      className="activity-screen"
      style={{ background: activityBackgrounds[currentActivity.id] }}
    >
      <header className="activity-header">
        <div className="progress-indicator">
          {currentActivityIndex + 1} / {totalActivities}
        </div>
        <h1 className="activity-title">
          <span className="activity-icon">{currentActivity.icon}</span>
          {currentActivity.name}
        </h1>
        <p className="activity-description">{currentActivity.description}</p>
      </header>

      <div className="progress-bar-container">
        <div
          className="progress-bar-fill"
          style={{ width: `${activityProgress}%` }}
        />
      </div>

      <div className="pets-container">
        {PETS.map(pet => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>

      {isActivityComplete && (
        <div className="complete-overlay">
          <div className="complete-message">
            <span className="complete-icon">🎉</span>
            <h2>Great job!</h2>
            <p>All your pets enjoyed {currentActivity.name.toLowerCase()}!</p>
            <button className="next-button" onClick={nextActivity}>
              {currentActivityIndex < totalActivities - 1 ? (
                <>Continue to next activity →</>
              ) : (
                <>Finish the day 🌙</>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
