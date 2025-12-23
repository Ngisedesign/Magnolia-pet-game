import './SceneBackground.css';

export default function SceneBackground({ activityId }) {
  const backgrounds = {
    feed: <KitchenScene />,
    bathe: <BathroomScene />,
    play: <PlayroomScene />,
    walk: <ParkScene />,
    dinner: <DiningScene />,
    story: <LibraryScene />,
    bed: <BedroomScene />,
  };

  return (
    <div className="scene-background">
      {backgrounds[activityId]}
    </div>
  );
}

function KitchenScene() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="scene-svg">
      {/* Sky/Wall */}
      <rect width="800" height="500" fill="#FFF8E7" />

      {/* Window */}
      <rect x="500" y="50" width="150" height="120" fill="#87CEEB" stroke="#8B4513" strokeWidth="8" rx="5" />
      <line x1="575" y1="50" x2="575" y2="170" stroke="#8B4513" strokeWidth="4" />
      <line x1="500" y1="110" x2="650" y2="110" stroke="#8B4513" strokeWidth="4" />
      {/* Curtains */}
      <path d="M490 45 Q510 80 490 170" fill="#FFB6C1" />
      <path d="M660 45 Q640 80 660 170" fill="#FFB6C1" />

      {/* Counter */}
      <rect x="0" y="280" width="800" height="30" fill="#DEB887" />
      <rect x="0" y="310" width="800" height="190" fill="#D2691E" />

      {/* Cabinet doors */}
      <rect x="50" y="330" width="100" height="150" fill="#CD853F" stroke="#8B4513" strokeWidth="3" rx="5" />
      <circle cx="130" cy="405" r="8" fill="#FFD700" />
      <rect x="200" y="330" width="100" height="150" fill="#CD853F" stroke="#8B4513" strokeWidth="3" rx="5" />
      <circle cx="280" cy="405" r="8" fill="#FFD700" />

      {/* Floor */}
      <rect x="0" y="400" width="800" height="100" fill="#DEB887" />
      {/* Floor tiles pattern */}
      {[0, 100, 200, 300, 400, 500, 600, 700].map(x => (
        <rect key={x} x={x} y="400" width="100" height="100" fill="none" stroke="#CD853F" strokeWidth="2" />
      ))}

      {/* Refrigerator */}
      <rect x="650" y="200" width="120" height="280" fill="#E8E8E8" stroke="#C0C0C0" strokeWidth="3" rx="5" />
      <rect x="660" y="210" width="100" height="120" fill="#D3D3D3" rx="3" />
      <rect x="660" y="340" width="100" height="130" fill="#D3D3D3" rx="3" />
      <circle cx="750" cy="270" r="6" fill="#808080" />
      <circle cx="750" cy="400" r="6" fill="#808080" />

      {/* Decorative elements */}
      <text x="100" y="250" fontSize="40">🍳</text>
      <text x="200" y="250" fontSize="30">🥄</text>
    </svg>
  );
}

