import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const LETTERS = 'Contacto'.split('');

// Contact-themed doodle paths
const DOODLE_PATHS = {
  phone:    'M6.6 10.8c-.8-1.3-.6-3 .5-4.1l1.6-1.6c.4-.4 1-.4 1.4 0l2.1 2.1c.4.4.4 1 0 1.4l-.8.8c-.2.2-.2.5 0 .7l3.5 3.5c.2.2.5.2.7 0l.8-.8c.4-.4 1-.4 1.4 0l2.1 2.1c.4.4.4 1 0 1.4l-1.6 1.6c-1.1 1.1-2.8 1.3-4.1.5L6.6 10.8z',
  bubble:   'M20 2H4C2.9 2 2 2.9 2 4v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 12H6l-2 2V4h16v10z',
  person:   'M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z',
  star:     'M12 2l2.9 6.3 6.8.9-5 4.6 1.2 6.7L12 17.3l-5.9 3.2 1.2-6.7-5-4.6 6.8-.9z',
  calendar: 'M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z',
  heart:    'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  note:     'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
  search:   'M15.5 14h-.79l-.28-.27A6.5 6.5 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  email:    'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
  pin:      'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z',
  bell:     'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z',
  idcard:   'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM8 9c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm4 8H4v-1c0-1.33 2.67-2 4-2s4 .67 4 2v1zm7-1h-5V14h5v2zm0-4h-5v-2h5v2z',
  mobile:   'M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z',
  tag:      'M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z',
  group:    'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  bookmark: 'M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z',
};

const DOODLES = [
  { type:'phone',    x:'5%',   y:'6%',   s:30, r:-20, c:'#FA8112', o:0.55 },
  { type:'bubble',   x:'88%',  y:'4%',   s:34, r:12,  c:'#FFCE99', o:0.5  },
  { type:'person',   x:'76%',  y:'10%',  s:28, r:8,   c:'#FA8112', o:0.45 },
  { type:'star',     x:'14%',  y:'80%',  s:26, r:22,  c:'#FA8112', o:0.5  },
  { type:'calendar', x:'83%',  y:'76%',  s:32, r:-10, c:'#FFCE99', o:0.45 },
  { type:'heart',    x:'4%',   y:'50%',  s:24, r:0,   c:'#FA8112', o:0.4  },
  { type:'note',     x:'91%',  y:'42%',  s:28, r:6,   c:'#FA8112', o:0.45 },
  { type:'search',   x:'20%',  y:'90%',  s:26, r:-14, c:'#FFCE99', o:0.5  },
  { type:'email',    x:'62%',  y:'87%',  s:30, r:5,   c:'#FA8112', o:0.45 },
  { type:'pin',      x:'40%',  y:'3%',   s:26, r:0,   c:'#FFCE99', o:0.45 },
  { type:'bell',     x:'55%',  y:'94%',  s:24, r:-8,  c:'#FA8112', o:0.4  },
  { type:'idcard',   x:'30%',  y:'6%',   s:32, r:10,  c:'#FA8112', o:0.38 },
  { type:'mobile',   x:'94%',  y:'24%',  s:28, r:-4,  c:'#FFCE99', o:0.4  },
  { type:'tag',      x:'2%',   y:'28%',  s:26, r:28,  c:'#FA8112', o:0.38 },
  { type:'group',    x:'8%',   y:'64%',  s:28, r:4,   c:'#FFCE99', o:0.42 },
  { type:'bookmark', x:'70%',  y:'57%',  s:24, r:-10, c:'#FFCE99', o:0.38 },
  { type:'phone',    x:'48%',  y:'89%',  s:22, r:18,  c:'#FA8112', o:0.32 },
  { type:'star',     x:'25%',  y:'2%',   s:20, r:30,  c:'#FFCE99', o:0.35 },
  { type:'bubble',   x:'3%',   y:'85%',  s:26, r:-5,  c:'#FA8112', o:0.35 },
  { type:'heart',    x:'96%',  y:'62%',  s:20, r:15,  c:'#FA8112', o:0.32 },
];

