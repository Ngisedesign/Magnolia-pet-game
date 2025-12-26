import './WorldMap.css';

export default function WorldMap({ width, height, zones }) {
  return (
    <div className="world-map" style={{ width, height }}>
      <svg viewBox={`0 0 ${width} ${height}`} className="map-svg">
        {/* Ground layers */}
        <rect width={width} height={height} fill="#90EE90" />

        {/* Grass patterns */}
        {[...Array(50)].map((_, i) => (
          <g key={`grass-${i}`}>
            <ellipse
              cx={Math.random() * width}
              cy={Math.random() * height}
              rx={30 + Math.random() * 20}
              ry={20 + Math.random() * 15}
              fill="#7CCD7C"
              opacity={0.5}
            />
          </g>
        ))}

        {/* Paths */}
        <path
          d="M 600 750 L 600 500 L 300 400 M 600 500 L 1000 350 M 600 500 L 1500 500
             M 600 750 L 600 1000 L 400 1100 M 600 1000 L 800 1000 L 1300 900
             M 1500 500 L 1700 800 M 300 400 L 200 900"
          stroke="#DEB887"
          strokeWidth="60"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 600 750 L 600 500 L 300 400 M 600 500 L 1000 350 M 600 500 L 1500 500
             M 600 750 L 600 1000 L 400 1100 M 600 1000 L 800 1000 L 1300 900
             M 1500 500 L 1700 800 M 300 400 L 200 900"
          stroke="#D2B48C"
          strokeWidth="50"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Pond */}
        <ellipse cx="1350" cy="920" rx="120" ry="80" fill="#87CEEB" />
        <ellipse cx="1350" cy="920" rx="100" ry="65" fill="#ADD8E6" />
        <ellipse cx="1320" cy="900" rx="30" ry="20" fill="#B0E0E6" opacity="0.6" />

        {/* === BUILDINGS === */}

        {/* Home */}
        <g transform="translate(520, 550)">
          {/* House base */}
          <rect x="0" y="50" width="200" height="120" fill="#FFDAB9" stroke="#DEB887" strokeWidth="3" />
          {/* Roof */}
          <polygon points="100,-20 -20,60 220,60" fill="#B22222" stroke="#8B0000" strokeWidth="2" />
          {/* Door */}
          <rect x="75" y="100" width="50" height="70" fill="#8B4513" />
          <circle cx="115" cy="140" r="5" fill="#FFD700" />
          {/* Windows */}
          <rect x="20" y="70" width="40" height="40" fill="#87CEEB" stroke="white" strokeWidth="3" />
          <rect x="140" y="70" width="40" height="40" fill="#87CEEB" stroke="white" strokeWidth="3" />
          <line x1="40" y1="70" x2="40" y2="110" stroke="white" strokeWidth="2" />
          <line x1="20" y1="90" x2="60" y2="90" stroke="white" strokeWidth="2" />
          <line x1="160" y1="70" x2="160" y2="110" stroke="white" strokeWidth="2" />
          <line x1="140" y1="90" x2="180" y2="90" stroke="white" strokeWidth="2" />
          {/* Chimney */}
          <rect x="150" y="0" width="30" height="40" fill="#B22222" />
        </g>

        {/* Ocean's Treasures Shop */}
        <g transform="translate(220, 280)">
          <rect x="0" y="30" width="180" height="100" fill="#E0FFFF" stroke="#87CEEB" strokeWidth="3" />
          <polygon points="90,-20 -10,40 190,40" fill="#4682B4" stroke="#4169E1" strokeWidth="2" />
          <rect x="65" y="70" width="50" height="60" fill="#5F9EA0" />
          <text x="90" y="20" textAnchor="middle" fontSize="30">🐚</text>
          <rect x="10" y="50" width="40" height="35" fill="#87CEEB" stroke="#4682B4" strokeWidth="2" />
          <rect x="130" y="50" width="40" height="35" fill="#87CEEB" stroke="#4682B4" strokeWidth="2" />
        </g>

        {/* Forest Friends Shop */}
        <g transform="translate(920, 230)">
          <rect x="0" y="30" width="180" height="100" fill="#F5DEB3" stroke="#8B4513" strokeWidth="3" />
          <polygon points="90,-20 -10,40 190,40" fill="#228B22" stroke="#006400" strokeWidth="2" />
          <rect x="65" y="70" width="50" height="60" fill="#6B8E23" />
          <text x="90" y="20" textAnchor="middle" fontSize="30">🌿</text>
          <rect x="10" y="50" width="40" height="35" fill="#90EE90" stroke="#228B22" strokeWidth="2" />
          <rect x="130" y="50" width="40" height="35" fill="#90EE90" stroke="#228B22" strokeWidth="2" />
        </g>

        {/* Honey Hive Shop */}
        <g transform="translate(1420, 380)">
          <rect x="0" y="30" width="180" height="100" fill="#FFFACD" stroke="#DAA520" strokeWidth="3" />
          <polygon points="90,-20 -10,40 190,40" fill="#FFD700" stroke="#B8860B" strokeWidth="2" />
          <rect x="65" y="70" width="50" height="60" fill="#DAA520" />
          <text x="90" y="20" textAnchor="middle" fontSize="30">🍯</text>
          {/* Hexagon windows */}
          <polygon points="30,50 45,40 60,50 60,70 45,80 30,70" fill="#FFE4B5" stroke="#DAA520" strokeWidth="2" />
          <polygon points="120,50 135,40 150,50 150,70 135,80 120,70" fill="#FFE4B5" stroke="#DAA520" strokeWidth="2" />
        </g>

        {/* Kitchen - near home */}
        <g transform="translate(720, 580)">
          {/* Building */}
          <rect x="0" y="20" width="100" height="70" fill="#FFF5EE" stroke="#DEB887" strokeWidth="3" />
          {/* Roof */}
          <polygon points="50,-15 -10,25 110,25" fill="#CD853F" stroke="#8B4513" strokeWidth="2" />
          {/* Door */}
          <rect x="35" y="50" width="30" height="40" fill="#8B4513" />
          <circle cx="58" cy="72" r="3" fill="#FFD700" />
          {/* Window */}
          <rect x="10" y="35" width="20" height="25" fill="#87CEEB" stroke="white" strokeWidth="2" />
          <rect x="70" y="35" width="20" height="25" fill="#87CEEB" stroke="white" strokeWidth="2" />
          {/* Chef hat on roof */}
          <text x="50" y="5" textAnchor="middle" fontSize="25">👨‍🍳</text>
          {/* Steam from chimney */}
          <text x="85" y="-5" fontSize="15" opacity="0.6">💨</text>
        </g>

        {/* === DECORATIONS === */}

        {/* Trees */}
        {[
          { x: 100, y: 600 }, { x: 1600, y: 300 }, { x: 1800, y: 1100 },
          { x: 500, y: 1200 }, { x: 150, y: 200 }, { x: 1900, y: 600 },
          { x: 50, y: 1000 }, { x: 1700, y: 150 }, { x: 900, y: 1300 },
        ].map((tree, i) => (
          <g key={`tree-${i}`} transform={`translate(${tree.x}, ${tree.y})`}>
            <rect x="-8" y="20" width="16" height="40" fill="#8B4513" />
            <ellipse cx="0" cy="0" rx="35" ry="45" fill="#228B22" />
            <ellipse cx="-15" cy="15" rx="20" ry="28" fill="#2E8B57" />
            <ellipse cx="18" cy="10" rx="22" ry="30" fill="#3CB371" />
          </g>
        ))}

        {/* Flowers near garden */}
        {[...Array(12)].map((_, i) => (
          <text
            key={`flower-${i}`}
            x={350 + (i % 4) * 40}
            y={1080 + Math.floor(i / 4) * 35}
            fontSize="24"
          >
            {['🌸', '🌼', '🌷', '🌻'][i % 4]}
          </text>
        ))}

        {/* Flower field for job */}
        {[...Array(15)].map((_, i) => (
          <text
            key={`jobflower-${i}`}
            x={1650 + (i % 5) * 30}
            y={760 + Math.floor(i / 5) * 30}
            fontSize="20"
          >
            {['🌸', '🌺', '💐'][i % 3]}
          </text>
        ))}

        {/* Fishing spot */}
        <ellipse cx="220" cy="950" rx="60" ry="40" fill="#4682B4" />
        <text x="200" y="960" fontSize="24">🎣</text>

        {/* Delivery station */}
        <g transform="translate(1080, 580)">
          <rect x="0" y="0" width="60" height="50" fill="#DEB887" stroke="#8B4513" strokeWidth="2" />
          <text x="30" y="35" textAnchor="middle" fontSize="24">📦</text>
        </g>

        {/* Park bench */}
        <g transform="translate(780, 990)">
          <rect x="0" y="10" width="100" height="15" fill="#8B4513" rx="3" />
          <rect x="5" y="25" width="10" height="20" fill="#8B4513" />
          <rect x="85" y="25" width="10" height="20" fill="#8B4513" />
          <rect x="0" y="0" width="100" height="12" fill="#A0522D" rx="3" />
        </g>

        {/* Picnic blanket */}
        <g transform="translate(380, 1090)">
          <rect x="0" y="0" width="80" height="60" fill="#FF6B6B" rx="5" />
          <rect x="0" y="0" width="40" height="30" fill="#FFB6C1" />
          <rect x="40" y="30" width="40" height="30" fill="#FFB6C1" />
          <text x="40" y="40" textAnchor="middle" fontSize="20">🧺</text>
        </g>

        {/* Ducks in pond */}
        <text x="1300" y="910" fontSize="20">🦆</text>
        <text x="1380" y="940" fontSize="18">🦆</text>

        {/* Butterflies */}
        <text x="700" y="300" fontSize="16" className="flutter">🦋</text>
        <text x="1200" y="700" fontSize="14" className="flutter">🦋</text>

        {/* === ZONE INDICATORS === */}
        {zones.filter(z => z.type === 'job').map(zone => (
          <g key={zone.id}>
            <rect
              x={zone.x}
              y={zone.y}
              width={zone.width}
              height={zone.height}
              fill="rgba(255, 215, 0, 0.2)"
              stroke="#FFD700"
              strokeWidth="2"
              strokeDasharray="5,5"
              rx="10"
            />
            <text
              x={zone.x + zone.width / 2}
              y={zone.y - 10}
              textAnchor="middle"
              fontSize="14"
              fill="#8B4513"
              fontWeight="bold"
            >
              💰 {zone.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
