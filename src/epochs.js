// De tre epokerna. Slug måste matcha `epoch` i events.json. Ren JavaScript,
// så att både tidslinjen, spelet och `node scripts/test_game.js` kan läsa den.
export const EPOCHS = [
  {
    id: 'informera-och-agitera',
    title: 'Informera och agitera',
    years: '1846–1931',
  },
  {
    id: 'folkhemmet-och-valfardsstaten',
    title: 'Folkhemmet och välfärdsstaten',
    years: '1932–1983',
  },
  {
    id: 'forvaltande',
    title: 'Förvaltande',
    years: '1985–2026',
  },
]
