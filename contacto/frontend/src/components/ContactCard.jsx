import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiStar, FiPhone, FiMail, FiMoreVertical, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { getInitials, lightenColor } from '../utils/helpers.js';
import GroupBadge from './GroupBadge.jsx';

function ContactCard({ contact, onEdit, onDelete, onToggleFavorite }) {
  const navigate = useNavigate();
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [favLoading,setFavLoading]= useState(false);

  const initials = getInitials(contact.name);
  const bgLight  = lightenColor(contact.color, 0.88);

  async function handleFav(e) {
    e.stopPropagation();
    setFavLoading(true);
    await onToggleFavorite(contact._id);
    setFavLoading(false);
  }

  function handleMenu(e) {
    e.stopPropagation();
    setMenuOpen(v => !v);
  }

  return (
    <div
      onClick={() => navigate(`/contacts/${contact._id}`)}
      style={{
        background: 'white',
        borderRadius: 'var(--r-lg)',
        boxShadow: 'var(--sh-sm)',
        border: '1px solid var(--gray-100)',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'var(--tr)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column'
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = 'var(--sh-md)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'var(--sh-sm)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Top color bar */}
      <div style={{ height: 5, background: contact.color, flexShrink: 0 }} />

      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Header row: avatar + actions */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12, gap: 8 }}>
          {/* Avatar */}
          <div style={{
            width: 46, height: 46, borderRadius: '50%',
            background: bgLight,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem',
            color: contact.color,
            flexShrink: 0, overflow: 'hidden'
          }}>
            {contact.avatar
              ? <img src={contact.avatar} alt={contact.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : initials}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}
            onClick={e => e.stopPropagation()}>
            {/* Favorite */}
            <button
              onClick={handleFav} disabled={favLoading}
              style={{
                width: 30, height: 30, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: contact.isFavorite ? '#FFF8E1' : 'transparent',
                color: contact.isFavorite ? '#FECA57' : 'var(--gray-300)',
                transition: 'var(--tr)', flexShrink: 0
              }}
            >
              <FiStar size={14} fill={contact.isFavorite ? '#FECA57' : 'none'} />
            </button>

            {/* Menu */}
            <div style={{ position: 'relative' }}>
              <button onClick={handleMenu} style={{
                width: 30, height: 30, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--gray-400)', transition: 'var(--tr)', flexShrink: 0
              }}>
                <FiMoreVertical size={14} />
              </button>
              {menuOpen && (
                <div style={{
                  position: 'absolute', right: 0, top: 34,
                  background: 'white',
                  borderRadius: 'var(--r-md)',
                  boxShadow: 'var(--sh-lg)',
                  border: '1px solid var(--gray-100)',
                  padding: 6, zIndex: 50, minWidth: 130,
                  animation: 'scaleIn 0.15s ease'
                }}>
                  {[
                    { label: 'Edit',   icon: <FiEdit2 size={13} />,  color: 'var(--navy)', action: () => { setMenuOpen(false); onEdit(contact); } },
                    { label: 'Delete', icon: <FiTrash2 size={13} />, color: '#FF6B6B',      action: () => { setMenuOpen(false); onDelete(contact); } }
                  ].map(({ label, icon, color, action }) => (
                    <button key={label} onClick={e => { e.stopPropagation(); action(); }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 9,
                        width: '100%', padding: '8px 12px',
                        borderRadius: 'var(--r-sm)',
                        fontSize: '0.85rem', fontWeight: 500, color,
                        transition: 'var(--tr)'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = color === '#FF6B6B' ? '#FFF0F0' : 'var(--gray-50)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      {icon} {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Name */}
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1rem', fontWeight: 700,
          color: 'var(--navy)',
          margin: '0 0 6px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          maxWidth: '100%'
        }}>
          {contact.name}
        </h3>

        {/* Group badge */}
        <div style={{ marginBottom: 12 }}>
          <GroupBadge group={contact.group} small />
        </div>

        {/* Contact info */}
        <div style={{
          display: 'flex', flexDirection: 'column', gap: 5,
          marginTop: 'auto',
          borderTop: '1px solid var(--gray-100)',
          paddingTop: 10
        }}>
          {contact.phone && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 7,
              minWidth: 0
            }}>
              <FiPhone size={12} color={contact.color} style={{ flexShrink: 0 }} />
              <span style={{
                fontSize: '0.82rem', color: 'var(--gray-500)',
                overflow: 'hidden', textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                background: 'white',
                flex: 1,
                minWidth: 0
              }}>
                {contact.phone}
              </span>
            </div>
          )}
          {contact.email && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 7,
              minWidth: 0
            }}>
              <FiMail size={12} color={contact.color} style={{ flexShrink: 0 }} />
              <span style={{
                fontSize: '0.82rem', color: 'var(--gray-500)',
                overflow: 'hidden', textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                flex: 1,
                minWidth: 0
              }}>
                {contact.email}
              </span>
            </div>
          )}
          {!contact.phone && !contact.email && (
            <span style={{ fontSize: '0.78rem', color: 'var(--gray-300)', fontStyle: 'italic' }}>
              No contact details
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ContactCard;