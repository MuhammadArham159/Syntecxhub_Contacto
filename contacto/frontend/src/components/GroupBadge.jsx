import { GROUP_LABELS } from '../utils/helpers.js';

function GroupBadge({ group, small = false }) {
  const info = GROUP_LABELS[group] || GROUP_LABELS.other;
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px',
      padding: small ? '2px 8px' : '4px 10px',
      borderRadius: 'var(--r-full)',
      fontSize: small ? '0.7rem' : '0.75rem',
      fontWeight: 600,
      background: info.color + '18',
      color: info.color,
      textTransform: 'capitalize',
      letterSpacing: '0.02em'
    }}>
      {info.label}
    </span>
  );
}

export default GroupBadge;