import { useState, useEffect } from 'react';

export default function Axolotl({ mood = 'happy', animate = false }) {
  const [blink, setBlink] = useState(false);
  const [wiggle, setWiggle] = useState(0);

  useEffect(() => {
    // Blinking animation
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 3000 + Math.random() * 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    if (animate) {
      const wiggleInterval = setInterval(() => {
        setWiggle(w => (w + 1) % 3);
      }, 300);
      return () => clearInterval(wiggleInterval);
    }
  }, [animate]);

  const wiggleTransform = animate
    ? `rotate(${(wiggle - 1) * 3})`
    : 'rotate(0)';

  return (
    <svg
      viewBox="0 0 200 200"
      width="150"
      height="150"
      style={{ transform: wiggleTransform, transition: 'transform 0.3s ease' }}
    >
      {/* Body */}
      <ellipse cx="100" cy="120" rx="45" ry="35" fill="#FFB6C1" />

      {/* Tail */}
      <path
        d="M 145 120 Q 170 110 180 130 Q 170 150 145 140"
        fill="#FFB6C1"
        stroke="#FF91A4"
        strokeWidth="2"
      />
      <path
        d="M 180 130 Q 185 120 190 130 Q 185 140 180 130"
        fill="#FFB6C1"
        stroke="#FF91A4"
        strokeWidth="1"
      />

      {/* Head */}
      <ellipse cx="100" cy="85" rx="40" ry="35" fill="#FFB6C1" />

      {/* Gills - Left */}
      <g transform="translate(55, 60)">
        <ellipse cx="0" cy="0" rx="8" ry="20" fill="#FF69B4" transform="rotate(-30)" />
        <ellipse cx="-10" cy="5" rx="6" ry="18" fill="#FF69B4" transform="rotate(-45)" />
        <ellipse cx="-15" cy="12" rx="5" ry="15" fill="#FF69B4" transform="rotate(-60)" />
      </g>

      {/* Gills - Right */}
      <g transform="translate(145, 60)">
        <ellipse cx="0" cy="0" rx="8" ry="20" fill="#FF69B4" transform="rotate(30)" />
        <ellipse cx="10" cy="5" rx="6" ry="18" fill="#FF69B4" transform="rotate(45)" />
        <ellipse cx="15" cy="12" rx="5" ry="15" fill="#FF69B4" transform="rotate(60)" />
      </g>

      {/* Eyes */}
      <g>
        {/* Left eye */}
        <ellipse cx="82" cy="80" rx="12" ry={blink ? 2 : 14} fill="white" />
        <ellipse cx="84" cy="82" rx="6" ry={blink ? 1 : 8} fill="#2C1810" />
        <circle cx="86" cy="78" r="3" fill="white" />

        {/* Right eye */}
        <ellipse cx="118" cy="80" rx="12" ry={blink ? 2 : 14} fill="white" />
        <ellipse cx="120" cy="82" rx="6" ry={blink ? 1 : 8} fill="#2C1810" />
        <circle cx="122" cy="78" r="3" fill="white" />
      </g>

      {/* Cheeks */}
      <ellipse cx="70" cy="95" rx="8" ry="5" fill="#FF91A4" opacity="0.6" />
      <ellipse cx="130" cy="95" rx="8" ry="5" fill="#FF91A4" opacity="0.6" />

      {/* Mouth */}
      {mood === 'happy' ? (
        <path d="M 90 100 Q 100 110 110 100" stroke="#2C1810" strokeWidth="2" fill="none" strokeLinecap="round" />
      ) : mood === 'eating' ? (
        <ellipse cx="100" cy="102" rx="8" ry="6" fill="#2C1810" />
      ) : (
        <path d="M 95 102 L 105 102" stroke="#2C1810" strokeWidth="2" strokeLinecap="round" />
      )}

      {/* Front legs */}
      <ellipse cx="65" cy="140" rx="12" ry="8" fill="#FFB6C1" />
      <ellipse cx="135" cy="140" rx="12" ry="8" fill="#FFB6C1" />

      {/* Spots */}
      <circle cx="85" cy="115" r="4" fill="#FF91A4" opacity="0.5" />
      <circle cx="115" cy="125" r="3" fill="#FF91A4" opacity="0.5" />
      <circle cx="95" cy="130" r="3" fill="#FF91A4" opacity="0.5" />
    </svg>
  );
}
