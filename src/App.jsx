import { GameProvider, useGame } from './context/GameContext';
import GameScene from './components/GameScene';
import DayComplete from './components/DayComplete';
import './App.css';

function GameContent() {
  const { dayComplete } = useGame();

  if (dayComplete) {
    return <DayComplete />;
  }

  return <GameScene />;
}

function App() {
  return (
    <GameProvider>
      <div className="app">
        <GameContent />
      </div>
    </GameProvider>
  );
}

export default App;
