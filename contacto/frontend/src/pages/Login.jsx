import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext.jsx';
import { validateAuthForm } from '../utils/validators.js';
import { getErrorMessage } from '../utils/helpers.js';
import AnimatedLogo from '../components/AnimatedLogo.jsx';

const DP = {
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
  mobile:   'M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z',
  idcard:   'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM8 9c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm4 8H4v-1c0-1.33 2.67-2 4-2s4 .67 4 2v1zm7-1h-5V14h5v2zm0-4h-5v-2h5v2z',
  tag:      'M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z',
  group:    'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  bookmark: 'M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z',
  link:     'M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z',
};

const PANEL_DOODLES = [
  { t:'phone',    x:4,   y:3,   s:22, r:-20 },{ t:'bubble',   x:18,  y:2,   s:20, r:10  },
  { t:'person',   x:30,  y:4,   s:22, r:5   },{ t:'star',     x:44,  y:1,   s:18, r:25  },
  { t:'email',    x:57,  y:3,   s:22, r:-8  },{ t:'mobile',   x:70,  y:2,   s:20, r:0   },
  { t:'bell',     x:82,  y:4,   s:20, r:-12 },{ t:'tag',      x:93,  y:2,   s:18, r:15  },
  { t:'calendar', x:9,   y:12,  s:24, r:-10 },{ t:'heart',    x:22,  y:11,  s:20, r:0   },
  { t:'note',     x:35,  y:13,  s:22, r:8   },{ t:'search',   x:48,  y:11,  s:20, r:-15 },
  { t:'pin',      x:61,  y:12,  s:20, r:0   },{ t:'group',    x:74,  y:11,  s:24, r:5   },
  { t:'idcard',   x:87,  y:12,  s:22, r:-8  },{ t:'link',     x:3,   y:22,  s:20, r:30  },
  { t:'phone',    x:15,  y:21,  s:22, r:10  },{ t:'bookmark', x:27,  y:23,  s:18, r:-5  },
  { t:'bubble',   x:40,  y:21,  s:22, r:12  },{ t:'person',   x:53,  y:22,  s:22, r:-8  },
  { t:'star',     x:65,  y:21,  s:18, r:20  },{ t:'email',    x:77,  y:22,  s:20, r:-10 },
  { t:'mobile',   x:90,  y:21,  s:20, r:5   },{ t:'calendar', x:6,   y:31,  s:22, r:5   },
  { t:'heart',    x:19,  y:32,  s:18, r:0   },{ t:'tag',      x:31,  y:31,  s:20, r:-20 },
  { t:'bell',     x:43,  y:32,  s:20, r:8   },{ t:'note',     x:56,  y:31,  s:22, r:-5  },
  { t:'search',   x:68,  y:32,  s:20, r:15  },{ t:'group',    x:80,  y:31,  s:24, r:-10 },
  { t:'phone',    x:4,   y:41,  s:22, r:-15 },{ t:'idcard',   x:16,  y:42,  s:22, r:5   },
  { t:'pin',      x:28,  y:41,  s:20, r:0   },{ t:'link',     x:41,  y:42,  s:20, r:25  },
  { t:'bubble',   x:54,  y:41,  s:22, r:-8  },{ t:'bookmark', x:67,  y:42,  s:18, r:10  },
  { t:'person',   x:79,  y:41,  s:22, r:-5  },{ t:'star',     x:92,  y:42,  s:18, r:18  },
  { t:'email',    x:8,   y:51,  s:20, r:5   },{ t:'heart',    x:20,  y:52,  s:18, r:0   },
  { t:'calendar', x:32,  y:51,  s:22, r:-12 },{ t:'bell',     x:45,  y:52,  s:20, r:8   },
  { t:'tag',      x:57,  y:51,  s:20, r:-18 },{ t:'mobile',   x:70,  y:52,  s:20, r:0   },
  { t:'note',     x:83,  y:51,  s:22, r:10  },{ t:'search',   x:5,   y:61,  s:20, r:-20 },
  { t:'group',    x:17,  y:62,  s:24, r:5   },{ t:'phone',    x:30,  y:61,  s:22, r:-8  },
  { t:'link',     x:43,  y:62,  s:20, r:28  },{ t:'idcard',   x:56,  y:61,  s:22, r:-5  },
  { t:'pin',      x:69,  y:62,  s:20, r:0   },{ t:'bubble',   x:82,  y:61,  s:22, r:12  },
  { t:'person',   x:94,  y:62,  s:22, r:-10 },{ t:'star',     x:7,   y:71,  s:18, r:22  },
  { t:'bookmark', x:19,  y:72,  s:18, r:-5  },{ t:'email',    x:31,  y:71,  s:20, r:8   },
  { t:'heart',    x:44,  y:72,  s:18, r:0   },{ t:'bell',     x:56,  y:71,  s:20, r:-12 },
  { t:'note',     x:69,  y:72,  s:22, r:5   },{ t:'tag',      x:82,  y:71,  s:20, r:-20 },
  { t:'calendar', x:4,   y:81,  s:22, r:-8  },{ t:'mobile',   x:16,  y:82,  s:20, r:5   },
  { t:'search',   x:28,  y:81,  s:20, r:-15 },{ t:'phone',    x:41,  y:82,  s:22, r:10  },
  { t:'group',    x:54,  y:81,  s:24, r:-5  },{ t:'link',     x:67,  y:82,  s:20, r:30  },
  { t:'pin',      x:80,  y:81,  s:20, r:0   },{ t:'idcard',   x:92,  y:82,  s:22, r:-8  },
  { t:'bubble',   x:8,   y:91,  s:22, r:12  },{ t:'star',     x:21,  y:92,  s:18, r:25  },
  { t:'bookmark', x:34,  y:91,  s:18, r:-5  },{ t:'heart',    x:47,  y:92,  s:18, r:0   },
  { t:'email',    x:60,  y:91,  s:20, r:-8  },{ t:'bell',     x:73,  y:92,  s:20, r:8   },
  { t:'person',   x:86,  y:91,  s:22, r:-12 },
];

