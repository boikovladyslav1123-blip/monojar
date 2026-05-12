// Prop: percent (0-100) — відсоток заповнення банки
export default function JarSvg({ percent }) {
  const BODY_HEIGHT = 110;
  const fillHeight = Math.min(percent / 100, 1) * BODY_HEIGHT;
  const fillY = 48 + BODY_HEIGHT - fillHeight;

  return (
    <svg
      width="90"
      height="150"
      viewBox="0 0 90 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Банка заповнена на ${Math.round(percent)}%`}
    >
      <defs>
        {/* Кліп-маска для рідини всередині банки */}
        <clipPath id="jar-clip">
          <rect x="10" y="48" width="70" height={BODY_HEIGHT} rx="12" />
        </clipPath>
      </defs>

      {/* Корпус банки */}
      <rect
        x="10" y="48" width="70" height={BODY_HEIGHT}
        rx="12"
        fill="#f5f5f7"
        stroke="#d1d1d6"
        strokeWidth="1.5"
      />

      {/* Рідина (заповнення жовтим) */}
      {fillHeight > 0 && (
        <rect
          x="10"
          y={fillY}
          width="70"
          height={fillHeight}
          fill="#f9d649"
          clipPath="url(#jar-clip)"
        />
      )}

      {/* Хвиля на поверхні рідини */}
      {fillHeight > 8 && (
        <ellipse
          cx="45"
          cy={fillY}
          rx="35"
          ry="5"
          fill="#e8c200"
          clipPath="url(#jar-clip)"
          opacity="0.7"
        />
      )}

      {/* Блік (відблиск скла) */}
      <rect
        x="16" y="56" width="5" height="38"
        rx="2.5"
        fill="white"
        opacity="0.4"
        clipPath="url(#jar-clip)"
      />

      {/* Шийка банки */}
      <rect
        x="25" y="30" width="40" height="20"
        rx="5"
        fill="#f5f5f7"
        stroke="#d1d1d6"
        strokeWidth="1.5"
      />

      {/* Кришка */}
      <rect
        x="16" y="18" width="58" height="15"
        rx="7.5"
        fill="#3a3a3c"
      />

      {/* Ручка кришки */}
      <rect
        x="38" y="10" width="14" height="10"
        rx="5"
        fill="#3a3a3c"
      />

      {/* Відсоток всередині банки */}
      {percent > 8 && (
        <text
          x="45"
          y={48 + BODY_HEIGHT - 10}
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="#7a5c00"
          fontFamily="-apple-system, sans-serif"
        >
          {Math.round(percent)}%
        </text>
      )}
    </svg>
  );
}