function BathroomScene() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="scene-svg">
      {/* Wall - tile pattern */}
      <rect width="800" height="500" fill="#E0F7FA" />
      {/* Tile pattern */}
      {[...Array(8)].map((_, i) => (
        [...Array(5)].map((_, j) => (
          <rect key={`${i}-${j}`} x={i * 100} y={j * 100} width="100" height="100"
                fill={((i + j) % 2 === 0) ? "#B2EBF2" : "#E0F7FA"} stroke="#80DEEA" strokeWidth="1" />
        ))
      ))}

      {/* Bathtub */}
      <ellipse cx="400" cy="380" rx="250" ry="80" fill="#FFFFFF" stroke="#B0BEC5" strokeWidth="4" />
      <ellipse cx="400" cy="360" rx="230" ry="65" fill="#81D4FA" />
      {/* Bubbles */}
      <circle cx="300" cy="340" r="20" fill="white" opacity="0.8" />
      <circle cx="350" cy="330" r="25" fill="white" opacity="0.8" />
      <circle cx="420" cy="335" r="18" fill="white" opacity="0.8" />
      <circle cx="480" cy="340" r="22" fill="white" opacity="0.8" />
      <circle cx="520" cy="350" r="15" fill="white" opacity="0.8" />

      {/* Faucet */}
      <rect x="580" y="280" width="40" height="60" fill="#C0C0C0" rx="5" />
      <ellipse cx="600" cy="340" rx="25" ry="10" fill="#A0A0A0" />
      <rect x="590" y="250" width="20" height="40" fill="#C0C0C0" />
      <circle cx="600" cy="245" r="15" fill="#FFD700" />

      {/* Shelf with items */}
      <rect x="50" y="150" width="150" height="15" fill="#8D6E63" />
      <text x="70" y="145" fontSize="35">🧴</text>
      <text x="120" y="145" fontSize="35">🧼</text>

      {/* Mirror */}
      <ellipse cx="650" cy="150" rx="60" ry="80" fill="#E3F2FD" stroke="#FFD700" strokeWidth="5" />

      {/* Floor */}
      <rect x="0" y="450" width="800" height="50" fill="#90A4AE" />
    </svg>
  );
}

function PlayroomScene() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="scene-svg">
      {/* Wall */}
      <rect width="800" height="500" fill="#FFF9C4" />

      {/* Rainbow on wall */}
      <path d="M100 200 Q250 50 400 200" fill="none" stroke="#FF6B6B" strokeWidth="15" />
      <path d="M115 200 Q250 70 385 200" fill="none" stroke="#FFE66D" strokeWidth="15" />
      <path d="M130 200 Q250 90 370 200" fill="none" stroke="#4ECDC4" strokeWidth="15" />
      <path d="M145 200 Q250 110 355 200" fill="none" stroke="#95E1D3" strokeWidth="15" />

      {/* Carpet */}
      <ellipse cx="400" cy="420" rx="300" ry="60" fill="#FF8A80" />
      <ellipse cx="400" cy="420" rx="250" ry="50" fill="#FFAB91" />

      {/* Floor */}
      <rect x="0" y="380" width="800" height="120" fill="#FFCC80" />

      {/* Toy box */}
      <rect x="600" y="280" width="120" height="100" fill="#7E57C2" rx="10" />
      <rect x="600" y="270" width="120" height="20" fill="#9575CD" rx="5" />
      <text x="620" y="350" fontSize="30">🧸</text>
      <text x="670" y="340" fontSize="25">🎾</text>

      {/* Bookshelf */}
      <rect x="50" y="150" width="100" height="200" fill="#8D6E63" />
      <rect x="55" y="160" width="90" height="40" fill="#6D4C41" />
      <rect x="55" y="210" width="90" height="40" fill="#6D4C41" />
      <rect x="55" y="260" width="90" height="40" fill="#6D4C41" />
      <text x="65" y="195" fontSize="25">📚</text>
      <text x="100" y="195" fontSize="25">📖</text>

      {/* Hanging decorations */}
      <text x="500" y="80" fontSize="50">⭐</text>
      <text x="550" y="120" fontSize="35">🌙</text>
      <text x="600" y="70" fontSize="40">✨</text>
    </svg>
  );
}

