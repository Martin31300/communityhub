// Client HTTP unique : ajoute toujours le header X-Project-Key
const API_URL = import.meta.env.VITE_API_URL;

// Chemins de l'API regroupés ici : un seul endroit à ajuster si besoin
export const EP = {
  register: '/auth/register',
  login: '/auth/login',
  me: '/users/me',
  contactForm: '/contact',
  premium: '/payments/premium',
  skills: '/skills',
  contacts: '/contacts',
  messages: '/messages',
};

export async function api(path, { method = 'GET', body, query } = {}) {
  const headers = { 'X-Project-Key': import.meta.env.VITE_PROJECT_KEY };
  const token = localStorage.getItem('token');
  if (token) headers.Authorization = `Bearer ${token}`;

  let payload;
  if (body instanceof FormData) {
    payload = body; // le navigateur gère le Content-Type
  } else if (body) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }

  const qs = query ? '?' + new URLSearchParams(query).toString() : '';
  const res = await fetch(`${API_URL}${path}${qs}`, { method, headers, body: payload });

  let json = null;
  try {
    json = await res.json();
  } catch {
    /* réponse vide ou non JSON */
  }
  if (!res.ok || json?.success === false) {
    throw new Error(json?.message || `Erreur ${res.status}`);
  }
  return json?.data ?? json;
}
