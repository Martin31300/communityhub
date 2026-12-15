// Normalise un événement venant de l'API (les noms de champs peuvent varier)
export function eventInfo(ev) {
  const mode = String(ev.event_type ?? ev.mode ?? '').toLowerCase();
  const online = ev.is_online !== undefined ? !!Number(ev.is_online) : ['online', 'distanciel', 'remote'].includes(mode);
  const price = Number(ev.price ?? 0);
  const paid = ev.price_type ? ev.price_type === 'payant' : price > 0;
  const max = Number(ev.max_participants ?? ev.max ?? 0);
  const count = Number(ev.participants_count ?? ev.registrations_count ?? ev.registered_count ?? ev.registrations?.length ?? 0);
  return {
    name: ev.name ?? ev.title ?? 'Sans nom',
    intro: ev.introduction ?? ev.description ?? '',
    image: ev.image ?? ev.image_url ?? null,
    online, paid, price, max, count,
    full: max > 0 && count >= max,
    start: ev.start_date ? new Date(ev.start_date) : null,
    end: ev.end_date ? new Date(ev.end_date) : null,
    organizerId: ev.organizer_id ?? ev.user_id ?? ev.created_by,
    organizer: ev.organizer_pseudo ?? ev.pseudo ?? ev.organizer?.pseudo ?? '',
  };
}
