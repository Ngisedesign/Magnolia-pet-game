import { GameProvider, useGame } from './context/GameContext';
import GameWorld from './components/world/GameWorld';
import GameScene from './components/GameScene';
import DayComplete from './components/DayComplete';
import Store from './components/Store';
import Kitchen from './components/Kitchen';
import './App.css';

function GameContent() {
  const { dayComplete, currentLocation } = useGame();

  if (dayComplete) {
    return <DayComplete />;
  }

  // Route based on current location
  switch (currentLocation) {
    case 'world':
    case 'home':
      return <GameWorld />;
    case 'store_sea':
    case 'store_nature':
    case 'store_bee':
      return <Store storeId={currentLocation} />;
    case 'kitchen':
      return <Kitchen />;
    case 'activity':
      return <GameScene />;
    default:
      return <GameWorld />;
  }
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
