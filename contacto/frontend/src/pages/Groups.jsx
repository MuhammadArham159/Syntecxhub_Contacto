import { useState, useEffect } from 'react';
import { FiUsers, FiBriefcase, FiHome, FiHeart, FiMoreHorizontal } from 'react-icons/fi';
import { useContacts } from '../context/ContactContext.jsx';
import { GROUP_LABELS } from '../utils/helpers.js';
import Sidebar     from '../components/Sidebar.jsx';
import ContactCard from '../components/ContactCard.jsx';
import ContactForm from '../components/ContactForm.jsx';
import DeleteModal from '../components/DeleteModal.jsx';
import toast from 'react-hot-toast';

const GROUP_ICONS = {
  personal: FiUsers,
  work:     FiBriefcase,
  family:   FiHome,
  friends:  FiHeart,
  other:    FiMoreHorizontal
};

function Groups() {
  const { contacts, loading, stats, fetchContacts, fetchStats,
          updateContact, deleteContact, toggleFavorite } = useContacts();
  const [active, setActive] = useState('personal');
  const [editCon, setEditCon] = useState(null);
  const [delCon,  setDelCon]  = useState(null);
  const [showForm,setShowForm]= useState(false);

  useEffect(() => { fetchContacts({ group: active }); fetchStats(); }, [active, fetchContacts, fetchStats]);

  async function handleSave(fd, id) {
    await updateContact(id, fd);
    setShowForm(false); setEditCon(null);
    fetchContacts({ group: active });
  }
  async function handleDelete() {
    await deleteContact(delCon._id);
    toast.success('Deleted.');
    setDelCon(null);
    fetchContacts({ group: active });
  }
  async function handleFav(id) {
    const res = await toggleFavorite(id);
    toast.success(res.message);
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <div style={{ padding: '32px', maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', fontWeight: 900, marginBottom: '28px' }}>
            Groups
          </h1>

          {/* Group tabs */}
          <div style={{ display: 'flex', gap: '10px', marginBottom: '28px', flexWrap: 'wrap' }}>
            {Object.entries(GROUP_LABELS).map(([key, info]) => {
              const Icon = GROUP_ICONS[key];
              const isActive = active === key;
              return (
                <button
                  key={key}
                  onClick={() => setActive(key)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '10px 20px',
                    borderRadius: 'var(--r-full)',
                    border: `2px solid ${isActive ? info.color : 'var(--gray-200)'}`,
                    background: isActive ? info.color + '15' : 'white',
                    color: isActive ? info.color : 'var(--gray-500)',
                    fontWeight: 600, fontSize: '0.875rem',
                    transition: 'var(--tr)', cursor: 'pointer'
                  }}
                >
                  <Icon size={15} />
                  {info.label}
                  {stats.groups?.[key]
                    ? <span style={{
                        background: isActive ? info.color : 'var(--gray-100)',
                        color: isActive ? 'white' : 'var(--gray-500)',
                        padding: '1px 7px',
                        borderRadius: 'var(--r-full)',
                        fontSize: '0.75rem', fontWeight: 700
                      }}>{stats.groups[key]}</span>
                    : null}
                </button>
              );
            })}
          </div>

          {/* Grid */}
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
              {Array(6).fill(null).map((_, i) => <div key={i} className="skeleton" style={{ height: '180px' }} />)}
            </div>
          ) : contacts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <p style={{ color: 'var(--gray-400)', fontSize: '0.95rem' }}>
                No contacts in this group yet.
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
              {contacts.map(c => (
                <ContactCard key={c._id} contact={c}
                  onEdit={con => { setEditCon(con); setShowForm(true); }}
                  onDelete={setDelCon}
                  onToggleFavorite={handleFav}
                />
              ))}
            </div>
          )}
        </div>
      </main>
      {showForm && <ContactForm contact={editCon} onSave={handleSave} onClose={() => { setShowForm(false); setEditCon(null); }} />}
      {delCon   && <DeleteModal contact={delCon} onConfirm={handleDelete} onCancel={() => setDelCon(null)} />}
    </div>
  );
}

export default Groups;