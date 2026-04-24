export function isValidEmail(email) {
  return /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email);
}

export function isValidPhone(phone) {
  if (!phone) return true;
  return (
    /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/.test(phone) &&
    phone.replace(/\D/g, '').length >= 7
  );
}

export function isValidURL(url) {
  if (!url) return true;
  try { new URL(url); return true; } catch { return false; }
}

export function validateContactForm(data) {
  const errors = {};
  if (!data.name?.trim()) errors.name = 'Name is required';
  if (data.email && !isValidEmail(data.email)) errors.email = 'Invalid email address';
  if (data.phone && !isValidPhone(data.phone)) errors.phone = 'Invalid phone number';
  if (data.website && !isValidURL(data.website)) errors.website = 'Invalid URL';
  return errors;
}

export function validateAuthForm(data, isRegister = false) {
  const errors = {};
  if (isRegister && !data.name?.trim()) errors.name = 'Name is required';
  if (!data.email?.trim()) errors.email = 'Email is required';
  else if (!isValidEmail(data.email)) errors.email = 'Invalid email address';
  if (!data.password) errors.password = 'Password is required';
  else if (data.password.length < 6) errors.password = 'At least 6 characters required';
  return errors;
}