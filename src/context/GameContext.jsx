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

// Pet preferences - what each pet likes
export const PET_PREFERENCES = {
  axolotl: {
    theme: 'sea',
    loves: ['seashell', 'coral', 'wave', 'fish', 'pearl', 'submarine', 'anchor', 'starfish', 'seafood', 'seaweed', 'shrimp'],
    likes: ['water', 'blue', 'bubble'],
    dislikes: ['fire', 'desert', 'dry', 'spicy'],
    favoriteColor: '#87CEEB',
  },
  slug: {
    theme: 'nature',
    loves: ['leaf', 'mushroom', 'flower', 'moss', 'rain', 'garden', 'fern', 'dewdrop', 'veggie', 'salad', 'berry'],
    likes: ['green', 'earth', 'forest', 'fresh'],
    dislikes: ['salt', 'dry', 'hot', 'spicy'],
    favoriteColor: '#90EE90',
  },
  bee: {
    theme: 'bee',
    loves: ['honey', 'flower', 'hive', 'pollen', 'sunflower', 'nectar', 'beeswax', 'clover', 'sweet', 'fruit'],
    likes: ['yellow', 'sweet', 'garden'],
    dislikes: ['smoke', 'winter', 'pesticide', 'sour'],
    favoriteColor: '#FFD700',
  },
};

export const PETS = [
  { id: 'axolotl', name: 'Bubbles', type: 'Axolotl', preferences: PET_PREFERENCES.axolotl },
  { id: 'slug', name: 'Sunny', type: 'BananaSlug', preferences: PET_PREFERENCES.slug },
  { id: 'bee', name: 'Buzz', type: 'Bee', preferences: PET_PREFERENCES.bee },
];

// === INGREDIENTS ===
export const INGREDIENTS = {
  // From fishing
  fish: { id: 'fish', name: 'Fresh Fish', emoji: '🐟', category: 'seafood' },
  shrimp: { id: 'shrimp', name: 'Shrimp', emoji: '🦐', category: 'seafood' },
  seaweed: { id: 'seaweed', name: 'Seaweed', emoji: '🌿', category: 'seafood' },

  // From flower picking
  flower: { id: 'flower', name: 'Flowers', emoji: '🌸', category: 'garden' },
  honey: { id: 'honey', name: 'Honey', emoji: '🍯', category: 'sweet' },
  berry: { id: 'berry', name: 'Berries', emoji: '🫐', category: 'fruit' },

  // From deliveries (as tips/bonuses)
  mushroom: { id: 'mushroom', name: 'Mushrooms', emoji: '🍄', category: 'veggie' },
  carrot: { id: 'carrot', name: 'Carrots', emoji: '🥕', category: 'veggie' },
  leaf: { id: 'leaf', name: 'Fresh Leaves', emoji: '🥬', category: 'veggie' },

  // Basic (can buy or find)
  rice: { id: 'rice', name: 'Rice', emoji: '🍚', category: 'grain' },
  egg: { id: 'egg', name: 'Egg', emoji: '🥚', category: 'protein' },
  fruit: { id: 'fruit', name: 'Fresh Fruit', emoji: '🍎', category: 'fruit' },
};