function SplashScreen() {
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useAuth();
  const containerRef = useRef(null);
  const dotRef       = useRef(null);

  const [phase,   setPhase]   = useState(0);
  const [destRef] = useState({ value: null });

  useEffect(() => {
    // Store destination but don't navigate early
    if (!loading) {
      destRef.value = isAuthenticated ? '/dashboard' : '/login';
    }
  }, [loading, isAuthenticated, destRef]);

  useEffect(() => {
    // Always play full animation regardless of auth state
    const t0 = setTimeout(() => setPhase(1), 100);   // doodles pop in
    const t1 = setTimeout(() => setPhase(2), 650);   // letters fall in
    const t2 = setTimeout(() => setPhase(3), 1600);  // dot pulses
    const t3 = setTimeout(() => {
      setPhase(4); // trigger collapse
      if (!dotRef.current || !containerRef.current) return;

      // Get dot center in viewport pixels
      const dotRect = dotRef.current.getBoundingClientRect();
      const dotX = dotRect.left + dotRect.width / 2;
      const dotY = dotRect.top  + dotRect.height / 2;

      // Apply transform-origin at dot, then scale to 0
      const el = containerRef.current;
      el.style.transformOrigin = `${dotX}px ${dotY}px`;
      el.style.transition      = 'transform 0.55s cubic-bezier(0.55, 0, 1, 0.8)';
      el.style.transform       = 'scale(0)';
    }, 2250);

    const t4 = setTimeout(() => {
      const dest = destRef.value || '/login';
      navigate(dest, { replace: true });
    }, 2850);

    return () => [t0, t1, t2, t3, t4].forEach(clearTimeout);
  }, [navigate, destRef]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed', inset: 0,
        background: '#FFFDF9',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden',
        willChange: 'transform'
      }}
    >
      {/* Dot-grid background */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, rgba(250,129,18,0.13) 1.5px, transparent 1.5px)',
        backgroundSize: '34px 34px'
      }} />

      {/* Doodle icons */}
      {DOODLES.map((d, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: d.x, top: d.y,
          width: d.s, height: d.s,
          transform: `rotate(${d.r}deg) scale(${phase >= 1 ? 1 : 0})`,
          opacity: phase >= 1 ? d.o : 0,
          transition: [
            `transform 0.55s cubic-bezier(0.34,1.6,0.64,1) ${0.02 * i}s`,
            `opacity 0.4s ease ${0.02 * i}s`
          ].join(', '),
          pointerEvents: 'none'
        }}>
          <svg viewBox="0 0 24 24" width={d.s} height={d.s} fill={d.c}>
            <path d={DOODLE_PATHS[d.type]} />
          </svg>
        </div>
      ))}

      {/* ── Logo + Wordmark ── */}
      <div style={{
        position: 'relative', zIndex: 10,
        display: 'flex', alignItems: 'center', gap: 18
      }}>
        {/* Animated ring logo */}
        <div style={{
          opacity:   phase >= 2 ? 1 : 0,
          transform: phase >= 2 ? 'scale(1) rotate(0deg)' : 'scale(0.3) rotate(-90deg)',
          transition: 'all 0.7s cubic-bezier(0.34,1.3,0.64,1)'
        }}>
          <svg width="64" height="64" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(250,129,18,0.12)" strokeWidth="2" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="#FA8112" strokeWidth="7"
              strokeDasharray="195 45" strokeLinecap="round"
              style={{ transformOrigin:'50% 50%', animation:'spin 7s linear infinite' }} />
            <circle cx="50" cy="50" r="20" fill="rgba(250,129,18,0.08)" />
            <text x="50" y="63" textAnchor="middle" fontSize="28"
              fontFamily="Fraunces,serif" fill="#001F3D" fontWeight="900">C</text>
            <circle cx="50" cy="12" r="6" fill="#FA8112">
              <animateTransform attributeName="transform" type="rotate"
                from="0 50 50" to="360 50 50" dur="3s" repeatCount="indefinite" />
            </circle>
          </svg>
        </div>

        {/* Letters */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 0 }}>
          {LETTERS.map((letter, i) => (
            <span key={i} style={{
              fontFamily: 'Fraunces, serif',
              fontSize: 'clamp(3.2rem, 8vw, 6rem)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 1,
              color: '#001F3D',
              display: 'inline-block',
              opacity:   phase >= 2 ? 1 : 0,
              transform: phase >= 2 ? 'translateY(0)' : 'translateY(36px)',
              transition: `opacity 0.38s ease ${i * 0.06}s, transform 0.45s cubic-bezier(0.34,1.2,0.64,1) ${i * 0.06}s`
            }}>
              {letter}
            </span>
          ))}

          {/* THE DOT — collapse target */}
          <span
            ref={dotRef}
            style={{
              fontFamily: 'Fraunces, serif',
              fontSize: 'clamp(3.2rem, 8vw, 6rem)',
              fontWeight: 900,
              lineHeight: 1,
              color: '#FA8112',
              display: 'inline-block',
              marginLeft: 1,
              opacity:   phase >= 3 ? 1 : 0,
              transform: phase === 3 ? 'scale(1.4)' : phase > 3 ? 'scale(1)' : 'scale(2.5)',
              transition: phase >= 3
                ? 'opacity 0.3s ease, transform 0.4s cubic-bezier(0.34,1.8,0.64,1)'
                : 'none'
            }}
          >
            .
          </span>
        </div>
      </div>

      {/* Tagline */}
      <div style={{
        position: 'relative', zIndex: 10,
        marginTop: 16,
        opacity:   phase >= 3 ? 1 : 0,
        transform: phase >= 3 ? 'translateY(0)' : 'translateY(10px)',
        transition: 'all 0.45s ease 0.1s'
      }}>
        <p style={{
          fontFamily: 'DM Sans, sans-serif',
          fontSize: '0.88rem', fontWeight: 400,
          color: 'rgba(0,31,61,0.42)',
          letterSpacing: '0.22em',
          textTransform: 'uppercase', margin: 0
        }}>
          Your people, organized
        </p>
      </div>
    </div>
  );
}

export default SplashScreen;