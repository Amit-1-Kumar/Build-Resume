export const RESUME_FONT_OPTIONS = [
  {
    id: 'inter',
    label: 'Inter',
    stack: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  {
    id: 'poppins',
    label: 'Poppins',
    stack: "'Poppins', 'Segoe UI', sans-serif",
  },
  {
    id: 'sourceSans',
    label: 'Source Sans 3',
    stack: "'Source Sans 3', 'Segoe UI', sans-serif",
  },
  {
    id: 'robotoSlab',
    label: 'Roboto Slab',
    stack: "'Roboto Slab', Georgia, serif",
  },
  {
    id: 'merriweather',
    label: 'Merriweather',
    stack: "'Merriweather', Georgia, serif",
  },
  {
    id: 'playfair',
    label: 'Playfair Display',
    stack: "'Playfair Display', Georgia, serif",
  },
];

export function getResumeFontStack(fontId) {
  return (
    RESUME_FONT_OPTIONS.find((font) => font.id === fontId)?.stack ||
    RESUME_FONT_OPTIONS[0].stack
  );
}

