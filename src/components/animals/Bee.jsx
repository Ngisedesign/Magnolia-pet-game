import { useState, useEffect } from 'react';

export default function Bee({ mood = 'happy', animate = false }) {
  const [blink, setBlink] = useState(false);
  const [wingPhase, setWingPhase] = useState(0);
  const [hover, setHover] = useState(0);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 2500 + Math.random() * 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    // Wing flapping animation
    const wingInterval = setInterval(() => {
      setWingPhase(w => (w + 1) % 4);
    }, 80);

    return () => clearInterval(wingInterval);
  }, []);

  useEffect(() => {
    if (animate) {
      const hoverInterval = setInterval(() => {
        setHover(h => (h + 1) % 8);
      }, 150);
      return () => clearInterval(hoverInterval);
    }
  }, [animate]);

  const wingAngle = Math.sin(wingPhase * Math.PI / 2) * 20;
  const hoverY = animate ? Math.sin(hover * Math.PI / 4) * 5 : 0;

  return (
    <svg
      viewBox="0 0 200 200"
      width="150"
      height="150"
    >
      <g transform={`translate(0, ${hoverY})`}>
        {/* Wings - behind body */}
        <g>
          {/* Left wing */}
          <ellipse
            cx="65"
            cy="75"
            rx="30"
            ry="18"
            fill="rgba(200, 230, 255, 0.7)"
            stroke="rgba(150, 200, 255, 0.8)"
            strokeWidth="1"
            transform={`rotate(${-30 + wingAngle}, 85, 85)`}
          />
          {/* Right wing */}
          <ellipse
            cx="135"
            cy="75"
            rx="30"
            ry="18"
            fill="rgba(200, 230, 255, 0.7)"
            stroke="rgba(150, 200, 255, 0.8)"
            strokeWidth="1"
            transform={`rotate(${30 - wingAngle}, 115, 85)`}
          />
        </g>

        {/* Body */}
        <ellipse cx="100" cy="115" rx="35" ry="40" fill="#FFD93D" />

        {/* Stripes */}
        <ellipse cx="100" cy="95" rx="32" ry="8" fill="#2C1810" />
        <ellipse cx="100" cy="115" rx="34" ry="8" fill="#2C1810" />
        <ellipse cx="100" cy="135" rx="30" ry="8" fill="#2C1810" />

        {/* Fuzzy texture */}
        <ellipse cx="100" cy="105" rx="30" ry="6" fill="#FFE566" />
        <ellipse cx="100" cy="125" rx="28" ry="5" fill="#FFE566" />

        {/* Head */}
        <circle cx="100" cy="60" r="28" fill="#2C1810" />

        {/* Face fur */}
        <ellipse cx="100" cy="65" rx="22" ry="18" fill="#3D2817" />

        {/* Antennae */}
        <path d="M 85 35 Q 80 20 75 15" stroke="#2C1810" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="75" cy="15" r="4" fill="#2C1810" />
        <path d="M 115 35 Q 120 20 125 15" stroke="#2C1810" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="125" cy="15" r="4" fill="#2C1810" />

        {/* Eyes */}
        <g>
          {/* Left eye */}
          <ellipse cx="88" cy="55" rx="10" ry={blink ? 2 : 12} fill="white" />
          <ellipse cx="90" cy="57" rx="5" ry={blink ? 1 : 7} fill="#2C1810" />
          <circle cx="92" cy="53" r="3" fill="white" />

          {/* Right eye */}
          <ellipse cx="112" cy="55" rx="10" ry={blink ? 2 : 12} fill="white" />
          <ellipse cx="114" cy="57" rx="5" ry={blink ? 1 : 7} fill="#2C1810" />
          <circle cx="116" cy="53" r="3" fill="white" />
        </g>

        {/* Cheeks */}
        <ellipse cx="78" cy="68" rx="6" ry="4" fill="#FF91A4" opacity="0.6" />
        <ellipse cx="122" cy="68" rx="6" ry="4" fill="#FF91A4" opacity="0.6" />

        {/* Mouth */}
        {mood === 'happy' ? (
          <path d="M 93 75 Q 100 82 107 75" stroke="#FFD93D" strokeWidth="2" fill="none" strokeLinecap="round" />
        ) : mood === 'eating' ? (
          <ellipse cx="100" cy="77" rx="5" ry="4" fill="#FFD93D" />
        ) : (
          <path d="M 95 77 L 105 77" stroke="#FFD93D" strokeWidth="2" strokeLinecap="round" />
        )}

        {/* Legs */}
        <g stroke="#2C1810" strokeWidth="3" fill="none" strokeLinecap="round">
          {/* Left legs */}
          <path d="M 70 100 Q 55 105 50 115" />
          <path d="M 68 120 Q 50 125 45 135" />
          <path d="M 70 140 Q 55 150 50 160" />

          {/* Right legs */}
          <path d="M 130 100 Q 145 105 150 115" />
          <path d="M 132 120 Q 150 125 155 135" />
          <path d="M 130 140 Q 145 150 150 160" />
        </g>

        {/* Stinger */}
        <path d="M 100 155 L 100 165 L 103 160 L 100 165 L 97 160" fill="#2C1810" stroke="#2C1810" strokeWidth="1" />
      </g>
    </svg>
  );
}