function ParkScene() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="scene-svg">
      {/* Sky */}
      <rect width="800" height="500" fill="#87CEEB" />

      {/* Sun */}
      <circle cx="700" cy="80" r="50" fill="#FFD93D" />
      {[...Array(8)].map((_, i) => (
        <line key={i} x1="700" y1="80"
              x2={700 + Math.cos(i * Math.PI / 4) * 80}
              y2={80 + Math.sin(i * Math.PI / 4) * 80}
              stroke="#FFD93D" strokeWidth="4" />
      ))}

      {/* Clouds */}
      <g>
        <ellipse cx="150" cy="80" rx="50" ry="30" fill="white" />
        <ellipse cx="190" cy="70" rx="40" ry="25" fill="white" />
        <ellipse cx="120" cy="90" rx="35" ry="20" fill="white" />
      </g>
      <g>
        <ellipse cx="500" cy="100" rx="45" ry="28" fill="white" />
        <ellipse cx="540" cy="90" rx="35" ry="22" fill="white" />
      </g>

      {/* Hills */}
      <ellipse cx="200" cy="500" rx="300" ry="200" fill="#81C784" />
      <ellipse cx="600" cy="500" rx="350" ry="180" fill="#66BB6A" />

      {/* Path */}
      <path d="M0 450 Q200 400 400 420 Q600 440 800 400" fill="#DEB887" />
      <path d="M0 480 Q200 430 400 450 Q600 470 800 430" fill="#D2B48C" />

      {/* Trees */}
      <g transform="translate(100, 250)">
        <rect x="-10" y="50" width="20" height="60" fill="#8B4513" />
        <ellipse cx="0" cy="30" rx="50" ry="60" fill="#228B22" />
        <ellipse cx="-20" cy="50" rx="30" ry="40" fill="#2E7D32" />
        <ellipse cx="25" cy="45" rx="35" ry="45" fill="#388E3C" />
      </g>
      <g transform="translate(650, 280)">
        <rect x="-8" y="40" width="16" height="50" fill="#8B4513" />
        <ellipse cx="0" cy="20" rx="40" ry="50" fill="#228B22" />
      </g>

      {/* Flowers */}
      <text x="300" y="400" fontSize="25">🌸</text>
      <text x="450" y="420" fontSize="20">🌼</text>
      <text x="550" y="390" fontSize="22">🌷</text>
      <text x="200" y="430" fontSize="18">🌻</text>

      {/* Butterfly */}
      <text x="350" y="200" fontSize="30">🦋</text>
    </svg>
  );
}

function DiningScene() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="scene-svg">
      {/* Wall */}
      <rect width="800" height="500" fill="#FFECB3" />

      {/* Wainscoting */}
      <rect x="0" y="250" width="800" height="250" fill="#FFF8E1" />
      <line x1="0" y1="250" x2="800" y2="250" stroke="#DEB887" strokeWidth="5" />

      {/* Picture frames */}
      <rect x="100" y="80" width="100" height="80" fill="#8D6E63" rx="5" />
      <rect x="110" y="90" width="80" height="60" fill="#E8F5E9" />
      <text x="125" y="135" fontSize="35">🌺</text>

      <rect x="600" y="60" width="120" height="100" fill="#8D6E63" rx="5" />
      <rect x="612" y="72" width="96" height="76" fill="#E3F2FD" />
      <text x="635" y="130" fontSize="45">🏔️</text>

      {/* Table */}
      <ellipse cx="400" cy="380" rx="280" ry="50" fill="#8D6E63" />
      <rect x="180" y="380" width="440" height="20" fill="#6D4C41" />
      {/* Table legs */}
      <rect x="200" y="400" width="30" height="100" fill="#5D4037" />
      <rect x="570" y="400" width="30" height="100" fill="#5D4037" />

      {/* Tablecloth pattern */}
      <ellipse cx="400" cy="370" rx="260" ry="40" fill="#FFCDD2" />

      {/* Chandelier */}
      <g transform="translate(400, 0)">
        <rect x="-5" y="0" width="10" height="40" fill="#FFD700" />
        <ellipse cx="0" cy="50" rx="60" ry="20" fill="#FFD700" />
        <ellipse cx="0" cy="55" rx="50" ry="15" fill="#FFC107" />
        <text x="-40" y="80" fontSize="20">💡</text>
        <text x="-10" y="85" fontSize="20">💡</text>
        <text x="20" y="80" fontSize="20">💡</text>
      </g>

      {/* Floor */}
      <rect x="0" y="470" width="800" height="30" fill="#DEB887" />
    </svg>
  );
}

