const FORM_ENDPOINT = 'https://formspree.io/f/mzeelgbe';
const REQUEST_TIMEOUT = 20000;

export function validateField(fieldName, value) {
  const trimmed = value.trim();
  if (!trimmed) {
    if (fieldName === 'name') return 'Please enter your name.';
    if (fieldName === 'email') return 'Please enter your email address.';
    return 'Please enter a message.';
  }
  if (fieldName === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return '';
}

export async function sendMessage({ name, email, message }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const formData = new FormData();
    formData.set('name', name.trim());
    formData.set('email', email.trim());
    formData.set('message', message.trim());
    formData.set('_subject', 'New portfolio message');

    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!response.ok) throw new Error('delivery-failed');
    const result = await response.json();
    if (result?.ok !== true) {
      throw new Error('delivery-failed');
    }
  } finally {
    clearTimeout(timer);
  }
}
