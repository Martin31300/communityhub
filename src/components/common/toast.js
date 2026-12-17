// Mini système de notifications : toast('texte', 'success' | 'danger')
let items = [];
let nextId = 1;
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());

export const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };
export const getToasts = () => items;

export function toast(text, variant = 'success') {
  const id = nextId++;
  items = [...items, { id, text, variant }];
  emit();
  setTimeout(() => dismiss(id), 4000);
}
export function dismiss(id) {
  items = items.filter((t) => t.id !== id);
  emit();
}
