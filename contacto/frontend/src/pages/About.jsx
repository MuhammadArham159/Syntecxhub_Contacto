import { Link } from 'react-router-dom';
import { FiUsers, FiStar, FiShield, FiSmartphone, FiSearch, FiZap } from 'react-icons/fi';
import Navbar from '../components/Navbar.jsx';
import AnimatedLogo from '../components/AnimatedLogo.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const FEATURES = [
  { Icon: FiUsers,      color: '#FA8112', title: 'Smart Groups',     desc: 'Organize contacts into Personal, Work, Family, Friends, and more.' },
  { Icon: FiStar,       color: '#FECA57', title: 'Favorites',        desc: 'Star your most important people for instant, one-tap access.' },
  { Icon: FiShield,     color: '#4ECDC4', title: 'Private & Secure', desc: 'Your contacts belong to you. We never share or monetize your data.' },
  { Icon: FiSmartphone, color: '#5F27CD', title: 'Works Everywhere', desc: 'Fully responsive across mobile, tablet, and desktop screens.' },
  { Icon: FiSearch,     color: '#FF6B6B', title: 'Instant Search',   desc: 'Real-time search across names, emails, and phone numbers.' },
  { Icon: FiZap,        color: '#2ED573', title: 'Rich Details',     desc: 'Notes, birthdays, social links, addresses — everything in one place.' }
];

const STEPS = [
  { num: '01', title: 'Create your account', desc: 'Sign up in seconds. No credit card needed, ever.' },
  { num: '02', title: 'Add your contacts',   desc: 'Import or add contacts one by one. Choose a color for each.' },
  { num: '03', title: 'Organize your world', desc: 'Group, star, and annotate. Find anyone in under a second.' }
];

function About() {
  const { isAuthenticated } = useAuth();

  // Smart CTA — if logged in, go to dashboard; otherwise go to signup
  const primaryCTA = isAuthenticated
    ? { to: '/dashboard', label: 'Go to Dashboard →' }
    : { to: '/signup',    label: 'Start for Free →'  };

  const secondaryCTA = isAuthenticated
    ? { to: '/dashboard', label: 'Open Dashboard →' }
    : { to: '/signup',    label: 'Create Your Account →' };

  return (
    <div>
      <Navbar publicMode />

      {/* ── Hero ── */}
      <section style={{
        background: 'var(--navy)',
        padding: '100px 24px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', top: '-20%', left: '50%',
          transform: 'translateX(-50%)',
          width: '800px', height: '800px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(250,129,18,0.06) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
          <AnimatedLogo size="lg" light />
        </div>

        <h1 style={{
          fontFamily: 'Fraunces, serif',
          fontSize: 'clamp(2.5rem, 6vw, 4rem)',
          fontWeight: 900,
          color: 'white',
          lineHeight: 1.1,
          maxWidth: '700px',
          margin: '0 auto 20px'
        }}>
          Built for the way you connect
        </h1>

        <p style={{
          color: 'rgba(255,206,153,0.75)',
          fontSize: '1.1rem',
          maxWidth: '560px',
          margin: '0 auto 40px',
          lineHeight: 1.7
        }}>
          {isAuthenticated
            ? 'You\'re already part of Contacto. Head to your dashboard to manage your contacts.'
            : 'We built Contacto because contact management should feel personal, not clinical. Your network is one of your most valuable assets — it deserves a beautiful home.'
          }
        </p>

        <Link
          to={primaryCTA.to}
          className="c-btn c-btn-primary"
          style={{ fontSize: '1rem', padding: '14px 32px' }}
        >
          {primaryCTA.label}
        </Link>
      </section>

      {/* ── Features ── */}
      <section style={{ padding: '90px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{
            fontFamily: 'Fraunces, serif',
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            fontWeight: 900, marginBottom: '14px'
          }}>
            Everything you need, nothing you don't
          </h2>
          <p style={{ color: 'var(--gray-500)', fontSize: '1rem', maxWidth: '500px', margin: '0 auto' }}>
            Powerful features designed to make contact management effortless and enjoyable.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px'
        }}>
          {FEATURES.map(({ Icon, color, title, desc }) => (
            <div
              key={title}
              style={{
                padding: '28px',
                borderRadius: 'var(--r-xl)',
                background: 'white',
                border: '1px solid var(--gray-100)',
                boxShadow: 'var(--sh-sm)',
                transition: 'var(--tr)'
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--sh-md)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--sh-sm)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{
                width: '48px', height: '48px',
                borderRadius: 'var(--r-md)',
                background: color + '18',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '16px', color
              }}>
                <Icon size={22} />
              </div>
              <h3 style={{
                fontFamily: 'Fraunces, serif',
                fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px'
              }}>
                {title}
              </h3>
              <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', lineHeight: 1.65 }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section style={{ background: 'var(--gray-50)', padding: '90px 24px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{
            fontFamily: 'Fraunces, serif',
            fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
            fontWeight: 900, marginBottom: '16px'
          }}>
            Up and running in minutes
          </h2>
          <p style={{ color: 'var(--gray-500)', marginBottom: '56px' }}>
            Three simple steps to an organized contact list.
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '32px'
          }}>
            {STEPS.map(({ num, title, desc }) => (
              <div key={num} style={{ textAlign: 'left' }}>
                <div style={{
                  fontSize: '3rem', fontFamily: 'Fraunces, serif',
                  fontWeight: 900, color: 'var(--orange)',
                  marginBottom: '12px', lineHeight: 1
                }}>
                  {num}
                </div>
                <h3 style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: '1.2rem', fontWeight: 700, marginBottom: '8px'
                }}>
                  {title}
                </h3>
                <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', lineHeight: 1.65 }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section style={{ padding: '90px 24px', textAlign: 'center' }}>
        <h2 style={{
          fontFamily: 'Fraunces, serif',
          fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
          fontWeight: 900, marginBottom: '16px'
        }}>
          {isAuthenticated
            ? 'Ready to manage your contacts?'
            : 'Ready to meet the better version of your contacts?'
          }
        </h2>
        <p style={{ color: 'var(--gray-500)', marginBottom: '36px', fontSize: '1rem' }}>
          {isAuthenticated
            ? 'Head back to your dashboard and start organizing.'
            : 'Join Contacto for free. No credit card, no catch.'
          }
        </p>
        <Link
          to={secondaryCTA.to}
          className="c-btn c-btn-primary"
          style={{ fontSize: '1rem', padding: '14px 36px' }}
        >
          {secondaryCTA.label}
        </Link>
      </section>

      {/* ── Footer ── */}
      <footer style={{
        background: 'var(--navy)',
        color: 'rgba(255,255,255,0.5)',
        padding: '32px 24px',
        textAlign: 'center',
        fontSize: '0.875rem'
      }}>
        <AnimatedLogo size="xs" light showText />
        <p style={{ marginTop: '16px' }}>
          © {new Date().getFullYear()} Contacto. All rights reserved.
        </p>
        <div style={{ marginTop: '12px', display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <Link to="/terms"   style={{ color: 'rgba(255,206,153,0.5)', fontSize: '0.8rem' }}>Terms</Link>
          <Link to="/privacy" style={{ color: 'rgba(255,206,153,0.5)', fontSize: '0.8rem' }}>Privacy</Link>
        </div>
      </footer>
    </div>
  );
}

export default About;