import { useState } from 'react';
import './InteractiveTools.css';

const TOOLS_BY_ACTIVITY = {
  feed: [
    { id: 'kibble', emoji: '🥣', name: 'Kibble Bowl', description: 'Yummy breakfast!' },
    { id: 'fruit', emoji: '🍎', name: 'Fresh Fruit', description: 'Healthy snack!' },
    { id: 'water', emoji: '💧', name: 'Fresh Water', description: 'Stay hydrated!' },
  ],
  bathe: [
    { id: 'sponge', emoji: '🧽', name: 'Sponge', description: 'Scrub-a-dub!' },
    { id: 'soap', emoji: '🧴', name: 'Shampoo', description: 'Gentle bubbles!' },
    { id: 'towel', emoji: '🛁', name: 'Warm Towel', description: 'So cozy!' },
  ],
  play: [
    { id: 'ball', emoji: '🎾', name: 'Ball', description: 'Fetch!' },
    { id: 'toy', emoji: '🧸', name: 'Stuffed Toy', description: 'Cuddle time!' },
    { id: 'bubbles', emoji: '🫧', name: 'Bubbles', description: 'Pop pop!' },
  ],
  walk: [
    { id: 'leash', emoji: '🦮', name: 'Leash', description: 'Adventure time!' },
    { id: 'treat', emoji: '🦴', name: 'Treat', description: 'Good pet!' },
    { id: 'flower', emoji: '🌸', name: 'Flower', description: 'Smell the flowers!' },
  ],
  dinner: [
    { id: 'dinner', emoji: '🍽️', name: 'Dinner Plate', description: 'Dinner is served!' },
    { id: 'veggies', emoji: '🥕', name: 'Veggies', description: 'Eat your greens!' },
    { id: 'dessert', emoji: '🍰', name: 'Dessert', description: 'Sweet treat!' },
  ],
  story: [
    { id: 'book', emoji: '📖', name: 'Storybook', description: 'Once upon a time...' },
    { id: 'blanket', emoji: '🛋️', name: 'Cozy Blanket', description: 'Snuggle up!' },
    { id: 'milk', emoji: '🥛', name: 'Warm Milk', description: 'Sleepy time drink!' },
  ],
  bed: [
    { id: 'pillow', emoji: '🛏️', name: 'Fluffy Pillow', description: 'So soft!' },
    { id: 'nightlight', emoji: '🌙', name: 'Nightlight', description: 'Sweet dreams!' },
    { id: 'lullaby', emoji: '🎵', name: 'Lullaby', description: 'Zzz...' },
  ],
};

export default function InteractiveTools({ activityId, onToolSelect, selectedTool, usedTools }) {
  const tools = TOOLS_BY_ACTIVITY[activityId] || [];

  return (
    <div className="toolbar">
      <div className="toolbar-label">Choose a tool:</div>
      <div className="tools-container">
        {tools.map(tool => {
          const isUsed = usedTools.has(tool.id);
          const isSelected = selectedTool?.id === tool.id;

          return (
            <button
              key={tool.id}
              className={`tool-button ${isSelected ? 'selected' : ''} ${isUsed ? 'used' : ''}`}
              onClick={() => !isUsed && onToolSelect(tool)}
              disabled={isUsed}
              title={tool.description}
            >
              <span className="tool-emoji">{tool.emoji}</span>
              <span className="tool-name">{tool.name}</span>
              {isUsed && <span className="tool-check">✓</span>}
            </button>
          );
        })}
      </div>
      {selectedTool && (
        <div className="selected-tool-hint">
          Click on a pet to use the {selectedTool.name}!
        </div>
      )}
    </div>
  );
}

export { TOOLS_BY_ACTIVITY };
