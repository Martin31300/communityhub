// Le serveur ne donne pas la liste des inscriptions d'un utilisateur :
// on mémorise dans le navigateur les événements où il est inscrit (une liste par utilisateur).
const key = (userId) => `registrations_${userId}`;

export const getRegisteredIds = (userId) => {
  try {
    return JSON.parse(localStorage.getItem(key(userId))) ?? [];
  } catch {
    return [];
  }
};

export const markRegistered = (userId, eventId) => {
  const ids = getRegisteredIds(userId);
  if (!ids.includes(Number(eventId))) {
    localStorage.setItem(key(userId), JSON.stringify([...ids, Number(eventId)]));
  }
};
