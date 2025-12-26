import './ActivityZone.css';

const JOB_CONTENT = {
  flowers: {
    title: 'Pick Flowers',
    emoji: '🌸',
    instruction: 'Mash SPACE to pick flowers!',
    color: '#FF69B4',
  },
  fishing: {
    title: 'Go Fishing',
    emoji: '🎣',
    instruction: 'Mash SPACE to reel in fish!',
    color: '#4682B4',
  },
  delivery: {
    title: 'Make Deliveries',
    emoji: '📦',
    instruction: 'Mash SPACE to deliver packages!',
    color: '#DEB887',
  },
};

export default function ActivityZone({ job, progress, onCancel }) {
  const content = JOB_CONTENT[job.job] || JOB_CONTENT.flowers;

  return (
    <div className="activity-zone-overlay">
      <div className="activity-zone-modal" style={{ '--job-color': content.color }}>
        <h2>
          <span className="job-emoji">{content.emoji}</span>
          {content.title}
        </h2>

        <div className="job-scene">
          {/* Animated job visual */}
          <div className="job-animation" style={{ animationDuration: progress > 0 ? '0.2s' : '1s' }}>
            {job.job === 'flowers' && (
              <>
                <span className="job-item" style={{ left: '20%' }}>🌸</span>
                <span className="job-item" style={{ left: '40%' }}>🌺</span>
                <span className="job-item" style={{ left: '60%' }}>🌷</span>
                <span className="job-item" style={{ left: '80%' }}>🌻</span>
              </>
            )}
            {job.job === 'fishing' && (
              <>
                <span className="job-item fish" style={{ left: '30%' }}>🐟</span>
                <span className="job-item fish" style={{ left: '50%' }}>🐠</span>
                <span className="job-item fish" style={{ left: '70%' }}>🐡</span>
              </>
            )}
            {job.job === 'delivery' && (
              <>
                <span className="job-item" style={{ left: '25%' }}>📦</span>
                <span className="job-item" style={{ left: '50%' }}>📦</span>
                <span className="job-item" style={{ left: '75%' }}>📦</span>
              </>
            )}
          </div>
        </div>

        <p className="job-instruction">{content.instruction}</p>

        <div className="progress-container">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="progress-text">{progress}%</span>
        </div>

        <div className="job-reward">
          Reward: <span className="reward-amount">🪙 {job.reward}</span>
        </div>

        <button className="cancel-btn" onClick={onCancel}>
          ESC to Cancel
        </button>
      </div>
    </div>
  );
}
