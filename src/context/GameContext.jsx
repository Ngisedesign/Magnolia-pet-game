import { createContext, useContext, useState, useCallback } from 'react';

const GameContext = createContext(null);

export const ACTIVITIES = [
  { id: 'feed', name: 'Breakfast', icon: '🍳', description: 'Feed your pets a yummy breakfast!' },
  { id: 'bathe', name: 'Bath Time', icon: '🛁', description: 'Give your pets a nice warm bath!' },
  { id: 'play', name: 'Play Time', icon: '🎾', description: 'Play fun games with your pets!' },
  { id: 'walk', name: 'Walk', icon: '🌳', description: 'Take your pets out for a walk!' },
  { id: 'dinner', name: 'Dinner', icon: '🍽️', description: 'Serve a delicious dinner!' },
  { id: 'story', name: 'Story Time', icon: '📖', description: 'Read a bedtime story!' },
  { id: 'bed', name: 'Bedtime', icon: '🌙', description: 'Tuck your pets into bed!' },
];

export const PETS = [
  { id: 'axolotl', name: 'Bubbles', type: 'Axolotl' },
  { id: 'slug', name: 'Sunny', type: 'BananaSlug' },
  { id: 'bee', name: 'Buzz', type: 'Bee' },
];

export function GameProvider({ children }) {
  const [currentActivityIndex, setCurrentActivityIndex] = useState(0);
  const [activityProgress, setActivityProgress] = useState(0); // 0-100
  const [isActivityComplete, setIsActivityComplete] = useState(false);
  const [dayComplete, setDayComplete] = useState(false);
  const [petsInteracted, setPetsInteracted] = useState(new Set());

  const currentActivity = ACTIVITIES[currentActivityIndex];

  const interactWithPet = useCallback((petId) => {
    setPetsInteracted(prev => {
      const next = new Set(prev);
      next.add(petId);

      // Check if all pets have been interacted with
      if (next.size === PETS.length) {
        setActivityProgress(100);
        setIsActivityComplete(true);
      } else {
        setActivityProgress((next.size / PETS.length) * 100);
      }

      return next;
    });
  }, []);

  const nextActivity = useCallback(() => {
    if (currentActivityIndex < ACTIVITIES.length - 1) {
      setCurrentActivityIndex(prev => prev + 1);
      setActivityProgress(0);
      setIsActivityComplete(false);
      setPetsInteracted(new Set());
    } else {
      setDayComplete(true);
    }
  }, [currentActivityIndex]);

  const resetDay = useCallback(() => {
    setCurrentActivityIndex(0);
    setActivityProgress(0);
    setIsActivityComplete(false);
    setDayComplete(false);
    setPetsInteracted(new Set());
  }, []);

  const value = {
    currentActivity,
    currentActivityIndex,
    activityProgress,
    isActivityComplete,
    dayComplete,
    petsInteracted,
    interactWithPet,
    nextActivity,
    resetDay,
    totalActivities: ACTIVITIES.length,
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
