import './InteractionPrompt.css';

export default function InteractionPrompt({ zone }) {
  const getIcon = () => {
    switch (zone.type) {
      case 'door': return '🚪';
      case 'job': return '💰';
      case 'activity': return '✨';
      default: return '❓';
    }
  };

  const getAction = () => {
    switch (zone.type) {
      case 'door': return 'Enter';
      case 'job': return 'Work';
      case 'activity': return 'Start';
      default: return 'Interact';
    }
  };

  return (
    <div className="interaction-prompt">
      <div className="prompt-content">
        <span className="prompt-icon">{getIcon()}</span>
        <div className="prompt-text">
          <span className="prompt-label">{zone.label}</span>
          <span className="prompt-action">
            Press <kbd>Space</kbd> to {getAction()}
            {zone.reward && <span className="reward-hint"> (+{zone.reward} 🪙)</span>}
          </span>
        </div>
      </div>
    </div>
  );
}
