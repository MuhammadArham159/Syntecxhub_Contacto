import { useState, useEffect } from 'react';
import { FiX, FiUpload, FiUser } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { validateContactForm, getInitials, lightenColor } from '../utils/helpers.js';
import ColorPicker from './ColorPicker.jsx';

const GROUPS = ['personal', 'work', 'family', 'friends', 'other'];
const EMPTY = {
  name: '', phone: '', email: '', notes: '', website: '',
  group: 'personal', color: '#FA8112', birthday: '',
  address: { street: '', city: '', state: '', country: '', zipCode: '' },
  socialLinks: { linkedin: '', twitter: '', instagram: '' }
};

function ContactForm({ contact, onSave, onClose }) {
  const [form,    setForm]    = useState(EMPTY);
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [file,    setFile]    = useState(null);
  const isEdit = !!contact;

  useEffect(() => {
    if (contact) {
      setForm({
        name:     contact.name     || '',
        phone:    contact.phone    || '',
        email:    contact.email    || '',
        notes:    contact.notes    || '',
        website:  contact.website  || '',
        group:    contact.group    || 'personal',
        color:    contact.color    || '#FA8112',
        birthday: contact.birthday ? contact.birthday.split('T')[0] : '',
        address:  { street: '', city: '', state: '', country: '', zipCode: '', ...(contact.address || {}) },
        socialLinks: { linkedin: '', twitter: '', instagram: '', ...(contact.socialLinks || {}) }
      });
      if (contact.avatar) setPreview(contact.avatar);
    }
  }, [contact]);

  function setField(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  }

  function setAddress(field, value) {
    setForm(prev => ({ ...prev, address: { ...prev.address, [field]: value } }));
  }

  function setSocial(field, value) {
    setForm(prev => ({ ...prev, socialLinks: { ...prev.socialLinks, [field]: value } }));
  }

  function handleFile(e) {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validateContactForm(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (k === 'address' || k === 'socialLinks') fd.append(k, JSON.stringify(v));
        else if (v) fd.append(k, v);
      });
      if (file) fd.append('avatar', file);

      await onSave(fd, contact?._id);
      toast.success(isEdit ? 'Contact updated!' : 'Contact added!');
      onClose();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  const initials = getInitials(form.name || '?');
  const bgLight  = lightenColor(form.color, 0.88);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(0,31,61,0.45)',
      display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
      animation: 'fadeIn 0.2s ease'
    }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{
        background: 'white',
        width: '100%', maxWidth: '520px',
        height: '100vh',
        overflowY: 'auto',
        boxShadow: 'var(--sh-xl)',
        animation: 'slideInR 0.3s ease'
      }}>
        {/* Header */}
        <div style={{
          padding: '24px 28px 20px',
          borderBottom: '1px solid var(--gray-100)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, background: 'white', zIndex: 10
        }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 800 }}>
            {isEdit ? 'Edit Contact' : 'New Contact'}
          </h2>
          <button
            onClick={onClose}
            style={{
              width: '36px', height: '36px',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--gray-400)',
              transition: 'var(--tr)'
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--gray-100)'; e.currentTarget.style.color = 'var(--navy)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--gray-400)'; }}
          >
            <FiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '28px' }}>
          {/* Avatar Upload */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}>
            <label style={{ cursor: 'pointer', position: 'relative' }}>
              <div style={{
                width: '80px', height: '80px',
                borderRadius: '50%',
                background: bgLight,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                overflow: 'hidden',
                border: `3px solid ${form.color}`,
                transition: 'var(--tr)'
              }}>
                {preview
                  ? <img src={preview} alt="avatar"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <span style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800, fontSize: '1.5rem',
                      color: form.color
                    }}>{initials}</span>
                }
              </div>
              <div style={{
                position: 'absolute', bottom: 0, right: 0,
                width: '26px', height: '26px',
                borderRadius: '50%',
                background: form.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '2px solid white'
              }}>
                <FiUpload size={12} color="white" />
              </div>
              <input type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
            </label>
          </div>

          {/* Color Picker */}
          <div style={{ marginBottom: '24px' }}>
            <ColorPicker value={form.color} onChange={v => setField('color', v)} />
          </div>

          {/* Basic Info */}
          <SectionTitle>Basic Information</SectionTitle>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
            <Field label="Full Name *" error={errors.name}>
              <input className="c-input" placeholder="e.g. Sarah Johnson"
                value={form.name} onChange={e => setField('name', e.target.value)}
                style={errors.name ? { borderColor: '#FF6B6B' } : {}} />
            </Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <Field label="Phone" error={errors.phone}>
                <input className="c-input" placeholder="+1 234 567 8900"
                  value={form.phone} onChange={e => setField('phone', e.target.value)}
                  style={errors.phone ? { borderColor: '#FF6B6B' } : {}} />
              </Field>
              <Field label="Group">
                <select className="c-input" value={form.group} onChange={e => setField('group', e.target.value)}>
                  {GROUPS.map(g => <option key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</option>)}
                </select>
              </Field>
            </div>
            <Field label="Email" error={errors.email}>
              <input className="c-input" type="email" placeholder="email@example.com"
                value={form.email} onChange={e => setField('email', e.target.value)}
                style={errors.email ? { borderColor: '#FF6B6B' } : {}} />
            </Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <Field label="Birthday">
                <input className="c-input" type="date" value={form.birthday}
                  onChange={e => setField('birthday', e.target.value)} />
              </Field>
              <Field label="Website" error={errors.website}>
                <input className="c-input" placeholder="https://..."
                  value={form.website} onChange={e => setField('website', e.target.value)}
                  style={errors.website ? { borderColor: '#FF6B6B' } : {}} />
              </Field>
            </div>
          </div>

          {/* Address */}
          <SectionTitle>Address</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
            <input className="c-input" placeholder="Street address"
              value={form.address.street} onChange={e => setAddress('street', e.target.value)} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <input className="c-input" placeholder="City"
                value={form.address.city} onChange={e => setAddress('city', e.target.value)} />
              <input className="c-input" placeholder="State / Province"
                value={form.address.state} onChange={e => setAddress('state', e.target.value)} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <input className="c-input" placeholder="Country"
                value={form.address.country} onChange={e => setAddress('country', e.target.value)} />
              <input className="c-input" placeholder="ZIP / Postal code"
                value={form.address.zipCode} onChange={e => setAddress('zipCode', e.target.value)} />
            </div>
          </div>

          {/* Social Links */}
          <SectionTitle>Social Links</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
            <input className="c-input" placeholder="LinkedIn URL"
              value={form.socialLinks.linkedin} onChange={e => setSocial('linkedin', e.target.value)} />
            <input className="c-input" placeholder="Twitter / X URL"
              value={form.socialLinks.twitter} onChange={e => setSocial('twitter', e.target.value)} />
            <input className="c-input" placeholder="Instagram URL"
              value={form.socialLinks.instagram} onChange={e => setSocial('instagram', e.target.value)} />
          </div>

          {/* Notes */}
          <SectionTitle>Notes</SectionTitle>
          <textarea
            className="c-input"
            rows={3}
            placeholder="How did you meet? What's the context?"
            value={form.notes}
            onChange={e => setField('notes', e.target.value)}
            style={{ resize: 'vertical', marginBottom: '28px' }}
          />

          {/* Submit */}
          <button
            type="submit"
            className="c-btn c-btn-primary"
            disabled={loading}
            style={{ width: '100%', padding: '14px' }}
          >
            {loading
              ? <><span className="spinner" /> Saving…</>
              : isEdit ? 'Save Changes' : 'Add Contact'
            }
          </button>
        </form>
      </div>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <div style={{
      fontSize: '0.78rem', fontWeight: 700,
      color: 'var(--gray-400)',
      textTransform: 'uppercase', letterSpacing: '0.08em',
      marginBottom: '14px',
      paddingBottom: '8px',
      borderBottom: '1px solid var(--gray-100)'
    }}>
      {children}
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <label style={{
        display: 'block', fontSize: '0.85rem',
        fontWeight: 600, color: 'var(--gray-600)',
        marginBottom: '6px'
      }}>{label}</label>
      {children}
      {error && <p style={{ fontSize: '0.8rem', color: '#FF6B6B', marginTop: '4px' }}>{error}</p>}
    </div>
  );
}

export default ContactForm;