// === RECIPES ===
export const RECIPES = {
  // Sea-themed recipes (Axolotl loves)
  sushi_roll: {
    id: 'sushi_roll',
    name: 'Sushi Roll',
    emoji: '🍣',
    description: 'Fresh and delicious!',
    ingredients: { fish: 1, seaweed: 1, rice: 1 },
    tags: ['seafood', 'fish', 'seaweed'],
    baseHappiness: 20,
  },
  shrimp_bowl: {
    id: 'shrimp_bowl',
    name: 'Shrimp Rice Bowl',
    emoji: '🍤',
    description: 'A warm, comforting bowl',
    ingredients: { shrimp: 2, rice: 1 },
    tags: ['seafood', 'shrimp'],
    baseHappiness: 18,
  },
  fish_stew: {
    id: 'fish_stew',
    name: 'Fish Stew',
    emoji: '🍲',
    description: 'Hearty ocean flavors',
    ingredients: { fish: 2, seaweed: 1 },
    tags: ['seafood', 'fish', 'water'],
    baseHappiness: 22,
  },

  // Nature-themed recipes (Slug loves)
  garden_salad: {
    id: 'garden_salad',
    name: 'Garden Salad',
    emoji: '🥗',
    description: 'Fresh from the garden',
    ingredients: { leaf: 2, carrot: 1 },
    tags: ['veggie', 'salad', 'fresh', 'leaf'],
    baseHappiness: 18,
  },
  mushroom_soup: {
    id: 'mushroom_soup',
    name: 'Mushroom Soup',
    emoji: '🍵',
    description: 'Earthy and warm',
    ingredients: { mushroom: 2, leaf: 1 },
    tags: ['mushroom', 'veggie', 'earth'],
    baseHappiness: 20,
  },
  veggie_wrap: {
    id: 'veggie_wrap',
    name: 'Veggie Wrap',
    emoji: '🌯',
    description: 'Wrapped with love',
    ingredients: { leaf: 1, carrot: 1, mushroom: 1 },
    tags: ['veggie', 'leaf', 'garden', 'fresh'],
    baseHappiness: 19,
  },

  // Bee-themed recipes (Bee loves)
  honey_cake: {
    id: 'honey_cake',
    name: 'Honey Cake',
    emoji: '🍰',
    description: 'Sweet as can be!',
    ingredients: { honey: 2, egg: 1 },
    tags: ['honey', 'sweet'],
    baseHappiness: 22,
  },
  fruit_parfait: {
    id: 'fruit_parfait',
    name: 'Fruit Parfait',
    emoji: '🍨',
    description: 'Layered sweetness',
    ingredients: { fruit: 1, berry: 1, honey: 1 },
    tags: ['sweet', 'fruit', 'flower'],
    baseHappiness: 20,
  },
  flower_tea: {
    id: 'flower_tea',
    name: 'Flower Tea',
    emoji: '🍵',
    description: 'Fragrant and soothing',
    ingredients: { flower: 2, honey: 1 },
    tags: ['flower', 'sweet', 'nectar'],
    baseHappiness: 18,
  },

  // Universal recipes (everyone likes somewhat)
  omelette: {
    id: 'omelette',
    name: 'Fluffy Omelette',
    emoji: '🍳',
    description: 'Simple but tasty',
    ingredients: { egg: 2 },
    tags: ['egg', 'protein'],
    baseHappiness: 12,
  },
  fruit_bowl: {
    id: 'fruit_bowl',
    name: 'Fruit Bowl',
    emoji: '🍇',
    description: 'A rainbow of fruits',
    ingredients: { fruit: 2, berry: 1 },
    tags: ['fruit', 'sweet', 'fresh'],
    baseHappiness: 15,
  },
  rice_ball: {
    id: 'rice_ball',
    name: 'Rice Ball',
    emoji: '🍙',
    description: 'A simple snack',
    ingredients: { rice: 2 },
    tags: ['grain'],
    baseHappiness: 10,
  },
};

