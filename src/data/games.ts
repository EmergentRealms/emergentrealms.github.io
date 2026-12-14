// One entry per game. The home page, /games and each game page read from here.
// Art: each game has one hero image at static/img/games/<id>/hero.jpg (see ART.md).

export type GameLink = {label: string; href: string};

export type Game = {
  id: string;
  title: string;
  /** What kind of game it is, in a few words. */
  kind: string;
  /** Current state of the game. */
  status: string;
  /** Two or three sentences for cards. */
  summary: string;
  /** Accent colour used on this game's card and page hero only. */
  accent: string;
  /** Dark surface colour behind this game's card and page hero. */
  surface: string;
  /** Typeface for the game's title: the studio display face or the body face. */
  titleFace: 'display' | 'body';
  /** Site path of the game's page. */
  to: string;
  /** Site path of the hero image, 1920x1080. */
  hero: string;
  heroAlt: string;
  /** Main outbound or docs links, most important first. */
  links: GameLink[];
};

export const games: Game[] = [
  {
    id: 'emcon-alpha',
    title: 'EMCON Alpha',
    kind: 'Stealth survival crafting roguelite in space',
    status: 'Early Access 0.6.0. Plays in the browser.',
    summary:
      'You are the ship. Eight passengers are asleep in their pods and the computer core is the only thing left awake. ' +
      'Break back into your own modules, get the power on, and repair the jump drive. ' +
      'Everything you switch on gives off signal, light and heat.',
    accent: '#59FFDB',
    surface: '#030506',
    titleFace: 'body',
    to: '/games/emcon-alpha',
    hero: '/img/games/emcon-alpha/hero.jpg',
    heroAlt: 'EMCON Alpha key art: a cargo vessel inside a detection ring',
    links: [
      {label: 'Play on itch.io', href: 'https://emergent-realms.itch.io/emcon-alpha'},
      {label: 'Official site', href: 'https://emcon-alpha.com'},
    ],
  },
  {
    id: 'cobblestone-legacy',
    title: 'Cobblestone Legacy',
    kind: 'Rogue-lite sandbox RPG',
    status: 'In development.',
    summary:
      'A sandbox RPG with rogue-lite structure, set in a procedurally generated Victorian city. ' +
      'You begin as a young orphan. Every NPC, faction and business follows its own logic and history, ' +
      'and the city remembers what you do.',
    accent: '#C9A46B',
    surface: '#17140f',
    titleFace: 'display',
    to: '/games/cobblestone-legacy',
    hero: '/img/games/cobblestone-legacy/hero.jpg',
    heroAlt: 'Cobblestone Legacy key art: a city carved in stone relief',
    links: [
      {label: 'Design docs', href: '/docs/cobblestone/overview'},
      {label: 'Status board', href: '/status'},
    ],
  },
];

export function getGame(id: string): Game {
  const game = games.find((g) => g.id === id);
  if (!game) {
    throw new Error(`Unknown game: ${id}`);
  }
  return game;
}