function Login() {
  const { login }  = useAuth();
  const navigate   = useNavigate();
  const [form,     setForm]     = useState({ email: '', password: '' });
  const [errors,   setErrors]   = useState({});
  const [loading,  setLoading]  = useState(false);
  const [showPass, setShowPass] = useState(false);

  function setField(k, v) {
    setForm(p => ({ ...p, [k]: v }));
    if (errors[k]) setErrors(p => ({ ...p, [k]: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validateAuthForm(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      toast.success(data.message);
      navigate('/dashboard');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally { setLoading(false); }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      {/* ── Left: Navy doodle panel ── */}
      <div className="auth-left" style={{
        display: 'none',
        width: '48%',
        background: 'var(--navy)',
        position: 'relative',
        overflow: 'hidden',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '60px 52px'
      }}>
        {/* Dense doodle wallpaper */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {PANEL_DOODLES.map((d, i) => (
            <div key={i} style={{
              position: 'absolute',
              left: `${d.x}%`, top: `${d.y}%`,
              width: d.s, height: d.s,
              transform: `rotate(${d.r}deg)`,
              opacity: 0.18,
              pointerEvents: 'none'
            }}>
              <svg viewBox="0 0 24 24" width={d.s} height={d.s} fill="white">
                <path d={DP[d.t]} />
              </svg>
            </div>
          ))}
        </div>

        {/* Radial fade for readability */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,31,61,0.78) 0%, rgba(0,31,61,0.35) 100%)',
          pointerEvents: 'none'
        }} />

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ marginBottom: 48 }}>
            <AnimatedLogo size="md" light />
          </div>
          <blockquote style={{
            fontFamily: 'Fraunces, serif',
            fontSize: 'clamp(1.7rem, 2.8vw, 2.5rem)',
            fontWeight: 700, color: 'white',
            lineHeight: 1.25, marginBottom: 20,
            borderLeft: '4px solid var(--orange)',
            paddingLeft: 24
          }}>
            "Every contact is a relationship waiting to deepen."
          </blockquote>
          <p style={{
            color: 'rgba(255,206,153,0.7)',
            fontSize: '0.98rem', lineHeight: 1.75,
            paddingLeft: 28
          }}>
            Your entire network organized, colorful, and always within reach.
          </p>
        </div>
      </div>

      {/* ── Right: Form panel */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',          
        background: 'white',
        minHeight: '100vh'
      }}>

        {/* Mobile logo — only visible on small screens */}
        <div className="mobile-logo" style={{
          display: 'none',
          padding: '24px 40px 0'
        }}>
          <AnimatedLogo size="sm" />
        </div>

        {/* Centre: the actual form — grows to fill space */}
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 40px'
        }}>
          <div style={{
            width: '100%',
            maxWidth: '400px',
            animation: 'fadeInUp 0.5s ease'
          }}>
            <h1 style={{
              fontFamily: 'Fraunces, serif',
              fontSize: '2.2rem',
              fontWeight: 900,
              marginBottom: 8,
              color: 'var(--navy)',
              lineHeight: 1.1
            }}>
              Welcome back
            </h1>
            <p style={{
              color: 'var(--gray-400)',
              marginBottom: 36,
              fontSize: '0.95rem'
            }}>
              Sign in to access your contacts.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {/* Email */}
              <div>
                <label style={{
                  display: 'block', fontSize: '0.85rem',
                  fontWeight: 600, color: 'var(--gray-600)', marginBottom: 7
                }}>
                  Email address
                </label>
                <div style={{ position: 'relative' }}>
                  <FiMail size={15} style={{
                    position: 'absolute', left: 14, top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--gray-400)', pointerEvents: 'none'
                  }} />
                  <input
                    className="c-input"
                    style={{ paddingLeft: 42, ...(errors.email ? { borderColor: '#FF6B6B' } : {}) }}
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={e => setField('email', e.target.value)}
                  />
                </div>
                {errors.email && (
                  <p style={{ fontSize: '0.8rem', color: '#FF6B6B', marginTop: 5 }}>{errors.email}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label style={{
                  display: 'block', fontSize: '0.85rem',
                  fontWeight: 600, color: 'var(--gray-600)', marginBottom: 7
                }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <FiLock size={15} style={{
                    position: 'absolute', left: 14, top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--gray-400)', pointerEvents: 'none'
                  }} />
                  <input
                    className="c-input"
                    style={{
                      paddingLeft: 42, paddingRight: 44,
                      ...(errors.password ? { borderColor: '#FF6B6B' } : {})
                    }}
                    type={showPass ? 'text' : 'password'}
                    placeholder="Your password"
                    value={form.password}
                    onChange={e => setField('password', e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(v => !v)}
                    style={{
                      position: 'absolute', right: 14, top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--gray-400)', display: 'flex'
                    }}
                  >
                    {showPass ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                  </button>
                </div>
                {errors.password && (
                  <p style={{ fontSize: '0.8rem', color: '#FF6B6B', marginTop: 5 }}>{errors.password}</p>
                )}
              </div>

              <button
                type="submit"
                className="c-btn c-btn-primary"
                disabled={loading}
                style={{ width: '100%', padding: '14px', fontSize: '1rem', marginTop: 4 }}
              >
                {loading ? <><span className="spinner" /> Signing in…</> : 'Sign In'}
              </button>
            </form>

            {/* Sign up link */}
            <p style={{
              textAlign: 'center',
              marginTop: 24,
              fontSize: '0.9rem',
              color: 'var(--gray-400)'
            }}>
              Don't have an account?{' '}
              <Link to="/signup" style={{ color: 'var(--orange)', fontWeight: 700 }}>
                Create one free →
              </Link>
            </p>
          </div>
        </div>

        {/* ── Bottom footer*/}
        <div style={{
          padding: '20px 40px 28px',
          borderTop: '1px solid var(--gray-100)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          flexWrap: 'wrap'
        }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}>
            By signing in you agree to our
          </span>
          <Link
            to="/terms"
            style={{
              fontSize: '0.8rem',
              color: 'var(--orange)',
              fontWeight: 600,
              textDecoration: 'none'
            }}
          >
            Terms of Service
          </Link>
          <span style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}>and</span>
          <Link
            to="/privacy"
            style={{
              fontSize: '0.8rem',
              color: 'var(--orange)',
              fontWeight: 600,
              textDecoration: 'none'
            }}
          >
            Privacy Policy
          </Link>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .auth-left { display: flex !important; }
        }
        @media (max-width: 899px) {
          .mobile-logo { display: block !important; }
        }
      `}</style>
    </div>
  );
}

export default Login;