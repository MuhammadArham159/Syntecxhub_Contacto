import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import AnimatedLogo from './AnimatedLogo.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const ROOT_PATHS = ['/', '/about', '/blog', '/login', '/signup'];

function Navbar({ publicMode = false }) {
  const { isAuthenticated }  = useAuth();
  const navigate             = useNavigate();
  const location             = useLocation();
  const isRoot               = ROOT_PATHS.includes(location.pathname);
  const isBlogPost           = location.pathname.startsWith('/blog/');

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 90,
      background: 'rgba(255,255,255,0.96)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--gray-100)',
      height: 'var(--navbar-h)'
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '0 24px', height: '100%',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: 12
      }}>
        {/* Left: back button OR logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {isBlogPost && (
            <button
              onClick={() => navigate(-1)}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '6px 14px',
                borderRadius: 'var(--r-md)',
                border: '1.5px solid var(--gray-200)',
                color: 'var(--gray-500)',
                fontSize: '0.875rem', fontWeight: 600,
                transition: 'var(--tr)', cursor: 'pointer',
                background: 'transparent'
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--orange)'; e.currentTarget.style.color = 'var(--orange)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-200)'; e.currentTarget.style.color = 'var(--gray-500)'; }}
            >
              <FiArrowLeft size={14} /> Back
            </button>
          )}
          <Link to={isAuthenticated ? '/dashboard' : '/'}>
            <AnimatedLogo size="sm" />
          </Link>
        </div>

        {/* Right: nav links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <NavBtn to="/about"  label="About"  active={location.pathname === '/about'} />
          <NavBtn to="/blog"   label="Blog"   active={location.pathname.startsWith('/blog')} />
          {isAuthenticated
            ? <NavBtn to="/dashboard" label="Dashboard →" primary />
            : <>
                <NavBtn to="/login"  label="Sign In" />
                <NavBtn to="/signup" label="Get Started" primary />
              </>
          }
        </nav>
      </div>
    </header>
  );
}

function NavBtn({ to, label, primary, active }) {
  return (
    <Link to={to} style={{
      padding: '7px 16px',
      borderRadius: 'var(--r-md)',
      fontSize: '0.875rem', fontWeight: 600,
      background: primary ? 'var(--orange)' : 'transparent',
      color: primary ? 'white' : active ? 'var(--orange)' : 'var(--navy)',
      border: primary ? 'none' : `1.5px solid ${active ? 'var(--orange)' : 'transparent'}`,
      transition: 'var(--tr)'
    }}
      onMouseEnter={e => {
        if (!primary) { e.currentTarget.style.borderColor = 'var(--orange)'; e.currentTarget.style.color = 'var(--orange)'; }
        else e.currentTarget.style.background = 'var(--orange-dark)';
      }}
      onMouseLeave={e => {
        if (!primary) { e.currentTarget.style.borderColor = active ? 'var(--orange)' : 'transparent'; e.currentTarget.style.color = active ? 'var(--orange)' : 'var(--navy)'; }
        else e.currentTarget.style.background = 'var(--orange)';
      }}
    >
      {label}
    </Link>
  );
}

export default Navbar;