// Store items organized by theme
export const STORE_ITEMS = {
  sea: {
    name: "Ocean's Treasures",
    icon: '🐚',
    items: [
      { id: 'seashell_bed', name: 'Seashell Bed', price: 50, emoji: '🐚', description: 'A cozy shell to sleep in', tags: ['seashell', 'bed'] },
      { id: 'coral_lamp', name: 'Coral Lamp', price: 30, emoji: '🪸', description: 'Glows like the deep sea', tags: ['coral', 'light'] },
      { id: 'fish_toy', name: 'Fish Friend Toy', price: 20, emoji: '🐠', description: 'A squishy fish to play with', tags: ['fish', 'toy'] },
      { id: 'pearl_bowl', name: 'Pearl Food Bowl', price: 40, emoji: '🦪', description: 'Fancy dining!', tags: ['pearl', 'food'] },
      { id: 'wave_blanket', name: 'Wave Blanket', price: 35, emoji: '🌊', description: 'Soft like ocean waves', tags: ['wave', 'comfort'] },
      { id: 'submarine_house', name: 'Submarine House', price: 100, emoji: '🚢', description: 'An underwater adventure home!', tags: ['submarine', 'house'] },
    ],
  },
  nature: {
    name: "Forest Friends",
    icon: '🌿',
    items: [
      { id: 'leaf_hammock', name: 'Leaf Hammock', price: 45, emoji: '🍃', description: 'Sway in the breeze', tags: ['leaf', 'bed'] },
      { id: 'mushroom_house', name: 'Mushroom House', price: 80, emoji: '🍄', description: 'A cozy fungi home', tags: ['mushroom', 'house'] },
      { id: 'moss_carpet', name: 'Moss Carpet', price: 25, emoji: '🌱', description: 'Soft and squishy', tags: ['moss', 'comfort'] },
      { id: 'fern_fan', name: 'Fern Fan', price: 30, emoji: '🌿', description: 'Stay cool and fresh', tags: ['fern', 'comfort'] },
      { id: 'dewdrop_drink', name: 'Dewdrop Drink', price: 15, emoji: '💧', description: 'Refreshing morning dew', tags: ['dewdrop', 'food'] },
      { id: 'garden_playground', name: 'Garden Playground', price: 90, emoji: '🏡', description: 'A whole garden to explore!', tags: ['garden', 'toy'] },
    ],
  },
  bee: {
    name: "Honey Hive Shop",
    icon: '🍯',
    items: [
      { id: 'honeycomb_bed', name: 'Honeycomb Bed', price: 55, emoji: '🍯', description: 'Sweet dreams guaranteed', tags: ['honey', 'hive', 'bed'] },
      { id: 'flower_crown', name: 'Flower Crown', price: 25, emoji: '🌸', description: 'Feel like royalty', tags: ['flower', 'accessory'] },
      { id: 'pollen_snack', name: 'Pollen Snack Pack', price: 20, emoji: '🌼', description: 'Nutritious and delicious', tags: ['pollen', 'food'] },
      { id: 'sunflower_umbrella', name: 'Sunflower Umbrella', price: 35, emoji: '🌻', description: 'Shade and style', tags: ['sunflower', 'accessory'] },
      { id: 'beeswax_candle', name: 'Beeswax Candle', price: 30, emoji: '🕯️', description: 'Warm and cozy light', tags: ['beeswax', 'light'] },
      { id: 'clover_field', name: 'Clover Field Set', price: 85, emoji: '☘️', description: 'A lucky play area!', tags: ['clover', 'toy'] },
    ],
  },
  // Grocery store for basic ingredients
  grocery: {
    name: "Grocery Store",
    icon: '🏪',
    items: [
      { id: 'buy_rice', name: 'Rice', price: 10, emoji: '🍚', description: 'A cooking staple', ingredient: 'rice' },
      { id: 'buy_egg', name: 'Eggs', price: 8, emoji: '🥚', description: 'Farm fresh', ingredient: 'egg' },
      { id: 'buy_fruit', name: 'Fresh Fruit', price: 12, emoji: '🍎', description: 'Juicy and ripe', ingredient: 'fruit' },
    ],
  },
};

// Locations in the town
export const LOCATIONS = [
  { id: 'home', name: 'Home', icon: '🏠', description: 'Your cozy home' },
  { id: 'town', name: 'Town Square', icon: '🏘️', description: 'The heart of town' },
  { id: 'store_sea', name: "Ocean's Treasures", icon: '🐚', description: 'Sea-themed items' },
  { id: 'store_nature', name: 'Forest Friends', icon: '🌿', description: 'Nature-themed items' },
  { id: 'store_bee', name: 'Honey Hive Shop', icon: '🍯', description: 'Bee-themed items' },
  { id: 'park', name: 'Town Park', icon: '🌳', description: 'A nice place to walk' },
  { id: 'kitchen', name: 'Kitchen', icon: '👨‍🍳', description: 'Cook delicious meals' },
];

const INITIAL_HAPPINESS = 50;
const STARTING_COINS = 100;

// Starting ingredients for tutorial
const STARTING_INGREDIENTS = {
  rice: 3,
  egg: 2,
  fruit: 1,
};

