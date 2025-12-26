import { useState } from 'react';
import { useGame, STORE_ITEMS, PETS } from '../context/GameContext';
import { Axolotl, BananaSlug, Bee } from './animals';
import './Store.css';

const petComponents = {
  Axolotl,
  BananaSlug,
  Bee,
};

const STORE_THEMES = {
  store_sea: { key: 'sea', bg: 'linear-gradient(180deg, #E3F2FD 0%, #BBDEFB 100%)' },
  store_nature: { key: 'nature', bg: 'linear-gradient(180deg, #E8F5E9 0%, #C8E6C9 100%)' },
  store_bee: { key: 'bee', bg: 'linear-gradient(180deg, #FFF8E1 0%, #FFECB3 100%)' },
};

export default function Store({ storeId }) {
  const {
    goToLocation,
    coins,
    buyItem,
    inventory,
    giveItemToPet,
    getPetItemReaction,
    petHappiness,
  } = useGame();

  const [selectedItem, setSelectedItem] = useState(null);
  const [showGiveModal, setShowGiveModal] = useState(false);
  const [lastReaction, setLastReaction] = useState(null);
  const [notification, setNotification] = useState(null);

  const theme = STORE_THEMES[storeId];
  const store = STORE_ITEMS[theme.key];

  const handleBuy = (item) => {
    if (buyItem(item)) {
      setNotification({ type: 'success', message: `Bought ${item.name}!` });
      setTimeout(() => setNotification(null), 2000);
    } else {
      setNotification({ type: 'error', message: 'Not enough coins!' });
      setTimeout(() => setNotification(null), 2000);
    }
  };

  const handleGiveItem = (item) => {
    setSelectedItem(item);
    setShowGiveModal(true);
    setLastReaction(null);
  };

  const handleSelectPet = (petId) => {
    if (selectedItem) {
      // Find the full item data
      let fullItem = null;
      for (const storeKey of Object.keys(STORE_ITEMS)) {
        const found = STORE_ITEMS[storeKey].items.find(i => i.id === selectedItem.id);
        if (found) {
          fullItem = found;
          break;
        }
      }

      if (fullItem) {
        const reaction = giveItemToPet(petId, fullItem);
        setLastReaction({ petId, reaction });

        const reactionMessages = {
          love: 'loves it! 💕',
          like: 'likes it! 😊',
          neutral: 'accepts it. 🙂',
          dislike: "doesn't like it... 😕",
        };

        const pet = PETS.find(p => p.id === petId);
        setNotification({
          type: reaction === 'love' || reaction === 'like' ? 'success' : reaction === 'dislike' ? 'error' : 'neutral',
          message: `${pet.name} ${reactionMessages[reaction]}`,
        });

        setTimeout(() => {
          setNotification(null);
          setShowGiveModal(false);
          setSelectedItem(null);
          setLastReaction(null);
        }, 2000);
      }
    }
  };

  // Get inventory items with full data
  const inventoryItems = inventory.map(itemId => {
    for (const storeKey of Object.keys(STORE_ITEMS)) {
      const found = STORE_ITEMS[storeKey].items.find(i => i.id === itemId);
      if (found) return found;
    }
    return null;
  }).filter(Boolean);

  return (
    <div className="store" style={{ background: theme.bg }}>
      {/* Header */}
      <header className="store-header">
        <button className="back-button" onClick={() => goToLocation('world')}>
          ← Back
        </button>
        <h1 className="store-title">
          <span>{store.icon}</span> {store.name}
        </h1>
        <div className="coin-display">
          <span>🪙</span> {coins}
        </div>
      </header>

      {/* Notification */}
      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      {/* Store items */}
      <div className="store-section">
        <h2>Items for Sale</h2>
        <div className="items-grid">
          {store.items.map(item => (
            <div key={item.id} className="store-item">
              <span className="item-emoji">{item.emoji}</span>
              <span className="item-name">{item.name}</span>
              <span className="item-desc">{item.description}</span>
              <button
                className="buy-button"
                onClick={() => handleBuy(item)}
                disabled={coins < item.price}
              >
                🪙 {item.price}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Inventory section */}
      {inventoryItems.length > 0 && (
        <div className="store-section inventory-section">
          <h2>Your Items</h2>
          <p className="inventory-hint">Tap an item to give it to a pet!</p>
          <div className="items-grid inventory-grid">
            {inventoryItems.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="inventory-item"
                onClick={() => handleGiveItem(item)}
              >
                <span className="item-emoji">{item.emoji}</span>
                <span className="item-name">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Give to pet modal */}
      {showGiveModal && selectedItem && (
        <div className="modal-overlay" onClick={() => setShowGiveModal(false)}>
          <div className="give-modal" onClick={e => e.stopPropagation()}>
            <h3>Give {selectedItem.name} to...</h3>
            <div className="pet-choices">
              {PETS.map(pet => {
                const PetComponent = petComponents[pet.type];
                const reaction = getPetItemReaction(pet.id, selectedItem);
                const happiness = petHappiness[pet.id];

                return (
                  <button
                    key={pet.id}
                    className={`pet-choice ${lastReaction?.petId === pet.id ? lastReaction.reaction : ''}`}
                    onClick={() => handleSelectPet(pet.id)}
                    disabled={lastReaction !== null}
                  >
                    <div className="pet-choice-avatar">
                      <PetComponent mood={happiness >= 50 ? 'happy' : 'neutral'} />
                    </div>
                    <span className="pet-choice-name">{pet.name}</span>
                    <span className="pet-choice-hint">
                      {reaction === 'love' ? '💕 Will love!' :
                       reaction === 'like' ? '😊 Will like' :
                       reaction === 'dislike' ? '😕 Might not like' :
                       '🙂 Okay'}
                    </span>
                  </button>
                );
              })}
            </div>
            <button className="cancel-button" onClick={() => setShowGiveModal(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
