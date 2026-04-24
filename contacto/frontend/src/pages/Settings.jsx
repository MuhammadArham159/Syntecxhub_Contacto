import { useState } from 'react';
import { FiLock, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { getErrorMessage } from '../utils/helpers.js';
import Sidebar from '../components/Sidebar.jsx';

function Settings() {
  const { logout } = useAuth();
  const navigate   = useNavigate();

  const [pwForm,  setPwForm]  = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [delPass, setDelPass] = useState('');
  const [showDel, setShowDel] = useState(false);
  const [saving,  setSaving]  = useState({ password: false, delete: false });

  function setSave(k, v) { setSaving(p => ({ ...p, [k]: v })); }
  function setPwField(k, v) { setPwForm(p => ({ ...p, [k]: v })); }

  async function handlePasswordChange(e) {
    e.preventDefault();
    if (!pwForm.currentPassword) { toast.error('Enter your current password.'); return; }
    if (pwForm.newPassword.length < 6) { toast.error('New password must be at least 6 characters.'); return; }
    if (pwForm.newPassword !== pwForm.confirm) { toast.error('Passwords do not match.'); return; }
    setSave('password', true);
    try {
      await api.put('/auth/change-password', {
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword
      });
      toast.success('Password changed!');
      setPwForm({ currentPassword: '', newPassword: '', confirm: '' });
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSave('password', false);
    }
  }

  async function handleDeleteAccount() {
    if (!delPass) { toast.error('Enter your password to confirm.'); return; }
    setSave('delete', true);
    try {
      await api.delete('/auth/account', { data: { password: delPass } });
      logout();
      navigate('/login');
      toast.success('Account deleted.');
    } catch (err) {
      toast.error(getErrorMessage(err));
      setSave('delete', false);
    }
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <div style={{ padding: '36px 32px', maxWidth: '580px', margin: '0 auto' }}>
          <div style={{ marginBottom: '32px' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', fontWeight: 900, marginBottom: '4px' }}>
              Settings
            </h1>
            <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem' }}>
              Manage your account security and preferences
            </p>
          </div>

          {/* ── Password ── */}
          <SettingsCard
            icon={<FiLock size={18} />}
            title="Change Password"
            color="#45B7D1"
          >
            <form onSubmit={handlePasswordChange} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <SettingsField label="Current Password">
                <input className="c-input" type="password" placeholder="Your current password"
                  value={pwForm.currentPassword}
                  onChange={e => setPwField('currentPassword', e.target.value)} />
              </SettingsField>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <SettingsField label="New Password">
                  <input className="c-input" type="password" placeholder="Min 6 chars"
                    value={pwForm.newPassword}
                    onChange={e => setPwField('newPassword', e.target.value)} />
                </SettingsField>
                <SettingsField label="Confirm New">
                  <input className="c-input" type="password" placeholder="Repeat"
                    value={pwForm.confirm}
                    onChange={e => setPwField('confirm', e.target.value)} />
                </SettingsField>
              </div>
              <button type="submit" className="c-btn c-btn-primary" disabled={saving.password} style={{ alignSelf: 'flex-start' }}>
                {saving.password ? <><span className="spinner" /> Changing…</> : 'Update Password'}
              </button>
            </form>
          </SettingsCard>

          {/* ── Danger Zone ── */}
          <SettingsCard
            icon={<FiTrash2 size={18} />}
            title="Danger Zone"
            color="#FF6B6B"
            danger
          >
            <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', marginBottom: '18px', lineHeight: 1.65 }}>
              Permanently delete your Contacto account and all your contacts.
              This cannot be undone.
            </p>
            {!showDel ? (
              <button
                onClick={() => setShowDel(true)}
                className="c-btn c-btn-danger"
              >
                Delete My Account
              </button>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <input
                  className="c-input"
                  type="password"
                  placeholder="Enter your password to confirm deletion"
                  value={delPass}
                  onChange={e => setDelPass(e.target.value)}
                  style={{ borderColor: '#FF6B6B' }}
                />
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => { setShowDel(false); setDelPass(''); }} className="c-btn c-btn-ghost">
                    Cancel
                  </button>
                  <button onClick={handleDeleteAccount} className="c-btn c-btn-danger" disabled={saving.delete}>
                    {saving.delete ? <><span className="spinner" /> Deleting…</> : 'Confirm Delete'}
                  </button>
                </div>
              </div>
            )}
          </SettingsCard>
        </div>
      </main>
    </div>
  );
}

function SettingsCard({ icon, title, color, children, danger }) {
  return (
    <div style={{
      background: 'white',
      borderRadius: 'var(--r-xl)',
      marginBottom: '20px',
      boxShadow: 'var(--sh-sm)',
      border: `1px solid ${danger ? '#FFCDD2' : 'var(--gray-100)'}`,
      overflow: 'hidden'
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        padding: '18px 24px',
        borderBottom: `1px solid ${danger ? '#FFCDD2' : 'var(--gray-100)'}`,
        background: danger ? '#FFF5F5' : 'var(--gray-50)'
      }}>
        <div style={{
          width: '36px', height: '36px', borderRadius: 'var(--r-md)',
          background: color + '18',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color
        }}>
          {icon}
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700 }}>
          {title}
        </h2>
      </div>
      <div style={{ padding: '24px' }}>{children}</div>
    </div>
  );
}

function SettingsField({ label, children }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--gray-600)', marginBottom: '6px' }}>
        {label}
      </label>
      {children}
    </div>
  );
}

export default Settings;