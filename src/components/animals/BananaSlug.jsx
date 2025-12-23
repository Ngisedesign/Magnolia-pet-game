import { useState, useEffect } from 'react';

export default function BananaSlug({ mood = 'happy', animate = false }) {
  const [blink, setBlink] = useState(false);
  const [stretch, setStretch] = useState(0);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 3500 + Math.random() * 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    if (animate) {
      const stretchInterval = setInterval(() => {
        setStretch(s => (s + 1) % 4);
      }, 400);
      return () => clearInterval(stretchInterval);
    }
  }, [animate]);

  const bodyStretch = animate ? 1 + (stretch % 2) * 0.05 : 1;
  const yOffset = animate ? Math.sin(stretch * Math.PI / 2) * 3 : 0;

  return (
    <svg
      viewBox="0 0 200 200"
      width="150"
      height="150"
    >
      {/* Slime trail */}
      <ellipse cx="70" cy="155" rx="40" ry="8" fill="#C4E538" opacity="0.3" />

      {/* Body */}
      <g transform={`translate(0, ${yOffset}) scale(${bodyStretch}, 1)`}>
        <path
          d="M 40 140
             Q 30 120 50 100
             Q 80 70 120 80
             Q 160 90 170 120
             Q 175 140 160 150
             Q 120 165 80 160
             Q 50 155 40 140"
          fill="#FFE135"
          stroke="#E6C700"
          strokeWidth="2"
        />

        {/* Darker spots on body */}
        <ellipse cx="80" cy="130" rx="15" ry="10" fill="#D4A900" opacity="0.4" />
        <ellipse cx="120" cy="120" rx="12" ry="8" fill="#D4A900" opacity="0.3" />
        <ellipse cx="100" cy="145" rx="10" ry="6" fill="#D4A900" opacity="0.3" />
        <ellipse cx="145" cy="130" rx="8" ry="6" fill="#D4A900" opacity="0.4" />

        {/* Mantle (the bump behind the head) */}
        <ellipse cx="75" cy="105" rx="20" ry="15" fill="#FFE135" stroke="#E6C700" strokeWidth="1" />
      </g>

      {/* Head area */}
      <g transform={`translate(0, ${yOffset})`}>
        {/* Eye stalks */}
        <path d="M 55 95 Q 50 75 45 60" stroke="#FFE135" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M 75 90 Q 80 70 85 55" stroke="#FFE135" strokeWidth="8" fill="none" strokeLinecap="round" />

        {/* Eyes on stalks */}
        <g>
          {/* Left eye */}
          <circle cx="45" cy="55" r="10" fill="white" stroke="#E6C700" strokeWidth="1" />
          <ellipse cx="46" cy="56" rx="5" ry={blink ? 1 : 6} fill="#2C1810" />
          <circle cx="48" cy="53" r="2" fill="white" />

          {/* Right eye */}
          <circle cx="85" cy="50" r="10" fill="white" stroke="#E6C700" strokeWidth="1" />
          <ellipse cx="86" cy="51" rx="5" ry={blink ? 1 : 6} fill="#2C1810" />
          <circle cx="88" cy="48" r="2" fill="white" />
        </g>

        {/* Lower tentacles (smell sensors) */}
        <path d="M 50 105 Q 45 110 40 108" stroke="#FFE135" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M 60 105 Q 55 112 50 110" stroke="#FFE135" strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* Face */}
        {/* Cheeks */}
        <ellipse cx="50" cy="98" rx="6" ry="4" fill="#FFB347" opacity="0.5" />
        <ellipse cx="80" cy="95" rx="6" ry="4" fill="#FFB347" opacity="0.5" />

        {/* Mouth */}
        {mood === 'happy' ? (
          <path d="M 58 100 Q 65 108 72 100" stroke="#2C1810" strokeWidth="2" fill="none" strokeLinecap="round" />
        ) : mood === 'eating' ? (
          <ellipse cx="65" cy="102" rx="6" ry="5" fill="#2C1810" />
        ) : (
          <path d="M 60 102 L 70 102" stroke="#2C1810" strokeWidth="2" strokeLinecap="round" />
        )}
      </g>

      {/* Shimmer highlights */}
      <ellipse cx="90" cy="110" rx="20" ry="8" fill="white" opacity="0.2" />
      <ellipse cx="130" cy="125" rx="15" ry="6" fill="white" opacity="0.15" />
    </svg>
  );
}
