export const products = [
  {
    slug: 'adventist-hymnal',
    key: 'hymnal',
    name: 'Adventist Hymnal',
    platform: 'iOS & Android',
    icon: 'icon.jpg',
    summary: 'Sing Adventist hymns with lyrics, sheet music, and audio.',
    headline: 'Your hymnal, wherever you go.',
    intro: 'Find a hymn by number or a few words you remember. Follow the melody on the page or play the accompaniment as your congregation sings.',
    features: [
      'Build a playlist for your next service.',
      'Read the sheet music or adjust the size of the lyrics.',
      'Download audio to practice without an internet connection.',
    ],
    actions: [
      { label: 'App Store', href: 'https://apps.apple.com/us/app/seven-day-adventist-hymnal/id524120252' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.bleext.hymnal' },
    ],
    website: 'https://himnarioadventista.io/',
    screens: [
      { file: 'library.jpg', label: 'Library', alt: 'Hymnal library with favorites, playlists, and downloaded music' },
      { file: 'sheet-music.jpg', label: 'Sheet music', alt: 'Musical score for a hymn on a phone' },
      { file: 'player.jpg', label: 'Audio player', alt: 'Music player with hymn playback controls' },
    ],
  },
  {
    slug: 'adventclubs',
    key: 'adventclubs',
    name: 'AdventClubs',
    platform: 'Web app',
    icon: 'icon.png',
    summary: 'Plan events and track attendance for your Adventurer or Pathfinder club.',
    headline: 'Spend more time with your club.',
    intro: 'From registration day to the last award ceremony, AdventClubs keeps your Adventurer or Pathfinder club organized in one place.',
    features: [
      'Let families register with a link or QR code.',
      'Plan meetings, campouts, and service projects on a shared calendar.',
      'Track attendance, curriculum progress, and awards for each member.',
    ],
    actions: [
      { label: 'Start for free', href: 'https://app.adventclubs.com/auth/signup' },
    ],
    website: 'https://adventclubs.com/',
    screens: [
      { file: 'calendar.png', label: 'Calendar', alt: 'Club calendar showing meetings, a field trip, and a family camp' },
      { file: 'adventurers.png', label: 'Classes', alt: 'AdventClubs dashboard showing the six Adventurer classes' },
    ],
  },
  {
    slug: 'solfege',
    key: 'solfege',
    name: 'Solfege',
    platform: 'iOS',
    icon: 'icon.jpg',
    summary: 'Learn to read music by playing quick games with notes and chords.',
    headline: 'Make music practice a game.',
    intro: 'Recognize the notes on the staff and tap the matching keys. Short games help beginning musicians learn to read music on iPhone and iPad.',
    features: [
      'Practice one note at a time or try a whole chord.',
      'Choose the clef and key to match your instrument.',
      'Keep track of progress between lessons.',
    ],
    actions: [
      { label: 'App Store', href: 'https://apps.apple.com/us/app/solfege-game/id6819762704' },
    ],
    website: '/sites/solfege/',
    screens: [
      { file: 'notegame.jpg', label: 'Notes', alt: 'A highlighted note on the staff and colored keys for choosing an answer' },
      { file: 'chordgame.jpg', label: 'Chords', alt: 'A chord recognition game in Solfege' },
      { file: 'home.jpg', label: 'Practice settings', alt: 'Solfege game settings for clef, key, range and time per note' },
    ],
  },
];

export type Product = typeof products[number];
export const email = 'contact@bleext.com';
