import { useState, useEffect, useCallback, useRef } from 'react';
import toast from 'react-hot-toast';
import { FiPlus, FiFilter, FiGrid, FiList } from 'react-icons/fi';
import { useContacts } from '../context/ContactContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { getErrorMessage, GROUP_LABELS } from '../utils/helpers.js';
import Sidebar     from '../components/Sidebar.jsx';
import ContactCard from '../components/ContactCard.jsx';
import ContactForm from '../components/ContactForm.jsx';
import DeleteModal from '../components/DeleteModal.jsx';
import SearchBar   from '../components/SearchBar.jsx';

const GROUPS = ['all', 'personal', 'work', 'family', 'friends', 'other'];
const SORTS  = [
  { value: 'name',   label: 'A → Z'   },
  { value: '-name',  label: 'Z → A'   },
  { value: 'newest', label: 'Newest'  },
  { value: 'oldest', label: 'Oldest'  }
];

function Dashboard() {
  const { user } = useAuth();
  const {
    contacts, loading, stats, fetchContacts, fetchStats,
    addContact, updateContact, deleteContact, toggleFavorite
  } = useContacts();

  const [showForm,   setShowForm]   = useState(false);
  const [editCon,    setEditCon]    = useState(null);
  const [delCon,     setDelCon]     = useState(null);
  const [search,     setSearch]     = useState('');
  const [group,      setGroup]      = useState('all');
  const [sort,       setSort]       = useState('name');
  const [showFilter, setShowFilter] = useState(false);
  const [mounted,    setMounted]    = useState(false);

  useEffect(() => { setTimeout(() => setMounted(true), 80); }, []);

  const load = useCallback(() => {
    fetchContacts({ search, group: group === 'all' ? '' : group, sort });
    fetchStats();
  }, [search, group, sort, fetchContacts, fetchStats]);

  useEffect(() => { load(); }, [load]);

  async function handleSave(fd, id) {
    if (id) await updateContact(id, fd);
    else    await addContact(fd);
    setShowForm(false); setEditCon(null);
    fetchStats();
  }

  async function handleDelete() {
    try { await deleteContact(delCon._id); toast.success('Contact deleted.'); }
    catch (err) { toast.error(getErrorMessage(err)); }
    finally { setDelCon(null); }
  }

  async function handleFav(id) {
    try { const res = await toggleFavorite(id); toast.success(res.message); }
    catch (err) { toast.error(getErrorMessage(err)); }
  }

  const hour  = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <div style={{ padding: '36px 32px', maxWidth: '1200px', margin: '0 auto' }}>

          {/* ── Cinematic Header ── */}
          <div style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(-20px)',
            transition: 'all 0.6s cubic-bezier(0.34,1.2,0.64,1)',
            marginBottom: '32px'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, var(--navy) 0%, #0a3660 100%)',
              borderRadius: 'var(--r-xl)',
              padding: '36px 40px',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              {/* Background decoration */}
              <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '220px', height: '220px', borderRadius: '50%', background: 'rgba(250,129,18,0.08)' }} />
              <div style={{ position: 'absolute', bottom: '-60px', right: '120px', width: '180px', height: '180px', borderRadius: '50%', border: '1.5px solid rgba(255,206,153,0.1)' }} />
              <div style={{ position: 'absolute', top: '20px', right: '200px', width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(250,129,18,0.05)' }} />

              <div style={{ position: 'relative', zIndex: 2 }}>
                <p style={{ color: 'rgba(255,206,153,0.7)', fontSize: '0.85rem', fontWeight: 500, marginBottom: '6px', letterSpacing: '0.04em' }}>
                  {greet} 👋
                </p>
                <h1 style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                  fontWeight: 900, color: 'white',
                  marginBottom: '14px', lineHeight: 1.1
                }}>
                  {firstName}'s Contacts
                </h1>
                <button
                  onClick={() => { setEditCon(null); setShowForm(true); }}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    padding: '10px 22px',
                    borderRadius: 'var(--r-full)',
                    background: 'var(--orange)',
                    color: 'white',
                    fontSize: '0.9rem', fontWeight: 700,
                    border: 'none', cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: '0 4px 20px rgba(250,129,18,0.4)'
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <FiPlus size={16} /> Add Contact
                </button>
              </div>

              {/* Stats pills */}
              <div style={{
                display: 'flex', gap: '14px',
                position: 'relative', zIndex: 2,
                flexWrap: 'wrap'
              }}>
                {[
                  { val: stats.total,     label: 'Total',     color: 'var(--orange)' },
                  { val: stats.favorites, label: 'Starred',   color: '#FECA57'       },
                  { val: Object.keys(stats.groups || {}).length, label: 'Groups', color: '#4ECDC4' }
                ].map(({ val, label, color }) => (
                  <div key={label} style={{
                    textAlign: 'center',
                    background: 'rgba(255,255,255,0.07)',
                    borderRadius: 'var(--r-lg)',
                    padding: '14px 22px',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}>
                    <div style={{ fontFamily: 'Fraunces, serif', fontSize: '1.9rem', fontWeight: 900, color, lineHeight: 1 }}>{val}</div>
                    <div style={{ fontSize: '0.73rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px', fontWeight: 500 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Search & Filter bar ── */}
          <div style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(16px)',
            transition: 'all 0.6s ease 0.12s',
            background: 'white',
            borderRadius: 'var(--r-lg)',
            padding: '14px 18px',
            marginBottom: '20px',
            boxShadow: 'var(--sh-sm)',
            border: '1px solid var(--gray-100)'
          }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
              <SearchBar onSearch={setSearch} />
              <button
                onClick={() => setShowFilter(v => !v)}
                className="c-btn c-btn-ghost"
                style={{
                  gap: '6px', fontSize: '0.875rem',
                  background: showFilter ? 'var(--orange-light)' : 'transparent',
                  borderColor: showFilter ? 'var(--orange)' : 'var(--gray-200)',
                  color: showFilter ? 'var(--orange)' : 'var(--gray-500)'
                }}
              >
                <FiFilter size={14} /> Filter
              </button>
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="c-input"
                style={{ width: 'auto', paddingTop: 9, paddingBottom: 9, fontSize: '0.875rem' }}
              >
                {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>

            {showFilter && (
              <div style={{
                display: 'flex', gap: '8px',
                marginTop: '12px', paddingTop: '12px',
                borderTop: '1px solid var(--gray-100)',
                flexWrap: 'wrap',
                animation: 'fadeInUp 0.2s ease'
              }}>
                {GROUPS.map(g => {
                  const info = GROUP_LABELS[g];
                  const isActive = group === g;
                  const count = g === 'all' ? stats.total : (stats.groups?.[g] || 0);
                  return (
                    <button
                      key={g}
                      onClick={() => setGroup(g)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: 'var(--r-full)',
                        fontSize: '0.82rem', fontWeight: 600,
                        border: `1.5px solid ${isActive ? (info?.color || 'var(--orange)') : 'var(--gray-200)'}`,
                        background: isActive ? (info?.color || 'var(--orange)') + '15' : 'white',
                        color: isActive ? (info?.color || 'var(--orange)') : 'var(--gray-500)',
                        cursor: 'pointer', transition: 'var(--tr)',
                        textTransform: 'capitalize'
                      }}
                    >
                      {g === 'all' ? 'All' : info?.label || g}
                      {count > 0 && <span style={{ marginLeft: 5, opacity: 0.7 }}>({count})</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* ── Contact Grid ── */}
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
              {Array(8).fill(null).map((_, i) => (
                <div key={i} className="skeleton" style={{ height: '190px', animationDelay: `${i * 0.06}s` }} />
              ))}
            </div>
          ) : contacts.length === 0 ? (
            <EmptyState onAdd={() => { setEditCon(null); setShowForm(true); }} search={search} />
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
              {contacts.map((c, i) => (
                <div
                  key={c._id}
                  style={{
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'translateY(0) scale(1)' : 'translateY(28px) scale(0.96)',
                    transition: `opacity 0.45s ease, transform 0.45s cubic-bezier(0.34,1.1,0.64,1)`,
                    transitionDelay: `${0.18 + i * 0.055}s`
                  }}
                >
                  <ContactCard
                    contact={c}
                    onEdit={con => { setEditCon(con); setShowForm(true); }}
                    onDelete={setDelCon}
                    onToggleFavorite={handleFav}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {showForm && (
        <ContactForm
          contact={editCon}
          onSave={handleSave}
          onClose={() => { setShowForm(false); setEditCon(null); }}
        />
      )}
      {delCon && (
        <DeleteModal
          contact={delCon}
          onConfirm={handleDelete}
          onCancel={() => setDelCon(null)}
        />
      )}
    </div>
  );
}

function EmptyState({ onAdd, search }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '80px 20px', textAlign: 'center',
      animation: 'fadeInUp 0.4s ease'
    }}>
      <div style={{
        width: '80px', height: '80px',
        borderRadius: '50%',
        background: 'var(--orange-light)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '20px'
      }}>
        <FiPlus size={32} color="var(--orange)" />
      </div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '10px' }}>
        {search ? 'No results found' : 'Your contact list is empty'}
      </h3>
      <p style={{ color: 'var(--gray-400)', fontSize: '0.95rem', maxWidth: '320px', marginBottom: '28px' }}>
        {search
          ? `No contacts matching "${search}"`
          : 'Add your first contact and start building your network.'}
      </p>
      {!search && (
        <button onClick={onAdd} className="c-btn c-btn-primary">
          <FiPlus size={16} /> Add First Contact
        </button>
      )}
    </div>
  );
}

export default Dashboard;