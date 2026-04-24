import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FiArrowLeft, FiEdit2, FiTrash2, FiStar,
  FiPhone, FiMail, FiMapPin, FiGlobe,
  FiCalendar, FiLinkedin, FiTwitter, FiInstagram,
  FiFileText, FiTag, FiMessageSquare
} from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../utils/api.js';
import { useContacts } from '../context/ContactContext.jsx';
import {
  getInitials, formatDate, formatBirthday,
  lightenColor, getErrorMessage, GROUP_LABELS
} from '../utils/helpers.js';
import ContactForm from '../components/ContactForm.jsx';
import DeleteModal from '../components/DeleteModal.jsx';
import GroupBadge  from '../components/GroupBadge.jsx';
import Sidebar     from '../components/Sidebar.jsx';

// ── Info row inside a card ────────────────────────────────────────
function InfoRow({ icon, label, value, href, color }) {
  const content = href
    ? <a href={href} target="_blank" rel="noreferrer"
        style={{ color: color || 'var(--orange)', fontWeight: 600, fontSize: '0.9rem' }}>
        {value}
      </a>
    : <span style={{ fontSize: '0.9rem', color: 'var(--navy)', fontWeight: 500 }}>{value}</span>;

  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: 12,
      padding: '12px 0',
      borderBottom: '1px solid var(--gray-100)'
    }}>
      <div style={{
        width: 34, height: 34, borderRadius: 9,
        background: (color || '#FA8112') + '15',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0
      }}>
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '0.72rem', color: 'var(--gray-400)', fontWeight: 600, marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          {label}
        </div>
        {content}
      </div>
    </div>
  );
}

