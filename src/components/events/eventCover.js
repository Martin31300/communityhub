// Dégradé + emoji pour illustrer un événement sans image (stable : dépend de l'id)
const GRADIENTS = [
  'linear-gradient(135deg,#5b4bff,#9b5cff)',
  'linear-gradient(135deg,#ff6b57,#ff9a6b)',
  'linear-gradient(135deg,#00b8a9,#5be0b0)',
  'linear-gradient(135deg,#2d6bff,#5bc8ff)',
  'linear-gradient(135deg,#d946ef,#ff6bb3)',
  'linear-gradient(135deg,#f59e0b,#ffd166)',
];
const EMOJIS = ['🎉', '🎤', '🏆', '🎨', '🚀', '🎵', '🌍', '💡'];

export function coverStyle(event, image) {
  const i = Number(event.id) || 0;
  return image
    ? { backgroundImage: `url(${image})` }
    : { backgroundImage: GRADIENTS[i % GRADIENTS.length] };
}
export const coverEmoji = (event, image) => (image ? '' : EMOJIS[(Number(event.id) || 0) % EMOJIS.length]);
