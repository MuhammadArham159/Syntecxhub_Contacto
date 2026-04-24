// ── Re-export validators so older imports don't break ─────────────
export { validateAuthForm, validateContactForm } from './validators.js';

export function getInitials(name = '') {
  return name.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase()).join('');
}

export function formatPhone(phone = '') {
  return phone || '—';
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
}

export function formatBirthday(dateStr) {
  if (!dateStr) return null;
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric'
  });
}

export function getErrorMessage(err) {
  return err?.response?.data?.message || err?.message || 'Something went wrong.';
}

export function debounce(fn, ms = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

export const CONTACT_COLORS = [
  '#FA8112', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
  '#FECA57', '#FF9FF3', '#54A0FF', '#5F27CD', '#FF6348',
  '#2ED573', '#FFCE99', '#00B894', '#E17055', '#6C5CE7'
];

export const GROUP_LABELS = {
  personal: { label: 'Personal', color: '#FA8112' },
  work:     { label: 'Work',     color: '#45B7D1' },
  family:   { label: 'Family',   color: '#2ED573' },
  friends:  { label: 'Friends',  color: '#FF9FF3' },
  other:    { label: 'Other',    color: '#A1A1AA' }
};

export function lightenColor(hex, amount = 0.85) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgb(${Math.round(r + (255 - r) * amount)},${Math.round(g + (255 - g) * amount)},${Math.round(b + (255 - b) * amount)})`;
}