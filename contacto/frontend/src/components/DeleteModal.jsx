import { useState } from 'react';
import { FiAlertTriangle, FiX } from 'react-icons/fi';

function DeleteModal({ contact, onConfirm, onCancel }) {
  const [loading, setLoading] = useState(false);

  async function handleConfirm() {
    setLoading(true);
    await onConfirm();
    setLoading(false);
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,31,61,0.5)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px',
      animation: 'fadeIn 0.2s ease'
    }}>
      <div style={{
        background: 'white',
        borderRadius: 'var(--r-xl)',
        padding: '32px',
        maxWidth: '420px',
        width: '100%',
        boxShadow: 'var(--sh-xl)',
        animation: 'scaleIn 0.25s cubic-bezier(0.34,1.56,0.64,1)'
      }}>
        {/* Icon */}
        <div style={{
          width: '56px', height: '56px',
          background: '#FFF0F0',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 20px'
        }}>
          <FiAlertTriangle size={26} color="#FF6B6B" />
        </div>

        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.3rem', fontWeight: 700,
          textAlign: 'center', marginBottom: '10px'
        }}>
          Delete Contact
        </h3>

        <p style={{
          color: 'var(--gray-500)', textAlign: 'center',
          fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '28px'
        }}>
          Are you sure you want to delete <strong style={{ color: 'var(--navy)' }}>{contact?.name}</strong>?
          This action cannot be undone.
        </p>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            className="c-btn c-btn-ghost"
            onClick={onCancel}
            style={{ flex: 1 }}
          >
            Cancel
          </button>
          <button
            className="c-btn c-btn-danger"
            onClick={handleConfirm}
            disabled={loading}
            style={{ flex: 1 }}
          >
            {loading ? <span className="spinner" /> : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;