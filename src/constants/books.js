export const STATUS_OPTIONS = ['quero_ler', 'lendo', 'lido'];

export const STATUS_META = {
  quero_ler: {
    label: 'Quero ler',
    shortLabel: 'Quero ler',
    color: '#8A6430',
    background: '#F7EBD5',
  },
  lendo: {
    label: 'Lendo',
    shortLabel: 'Lendo',
    color: '#1F4D3A',
    background: '#DFEDE5',
  },
  lido: {
    label: 'Lido',
    shortLabel: 'Lido',
    color: '#3A4B8A',
    background: '#E4E9F8',
  },
};

export const SORT_OPTIONS = [
  { value: 'recentes', label: 'Recentes' },
  { value: 'titulo', label: 'A-Z' },
  { value: 'avaliacao', label: 'Avaliação' },
];

const COVER_PALETTE = [
  ['#1F4D3A', '#2E6B52'],
  ['#6E3B2C', '#A05A43'],
  ['#2F3E63', '#4B5F8C'],
  ['#55345A', '#7C5480'],
  ['#7A4E22', '#B07A3F'],
  ['#2C565B', '#437E83'],
  ['#4A3B2A', '#7A6247'],
];

/** Gera um degradê estável a partir do título, para a "capa" do livro. */
export function getCoverColors(title = '') {
  const hash = String(title)
    .split('')
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);

  return COVER_PALETTE[hash % COVER_PALETTE.length];
}

export function getInitials(title = '') {
  const words = String(title)
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 2 || /^[A-Z0-9]/.test(word));

  const source = words.length > 0 ? words : String(title).trim().split(/\s+/);
  const first = source[0]?.[0] ?? '?';
  const second = source.length > 1 ? source[1][0] : '';

  return `${first}${second}`.toUpperCase();
}
