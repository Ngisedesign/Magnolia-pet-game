import { useState, useCallback, useEffect } from 'react';
import Player from './Player';
import WorldMap from './WorldMap';
import GameHUD from './GameHUD';
import InteractionPrompt from './InteractionPrompt';
import ActivityZone from './ActivityZone';
import { useGame } from '../../context/GameContext';
import './GameWorld.css';

// World dimensions
const WORLD_WIDTH = 2000;
const WORLD_HEIGHT = 1500;

// Interaction zones - areas the player can interact with
const ZONES = [
  // Buildings (enter by walking into door)
  { id: 'home_door', type: 'door', x: 600, y: 700, width: 80, height: 40, target: 'home', label: 'Home' },
  { id: 'shop_sea_door', type: 'door', x: 300, y: 400, width: 80, height: 40, target: 'store_sea', label: "Ocean's Treasures" },
  { id: 'shop_nature_door', type: 'door', x: 1000, y: 350, width: 80, height: 40, target: 'store_nature', label: 'Forest Friends' },
  { id: 'shop_bee_door', type: 'door', x: 1500, y: 500, width: 80, height: 40, target: 'store_bee', label: 'Honey Hive' },
  { id: 'kitchen_door', type: 'door', x: 750, y: 650, width: 60, height: 40, target: 'kitchen', label: 'Kitchen' },

  // Activity zones
  { id: 'park_bench', type: 'activity', x: 800, y: 1000, width: 100, height: 60, activity: 'play', label: 'Play Area' },
  { id: 'pond', type: 'activity', x: 1300, y: 900, width: 150, height: 100, activity: 'walk', label: 'Pond Walk' },
  { id: 'garden', type: 'activity', x: 400, y: 1100, width: 120, height: 80, activity: 'feed', label: 'Picnic Spot' },

  // Job zones (earn money AND ingredients!)
  { id: 'flower_job', type: 'job', x: 1700, y: 800, width: 100, height: 80, job: 'flowers', label: 'Pick Flowers', reward: 10, ingredients: ['flower', 'honey', 'berry'] },
  { id: 'fishing_job', type: 'job', x: 200, y: 900, width: 100, height: 80, job: 'fishing', label: 'Go Fishing', reward: 10, ingredients: ['fish', 'shrimp', 'seaweed'] },
  { id: 'delivery_job', type: 'job', x: 1100, y: 600, width: 80, height: 60, job: 'delivery', label: 'Deliveries', reward: 15, ingredients: ['mushroom', 'carrot', 'leaf'] },
];

// Solid objects the player can't walk through
const COLLIDERS = [
  // Buildings
  { x: 520, y: 550, width: 200, height: 150 }, // Home
  { x: 220, y: 280, width: 180, height: 120 }, // Sea shop
  { x: 920, y: 230, width: 180, height: 120 }, // Nature shop
  { x: 1420, y: 380, width: 180, height: 120 }, // Bee shop

  // Trees and obstacles
  { x: 100, y: 600, width: 60, height: 60 },
  { x: 1600, y: 300, width: 60, height: 60 },
  { x: 1800, y: 1100, width: 60, height: 60 },
  { x: 500, y: 1200, width: 60, height: 60 },

  // Pond (partial collision)
  { x: 1250, y: 850, width: 200, height: 50 },

  // Boundaries
  { x: -50, y: 0, width: 50, height: WORLD_HEIGHT }, // Left
  { x: WORLD_WIDTH, y: 0, width: 50, height: WORLD_HEIGHT }, // Right
  { x: 0, y: -50, width: WORLD_WIDTH, height: 50 }, // Top
  { x: 0, y: WORLD_HEIGHT, width: WORLD_WIDTH, height: 50 }, // Bottom
];

