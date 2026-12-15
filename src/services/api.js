// Client HTTP unique : ajoute toujours le header X-Project-Key
const API_URL = import.meta.env.VITE_API_URL;

// Chemins de l'API regroupés ici : un seul endroit à ajuster si besoin
export const EP = {
  register: '/auth/register.php',
  login: '/auth/login.php',
  me: '/users/me.php',
  users: '/users/',
  contactForm: '/contact',
  premium: '/payments/premium.php',
  skills: '/skills/',
  contacts: '/contacts/',
  messages: '/messages/',
  skillsAdd: '/skills/store.php',
  contactsAdd: '/contacts/store.php',
  contactsAccept: '/contacts/accept.php',
  messagesSend: '/messages/send.php',
  events: '/events/',
  eventShow: '/events/show.php',
  eventsAdd: '/events/store.php',
  eventRegister: '/events/register.php',
  eventMessage: '/events/message.php',
  categories: '/categories/',
  categoriesAdd: '/categories/store.php',
  userLike: '/users/like.php',
};

export async function api(path, { method = 'GET', body, query } = {}) {
  const headers = { 'X-Project-Key': import.meta.env.VITE_PROJECT_KEY };
  const token = localStorage.getItem('token');
  // Le serveur lit le token dans X-Auth-Token (le header Authorization n'arrive pas jusqu'au PHP)
  if (token) headers['X-Auth-Token'] = token;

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
    // On ajoute le détail des champs invalides au message (ex. "email : Email invalide")
    const details = json?.errors && typeof json.errors === 'object'
      ? Object.entries(json.errors).map(([k, v]) => `${k} : ${v}`).join(' · ')
      : '';
    throw new Error([json?.message || `Erreur ${res.status}`, details].filter(Boolean).join(' — '));
  }
  if (json === null) throw new Error('Réponse invalide du serveur');
  return json?.data ?? json;
}
