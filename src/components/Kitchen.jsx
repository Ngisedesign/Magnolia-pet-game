import { useState } from 'react';
import { useGame, RECIPES, INGREDIENTS, PETS } from '../context/GameContext';
import CookingMinigame from './CookingMinigame';
import { Axolotl, BananaSlug, Bee } from './animals';
import './Kitchen.css';

const petComponents = {
  Axolotl,
  BananaSlug,
  Bee,
};

export default function Kitchen() {
  const {
    goToLocation,
    ingredients,
    cookedFood,
    hasIngredientsFor,
    cookRecipe,
    feedPetFood,
    petHappiness,
  } = useGame();

  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isCooking, setIsCooking] = useState(false);
  const [feedingFood, setFeedingFood] = useState(null);
  const [notification, setNotification] = useState(null);
  const [activeTab, setActiveTab] = useState('cook'); // 'cook', 'feed', 'ingredients'

  const allRecipes = Object.values(RECIPES);

  const handleStartCooking = (recipe) => {
    if (hasIngredientsFor(recipe.id)) {
      setSelectedRecipe(recipe);
      setIsCooking(true);
    }
  };

  const handleCookingComplete = (quality) => {
    if (selectedRecipe) {
      cookRecipe(selectedRecipe.id, quality);
      setNotification({
        type: quality,
        message: quality === 'perfect' ? '⭐ Perfect cook!' :
                 quality === 'good' ? '👍 Good job!' :
                 '😅 A bit burnt...',
      });
      setTimeout(() => setNotification(null), 2000);
    }
    setIsCooking(false);
    setSelectedRecipe(null);
  };

  const handleFeedPet = (petId) => {
    if (feedingFood !== null) {
      const result = feedPetFood(petId, feedingFood.index);
      if (result) {
        const qualityEmoji = result.quality === 'perfect' ? '⭐' :
                            result.quality === 'good' ? '✨' : '💨';
        const reactionEmoji = result.reaction === 'love' ? '💕' :
                             result.reaction === 'like' ? '😊' :
                             result.reaction === 'dislike' ? '😕' : '🙂';

        setNotification({
          type: result.reaction,
          message: `${reactionEmoji} +${result.happinessGain} happiness! ${qualityEmoji}`,
        });
        setTimeout(() => setNotification(null), 2500);
      }
      setFeedingFood(null);
    }
  };

  return (
    <div className="kitchen">
      {/* Header */}
      <header className="kitchen-header">
        <button className="back-button" onClick={() => goToLocation('world')}>
          ← Back
        </button>
        <h1>👨‍🍳 Kitchen</h1>
        <div className="ingredient-count">
          🧺 {Object.values(ingredients).reduce((a, b) => a + b, 0)} items
        </div>
      </header>

      {/* Notification */}
      {notification && (
        <div className={`kitchen-notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      {/* Tabs */}
      <div className="kitchen-tabs">
        <button
          className={`tab ${activeTab === 'cook' ? 'active' : ''}`}
          onClick={() => setActiveTab('cook')}
        >
          🍳 Cook
        </button>
        <button
          className={`tab ${activeTab === 'feed' ? 'active' : ''}`}
          onClick={() => setActiveTab('feed')}
        >
          🍽️ Feed ({cookedFood.length})
        </button>
        <button
          className={`tab ${activeTab === 'ingredients' ? 'active' : ''}`}
          onClick={() => setActiveTab('ingredients')}
        >
          🧺 Pantry
        </button>
      </div>

      {/* Cook Tab */}
      {activeTab === 'cook' && (
        <div className="kitchen-content">
          <h2>Recipe Book</h2>
          <div className="recipe-grid">
            {allRecipes.map(recipe => {
              const canMake = hasIngredientsFor(recipe.id);
              return (
                <div
                  key={recipe.id}
                  className={`recipe-card ${canMake ? 'available' : 'unavailable'}`}
                  onClick={() => canMake && handleStartCooking(recipe)}
                >
                  <span className="recipe-emoji">{recipe.emoji}</span>
                  <span className="recipe-name">{recipe.name}</span>
                  <span className="recipe-desc">{recipe.description}</span>
                  <div className="recipe-ingredients">
                    {Object.entries(recipe.ingredients).map(([id, count]) => (
                      <span
                        key={id}
                        className={`ingredient-need ${(ingredients[id] || 0) >= count ? 'have' : 'need'}`}
                      >
                        {INGREDIENTS[id]?.emoji} {count}
                      </span>
                    ))}
                  </div>
                  {canMake ? (
                    <span className="recipe-status ready">Ready to cook!</span>
                  ) : (
                    <span className="recipe-status missing">Missing ingredients</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Feed Tab */}
      {activeTab === 'feed' && (
        <div className="kitchen-content">
          <h2>Cooked Food</h2>
          {cookedFood.length === 0 ? (
            <p className="empty-message">No cooked food yet. Cook something first!</p>
          ) : (
            <>
              <p className="feed-hint">Select a dish, then choose a pet to feed!</p>
              <div className="cooked-food-grid">
                {cookedFood.map((food, index) => {
                  const recipe = RECIPES[food.recipeId];
                  return (
                    <div
                      key={index}
                      className={`cooked-food-card ${feedingFood?.index === index ? 'selected' : ''}`}
                      onClick={() => setFeedingFood({ index, food })}
                    >
                      <span className="food-emoji">{recipe.emoji}</span>
                      <span className="food-name">{recipe.name}</span>
                      <span className={`food-quality ${food.quality}`}>
                        {food.quality === 'perfect' ? '⭐ Perfect' :
                         food.quality === 'good' ? '✨ Good' : '💨 Burnt'}
                      </span>
                    </div>
                  );
                })}
              </div>

              {feedingFood && (
                <div className="pet-selection">
                  <h3>Feed to which pet?</h3>
                  <div className="pet-choices">
                    {PETS.map(pet => {
                      const PetComponent = petComponents[pet.type];
                      const happiness = petHappiness[pet.id];
                      const recipe = RECIPES[feedingFood.food.recipeId];
                      const willLove = pet.preferences.loves.some(tag => recipe.tags.includes(tag));
                      const willLike = pet.preferences.likes.some(tag => recipe.tags.includes(tag));

                      return (
                        <button
                          key={pet.id}
                          className="pet-feed-btn"
                          onClick={() => handleFeedPet(pet.id)}
                        >
                          <div className="pet-avatar-small">
                            <PetComponent mood={happiness >= 50 ? 'happy' : 'neutral'} />
                          </div>
                          <span className="pet-name">{pet.name}</span>
                          <span className="pet-hint">
                            {willLove ? '💕 Will love!' : willLike ? '😊 Will like' : '🙂'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <button className="cancel-feed-btn" onClick={() => setFeedingFood(null)}>
                    Cancel
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Ingredients Tab */}
      {activeTab === 'ingredients' && (
        <div className="kitchen-content">
          <h2>Pantry</h2>
          <div className="pantry-grid">
            {Object.entries(INGREDIENTS).map(([id, ing]) => {
              const count = ingredients[id] || 0;
              return (
                <div key={id} className={`pantry-item ${count > 0 ? 'have' : 'empty'}`}>
                  <span className="pantry-emoji">{ing.emoji}</span>
                  <span className="pantry-name">{ing.name}</span>
                  <span className="pantry-count">×{count}</span>
                </div>
              );
            })}
          </div>
          <p className="pantry-hint">
            Get ingredients from jobs or buy basics at the grocery store!
          </p>
        </div>
      )}

      {/* Cooking Minigame Modal */}
      {isCooking && selectedRecipe && (
        <CookingMinigame
          recipe={selectedRecipe}
          onComplete={handleCookingComplete}
          onCancel={() => {
            setIsCooking(false);
            setSelectedRecipe(null);
          }}
        />
      )}
    </div>
  );
}
