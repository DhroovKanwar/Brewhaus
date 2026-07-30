export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const isRequired = (value) => value !== undefined && value !== null && String(value).trim().length > 0;

export const isValidPhone = (value) => /^[+()\-.\s\d]{7,20}$/.test(value);

export function validateContactForm({ name, email, message }) {
  const errors = {};
  if (!isRequired(name)) errors.name = 'Please enter your name.';
  if (!isRequired(email)) errors.email = 'Please enter your email.';
  else if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
  if (!isRequired(message)) errors.message = 'Please enter a message.';
  return errors;
}

export function validateReservationForm({ name, email, phone, date, time, guests }) {
  const errors = {};
  if (!isRequired(name)) errors.name = 'Please enter your name.';
  if (!isRequired(email)) errors.email = 'Please enter your email.';
  else if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
  if (!isRequired(phone)) errors.phone = 'Please enter a phone number.';
  else if (!isValidPhone(phone)) errors.phone = 'Please enter a valid phone number.';
  if (!isRequired(date)) errors.date = 'Please choose a date.';
  if (!isRequired(time)) errors.time = 'Please choose a time.';
  if (!isRequired(guests)) errors.guests = 'Please choose party size.';
  return errors;
}