// ── Section card ──────────────────────────────────────────────────
function SectionCard({ title, icon, children, color = 'var(--orange)' }) {
  return (
    <div style={{
      background: 'white', borderRadius: 'var(--r-xl)',
      boxShadow: 'var(--sh-sm)', border: '1px solid var(--gray-100)',
      overflow: 'hidden', marginBottom: 16
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '14px 20px',
        background: 'var(--gray-50)',
        borderBottom: '1px solid var(--gray-100)'
      }}>
        <div style={{
          width: 30, height: 30, borderRadius: 8,
          background: color + '18',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color
        }}>
          {icon}
        </div>
        <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--gray-600)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
          {title}
        </h3>
      </div>
      <div style={{ padding: '0 20px' }}>
        {children}
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────
function ContactDetail() {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const { updateContact, deleteContact, toggleFavorite } = useContacts();

  const [contact,  setContact]  = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [showEdit, setShowEdit] = useState(false);
  const [showDel,  setShowDel]  = useState(false);
  const [favLoad,  setFavLoad]  = useState(false);
  const [mounted,  setMounted]  = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/contacts/${id}`);
        setContact(data.contact);
        setTimeout(() => setMounted(true), 60);
      } catch {
        toast.error('Contact not found.');
        navigate('/dashboard');
      } finally { setLoading(false); }
    })();
  }, [id, navigate]);

  async function handleSave(fd) {
    const updated = await updateContact(id, fd);
    setContact(updated);
    setShowEdit(false);
    toast.success('Contact updated!');
  }

  async function handleDelete() {
    await deleteContact(id);
    toast.success('Contact deleted.');
    navigate('/dashboard');
  }

  async function handleFav() {
    setFavLoad(true);
    try {
      const res = await toggleFavorite(id);
      setContact(prev => ({ ...prev, isFavorite: res.isFavorite }));
      toast.success(res.message);
    } finally { setFavLoad(false); }
  }

  if (loading) return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="spinner spinner-dark" style={{ width: 36, height: 36 }} />
      </main>
    </div>
  );

  if (!contact) return null;

  const initials  = getInitials(contact.name);
  const bgLight   = lightenColor(contact.color, 0.88);
  const groupInfo = GROUP_LABELS[contact.group];

  const fullAddr  = [
    contact.address?.street,
    contact.address?.city,
    contact.address?.state,
    contact.address?.country,
    contact.address?.zipCode
  ].filter(Boolean).join(', ');

  const hasSocial = contact.socialLinks?.linkedin
    || contact.socialLinks?.twitter
    || contact.socialLinks?.instagram;

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <div style={{ maxWidth: '820px', margin: '0 auto', padding: '32px 24px 60px' }}>

          {/* ── Back button ── */}
          <button
            onClick={() => navigate(-1)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              color: 'var(--gray-400)', fontSize: '0.875rem', fontWeight: 500,
              marginBottom: 20, cursor: 'pointer',
              transition: 'var(--tr)',
              background: 'white', border: '1.5px solid var(--gray-200)',
              padding: '7px 14px', borderRadius: 'var(--r-md)'
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--orange)'; e.currentTarget.style.color = 'var(--orange)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-200)'; e.currentTarget.style.color = 'var(--gray-400)'; }}
          >
            <FiArrowLeft size={14} /> Back
          </button>

          {/* ── Hero card ── */}
          <div style={{
            background: 'white',
            borderRadius: 'var(--r-xl)',
            boxShadow: 'var(--sh-md)',
            border: '1px solid var(--gray-100)',
            overflow: 'hidden',
            marginBottom: 16,
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'none' : 'translateY(12px)',
            transition: 'all 0.45s ease'
          }}>
            {/* Solid color top strip — no gradient bleed */}
            <div style={{
              height: 8,
              background: contact.color,
              flexShrink: 0
            }} />

            {/* Light tinted band */}
            <div style={{
              height: 72,
              background: bgLight,
              position: 'relative'
            }}>
              {/* Subtle dot pattern */}
              <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: `radial-gradient(circle, ${contact.color}30 1px, transparent 1px)`,
                backgroundSize: '20px 20px',
                opacity: 0.6
              }} />
            </div>

            <div style={{ padding: '0 28px 28px' }}>
              {/* Avatar row — overlaps tinted band */}
              <div style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                marginTop: -44,
                marginBottom: 18,
                gap: 12,
                flexWrap: 'wrap'
              }}>
                {/* Avatar */}
                <div style={{
                  width: 88, height: 88, borderRadius: '50%',
                  background: bgLight,
                  border: '4px solid white',
                  boxShadow: `0 4px 20px ${contact.color}40`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-display)', fontWeight: 900,
                  fontSize: '1.75rem', color: contact.color,
                  overflow: 'hidden', flexShrink: 0
                }}>
                  {contact.avatar
                    ? <img
                        src={contact.avatar}
                        alt={contact.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    : initials}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', paddingBottom: 4 }}>
                  <button
                    onClick={handleFav} disabled={favLoad}
                    title={contact.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    style={{
                      width: 40, height: 40, borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: contact.isFavorite ? '#FFF8E1' : 'var(--gray-100)',
                      border: `1.5px solid ${contact.isFavorite ? '#FECA57' : 'var(--gray-200)'}`,
                      color: contact.isFavorite ? '#FECA57' : 'var(--gray-400)',
                      cursor: 'pointer', transition: 'var(--tr)'
                    }}
                  >
                    <FiStar size={16} fill={contact.isFavorite ? '#FECA57' : 'none'} />
                  </button>

                  <button
                    onClick={() => setShowEdit(true)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 7,
                      padding: '9px 20px', borderRadius: 'var(--r-md)',
                      background: 'var(--navy)', color: 'white',
                      fontSize: '0.875rem', fontWeight: 600,
                      border: 'none', cursor: 'pointer',
                      transition: 'var(--tr)',
                      boxShadow: '0 2px 10px rgba(0,31,61,0.2)'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = '#0a3660'}
                    onMouseLeave={e => e.currentTarget.style.background = 'var(--navy)'}
                  >
                    <FiEdit2 size={14} /> Edit
                  </button>

                  <button
                    onClick={() => setShowDel(true)}
                    style={{
                      width: 40, height: 40, borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: '#FFF0F0', color: '#FF6B6B',
                      border: '1.5px solid #FFCDD2',
                      cursor: 'pointer', transition: 'var(--tr)'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = '#FFE0E0'}
                    onMouseLeave={e => e.currentTarget.style.background = '#FFF0F0'}
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </div>

              {/* Name + group */}
              <h1 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 900, color: 'var(--navy)',
                marginBottom: 10, lineHeight: 1.1
              }}>
                {contact.name}
              </h1>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <GroupBadge group={contact.group} />
                {contact.isFavorite && (
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: 4,
                    padding: '3px 10px', borderRadius: 'var(--r-full)',
                    background: '#FFF8E1', color: '#B8860B',
                    fontSize: '0.72rem', fontWeight: 700
                  }}>
                    <FiStar size={11} fill="#FECA57" color="#FECA57" /> Starred
                  </span>
                )}
              </div>

              {/* Quick contact pills */}
              {(contact.phone || contact.email) && (
                <div style={{ display: 'flex', gap: 8, marginTop: 18, flexWrap: 'wrap' }}>
                  {contact.phone && (
                    <a href={`tel:${contact.phone}`} style={{
                      display: 'inline-flex', alignItems: 'center', gap: 7,
                      padding: '8px 16px', borderRadius: 'var(--r-full)',
                      background: contact.color + '12',
                      border: `1.5px solid ${contact.color}30`,
                      color: contact.color, fontSize: '0.85rem', fontWeight: 600,
                      textDecoration: 'none', transition: 'var(--tr)'
                    }}>
                      <FiPhone size={13} /> {contact.phone}
                    </a>
                  )}
                  {contact.email && (
                    <a href={`mailto:${contact.email}`} style={{
                      display: 'inline-flex', alignItems: 'center', gap: 7,
                      padding: '8px 16px', borderRadius: 'var(--r-full)',
                      background: 'var(--gray-100)',
                      border: '1.5px solid var(--gray-200)',
                      color: 'var(--gray-600)', fontSize: '0.85rem', fontWeight: 600,
                      textDecoration: 'none', transition: 'var(--tr)'
                    }}>
                      <FiMail size={13} /> {contact.email}
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* ── Detail cards ── */}
          <div style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'none' : 'translateY(16px)',
            transition: 'all 0.5s ease 0.1s'
          }}>

            {/* Contact info */}
            {(contact.phone || contact.email || contact.website || contact.birthday) && (
              <SectionCard title="Contact Info" icon={<FiPhone size={14} />} color={contact.color}>
                {contact.phone && (
                  <InfoRow icon={<FiPhone size={14} color={contact.color} />}
                    label="Phone" value={contact.phone}
                    href={`tel:${contact.phone}`} color={contact.color} />
                )}
                {contact.email && (
                  <InfoRow icon={<FiMail size={14} color={contact.color} />}
                    label="Email" value={contact.email}
                    href={`mailto:${contact.email}`} color={contact.color} />
                )}
                {contact.website && (
                  <InfoRow icon={<FiGlobe size={14} color={contact.color} />}
                    label="Website" value={contact.website}
                    href={contact.website} color={contact.color} />
                )}
                {contact.birthday && (
                  <InfoRow icon={<FiCalendar size={14} color={contact.color} />}
                    label="Birthday" value={formatBirthday(contact.birthday)} color={contact.color} />
                )}
                {/* Remove last border */}
                <div style={{ height: 0 }} />
              </SectionCard>
            )}

            {/* Address */}
            {fullAddr && (
              <SectionCard title="Address" icon={<FiMapPin size={14} />} color="#45B7D1">
                <InfoRow icon={<FiMapPin size={14} color="#45B7D1" />}
                  label="Location" value={fullAddr} color="#45B7D1" />
                <div style={{ height: 0 }} />
              </SectionCard>
            )}

            {/* Social links */}
            {hasSocial && (
              <SectionCard title="Social Links" icon={<FiTag size={14} />} color="#5F27CD">
                {contact.socialLinks?.linkedin && (
                  <InfoRow icon={<FiLinkedin size={14} color="#0077B5" />}
                    label="LinkedIn" value="View Profile"
                    href={contact.socialLinks.linkedin} color="#0077B5" />
                )}
                {contact.socialLinks?.twitter && (
                  <InfoRow icon={<FiTwitter size={14} color="#1DA1F2" />}
                    label="Twitter / X" value="View Profile"
                    href={contact.socialLinks.twitter} color="#1DA1F2" />
                )}
                {contact.socialLinks?.instagram && (
                  <InfoRow icon={<FiInstagram size={14} color="#E4405F" />}
                    label="Instagram" value="View Profile"
                    href={contact.socialLinks.instagram} color="#E4405F" />
                )}
                <div style={{ height: 0 }} />
              </SectionCard>
            )}

            {/* Notes */}
            {contact.notes && (
              <SectionCard title="Notes" icon={<FiFileText size={14} />} color="#2ED573">
                <div style={{ padding: '16px 0' }}>
                  <div style={{
                    padding: '14px 16px',
                    background: 'var(--gray-50)',
                    borderRadius: 'var(--r-md)',
                    borderLeft: '3px solid #2ED573'
                  }}>
                    <p style={{
                      color: 'var(--gray-600)', fontSize: '0.92rem',
                      lineHeight: 1.75, margin: 0
                    }}>
                      {contact.notes}
                    </p>
                  </div>
                </div>
              </SectionCard>
            )}

            {/* Metadata */}
            <div style={{
              display: 'flex', gap: 12, justifyContent: 'center',
              marginTop: 8, flexWrap: 'wrap'
            }}>
              {[
                { label: 'Added',        value: formatDate(contact.createdAt)  },
                { label: 'Last updated', value: formatDate(contact.updatedAt)  },
              ].map(({ label, value }) => (
                <div key={label} style={{
                  display: 'flex', gap: 6, alignItems: 'center',
                  fontSize: '0.75rem', color: 'var(--gray-400)'
                }}>
                  <span style={{ fontWeight: 600 }}>{label}:</span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {showEdit && (
        <ContactForm contact={contact} onSave={handleSave}
          onClose={() => setShowEdit(false)} />
      )}
      {showDel && (
        <DeleteModal contact={contact} onConfirm={handleDelete}
          onCancel={() => setShowDel(false)} />
      )}
    </div>
  );
}

export default ContactDetail;