function LibraryScene() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="scene-svg">
      {/* Wall */}
      <rect width="800" height="500" fill="#D7CCC8" />

      {/* Bookshelf left */}
      <rect x="20" y="50" width="180" height="350" fill="#5D4037" />
      {[0, 1, 2, 3, 4].map(i => (
        <g key={i}>
          <rect x="30" y={60 + i * 70} width="160" height="60" fill="#4E342E" />
          <rect x="35" y={65 + i * 70} width="25" height="50" fill={['#E57373', '#64B5F6', '#81C784', '#FFD54F', '#BA68C8'][i]} rx="2" />
          <rect x="65" y={65 + i * 70} width="20" height="50" fill={['#4FC3F7', '#AED581', '#FF8A65', '#7986CB', '#F06292'][i]} rx="2" />
          <rect x="90" y={70 + i * 70} width="30" height="45" fill={['#4DB6AC', '#DCE775', '#90A4AE', '#FFB74D', '#9575CD'][i]} rx="2" />
          <rect x="125" y={65 + i * 70} width="22" height="50" fill={['#F48FB1', '#80CBC4', '#CE93D8', '#A5D6A7', '#FFCC80'][i]} rx="2" />
          <rect x="152" y={68 + i * 70} width="28" height="47" fill={['#B39DDB', '#EF9A9A', '#80DEEA', '#C5E1A5', '#BCAAA4'][i]} rx="2" />
        </g>
      ))}

      {/* Bookshelf right */}
      <rect x="600" y="50" width="180" height="350" fill="#5D4037" />
      {[0, 1, 2, 3, 4].map(i => (
        <g key={i}>
          <rect x="610" y={60 + i * 70} width="160" height="60" fill="#4E342E" />
          <rect x="615" y={65 + i * 70} width="28" height="50" fill={['#FFD54F', '#81C784', '#E57373', '#BA68C8', '#64B5F6'][i]} rx="2" />
          <rect x="648" y={68 + i * 70} width="24" height="47" fill={['#7986CB', '#FF8A65', '#4FC3F7', '#F06292', '#AED581'][i]} rx="2" />
          <rect x="677" y={65 + i * 70} width="32" height="50" fill={['#90A4AE', '#FFB74D', '#4DB6AC', '#9575CD', '#DCE775'][i]} rx="2" />
          <rect x="714" y={70 + i * 70} width="20" height="45" fill={['#A5D6A7', '#CE93D8', '#80CBC4', '#FFCC80', '#F48FB1'][i]} rx="2" />
          <rect x="739" y={65 + i * 70} width="26" height="50" fill={['#C5E1A5', '#BCAAA4', '#B39DDB', '#80DEEA', '#EF9A9A'][i]} rx="2" />
        </g>
      ))}

      {/* Cozy rug */}
      <ellipse cx="400" cy="430" rx="200" ry="50" fill="#8D6E63" />
      <ellipse cx="400" cy="430" rx="170" ry="40" fill="#A1887F" />

      {/* Reading chair */}
      <path d="M300 350 Q280 320 290 280 Q320 250 380 250 Q440 250 470 280 Q480 320 460 350" fill="#7B1FA2" />
      <rect x="290" y="340" width="180" height="80" fill="#7B1FA2" rx="10" />
      <rect x="270" y="300" width="30" height="120" fill="#6A1B9A" rx="10" />
      <rect x="460" y="300" width="30" height="120" fill="#6A1B9A" rx="10" />

      {/* Lamp */}
      <rect x="520" y="320" width="15" height="100" fill="#FFD700" />
      <path d="M480 320 Q527 280 575 320" fill="#FFECB3" stroke="#FFD700" strokeWidth="3" />
      <ellipse cx="527" cy="295" rx="8" ry="15" fill="#FFF9C4" />

      {/* Floor */}
      <rect x="0" y="470" width="800" height="30" fill="#6D4C41" />

      {/* Window with night sky */}
      <rect x="330" y="60" width="140" height="160" fill="#1A237E" stroke="#8D6E63" strokeWidth="10" rx="5" />
      <circle cx="400" cy="100" r="20" fill="#FFF9C4" />
      <text x="360" y="150" fontSize="15">✨</text>
      <text x="420" y="130" fontSize="12">✨</text>
      <text x="380" y="180" fontSize="10">✨</text>
    </svg>
  );
}

