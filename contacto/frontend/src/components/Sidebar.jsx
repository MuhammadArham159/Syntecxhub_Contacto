import { NavLink, useNavigate } from 'react-router-dom';
import {
  FiGrid, FiStar, FiUsers, FiInfo,
  FiBookOpen, FiSettings, FiLogOut, FiUser
} from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';
import { useContacts } from '../context/ContactContext.jsx';
import AnimatedLogo from './AnimatedLogo.jsx';
import { getInitials } from '../utils/helpers.js';

const NAV = [
  { to: '/dashboard', Icon: FiGrid,     label: 'All Contacts' },
  { to: '/favorites', Icon: FiStar,     label: 'Favorites'    },
  { to: '/groups',    Icon: FiUsers,    label: 'Groups'       },
  { to: '/about',     Icon: FiInfo,     label: 'About'        },
  { to: '/blog',      Icon: FiBookOpen, label: 'Blog'         },
];

function Sidebar() {
  const { user, logout }  = useAuth();
  const { stats }         = useContacts();
  const navigate          = useNavigate();

  function handleLogout() {
    logout();
    toast.success('Logged out.');
    navigate('/login');
  }

  return (
    <aside style={{
      width: 'var(--sidebar-w)',
      height: '100vh',
      position: 'fixed', left: 0, top: 0,
      background: 'var(--navy)',
      display: 'flex', flexDirection: 'column',
      zIndex: 100,
      overflowY: 'auto'
    }}>
      {/* Logo — only here, once */}
      <div style={{ padding: '24px 20px 16px' }}>
        <AnimatedLogo size="sm" light />
      </div>

      {/* Stats strip */}
      <div style={{
        margin: '0 14px 16px',
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: 'var(--r-md)',
        display: 'flex', gap: '12px'
      }}>
        {[
          { val: stats.total,     label: 'Total',   color: 'var(--orange)' },
          { val: stats.favorites, label: 'Starred', color: '#FECA57'       }
        ].map(({ val, label, color }) => (
          <div key={label} style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color, fontFamily: 'var(--font-display)' }}>{val}</div>
            <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)', marginTop: '1px' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Main Nav */}
      <nav style={{ flex: 1, padding: '0 10px' }}>
        {NAV.map(({ to, Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: '11px',
              padding: '10px 14px',
              borderRadius: 'var(--r-md)',
              marginBottom: '3px',
              fontSize: '0.875rem', fontWeight: 500,
              color: isActive ? 'var(--orange)' : 'rgba(255,255,255,0.6)',
              background: isActive ? 'rgba(250,129,18,0.1)' : 'transparent',
              borderLeft: isActive ? '2.5px solid var(--orange)' : '2.5px solid transparent',
              transition: 'all 0.18s ease',
              textDecoration: 'none'
            })}
          >
            {({ isActive }) => (
              <>
                <Icon size={17} />
                {label}
              </>
            )}
          </NavLink>
        ))}

        {/* Divider */}
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', margin: '10px 4px' }} />

        {/* Settings */}
        <NavLink
          to="/settings"
          style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: '11px',
            padding: '10px 14px',
            borderRadius: 'var(--r-md)',
            marginBottom: '3px',
            fontSize: '0.875rem', fontWeight: 500,
            color: isActive ? 'var(--orange)' : 'rgba(255,255,255,0.6)',
            background: isActive ? 'rgba(250,129,18,0.1)' : 'transparent',
            borderLeft: isActive ? '2.5px solid var(--orange)' : '2.5px solid transparent',
            transition: 'all 0.18s ease',
            textDecoration: 'none'
          })}
        >
          {() => (
            <>
              <FiSettings size={17} />
              Settings
            </>
          )}
        </NavLink>
      </nav>

      {/* User profile area at bottom */}
      <div style={{
        padding: '12px',
        borderTop: '1px solid rgba(255,255,255,0.07)'
      }}>
        {/* Profile link */}
        <NavLink
          to="/profile"
          style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '10px 12px',
            borderRadius: 'var(--r-md)',
            textDecoration: 'none',
            background: isActive ? 'rgba(250,129,18,0.1)' : 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.07)',
            marginBottom: '8px',
            transition: 'var(--tr)',
            cursor: 'pointer'
          })}
        >
          {({ isActive }) => (
            <>
              {/* Avatar */}
              <div style={{
                width: '36px', height: '36px',
                borderRadius: '50%',
                background: 'var(--orange)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, fontSize: '0.85rem', color: 'white',
                flexShrink: 0, overflow: 'hidden',
                border: isActive ? '2px solid var(--orange)' : '2px solid transparent'
              }}>
                {user?.avatar
                  ? <img src={user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : getInitials(user?.name || 'U')}
              </div>
              <div style={{ overflow: 'hidden', flex: 1 }}>
                <div style={{
                  fontSize: '0.85rem', fontWeight: 600, color: 'white',
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'
                }}>
                  {user?.name}
                </div>
                <div style={{
                  fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)',
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'
                }}>
                  View profile
                </div>
              </div>
              <FiUser size={14} color={isActive ? 'var(--orange)' : 'rgba(255,255,255,0.35)'} />
            </>
          )}
        </NavLink>

        {/* Logout */}
        <button
          onClick={handleLogout}
          style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            width: '100%', padding: '9px 12px',
            borderRadius: 'var(--r-md)',
            color: 'rgba(255,255,255,0.45)',
            fontSize: '0.85rem', fontWeight: 500,
            transition: 'var(--tr)', cursor: 'pointer'
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,107,107,0.1)'; e.currentTarget.style.color = '#FF6B6B'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.45)'; }}
        >
          <FiLogOut size={15} /> Sign Out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;