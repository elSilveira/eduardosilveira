export interface Game {
  slug: string;
  name: string;
  genre: string;
  summary: string;
  /** Absolute URL, or a path inside `public/` relative to the site base. */
  playUrl: string;
  /** Path inside `public/`, 1200x630. */
  image: string;
  imageAlt: string;
  language: string;
  tags: string[];
}

export const games: Game[] = [
  {
    slug: 'vida-de-passaro',
    name: 'Vida de Pássaro',
    genre: '3D flight adventure',
    summary:
      'Live the life of 23 birds, from city pigeon to eagle, each with its own missions and way of flying. The whole game ships as a single HTML file under 10 MB.',
    playUrl: 'flybird/',
    image: 'games/vida-de-passaro.jpg',
    imageAlt: 'Title screen of Vida de Pássaro',
    language: 'In Portuguese',
    tags: ['WebGL2', 'JavaScript', 'Single HTML file', 'No engine'],
  },
  {
    slug: 'legends-of-eldruva',
    name: 'Legends of Eldruva',
    genre: '3D digging & fossil hunting',
    summary:
      'Dig up dinosaur fossils, sail boats, dive in lakes and explore ruins by day and night, alone or with friends. Free, no sign-up, under 1 MB.',
    playUrl: 'https://www.legendsofeldruva.com/',
    image: 'games/legends-of-eldruva.jpg',
    imageAlt: 'Legends of Eldruva, a 3D digging and fossil-hunting game',
    language: 'In 5 languages',
    tags: ['Browser 3D', 'Multiplayer', 'Procedural assets'],
  },
];

export const resolveGameUrl = (path: string, base = import.meta.env.BASE_URL) =>
  /^https?:\/\//.test(path) ? path : `${base}${path}`;
