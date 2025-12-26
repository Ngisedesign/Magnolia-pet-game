import { useState, useEffect, useCallback } from 'react';
import SceneBackground from './scenes/SceneBackground';
import ScenePet from './ScenePet';
import InteractiveTools, { TOOLS_BY_ACTIVITY } from './InteractiveTools';
import { useGame, PETS } from '../context/GameContext';
import './GameScene.css';

// Pet positions for each scene - adjusted to look good in each environment
const PET_POSITIONS = {
  feed: [
    { x: '15%', y: '45%', scale: 1.1 },
    { x: '42%', y: '50%', scale: 1 },
    { x: '70%', y: '45%', scale: 1.1 },
  ],
  bathe: [
    { x: '20%', y: '42%', scale: 1 },
    { x: '45%', y: '38%', scale: 1.1 },
    { x: '68%', y: '42%', scale: 1 },
  ],
  play: [
    { x: '18%', y: '48%', scale: 1.1 },
    { x: '45%', y: '45%', scale: 1.2 },
    { x: '72%', y: '48%', scale: 1.1 },
  ],
  walk: [
    { x: '15%', y: '50%', scale: 1 },
    { x: '45%', y: '45%', scale: 1.1 },
    { x: '75%', y: '50%', scale: 1 },
  ],
  dinner: [
    { x: '22%', y: '38%', scale: 1 },
    { x: '48%', y: '35%', scale: 1.1 },
    { x: '72%', y: '38%', scale: 1 },
  ],
  story: [
    { x: '30%', y: '45%', scale: 1 },
    { x: '50%', y: '42%', scale: 1.1 },
    { x: '70%', y: '45%', scale: 1 },
  ],
  bed: [
    { x: '22%', y: '35%', scale: 0.9 },
    { x: '45%', y: '32%', scale: 1 },
    { x: '68%', y: '35%', scale: 0.9 },
  ],
};

export default function GameScene() {
  const {
    currentActivity,
    currentActivityIndex,
    nextActivity,
    totalActivities,
    goToLocation,
    coins,
  } = useGame();

  const [selectedTool, setSelectedTool] = useState(null);
  const [usedTools, setUsedTools] = useState(new Set());
  const [petToolsUsed, setPetToolsUsed] = useState({}); // { petId: Set of toolIds }
  const [completedPets, setCompletedPets] = useState(new Set());
  const [allComplete, setAllComplete] = useState(false);

  const tools = TOOLS_BY_ACTIVITY[currentActivity.id] || [];
  const positions = PET_POSITIONS[currentActivity.id] || PET_POSITIONS.feed;

  // Reset state when activity changes
  useEffect(() => {
    setSelectedTool(null);
    setUsedTools(new Set());
    setPetToolsUsed({});
    setCompletedPets(new Set());
    setAllComplete(false);
  }, [currentActivity.id]);

  // Check completion whenever petToolsUsed changes
  useEffect(() => {
    if (tools.length === 0) return;

    // Check if all tools have been used on all pets
    let allToolsComplete = true;

    for (const tool of tools) {
      let allPetsHaveTool = true;
      for (const pet of PETS) {
        if (!petToolsUsed[pet.id]?.has(tool.id)) {
          allPetsHaveTool = false;
          break;
        }
      }
      if (!allPetsHaveTool) {
        allToolsComplete = false;
        break;
      }
    }

    if (allToolsComplete) {
      setAllComplete(true);
    }

    // Update which tools are fully used (all pets have them)
    const newUsedTools = new Set();
    for (const tool of tools) {
      let allPetsHaveTool = true;
      for (const pet of PETS) {
        if (!petToolsUsed[pet.id]?.has(tool.id)) {
          allPetsHaveTool = false;
          break;
        }
      }
      if (allPetsHaveTool) {
        newUsedTools.add(tool.id);
      }
    }
    setUsedTools(newUsedTools);

    // Update which pets are complete (have all tools)
    const newCompletedPets = new Set();
    for (const pet of PETS) {
      const petTools = petToolsUsed[pet.id];
      if (petTools && tools.every(t => petTools.has(t.id))) {
        newCompletedPets.add(pet.id);
      }
    }
    setCompletedPets(newCompletedPets);

  }, [petToolsUsed, tools]);

  // Clear selected tool when it becomes fully used
  useEffect(() => {
    if (selectedTool && usedTools.has(selectedTool.id)) {
      setSelectedTool(null);
    }
  }, [usedTools, selectedTool]);

  const handleToolSelect = useCallback((tool) => {
    setSelectedTool(tool);
  }, []);

  const handlePetInteract = useCallback((petId, tool) => {
    // Track which tools have been used on which pets
    setPetToolsUsed(prev => {
      const newState = { ...prev };
      const petTools = new Set(prev[petId] || []);
      petTools.add(tool.id);
      newState[petId] = petTools;
      return newState;
    });
  }, []);

  return (
    <div className="game-scene">
      {/* Progress header */}
      <div className="scene-header">
        <button className="back-btn" onClick={() => goToLocation('world')}>
          ← Home
        </button>
        <div className="header-center">
          <div className="activity-progress">
            Step {currentActivityIndex + 1} of {totalActivities}
          </div>
          <h1 className="activity-title">
            <span className="activity-icon">{currentActivity.icon}</span>
            {currentActivity.name}
          </h1>
          <p className="activity-instruction">{currentActivity.description}</p>
        </div>
        <div className="coins-display">
          🪙 {coins}
        </div>
      </div>

      {/* Scene with background and pets */}
      <div className="scene-container">
        <SceneBackground activityId={currentActivity.id} />

        {/* Pets in the scene */}
        {PETS.map((pet, index) => (
          <ScenePet
            key={pet.id}
            pet={pet}
            position={positions[index]}
            selectedTool={selectedTool}
            onInteract={handlePetInteract}
            isComplete={completedPets.has(pet.id)}
            currentToolsUsed={petToolsUsed[pet.id] || new Set()}
          />
        ))}

        {/* Completion overlay */}
        {allComplete && (
          <div className="scene-complete-overlay">
            <div className="scene-complete-message">
              <span className="complete-stars">⭐ 🎉 ⭐</span>
              <h2>Wonderful!</h2>
              <p>Your pets loved {currentActivity.name.toLowerCase()}!</p>
              <button className="continue-button" onClick={nextActivity}>
                {currentActivityIndex < totalActivities - 1 ? (
                  <>Next Activity →</>
                ) : (
                  <>Time for Bed 🌙</>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Tool selection bar */}
      {!allComplete && (
        <InteractiveTools
          activityId={currentActivity.id}
          onToolSelect={handleToolSelect}
          selectedTool={selectedTool}
          usedTools={usedTools}
        />
      )}
    </div>
  );
}
