export interface PlanetData {
  id: string;
  name: string;
  subtitle: string;
  color: string;
  atmosphereColor: string;
  emissiveColor: string;
  size: number;
  orbitRadius: number;
  orbitSpeed: number;
  initialAngle: number;
  hasRing?: boolean;
  ringColor?: string;
  photo: string;
  message: string;
}

export interface TimelineMemory {
  id: string;
  date: string;
  badge: string;
  title: string;
  message: string;
  photo: string;
  caption: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  date?: string;
  isMain?: boolean;
}

export interface WishItem {
  id: string;
  title: string;
  text: string;
  color: 'pink' | 'gold' | 'silver' | 'purple' | 'red' | 'lavender';
  size: 'sm' | 'md' | 'lg';
  isPlaceholder?: boolean;
}

export const LOVE_DATA = {
  websiteName: 'OUR LITTLE UNIVERSE',
  recipientName: 'NISHIKA',
  mainGreeting: 'HAPPY NEW YEAR 2027',
  mainSubGreeting: 'NISHIKA, MY LOVE ❤️',
  mainTagline: 'One more year, one more thousand reasons to love you.',
  emotionalTheme:
    'MY UNIVERSE HAS BILLIONS OF STARS, BUT MY FAVOURITE LIGHT WILL ALWAYS BE YOU, NISHIKA. ❤️',

  intro: {
    promptHint: 'Touch the glowing lantern to awaken the night',
    headlineTop: 'HAPPY NEW YEAR 2027',
    headlineName: 'NISHIKA',
    headlineBottom: 'MY LOVE ❤️',
    typewriterSubtitle: 'Another year begins, but my favourite story is still you.',
    ctaLabel: 'ENTER OUR LITTLE UNIVERSE ✨',
  },

  holdSurprise: {
    heading: 'A little surprise for you, myy love...',
    subtitle: 'Some things are too special to be revealed instantly.',
    instruction: 'TAP AND HOLD ❤️',
    holdingInstruction: 'KEEP HOLDING... FEEL MY HEARTBEAT',
    revealedMessage: 'Every heartbeat has a little place reserved for you.',
    revealedSubtext: 'Something is waiting for you inside...',
    ctaLabel: 'FIND YOUR SURPRISE 🎁',
  },

  giftPuzzle: {
    heading: 'Something is waiting for you...',
    subtitle: 'Move the little distractions aside. A special gift is hidden somewhere here.',
    hintText: 'Swipe or drag the cards away to uncover the glowing gift box underneath ✨',
    discoveredText: 'You found it! Tap the glowing gift box to open it ❤️',
    distractionCards: [
      { id: 'c1', label: 'Midnight Stardust', note: 'Just a little cosmic sparkle...', color: '#3A0F34' },
      { id: 'c2', label: '2026 Echoes', note: 'Sweet moments passing by...', color: '#27103A' },
      { id: 'c3', label: 'Golden Ribbon', note: 'Wrapped with a secret...', color: '#3F1B2C' },
      { id: 'c4', label: 'Silver Wishes', note: 'Almost there, my love...', color: '#1F1638' },
      { id: 'c5', label: 'Moonlight Note', note: 'Move me aside gently...', color: '#331238' },
      { id: 'c6', label: 'Velvet Mystery', note: 'Something warmer is hiding below...', color: '#290E2B' },
    ],
  },

  goldenTicket: {
    title: 'A GOLDEN TICKET FOR MY FOREVER LOVE',
    recipient: 'NISHIKA ❤️',
    paragraphs: [
      'To the most beautiful part of my universe,',
      'This ticket is a promise that has no expiry date.',
      'No matter how many years pass, how many seasons change, or how many stars disappear from the sky, I will always find my way back to you.',
      'You are my favourite notification, my safest place, my happiest thought, and the most beautiful chapter of my life.',
      "I don't need a perfect year. I just need another year with you.",
      'May your smile never fade, may your dreams come true, and may I always be one of the reasons behind your happiness.',
      'Unlimited love. Unlimited hugs. Unlimited smiles.',
    ],
    footerLines: [
      'Issued with infinite love.',
      'For: NISHIKA',
      'Validity: FOREVER',
      'Expiry Date: NO EXPIRY DATE ♾️',
    ],
    ctaLabel: 'CLAIM YOUR FOREVER TICKET ❤️',
  },

  coupleGallery: {
    heading: 'Our Captured Feelings',
    caption: 'Some photographs capture moments. Ours capture feelings.',
    ctaLabel: 'EXPLORE MY UNIVERSE 🌌',
    mainPhoto: {
      id: 'main',
      src: '/assets/photos/couple-main.jpg',
      caption: 'Wrapped in your arms, under warm lights — my favourite place to be.',
      date: '2026',
      isMain: true,
    } as GalleryPhoto,
    polaroids: [
      {
        id: 'p1',
        src: '/assets/photos/memory-03.webp',
        caption: 'Golden hour warmth and your smile — my favourite view.',
        date: '2026',
      },
      {
        id: 'p2',
        src: '/assets/photos/couple-01.webp',
        caption: 'One kiss on the cheek, and the whole world goes quiet.',
        date: '2026',
      },
      {
        id: 'p3',
        src: '/assets/photos/memory-05.jpg',
        caption: 'Holding your hand, carrying a promise that means everything.',
        date: '2026',
      },
      {
        id: 'p4',
        src: '/assets/photos/memory-01.jpg',
        caption: 'Every drive feels like an adventure when you are beside me.',
        date: '2026',
      },
    ] as GalleryPhoto[],
  },

  universe: {
    title: 'NISHIKA ❤️',
    subtitle: "You're my favourite place in the entire universe.",
    secondLine: 'Out of billions of stars, my universe chose you.',
    universalPlanetMessage:
      'Wherever you go, I hope you always remember that you have a permanent place in my universe.',
    planets: [
      {
        id: 'love',
        name: 'Planet of Love ❤️',
        subtitle: 'Where every beat begins',
        color: '#ff6b9d',
        atmosphereColor: '#FFB6D5',
        emissiveColor: '#7a1942',
        size: 1.15,
        orbitRadius: 8.5,
        orbitSpeed: 0.16,
        initialAngle: 0.3,
        hasRing: true,
        ringColor: '#DFAE87',
        photo: '/assets/photos/couple-main.jpg',
        message:
          'You taught my heart how effortless, warm, and magical love can feel. Every hug with you feels like coming home.',
      },
      {
        id: 'smiles',
        name: 'Planet of Smiles 😊',
        subtitle: 'Brighter than a thousand suns',
        color: '#EAAA00',
        atmosphereColor: '#ffd970',
        emissiveColor: '#734d00',
        size: 0.95,
        orbitRadius: 11.5,
        orbitSpeed: 0.13,
        initialAngle: 1.5,
        hasRing: false,
        photo: '/assets/planets/nishika-planet-02.jpg',
        message:
          'Your smile is my favourite sight in any room, on any day, in any year. Nothing else compares to seeing you happy.',
      },
      {
        id: 'memories',
        name: 'Planet of Memories ✨',
        subtitle: 'Treasures from 2026',
        color: '#9b72cf',
        atmosphereColor: '#DDE3E8',
        emissiveColor: '#3A0F34',
        size: 1.05,
        orbitRadius: 14.5,
        orbitSpeed: 0.1,
        initialAngle: 2.8,
        hasRing: true,
        ringColor: '#DDE3E8',
        photo: '/assets/photos/couple-02.webp',
        message:
          'From our first movie meeting to every late-night laugh, every memory with you shines like stardust in my mind.',
      },
      {
        id: 'forever',
        name: 'Planet of Forever ♾️',
        subtitle: 'A promise without an end',
        color: '#DFAE87',
        atmosphereColor: '#FFB6D5',
        emissiveColor: '#5c3322',
        size: 1.25,
        orbitRadius: 17.8,
        orbitSpeed: 0.08,
        initialAngle: 4.1,
        hasRing: true,
        ringColor: '#EAAA00',
        photo: '/assets/planets/nishika-planet-01.webp',
        message:
          'No matter how fast time moves, I want every tomorrow, every New Year, and every lifetime to have you in it.',
      },
      {
        id: 'dreams',
        name: 'Planet of Dreams 🌙',
        subtitle: 'Everything we will build together',
        color: '#6eb5ff',
        atmosphereColor: '#DDE3E8',
        emissiveColor: '#1a3a66',
        size: 0.9,
        orbitRadius: 21.0,
        orbitSpeed: 0.065,
        initialAngle: 5.2,
        hasRing: false,
        photo: '/assets/photos/memory-02.jpg',
        message:
          'I want to watch all your dreams unfold up close, cheering for you louder than anyone else in the universe.',
      },
      {
        id: 'nishika',
        name: 'Planet Nishika 💗',
        subtitle: 'The heart of my cosmos',
        color: '#ff85b3',
        atmosphereColor: '#ffffff',
        emissiveColor: '#8c1d4a',
        size: 1.35,
        orbitRadius: 24.5,
        orbitSpeed: 0.05,
        initialAngle: 0.9,
        hasRing: true,
        ringColor: '#FFB6D5',
        photo: '/assets/photos/couple-01.webp',
        message:
          'An entire world named after the girl who turned my ordinary days into an extraordinary love story.',
      },
    ] as PlanetData[],
  },

  timeline: {
    title: 'OUR MEMORIES ❤️',
    subtitle: 'Every beautiful story has a beginning. Ours became my favourite.',
    milestones: [
      {
        id: 'm1',
        date: '1 AUGUST 2026',
        badge: 'OUR FIRST MOVIE MEETING',
        title: 'The day our story started becoming something special.',
        message:
          "1 August 2026. A simple movie plan, an ordinary day, and a memory that became extraordinary. I didn't know that this day would become such a beautiful part of my life. Sometimes the most beautiful stories begin with the simplest moments. ❤️",
        photo: '/assets/photos/memory-01.jpg',
        caption: 'Where the magic quietly began ✨',
      },
      {
        id: 'm2',
        date: '5 AUGUST 2026',
        badge: 'WE PROPOSED EACH OTHER',
        title: 'The day two hearts chose each other.',
        message:
          "5 August 2026. The day we confessed our feelings and chose to begin our beautiful journey together. From that moment, every little conversation, every smile, every silly moment, and every memory became more precious. I didn't just find someone to love; I found someone with whom I want to create a lifetime of memories. 💗",
        photo: '/assets/photos/couple-01.webp',
        caption: 'Two hearts, one forever choice 💗',
      },
    ] as TimelineMemory[],
    gallery2026Title: '2026 — OUR BEAUTIFUL MEMORIES',
    gallery2026Photos: [
      {
        id: 'g1',
        src: '/assets/photos/couple-main.jpg',
        caption: 'Warmth that feels like home',
        date: '2026',
      },
      {
        id: 'g2',
        src: '/assets/photos/memory-03.webp',
        caption: 'Wrapped in golden hour light with you',
        date: '2026',
      },
      {
        id: 'g3',
        src: '/assets/photos/memory-05.jpg',
        caption: 'A quiet promise held in our hands 💍',
        date: '2026',
      },
      {
        id: 'g4',
        src: '/assets/photos/memory-04.jpg',
        caption: 'Soft kisses & the sweetest closeness',
        date: '2026',
      },
      {
        id: 'g5',
        src: '/assets/photos/memory-06.jpg',
        caption: 'Peaceful afternoons resting together',
        date: '2026',
      },
      {
        id: 'g6',
        src: '/assets/photos/memory-07.jpg',
        caption: 'Your smile makes every frame timeless',
        date: '2026',
      },
      {
        id: 'g7',
        src: '/assets/photos/couple-02.webp',
        caption: 'Golden light, just the two of us',
        date: '2026',
      },
      {
        id: 'g8',
        src: '/assets/photos/memory-02.jpg',
        caption: 'Under crescent moons & endless laughter',
        date: '2026',
      },
      {
        id: 'g9',
        src: '/assets/photos/memory-08.jpg',
        caption: 'Sweetest cheek kiss in matching white',
        date: '2026',
      },
      {
        id: 'g10',
        src: '/assets/photos/memory-09.jpg',
        caption: 'Cozy moments together on our favourite couch',
        date: '2026',
      },
      {
        id: 'g11',
        src: '/assets/photos/memory-10.jpg',
        caption: 'A gentle kiss & endless peace',
        date: '2026',
      },
      {
        id: 'g12',
        src: '/assets/photos/memory-11.jpg',
        caption: 'Eyes that hold an entire universe ❤️',
        date: '2026',
      },
      {
        id: 'g13',
        src: '/assets/photos/memory-12.jpg',
        caption: 'Resting beside you feels like magic',
        date: '2026',
      },
      {
        id: 'g14',
        src: '/assets/photos/memory-13.jpg',
        caption: 'Looking at you the way I always will',
        date: '2026',
      },
      {
        id: 'g15',
        src: '/assets/photos/memory-14.jpg',
        caption: 'Hand in hand, jasmine blooms & forever promises 🤍',
        date: '2026',
      },
      {
        id: 'g16',
        src: '/assets/photos/memory-15.jpg',
        caption: 'Lost in your warm embrace',
        date: '2026',
      },
    ] as GalleryPhoto[],
    endingLine1: 'And this is only the beginning...',
    endingLine2: "2027, let's create another thousand beautiful memories together. ❤️",
  },

  wishes: {
    heading: 'OPEN A WISH FROM MY HEART',
    subtitle: 'Every balloon holds something I want you to know.',
    items: [
      {
        id: 'w1',
        title: 'Wish I — Sunsets & Hugs',
        text: "Every year gets better with you beside me—here's to more sunsets, hugs, and reasons to fall in love all over again.",
        color: 'pink',
        size: 'lg',
      },
      {
        id: 'w2',
        title: 'Wish II — My One and Only',
        text: 'Happy New Year 2027 to my one and only; thank you for always showing up for me.',
        color: 'gold',
        size: 'md',
      },
      {
        id: 'w3',
        title: 'Wish III — Choosing You',
        text: "Another year of choosing you, and I wouldn't have it any other way.",
        color: 'silver',
        size: 'lg',
      },
      {
        id: 'w4',
        title: 'Wish IV — At Midnight',
        text: 'At midnight, I only want to hold your hand and walk into whatever comes next.',
        color: 'purple',
        size: 'md',
      },
      {
        id: 'w5',
        title: 'Wish V — Your Happiness',
        text: 'May every morning of 2027 greet you with peace, laughter, and the certainty that you are deeply adored.',
        color: 'red',
        size: 'sm',
        isPlaceholder: true,
      },
      {
        id: 'w6',
        title: 'Wish VI — Always Yours',
        text: 'No matter how busy life gets, you will always have my hand, my time, and my whole heart, Nishika.',
        color: 'lavender',
        size: 'md',
        isPlaceholder: true,
      },
    ] as WishItem[],
  },

  finalPromise: {
    salutation: 'DEAR NISHIKA ❤️',
    lines: [
      '2026 gave me beautiful memories.\n2027 gives me another chance to love you even more.',
      'May your eyes always shine, your smile never disappear, and your heart always feel loved.',
      'Whatever this new year brings, I want to experience it with you.',
    ],
    finalHeadline: 'HAPPY NEW YEAR 2027',
    finalName: 'MY NISHIKA ❤️',
    finalQuote: 'IN EVERY UNIVERSE, IN EVERY LIFETIME, I WOULD STILL CHOOSE YOU.',
    replayLabel: 'REPLAY OUR MAGIC ✨',
  },

  audio: {
    // Drop your own MP3s in public/assets/music/ or public/assets/sounds/ to override the built-in Web Audio synthesizer.
    ambientMusic: '/assets/music/ambient.mp3',
    sounds: {
      firework: '/assets/sounds/firework.mp3',
      heartbeat: '/assets/sounds/heartbeat.mp3',
      giftOpen: '/assets/sounds/gift-open.mp3',
      ticketReveal: '/assets/sounds/ticket-reveal.mp3',
      balloonPop: '/assets/sounds/balloon-pop.mp3',
      transition: '/assets/sounds/transition.mp3',
    },
  },
};
