import { useState, useEffect, useCallback } from 'react';
import { FiStar } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useContacts } from '../context/ContactContext.jsx';
import { getErrorMessage } from '../utils/helpers.js';
import Sidebar      from '../components/Sidebar.jsx';
import ContactCard  from '../components/ContactCard.jsx';
import ContactForm  from '../components/ContactForm.jsx';
import DeleteModal  from '../components/DeleteModal.jsx';

function Favorites() {
  const { contacts, loading, fetchContacts, updateContact, deleteContact, toggleFavorite } = useContacts();
  const [editCon, setEditCon] = useState(null);
  const [delCon,  setDelCon]  = useState(null);
  const [showForm,setShowForm]= useState(false);

  useEffect(() => { fetchContacts({ favorite: 'true' }); }, [fetchContacts]);

  async function handleSave(fd, id) {
    await updateContact(id, fd);
    setShowForm(false); setEditCon(null);
    fetchContacts({ favorite: 'true' });
  }
  async function handleDelete() {
    try { await deleteContact(delCon._id); toast.success('Removed.'); }
    catch (err) { toast.error(getErrorMessage(err)); }
    finally { setDelCon(null); fetchContacts({ favorite: 'true' }); }
  }
  async function handleFav(id) {
    const res = await toggleFavorite(id);
    toast.success(res.message);
    fetchContacts({ favorite: 'true' });
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <div style={{ padding: '32px', maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '28px' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', fontWeight: 900, marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <FiStar size={24} color="#FECA57" fill="#FECA57" />
              Favorites
            </h1>
            <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem' }}>
              {contacts.length} starred {contacts.length === 1 ? 'contact' : 'contacts'}
            </p>
          </div>

          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
              {Array(4).fill(null).map((_, i) => <div key={i} className="skeleton" style={{ height: '180px' }} />)}
            </div>
          ) : contacts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 20px' }}>
              <FiStar size={48} color="var(--gray-200)" style={{ marginBottom: '16px', display: 'block', margin: '0 auto 16px' }} />
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, marginBottom: '8px' }}>No favorites yet</h3>
              <p style={{ color: 'var(--gray-400)' }}>Star your most important contacts to find them here instantly.</p>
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

export default Favorites;