function BedroomScene() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="scene-svg">
      {/* Wall - night gradient */}
      <defs>
        <linearGradient id="nightSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1A237E" />
          <stop offset="100%" stopColor="#3949AB" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#nightSky)" />

      {/* Stars */}
      {[...Array(30)].map((_, i) => (
        <circle key={i} cx={Math.random() * 800} cy={Math.random() * 200} r={Math.random() * 2 + 1} fill="#FFF9C4" opacity={Math.random() * 0.5 + 0.5} />
      ))}

      {/* Moon through window */}
      <rect x="550" y="50" width="150" height="180" fill="#0D1B3E" stroke="#5D4037" strokeWidth="10" rx="5" />
      <circle cx="625" cy="120" r="40" fill="#FFF9C4" />
      <circle cx="610" cy="110" r="35" fill="#0D1B3E" />
      <text x="580" y="180" fontSize="12" fill="#FFF9C4">✨</text>
      <text x="650" y="100" fontSize="10" fill="#FFF9C4">✨</text>

      {/* Large cozy bed */}
      <rect x="100" y="300" width="500" height="150" fill="#5D4037" rx="10" />
      {/* Mattress */}
      <rect x="110" y="280" width="480" height="100" fill="#FFFFFF" rx="10" />
      {/* Blanket */}
      <rect x="110" y="300" width="480" height="80" fill="#CE93D8" rx="5" />
      <rect x="110" y="310" width="480" height="60" fill="#E1BEE7" rx="5" />
      {/* Pattern on blanket */}
      <circle cx="200" cy="340" r="15" fill="#BA68C8" opacity="0.5" />
      <circle cx="350" cy="335" r="20" fill="#BA68C8" opacity="0.5" />
      <circle cx="500" cy="340" r="18" fill="#BA68C8" opacity="0.5" />

      {/* Pillows */}
      <ellipse cx="180" cy="290" rx="50" ry="30" fill="#FFF8E1" />
      <ellipse cx="350" cy="285" rx="55" ry="32" fill="#FFF8E1" />
      <ellipse cx="520" cy="290" rx="50" ry="30" fill="#FFF8E1" />

      {/* Headboard */}
      <rect x="90" y="200" width="520" height="100" fill="#4E342E" rx="15" />
      <rect x="110" y="215" width="150" height="70" fill="#3E2723" rx="10" />
      <rect x="280" y="215" width="150" height="70" fill="#3E2723" rx="10" />
      <rect x="450" y="215" width="150" height="70" fill="#3E2723" rx="10" />

      {/* Night stands */}
      <rect x="30" y="320" width="60" height="80" fill="#5D4037" rx="5" />
      <rect x="610" y="320" width="60" height="80" fill="#5D4037" rx="5" />

      {/* Lamps */}
      <rect x="50" y="290" width="20" height="35" fill="#FFD54F" />
      <ellipse cx="60" cy="280" rx="25" ry="15" fill="#FFF9C4" />
      <rect x="630" y="290" width="20" height="35" fill="#FFD54F" />
      <ellipse cx="640" cy="280" rx="25" ry="15" fill="#FFF9C4" />

      {/* Floor */}
      <rect x="0" y="450" width="800" height="50" fill="#3E2723" />

      {/* Rug */}
      <ellipse cx="350" cy="470" rx="200" ry="25" fill="#7B1FA2" opacity="0.6" />
    </svg>
  );
}
