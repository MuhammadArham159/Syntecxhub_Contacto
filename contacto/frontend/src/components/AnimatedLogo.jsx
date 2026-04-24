const SIZES = {
  xs: { svg: 28, text: '1rem',   gap: 8  },
  sm: { svg: 36, text: '1.3rem', gap: 10 },
  md: { svg: 48, text: '1.75rem',gap: 12 },
  lg: { svg: 68, text: '2.4rem', gap: 14 },
  xl: { svg: 96, text: '3.4rem', gap: 18 }
};

function AnimatedLogo({ size = 'md', showText = true, light = false, animated = true }) {
  const s = SIZES[size] || SIZES.md;
  const textColor = light ? '#FFFFFF' : 'var(--navy)';
  const ringColor = '#FA8112';
  const softRing  = light ? 'rgba(255,206,153,0.25)' : 'rgba(255,206,153,0.5)';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: s.gap, userSelect: 'none' }}>
      <svg width={s.svg} height={s.svg} viewBox="0 0 100 100" style={{ flexShrink: 0 }}>
        {/* Soft outer ring */}
        <circle cx="50" cy="50" r="44" fill="none" stroke={softRing} strokeWidth="2" />
        {/* Main arc */}
        <circle
          cx="50" cy="50" r="38"
          fill="none"
          stroke={ringColor}
          strokeWidth="8"
          strokeDasharray="195 45"
          strokeLinecap="round"
          style={animated
            ? { transformOrigin: '50% 50%', animation: 'spin 9s linear infinite' }
            : {}}
        />
        {/* Inner fill */}
        <circle cx="50" cy="50" r="22" fill={light ? 'rgba(250,129,18,0.18)' : 'rgba(250,129,18,0.08)'} />
        {/* C letter */}
        <text x="50" y="62" textAnchor="middle" fontSize="30"
          fontFamily="Fraunces, serif" fontWeight="900"
          fill={light ? '#FFFFFF' : 'var(--navy)'}>C</text>
        {/* Primary orbiting dot */}
        <circle cx="50" cy="12" r="6" fill={ringColor}>
          {animated && (
            <animateTransform attributeName="transform" type="rotate"
              from="0 50 50" to="360 50 50" dur="3s" repeatCount="indefinite" />
          )}
        </circle>
        {/* Secondary orbiting dot */}
        <circle cx="50" cy="88" r="4" fill="var(--peach)" opacity="0.8">
          {animated && (
            <animateTransform attributeName="transform" type="rotate"
              from="360 50 50" to="0 50 50" dur="5s" repeatCount="indefinite" />
          )}
        </circle>
      </svg>

      {showText && (
        <span style={{
          fontFamily: 'Fraunces, serif',
          fontSize: s.text,
          fontWeight: 900,
          color: textColor,
          letterSpacing: '-0.025em',
          lineHeight: 1
        }}>
          Contacto
        </span>
      )}
    </div>
  );
}

export default AnimatedLogo;