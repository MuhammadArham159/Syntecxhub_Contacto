import { CONTACT_COLORS } from '../utils/helpers.js';
import { FiCheck } from 'react-icons/fi';

function ColorPicker({ value, onChange }) {
  return (
    <div>
      <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--gray-600)', display: 'block', marginBottom: '10px' }}>
        Contact Color
      </label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {CONTACT_COLORS.map(color => (
          <button
            key={color}
            type="button"
            onClick={() => onChange(color)}
            title={color}
            style={{
              width: '32px', height: '32px',
              borderRadius: '50%',
              background: color,
              border: value === color ? '3px solid var(--navy)' : '3px solid transparent',
              outline: value === color ? `2px solid ${color}` : 'none',
              outlineOffset: '2px',
              transition: 'var(--tr)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: value === color ? 'scale(1.15)' : 'scale(1)',
              cursor: 'pointer'
            }}
          >
            {value === color && <FiCheck size={14} color="white" strokeWidth={3} />}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ColorPicker;