export default function GameWorld() {
  const { goToLocation, coins, addCoins, petHappiness, addIngredient, ingredients } = useGame();

  const [playerPos, setPlayerPos] = useState({ x: 600, y: 800 });
  const [cameraPos, setCameraPos] = useState({ x: 0, y: 0 });
  const [nearbyZone, setNearbyZone] = useState(null);
  const [activeJob, setActiveJob] = useState(null);
  const [jobProgress, setJobProgress] = useState(0);
  const [canMove, setCanMove] = useState(true);
  const [notification, setNotification] = useState(null);

  // Update camera to follow player
  useEffect(() => {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight - 80; // Account for HUD

    let camX = playerPos.x - viewportWidth / 2;
    let camY = playerPos.y - viewportHeight / 2;

    // Clamp camera to world bounds
    camX = Math.max(0, Math.min(camX, WORLD_WIDTH - viewportWidth));
    camY = Math.max(0, Math.min(camY, WORLD_HEIGHT - viewportHeight));

    // Round to whole pixels to prevent jitter
    camX = Math.round(camX);
    camY = Math.round(camY);

    setCameraPos({ x: camX, y: camY });
  }, [playerPos]);

  // Check for nearby interactive zones
  useEffect(() => {
    const playerRadius = 30;

    for (const zone of ZONES) {
      const zoneCenter = {
        x: zone.x + zone.width / 2,
        y: zone.y + zone.height / 2,
      };

      const distance = Math.sqrt(
        Math.pow(playerPos.x - zoneCenter.x, 2) +
        Math.pow(playerPos.y - zoneCenter.y, 2)
      );

      const interactRadius = Math.max(zone.width, zone.height) / 2 + playerRadius + 20;

      if (distance < interactRadius) {
        setNearbyZone(zone);
        return;
      }
    }

    setNearbyZone(null);
  }, [playerPos]);

  // Collision detection
  const checkCollision = useCallback((newX, newY) => {
    const playerSize = 30;

    for (const collider of COLLIDERS) {
      if (
        newX + playerSize / 2 > collider.x &&
        newX - playerSize / 2 < collider.x + collider.width &&
        newY + playerSize / 2 > collider.y &&
        newY - playerSize / 2 < collider.y + collider.height
      ) {
        return true; // Collision!
      }
    }

    return false;
  }, []);

  // Handle player movement
  const handleMove = useCallback((dx, dy) => {
    setPlayerPos(prev => {
      // Round to whole pixels to prevent jitter
      const newX = Math.round(prev.x + dx);
      const newY = Math.round(prev.y + dy);

      // Check collision for new position
      if (checkCollision(newX, newY)) {
        // Try sliding along walls
        if (!checkCollision(newX, prev.y)) {
          return { x: newX, y: prev.y };
        }
        if (!checkCollision(prev.x, newY)) {
          return { x: prev.x, y: newY };
        }
        return prev; // Can't move
      }

      return { x: newX, y: newY };
    });
  }, [checkCollision]);

  // Handle interaction (Space/Enter key)
  useEffect(() => {
    const handleInteract = (e) => {
      if ((e.key === ' ' || e.key === 'Enter') && nearbyZone && !activeJob) {
        e.preventDefault();

        if (nearbyZone.type === 'door') {
          // Enter building
          goToLocation(nearbyZone.target);
        } else if (nearbyZone.type === 'job') {
          // Start job minigame
          setActiveJob(nearbyZone);
          setJobProgress(0);
          setCanMove(false);
        } else if (nearbyZone.type === 'activity') {
          // Start activity
          goToLocation('activity');
        }
      }
    };

    window.addEventListener('keydown', handleInteract);
    return () => window.removeEventListener('keydown', handleInteract);
  }, [nearbyZone, activeJob, goToLocation]);

  // Job minigame - mash space to fill progress bar
  useEffect(() => {
    if (!activeJob) return;

    const handleJobAction = (e) => {
      if (e.key === ' ') {
        e.preventDefault();
        setJobProgress(prev => {
          const newProgress = prev + 5;
          if (newProgress >= 100) {
            // Job complete!
            addCoins(activeJob.reward);

            // Give random ingredient from this job's pool
            let ingredientMsg = '';
            if (activeJob.ingredients && activeJob.ingredients.length > 0) {
              const randomIngredient = activeJob.ingredients[Math.floor(Math.random() * activeJob.ingredients.length)];
              addIngredient(randomIngredient, 1);
              const ingredientEmojis = {
                flower: '🌸', honey: '🍯', berry: '🫐',
                fish: '🐟', shrimp: '🦐', seaweed: '🌿',
                mushroom: '🍄', carrot: '🥕', leaf: '🥬',
              };
              ingredientMsg = ` +${ingredientEmojis[randomIngredient] || '📦'}`;
            }

            setNotification(`+${activeJob.reward} 🪙${ingredientMsg}`);
            setTimeout(() => setNotification(null), 2500);
            setActiveJob(null);
            setCanMove(true);
            return 0;
          }
          return newProgress;
        });
      } else if (e.key === 'Escape') {
        // Cancel job
        setActiveJob(null);
        setCanMove(true);
        setJobProgress(0);
      }
    };

    window.addEventListener('keydown', handleJobAction);
    return () => window.removeEventListener('keydown', handleJobAction);
  }, [activeJob, addCoins]);

  // Job progress decay
  useEffect(() => {
    if (!activeJob || jobProgress === 0) return;

    const decay = setInterval(() => {
      setJobProgress(prev => Math.max(0, prev - 1));
    }, 100);

    return () => clearInterval(decay);
  }, [activeJob, jobProgress]);

  return (
    <div className="game-world">
      <GameHUD coins={coins} petHappiness={petHappiness} />

      {notification && (
        <div className="world-notification">{notification}</div>
      )}

      <div
        className="world-viewport"
        style={{
          transform: `translate(${-cameraPos.x}px, ${-cameraPos.y}px)`,
        }}
      >
        <WorldMap width={WORLD_WIDTH} height={WORLD_HEIGHT} zones={ZONES} />

        <Player
          x={playerPos.x}
          y={playerPos.y}
          onMove={handleMove}
          canMove={canMove}
        />
      </div>

      {nearbyZone && !activeJob && (
        <InteractionPrompt zone={nearbyZone} />
      )}

      {activeJob && (
        <ActivityZone
          job={activeJob}
          progress={jobProgress}
          onCancel={() => {
            setActiveJob(null);
            setCanMove(true);
            setJobProgress(0);
          }}
        />
      )}

      <div className="controls-hint">
        <span>WASD/Arrows to move</span>
        <span>Space to interact</span>
      </div>
    </div>
  );
}