export function GameProvider({ children }) {
  // Game state
  const [currentActivityIndex, setCurrentActivityIndex] = useState(0);
  const [dayComplete, setDayComplete] = useState(false);
  const [currentLocation, setCurrentLocation] = useState('home');
  const [selectedPetId, setSelectedPetId] = useState(null);

  // Economy
  const [coins, setCoins] = useState(STARTING_COINS);
  const [inventory, setInventory] = useState([]);

  // Cooking system
  const [ingredients, setIngredients] = useState(STARTING_INGREDIENTS);
  const [cookedFood, setCookedFood] = useState([]); // Array of { recipeId, quality }

  // Pet happiness (0-100)
  const [petHappiness, setPetHappiness] = useState({
    axolotl: INITIAL_HAPPINESS,
    slug: INITIAL_HAPPINESS,
    bee: INITIAL_HAPPINESS,
  });

  // Items given to each pet
  const [petItems, setPetItems] = useState({
    axolotl: [],
    slug: [],
    bee: [],
  });

  // Track completed activities
  const [completedActivities, setCompletedActivities] = useState([]);

  const currentActivity = ACTIVITIES[currentActivityIndex];

  // === INGREDIENT FUNCTIONS ===

  // Add ingredients (from jobs, foraging, etc.)
  const addIngredient = useCallback((ingredientId, amount = 1) => {
    setIngredients(prev => ({
      ...prev,
      [ingredientId]: (prev[ingredientId] || 0) + amount,
    }));
  }, []);

  // Check if player has enough ingredients for a recipe
  const hasIngredientsFor = useCallback((recipeId) => {
    const recipe = RECIPES[recipeId];
    if (!recipe) return false;

    for (const [ingredientId, needed] of Object.entries(recipe.ingredients)) {
      if ((ingredients[ingredientId] || 0) < needed) {
        return false;
      }
    }
    return true;
  }, [ingredients]);

  // Cook a recipe (quality: 'perfect', 'good', 'burnt')
  const cookRecipe = useCallback((recipeId, quality) => {
    const recipe = RECIPES[recipeId];
    if (!recipe || !hasIngredientsFor(recipeId)) return false;

    // Consume ingredients
    setIngredients(prev => {
      const next = { ...prev };
      for (const [ingredientId, needed] of Object.entries(recipe.ingredients)) {
        next[ingredientId] = (next[ingredientId] || 0) - needed;
      }
      return next;
    });

    // Add cooked food to inventory
    setCookedFood(prev => [...prev, { recipeId, quality }]);

    return true;
  }, [hasIngredientsFor]);

  // Feed cooked food to pet
  const feedPetFood = useCallback((petId, foodIndex) => {
    const food = cookedFood[foodIndex];
    if (!food) return null;

    const recipe = RECIPES[food.recipeId];
    if (!recipe) return null;

    // Remove food from inventory
    setCookedFood(prev => {
      const next = [...prev];
      next.splice(foodIndex, 1);
      return next;
    });

    // Calculate happiness based on quality and pet preferences
    const qualityMultiplier = {
      perfect: 1.5,
      good: 1.0,
      burnt: 0.4,
    }[food.quality] || 1.0;

    // Check pet reaction to the food
    const pet = PETS.find(p => p.id === petId);
    const prefs = pet?.preferences;
    let reactionMultiplier = 1.0;
    let reaction = 'neutral';

    if (prefs) {
      const tags = recipe.tags || [];
      if (tags.some(tag => prefs.loves.includes(tag))) {
        reactionMultiplier = 1.5;
        reaction = 'love';
      } else if (tags.some(tag => prefs.likes.includes(tag))) {
        reactionMultiplier = 1.2;
        reaction = 'like';
      } else if (tags.some(tag => prefs.dislikes.includes(tag))) {
        reactionMultiplier = 0.3;
        reaction = 'dislike';
      }
    }

    const happinessGain = Math.round(recipe.baseHappiness * qualityMultiplier * reactionMultiplier);

    setPetHappiness(prev => ({
      ...prev,
      [petId]: Math.min(100, prev[petId] + happinessGain),
    }));

    return { reaction, quality: food.quality, happinessGain };
  }, [cookedFood]);

  // Get available recipes (ones player can make)
  const getAvailableRecipes = useCallback(() => {
    return Object.values(RECIPES).filter(recipe => hasIngredientsFor(recipe.id));
  }, [hasIngredientsFor]);

  // === ITEM FUNCTIONS ===

  const getPetItemReaction = useCallback((petId, item) => {
    const pet = PETS.find(p => p.id === petId);
    if (!pet) return 'neutral';

    const prefs = pet.preferences;
    const itemTags = item.tags || [];

    if (itemTags.some(tag => prefs.loves.includes(tag))) {
      return 'love';
    }
    if (itemTags.some(tag => prefs.likes.includes(tag))) {
      return 'like';
    }
    if (itemTags.some(tag => prefs.dislikes.includes(tag))) {
      return 'dislike';
    }
    return 'neutral';
  }, []);

  const giveItemToPet = useCallback((petId, item) => {
    const reaction = getPetItemReaction(petId, item);

    setPetItems(prev => ({
      ...prev,
      [petId]: [...prev[petId], item.id],
    }));

    setInventory(prev => {
      const idx = prev.indexOf(item.id);
      if (idx > -1) {
        const newInv = [...prev];
        newInv.splice(idx, 1);
        return newInv;
      }
      return prev;
    });

    const happinessChange = {
      love: 15,
      like: 8,
      neutral: 3,
      dislike: -10,
    }[reaction];

    setPetHappiness(prev => ({
      ...prev,
      [petId]: Math.max(0, Math.min(100, prev[petId] + happinessChange)),
    }));

    return reaction;
  }, [getPetItemReaction]);

  const buyItem = useCallback((item) => {
    if (coins >= item.price) {
      setCoins(prev => prev - item.price);

      // Check if it's an ingredient purchase
      if (item.ingredient) {
        addIngredient(item.ingredient, 1);
      } else {
        setInventory(prev => [...prev, item.id]);
      }
      return true;
    }
    return false;
  }, [coins, addIngredient]);

  // === ACTIVITY FUNCTIONS ===

  const completeActivity = useCallback((activityResults) => {
    setCompletedActivities(prev => [...prev, currentActivity.id]);

    setPetHappiness(prev => ({
      axolotl: Math.min(100, prev.axolotl + 5),
      slug: Math.min(100, prev.slug + 5),
      bee: Math.min(100, prev.bee + 5),
    }));

    setCoins(prev => prev + 10);
  }, [currentActivity]);

  const nextActivity = useCallback(() => {
    completeActivity({});

    if (currentActivityIndex < ACTIVITIES.length - 1) {
      setCurrentActivityIndex(prev => prev + 1);
    } else {
      setDayComplete(true);
    }
  }, [currentActivityIndex, completeActivity]);

  const neglectPet = useCallback((petId) => {
    setPetHappiness(prev => ({
      ...prev,
      [petId]: Math.max(0, prev[petId] - 5),
    }));
  }, []);

  const addCoins = useCallback((amount) => {
    setCoins(prev => prev + amount);
  }, []);

  const goToLocation = useCallback((locationId) => {
    setCurrentLocation(locationId);
  }, []);

  const selectPet = useCallback((petId) => {
    setSelectedPetId(petId);
  }, []);

  const resetDay = useCallback(() => {
    setCurrentActivityIndex(0);
    setDayComplete(false);
    setCompletedActivities([]);
    setCurrentLocation('home');
  }, []);

  const getDreamStatus = useCallback(() => {
    const threshold = 40;
    return {
      axolotl: petHappiness.axolotl >= threshold ? 'good' : 'bad',
      slug: petHappiness.slug >= threshold ? 'good' : 'bad',
      bee: petHappiness.bee >= threshold ? 'good' : 'bad',
    };
  }, [petHappiness]);

  const value = {
    // Activity state
    currentActivity,
    currentActivityIndex,
    dayComplete,
    completedActivities,
    totalActivities: ACTIVITIES.length,
    nextActivity,
    resetDay,

    // Location state
    currentLocation,
    goToLocation,

    // Pet state
    selectedPetId,
    selectPet,
    petHappiness,
    petItems,
    neglectPet,

    // Economy state
    coins,
    addCoins,
    inventory,
    buyItem,
    giveItemToPet,
    getPetItemReaction,

    // Cooking state
    ingredients,
    addIngredient,
    cookedFood,
    hasIngredientsFor,
    cookRecipe,
    feedPetFood,
    getAvailableRecipes,

    // Dream status
    getDreamStatus,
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
