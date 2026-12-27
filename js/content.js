/**
 * =========================================================================
 *  PAARO'S NEW YEAR 2027 — EDITABLE CONTENT FILE
 * =========================================================================
 *  Whenever you're ready to add your own letters, trips, games, songs,
 *  movies, or photos, you only need to edit this single file!
 *
 *  For photos: drop images into the `assets/` folder and set `image` to
 *  e.g. "assets/photo1.jpg" (or leave as "" to show the vintage illustrated card).
 */

window.SITE_CONTENT = {
  meta: {
    herName: "Paaro",
    year: "2027",
    countdownTargetISO: "2027-01-01T00:00:00+05:30",
    senderName: "Yours Always",
    heroDateLabel: "01 · 01 · 2027",
    heroHeadline: "Happy New Year, Paaro",
    heroSubline: "A little corner of the internet, sealed with love for our 2027",
    heroNote:
      "Before the clock strikes twelve, I wanted to tuck a few letters, dreams, songs, and plans into an envelope just for you.",
  },

  paaroSection: {
    eyebrow: "my favorite chapter",
    heading: "Happy New Year, Paaro",
    intro:
      "Out of all the days in a year, the quiet ones with you are still my favorite. Here is to another twelve months of soft mornings, chaotic laughs, late-night talks, and choosing each other all over again.",
    polaroids: [
      {
        tag: "my pretty girl",
        caption: "the smile that makes every room warmer",
        date: "always",
        image: "",
        tone: "rose",
      },
      {
        tag: "us, in 2027",
        caption: "more photos, more trips, more us",
        date: "01 · 01",
        image: "",
        tone: "wine",
      },
      {
        tag: "my safe place",
        caption: "if I had to pick anyone, every single time",
        date: "forever",
        image: "",
        tone: "cream",
      },
    ],
    promiseQuote: "You are still the easiest yes of my entire life.",
    tagQuestion: "Would you like to see what I planned for our 2027?",
  },

  /**
   * -----------------------------------------------------------------------
   *  TWO LETTERS SECTION
   *  Replace the paragraphs below with your own heartfelt words anytime.
   * -----------------------------------------------------------------------
   */
  letters: {
    sectionTitle: "Two Letters For You",
    sectionSubtitle: "because I know how much you love keeping words on paper",

    letterOne: {
      badge: "Letter II · Open This Next",
      date: "December 31, 2026",
      salutation: "My Dearest Paaro,",
      title: "Everything You Were To My Year",
      paragraphs: [
        "I hope you read this slowly, somewhere cozy, knowing that every single word was written with you in mind. This past year moved quickly in a hundred loud ways, yet the moments that actually stayed with me were almost all quiet ones with you.",
        "Thank you for your patience, your laugh that instantly fixes bad days, and the gentle way you make ordinary evenings feel like memories worth saving. Being loved by you has made me softer, braver, and far more grateful.",
        "As 2026 turns into 2027, I don't need grand resolutions. I just want to keep showing up for you — listening closely, holding your hand through the hard days, and celebrating every little win like it's the biggest news in the world.",
      ],
      closing: "With all my heart,",
      signature: "Always Yours",
      postscript:
        "P.S. Replace this text whenever you send me your real Letter I — I kept the parchment warm for it.",
    },

    letterTwo: {
      date: "01/01/2027",
      circledDay: 4, // 0=M, 1=T, 2=W, 3=T, 4=F, 5=S, 6=S
      titleTop: "A NOT SO",
      titleMain: "LOVE LETTER",
      stampNumber: "2027",
      polaroidImage: "",
      polaroidCaption: "me + you ♥",
      highlights: [
        "Happy New Year, Paaro! I know I act casual sometimes, so here's my honest little notebook page just for you.",
        "You are genuinely the best part of my days. Whether we're talking about absolutely nothing at 2 AM or planning where to go next, I never get tired of hearing your voice.",
        "In 2027, I promise more surprise dates, more photos together, zero boring weekends, and always being on your team — even when we're playfully arguing over which movie to watch.",
        "If I could rewind time and meet you for the first time all over again, I'd still trip over my words and fall for you just as fast.",
      ],
      footerNote: "— saved in this notebook forever ♥",
    },
  },

  /**
   * -----------------------------------------------------------------------
   *  2027 PLANS — TRIPS, GAMES, MUSIC, MOVIES
   *  Send me your exact list and I'll drop them right in here!
   * -----------------------------------------------------------------------
   */
  trips: [
    {
      id: "trip-1",
      tag: "Trip Slot 01",
      title: "Somewhere by the Hills",
      location: "Destination TBD — send me your pick!",
      season: "Spring 2027",
      stamp: "POST · 2027",
      vibe: "Misty mornings, hot chai, long walks & way too many photos.",
      note: "Placeholder card — tell me the exact trips you want to take with Paaro and I'll personalize every stamp, route, and postcard note.",
      image: "",
    },
    {
      id: "trip-2",
      tag: "Trip Slot 02",
      title: "A Slow Beach Escape",
      location: "Destination TBD — send me your pick!",
      season: "Summer 2027",
      stamp: "SEA · 2027",
      vibe: "Sunsets, salty air, bare feet on the sand & midnight ice cream.",
      note: "Ready to be swapped with your real dream beach getaway together.",
      image: "",
    },
    {
      id: "trip-3",
      tag: "Trip Slot 03",
      title: "Weekend Road Trip",
      location: "Destination TBD — send me your pick!",
      season: "Monsoon / Autumn 2027",
      stamp: "ROAD · 2027",
      vibe: "Our playlist on repeat, snacks in the backseat & random scenic stops.",
      note: "Send me the city or route and I'll turn this into a custom vintage postcard.",
      image: "",
    },
  ],

  games: [
    {
      id: "game-1",
      title: "It Takes Two",
      mode: "Co-op · 2 Players",
      vibe: "Chaotic & Sweet",
      note: "We literally have to work together (and probably laugh our way through half the levels).",
    },
    {
      id: "game-2",
      title: "Stardew Valley",
      mode: "Co-op · Cozy Farm",
      vibe: "Late-Night Comfort",
      note: "A tiny farm, slow music, rainy days, and building our quiet little pixelated life.",
    },
    {
      id: "game-3",
      title: "Overcooked! 2",
      mode: "Co-op · Kitchen Chaos",
      vibe: "Playful Rivalry",
      note: "Testing our relationship strength one burnt virtual pizza at a time.",
    },
    {
      id: "game-4",
      title: "Your Next Pick",
      mode: "Date Night · TBD",
      vibe: "Coming Soon",
      note: "Placeholder slot — send me the games you want to play with Paaro!",
    },
  ],

  music: [
    {
      id: "song-1",
      title: "Song Title One",
      artist: "Artist Name — edit me",
      lyric: "You're the star I look for every night, when it's dark you'll stick right by my side...",
      mood: "2 AM Softness",
      sleeveColor: "#6d121d",
      link: "",
    },
    {
      id: "song-2",
      title: "Song Title Two",
      artist: "Artist Name — edit me",
      lyric: "The sun don't shine when I'm alone, I see your eyes look through my soul...",
      mood: "Golden Hour",
      sleeveColor: "#d9b9b3",
      link: "",
    },
    {
      id: "song-3",
      title: "Song Title Three",
      artist: "Artist Name — edit me",
      lyric: "You know me and you love me, and it's the kind of thing I always hoped I'd find...",
      mood: "Road Trip Loop",
      sleeveColor: "#3d2226",
      link: "",
    },
  ],

  movies: [
    {
      id: "movie-1",
      title: "Before Sunrise",
      meta: "Romance · 1h 41m · Ticket 01",
      note: "Two strangers walking through Vienna until morning — feels like one of our endless conversations.",
      dateTag: "COZY NIGHT",
    },
    {
      id: "movie-2",
      title: "About Time",
      meta: "Warm & Soft · 2h 03m · Ticket 02",
      note: "A quiet reminder to love every ordinary day twice as much, especially with the right person.",
      dateTag: "TISSUE BOX READY",
    },
    {
      id: "movie-3",
      title: "La La Land",
      meta: "Music & Dreams · 2h 08m · Ticket 03",
      note: "For a starry evening with blankets, dim lights, and humming the soundtrack afterwards.",
      dateTag: "BLANKET FORT",
    },
    {
      id: "movie-4",
      title: "Your Next Movie",
      meta: "Genre TBD · Ticket 04",
      note: "Placeholder ticket — send me the movies you want to watch with Paaro and I'll print them right here!",
      dateTag: "RESERVE SEAT",
    },
  ],

  closing: {
    doodleLine1: "IF THE",
    doodleLine2: "WORLD WAS",
    doodleLine3: "ENDING, I'D",
    doodleLine4: "WANNA BE NEXT",
    doodleLine5: "TO YOU.",
    cardTitle: "Thank You, Always",
    cardSubtitle: "Here's to every laugh, letter, song & sunset waiting for us in 2027.",
    cardSign: "Happy New Year, Paaro",
    polaroidCaption: "forever my favorite person",
    polaroidImage: "",
  },
};

