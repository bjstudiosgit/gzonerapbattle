export interface Battle {
  id: string;
  slug: string;
  mc1: string;
  mc2: string;
  title: string;
  date?: string;
  releaseDate?: string;
  videoUrl?: string;
  views?: string;
  winner?: string;
  resultLabel?: string;
  isUnreleased?: boolean;
  isInProduction?: boolean;
  isPlaceholder?: boolean;
  isMainEvent?: boolean;
  isWanted?: boolean;
  episode?: string;
  league?: "season1" | "freestyle" | "royal-rumble";
  summary?: string;
  ticketUrl?: string;
  ticketsOnSaleSoon?: boolean;
  flyer?: string;
  props?: { name: string, user: string, icon: string }[];
  lineup?: string[];
}

export interface NotableBar {
  quote: string;
  explanation: string;
}

export const novemberTicketUrl = "https://www.eventbrite.co.uk/e/the-gzone-rap-battle-league-tickets-2003436461387";

export const decemberBattleDate = "18 Dec 2026";
export const decemberTicketUrl = "https://www.eventbrite.co.uk/e/the-gzone-rap-battle-tickets-2005221442313";

export const decemberBattles: Battle[] = [
  { id: "39", slug: "roman-vs-1flaymah", mc1: "roman", mc2: "1flaymr", title: "Roman vs 1FLAYMAH", episode: "1x36", flyer: "/flyers/romanvs1flaymah.png", winner: "roman", resultLabel: "Official Result" },
  { id: "40", slug: "cj-zino-vs-deluxx", mc1: "cj-zino", mc2: "deluxx", title: "CJ-Zino vs Deluxx", episode: "1x37", flyer: "/flyers/dec-cjzinovsdeluxx.webp", winner: "cj-zino", resultLabel: "Official Result" },
  { id: "41", slug: "mj-vs-btizz", mc1: "mj", mc2: "btizz", title: "M.J vs Btizz", episode: "1x38", flyer: "/flyers/dec-btizzvsmj.webp", winner: "btizz", resultLabel: "Official Result" },
  { id: "44", slug: "afrodon-vs-zk", mc1: "afrodon", mc2: "zk", title: "Afrodon vs Z.K", episode: "1x39", flyer: "/flyers/dec-afrodonvszk.webp", winner: "zk", resultLabel: "Official Result" },
  {
    "id": "december-fx2",
    "slug": "deeno-vs-trickyy",
    "mc1": "deeno",
    "mc2": "tricky",
    "title": "Deeno vs Trickyy",
    "date": "25 Dec 2026",
    "releaseDate": "2026-12-25",
    "videoUrl": "https://www.youtube-nocookie.com/embed/ykHdp5QofV4",
    "views": "1.6K",
    "winner": "deeno",
    "resultLabel": "Official Result",
    "isUnreleased": false,
    "isInProduction": false,
    "isPlaceholder": false,
    "episode": "Fx2",
    "league": "freestyle" as const,
    "flyer": "/flyers/dec-deenovstrickyyy.webp",
    "summary": "Deeno vs Trickyy (Fx2) unveiled GZone's tag-team format at Peacocks Boxing, turning into a 3v2 clash when Afrodon and M.J jumped in for Trickyy and Roman tagged in alongside Deeno. Deeno carried round two solo against Trickyy and Afrodon before going back-to-back with Roman in round three to win the crowd vote."
  },
].map((battle) => ({
  date: decemberBattleDate,
  league: battle.episode === "Fx2" ? "freestyle" : "season1",
  isUnreleased: true,
  isInProduction: true,
  ...battle,
}));

export const novemberBattles: Battle[] = [
  {
    "id": "35",
    "slug": "mello-vs-ryno",
    "mc1": "mello",
    "mc2": "ryno",
    "title": "Mello vs Ryno",
    "props": [{ "name": "Mello word card", "user": "Ryno", "icon": "📝" }],
    "videoUrl": "https://www.youtube-nocookie.com/embed/fDJw2IaMSzo",
    "views": "13.2K",
    "date": "14 Nov 2026",
    "winner": "ryno",
    "resultLabel": "Official Result",
    "isUnreleased": false,
    "isInProduction": false,
    "isPlaceholder": false,
    "episode": "1x31",
    "league": "season1",
    "flyer": "/flyers/mellovsryno.png",
    "summary": "Mello and Ryno clash across three rounds in Season 1, episode 1x31. Ryno builds extended spelling schemes and visual comedy, while Mello answers with direct character attacks, repeated hooks and a confrontational final round. Ryno takes the recorded GZone result."
  },
  {
    "id": "36",
    "slug": "prince-vs-deluxx",
    "mc1": "pr1nc3",
    "mc2": "deluxx",
    "title": "Prince vs Deluxx",
    "date": "14 Nov 2026",
    "winner": "pr1nc3",
    "resultLabel": "Official Result",
    "isUnreleased": false,
    "isInProduction": false,
    "isPlaceholder": false,
    "videoUrl": "https://www.youtube-nocookie.com/embed/mEQhR5rYnbA",
    "views": "5.5K",
    "episode": "1x32",
    "league": "season1",
    "flyer": "/flyers/princvsdeluxx.png",
    "summary": "Prince and Deluxx return to GZone for three rounds at Peacocks Boxing. Name flips, crowd reloads and a pair of prop gags set the pace before Prince takes the official win in episode 1x32."
  },
  {
    "id": "34",
    "slug": "deeno-vs-kime",
    "mc1": "deeno",
    "mc2": "kime",
    "title": "Deeno vs K.I.M.E",
    "date": "14 Nov 2026",
    "winner": "deeno",
    "resultLabel": "Official Result",
    "isUnreleased": false,
    "isInProduction": false,
    "isPlaceholder": false,
    "videoUrl": "https://www.youtube-nocookie.com/embed/cYzYYFZRzcU",
    "views": "10.4K",
    "episode": "1x33",
    "league": "season1",
    "flyer": "/flyers/deenovskime.png",
    "summary": "The 14 November 2026 main event at Peacocks Boxing went three rounds. K.I.M.E. flipped Deeno's Viking image into a Shrek punch, while Deeno answered with a basketball name scheme and tore through a copy of the event flyer for his final-round payoff. Deeno took the official win after a crowd vote."
  },
  {
    "id": "37",
    "slug": "tricky-vs-7wxve",
    "mc1": "tricky",
    "mc2": "7wxve",
    "title": "Trickyy vs 7WXVE",
    "videoUrl": "https://www.youtube-nocookie.com/embed/UpZAKiPQhMw",
    "views": "3.7K",
    "date": "14 Nov 2026",
    "winner": "tricky",
    "resultLabel": "Official Result",
    "isUnreleased": false,
    "isInProduction": false,
    "isPlaceholder": false,
    "episode": "1x34",
    "league": "season1",
    "flyer": "/flyers/trickyvs7wxve.png",
    "props": [
      { "name": "GZone £10 Prop Money", "user": "Trickyy", "icon": "💷" },
      { "name": "Nitboy 3.0 photo", "user": "Trickyy", "icon": "🖼️" },
      { "name": "Microphone", "user": "Trickyy", "icon": "🎤" }
    ],
    "summary": "Trickyy and 7WXVE opened the 14 November card with three rounds at Peacocks Boxing in Canning Town. Both had to reset in the opener as the sound levels were adjusted. Trickyy's second-round alphabet scheme built to W for the win and three Zs for the sleep punch, and he brought back his Drop Mic angle in the third. 7WXVE found his cleanest rhythm on bassline in round two before switching to grime and turning the 246-mile journey into a send-home punch. Trickyy took the official win after a crowd vote."
  },
  {
    "id": "38",
    "slug": "btizz-vs-yekim",
    "mc1": "btizz",
    "mc2": "yekim",
    "title": "Btizz vs Yekim",
    "videoUrl": "https://www.youtube-nocookie.com/embed/QxusnKzLcJs",
    "views": "2.9K",
    "date": "14 Nov 2026",
    "releaseDate": "2026-12-21",
    "winner": "yekim",
    "resultLabel": "Official Result",
    "isUnreleased": false,
    "isInProduction": false,
    "isPlaceholder": false,
    "episode": "1x35",
    "league": "season1",
    "flyer": "/flyers/btizzvsyekim.png",
    "summary": "Eighteen-year-old debutant Yekim upset Season 1 contender Btizz across three rounds on the 14 November card at Peacocks Boxing, Canning Town. Btizz landed a backwards 'Mikey' name flip, a Y-E-K-I-M spelling scheme and a Michael Jackson closer, but sound frustrations broke his momentum while Yekim's 'back off / back on' pocket and reloaded third-round hook won the room for the official victory."
  },
];

export const battles: Battle[] = [
  {
    "id": "1",
    "slug": "deeno-vs-tapped24",
    "mc1": "deeno",
    "mc2": "tapped24",
    "title": "Deeno vs Tapped24",
    "date": "25 Dec 2025",
    "videoUrl": "https://www.youtube-nocookie.com/embed/09ZD_UjdoVw",
    "views": "57.1K",
    "winner": "deeno",
    "isMainEvent": true,
    "props": [
      { name: "Screenshots of text messages", user: "Deeno", icon: "📱" },
      { name: "Document from Police", user: "Deeno", icon: "📄" }
    ]
  },
  {
    "id": "2",
    "slug": "pr1nc3-vs-roman",
    "mc1": "pr1nc3",
    "mc2": "roman",
    "title": "PR1NC3 vs Roman",
    "date": "1 Jan 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/QByqdZAF3L0",
    "views": "30.0K",
    "winner": "roman"
  },
  {
    "id": "3",
    "slug": "ldn-mikez-vs-deluxx",
    "mc1": "ldn-mikez",
    "mc2": "deluxx",
    "title": "LDN Mikez vs Deluxx",
    "date": "8 Jan 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/RhC2D3ftzZo",
    "views": "16.9K",
    "winner": "ldn-mikez"
  },
  {
    "id": "4",
    "slug": "ldn-mikez-vs-2mwad",
    "mc1": "ldn-mikez",
    "mc2": "2mwad",
    "title": "LDN Mikez vs 2MWAD",
    "date": "15 Jan 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/NEiGspeXLYM",
    "views": "25.3K",
    "winner": "ldn-mikez"
  },
  {
    "id": "5",
    "slug": "cj-zino-vs-proty",
    "mc1": "cj-zino",
    "mc2": "proty",
    "title": "CJ Zino vs Proty",
    "date": "15 Feb 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/T0zo6YgfxB4",
    "views": "12.2K",
    "winner": "proty",
    "episode": "1x5"
  },
  {
    "id": "6",
    "slug": "renzo-vs-proty",
    "mc1": "renzo",
    "mc2": "proty",
    "title": "Renzo vs Proty",
    "date": "19 Feb 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/bZRy8jgPvwk",
    "views": "10.8K",
    "winner": "renzo",
    "episode": "1x6"
  },
  {
    "id": "7",
    "slug": "deluxx-vs-btizz",
    "mc1": "deluxx",
    "mc2": "btizz",
    "title": "Deluxx vs Btizz",
    "date": "25 Feb 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/Asvv9rzqXDI",
    "views": "6.0K",
    "winner": "btizz",
    "episode": "1x7"
  },
  {
    "id": "8",
    "slug": "2mwad-vs-ryno",
    "mc1": "2mwad",
    "mc2": "ryno",
    "title": "2MWAD vs Ryno",
    "date": "19 Feb 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/HfO3UR_Zeyk",
    "views": "29.5K",
    "winner": "ryno",
    "episode": "1x8",
    "props": [
      { name: "NFA Document from Police", user: "Ryno", icon: "📄" }
    ]
  },
  {
    "id": "9",
    "slug": "tapped24-vs-roman",
    "mc1": "tapped24",
    "mc2": "roman",
    "title": "Tapped24 vs Roman",
    "date": "4 Mar 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/OGagI2K6StY",
    "views": "26.3K",
    "winner": "roman",
    "episode": "1x9",
    "props": [
      { name: "Screenshots of text messages", user: "Roman", icon: "📱" },
      { name: "Screenshots of text messages", user: "Tapped24", icon: "📱" }
    ]
  },
  {
    "id": "10",
    "slug": "tapped24-vs-ajna",
    "mc1": "tapped24",
    "mc2": "ajna",
    "title": "Tapped24 vs AJNA",
    "date": "19 Mar 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/oUDDrQtoTHM",
    "views": "15.7K",
    "winner": "ajna",
    "props": [
      { "name": "Pack of baby wipes", "user": "Tapped24", "icon": "🧼" }
    ]
  },
  {
    "id": "11",
    "slug": "ryno-vs-tymeless",
    "mc1": "ryno",
    "mc2": "tymeless",
    "title": "Ryno vs Tymeless",
    "date": "26 Mar 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/Omge-TNTrhQ",
    "views": "19.5K",
    "winner": "tymeless",
    "props": [
      { "name": "Alleged photo of Ryno kissing a man", "user": "Tymeless", "icon": "📸" },
      { "name": "A bag of ashes", "user": "Tymeless", "icon": "⚱️" },
      { "name": "A pair of socks", "user": "Tymeless", "icon": "🧦" },
      { "name": "A toothbrush", "user": "Tymeless", "icon": "🪥" },
      { "name": "Chicken & Mushroom Pot Noodle", "user": "Tymeless", "icon": "🍜" },
      { "name": "A bar of soap", "user": "Tymeless", "icon": "🧼" },
      { "name": "A roll of packing tape", "user": "Tymeless", "icon": "🩹" },
      { "name": "Keys to a property", "user": "Ryno", "icon": "🔑" }
    ]
  },
  {
    "id": "12",
    "slug": "pr1nc3-vs-nattyebk",
    "mc1": "pr1nc3",
    "mc2": "nattyebk",
    "title": "PR1NC3 vs NattyEBK",
    "date": "2 Apr 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/Rs3kTPbnUm4",
    "views": "9.5K",
    "winner": "nattyebk",
    "episode": "1x12",
    "props": [
      { "name": "Listerine", "user": "PR1NC3", "icon": "💧" },
      { "name": "Luxury Brand Bar of Soap", "user": "PR1NC3", "icon": "🧼" },
      { "name": "Salt", "user": "PR1NC3", "icon": "🧂" }
    ]
  },
  {
    "id": "13",
    "slug": "btizz-vs-cj-zino",
    "mc1": "btizz",
    "mc2": "cj-zino",
    "title": "Btizz vs CJ Zino",
    "date": "9 Apr 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/-bKXRy3RxoY",
    "views": "7.4K",
    "winner": "cj-zino",
    "isPlaceholder": false,
    "episode": "1x13"
  },
  {
    "id": "14",
    "slug": "deeno-vs-grams",
    "mc1": "deeno",
    "mc2": "grams",
    "title": "Deeno vs Marni Gramz",
    "date": "16 Apr 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/OuVeBAU1OQQ",
    "views": "22.8K",
    "winner": "deeno",
    "isUnreleased": false,
    "isPlaceholder": false,
    "episode": "1x14"
  },
  {
    "id": "15",
    "slug": "tapped24-vs-grams",
    "mc1": "tapped24",
    "mc2": "grams",
    "title": "Tapped24 vs Marni Gramz",
    "date": "1 May 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/9gkXN1ZJeP8",
    "views": "13.5K",
    "winner": "tapped24",
    "isUnreleased": false,
    "isPlaceholder": false,
    "isMainEvent": true,
    "episode": "1x15",
    "props": [
      { "name": "Screenshot of photo Grams liked on Instagram", "user": "Tapped24", "icon": "📸" },
      { "name": "Badees pink panties", "user": "Badee Harz", "icon": "👙" }
    ]
  },
  {
    "id": "16",
    "slug": "btizz-vs-1flaymr",
    "mc1": "btizz",
    "mc2": "1flaymr",
    "title": "Btizz vs 1FLAYMAH",
    "date": "26 Apr 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/2lFLlylG5NQ",
    "views": "9.2K",
    "winner": "btizz",
    "isUnreleased": false,
    "isPlaceholder": false,
    "episode": "1x16"
  },
  {
    "id": "18",
    "slug": "ryno-vs-roman",
    "mc1": "ryno",
    "mc2": "roman",
    "title": "Ryno vs Roman",
    "date": "7 May 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/eNusiS3fDhw",
    "views": "15.3K",
    "winner": "roman",
    "isUnreleased": false,
    "isPlaceholder": false,
    "episode": "1x18"
  },
  {
    "id": "17",
    "slug": "deeno-vs-badee-harz",
    "mc1": "deeno",
    "mc2": "badee-harz",
    "title": "Deeno vs Badee Harz",
    "date": "23 May 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/yCkMZvg-cUg",
    "views": "43.9K",
    "winner": "deeno",
    "props": [
      { "name": "A bag with 0.1 gram of crack", "user": "Deeno", "icon": "💎" },
      { "name": "A bag of ashes", "user": "Badee Harz", "icon": "⚱️" }
    ],
    "isUnreleased": false,
    "isPlaceholder": false,
    "episode": "1x17"
  },
  {
    "id": "21",
    "slug": "deeno-vs-tymeless",
    "mc1": "deeno",
    "mc2": "tymeless",
    "title": "Deeno vs Tymeless",
    "date": "19 Jun 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/JoW3ZGND5YM",
    "views": "52.9K",
    "winner": "tymeless",
    "props": [
      { "name": "Toilet plunger", "user": "TymeLess", "icon": "🪠" },
      { "name": "Childhood photo of Deeno", "user": "TymeLess", "icon": "📷" },
      { "name": "Lemon 1", "user": "TymeLess", "icon": "🍋" },
      { "name": "Lemon 2", "user": "TymeLess", "icon": "🍋" },
      { "name": "Lemon 3", "user": "TymeLess", "icon": "🍋" }
    ],
    "isUnreleased": false,
    "isPlaceholder": false,
    "episode": "1x21"
  },
  {
    "id": "19",
    "slug": "cj-zino-vs-1flaymr",
    "mc1": "1flaymr",
    "mc2": "cj-zino",
    "title": "1FLAYMAH vs CJ Zino",
    "date": "7 Jun 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/BKAVkMglg3Q",
    "views": "6.1K",
    "winner": "1flaymr",
    "isUnreleased": false,
    "isPlaceholder": false,
    "episode": "1x19"
  },
  {
    "id": "20",
    "slug": "nattyebk-vs-zk",
    "mc1": "nattyebk",
    "mc2": "zk",
    "title": "NattyEBK vs Z.K",
    "date": "13 Jun 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/ayTTSuKB168",
    "views": "5.4K",
    "winner": "nattyebk",
    "isUnreleased": false,
    "isPlaceholder": false,
    "episode": "1x20",
    "props": [
      { name: "Screenshot presented during the clash", user: "NattyEBK", icon: "\u{1F4F1}" },
      { name: "Photograph of nude male", user: "NattyEBK", icon: "\u{1F5BC}\u{FE0F}" }
    ]
  },
  {
    "id": "22",
    "slug": "deeno-vs-btizz",
    "mc1": "deeno",
    "mc2": "btizz",
    "title": "Deeno vs Btizz",
    "date": "1 Aug 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/SOt1dtGOdoA",
    "views": "9.9K",
    "winner": "deeno",
    "isPlaceholder": false,
    "episode": "1x22",
    "props": [
      { "name": "Google Maps screenshot of Btizz's modest family home", "user": "Deeno", "icon": "🗺️" },
      { "name": "Mock headstone photograph bearing Btizz’s name", "user": "Deeno", "icon": "📸" },
      { "name": "Adoption papers presented to prove Deeno was going to “father” Btizz", "user": "Deeno", "icon": "📄" }
    ],
    "flyer": "/flyers/august-2026-deeno-vs-btizz.jpeg"
  },
  {
    "id": "23",
    "slug": "zk-vs-cj-zino",
    "mc1": "zk",
    "mc2": "cj-zino",
    "title": "Z.K vs CJ Zino",
    "date": "1 Aug 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/x11pj0si6lA",
    "views": "5.0K",
    "winner": "zk",
    "isPlaceholder": false,
    "episode": "1x23",
    "props": [
      { "name": "Mini football used to demonstrate volleying CJ-Zino", "user": "Z.K", "icon": "\u26BD" }
    ],
    "flyer": "/flyers/august-2026-zk-vs-cj-zino.jpeg"
  },
  {
    "id": "24",
    "slug": "deeno-vs-afrodon",
    "mc1": "deeno",
    "mc2": "afrodon",
    "title": "Deeno vs Afrodon",
    "date": "1 Aug 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/_lObp_xBr20",
    "views": "8.3K",
    "winner": "deeno",
    "isPlaceholder": false,
    "episode": "Fx1",
    "league": "freestyle"
  },
  {
    "id": "25",
    "slug": "badee-harz-vs-1-flaymah",
    "mc1": "badee-harz",
    "mc2": "1flaymr",
    "title": "Badee Harz vs 1 Flaymah",
    "date": "29 Aug 2026",
    "releaseDate": "2026-09-11T13:00:06-07:00",
    "videoUrl": "https://www.youtube-nocookie.com/embed/4uYGPr_RZ1I",
    "views": "14.7K",
    "winner": "1flaymr",
    "resultLabel": "Official Result",
    "isUnreleased": false,
    "isPlaceholder": false,
    "episode": "1x24",
    "flyer": "/flyers/august-29-2026-badee-harz-vs-1flaymah.png"
  },
  {
    "id": "26",
    "slug": "deeno-vs-cj-zino",
    "mc1": "deeno",
    "mc2": "cj-zino",
    "title": "Deeno vs CJ Zino",
    "date": "29 Aug 2026",
    "releaseDate": "2026-09-18T12:00:00-07:00",
    "videoUrl": "https://www.youtube-nocookie.com/embed/s3ez2EAfov0",
    "views": "14.6K",
    "winner": "deeno",
    "resultLabel": "Official Result",
    "isUnreleased": false,
    "isPlaceholder": false,
    "episode": "1x25",
    "props": [
      { "name": "A jar of Marmalade", "user": "CJ Zino", "icon": "🍯" }
    ],
    "flyer": "/flyers/august-29-2026-deeno-vs-cj.jpg"
  },
  {
    "id": "27",
    "slug": "7wxve-vs-zk",
    "mc1": "7wxve",
    "mc2": "zk",
    "title": "7wxve vs ZK",
    "date": "29 Aug 2026",
    "releaseDate": "2026-09-27T00:00:00+01:00",
    "videoUrl": "https://www.youtube-nocookie.com/embed/Gk0V3bWjv2w",
    "views": "10.9K",
    "winner": "zk",
    "resultLabel": "Official Result",
    "isUnreleased": false,
    "isPlaceholder": false,
    "episode": "1x26",
    "props": [
      { "name": "Pink handbag", "user": "7wxve", "icon": "👜" }
    ],
    "flyer": "/flyers/august-29-2026-zk-vs-7wxve.png"
  },
  {
    "id": "31",
    "slug": "tymeless-vs-kime",
    "mc1": "tymeless",
    "mc2": "kime",
    "title": "Tymeless vs K.I.M.E",
    "date": "26 Sep 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/JYLCFI0nYuU",
    "views": "10.1K",
    "winner": "tymeless",
    "resultLabel": "Official Result",
    "isUnreleased": false,
    "isPlaceholder": false,
    "episode": "1x29",
    "props": [
      { "name": "Fake Beard", "user": "Tymeless", "icon": "🧔" },
      { "name": "Tymeless Lime", "user": "Tymeless", "icon": "🍋‍🟩" },
      { "name": "Key Stage 2 English Revision Sheets", "user": "Tymeless", "icon": "📋" },
      { "name": "K.I.M.E baby shoes", "user": "Tymeless", "icon": "👟" },
      { "name": "Key Stage 2 Mathematics Sheet", "user": "Tymeless", "icon": "📋" },
      { "name": "K.I.M.E Sheet", "user": "Tymeless", "icon": "📋" }
    ],
    "flyer": "/flyers/september-26-2026-tymeless-vs-kime.jpg",
    "ticketUrl": "https://www.eventbrite.co.uk/e/the-gzone-rap-battle-26th-sep-tickets-1999763816407"
  },
  {
    "id": "30",
    "slug": "marni-gramz-vs-btizz",
    "mc1": "grams",
    "mc2": "btizz",
    "title": "Marni Gramz vs Btizz",
    "date": "26 Sep 2026",
    "releaseDate": "2026-10-31T12:00:15Z",
    "videoUrl": "https://www.youtube-nocookie.com/embed/xj8fvKvWc9M",
    "views": "9.3K",
    "winner": "btizz",
    "resultLabel": "Official Result",
    "isUnreleased": false,
    "isPlaceholder": false,
    "episode": "1x30",
    "flyer": "/flyers/september-26-2026-marni-gramz-vs-btizz.jpg",
    "summary": "Gramz showcased pop-culture satire with an 'Incredible' Pop Smoke routine and an Edna Mode appearance scheme before conducting a mock-funeral prayer with Death Note angles and staging funeral commemoration props—balloons and flowers—which Btizz picked up and humorously debunked. Btizz seized the Canning Town crowd with Yannick Bolasie football wordplay, unveiled his physical melon prop with Deeno, led the venue in an infectious 15-repetition 'bad with this pen' anthem, and closed with a blistering third-round grime flow to secure the unanimous crowd victory.",
    "props": [
      { "name": "Melon", "user": "Btizz", "icon": "🍈" },
      { "name": "Flowers", "user": "Marni Gramz", "icon": "💐" },
      { "name": "Balloons", "user": "Marni Gramz", "icon": "🎈" }
    ]
  },
  {
    "id": "29",
    "slug": "roman-vs-badee-harz",
    "mc1": "badee-harz",
    "mc2": "roman",
    "title": "Badee Harz vs Roman",
    "date": "02 Oct 2026",
    "releaseDate": "2026-10-02T19:00:00+01:00",
    "videoUrl": "https://www.youtube-nocookie.com/embed/oAgeLuYN344",
    "views": "21.1K",
    "winner": "roman",
    "resultLabel": "Official Result",
    "isUnreleased": false,
    "isPlaceholder": false,
    "episode": "1x27",
    "flyer": "/flyers/september-26-2026-badee-harz-vs-roman.jpg",
    "props": [
      { name: "Trojan Condom", user: "Badee Harz", icon: "🛡️" }
    ]
  },
  {
    "id": "28",
    "slug": "royal-rumble",
    "mc1": "tricky",
    "mc2": "deeno",
    "title": "Royal Rumble EP1: The Royal Rumble",
    "date": "4 Sept 2026",
    "videoUrl": "https://www.youtube-nocookie.com/embed/d5YMlQZdNO4",
    "views": "108.9K",
    "isPlaceholder": false,
    "isUnreleased": false,
    "episode": "EP1",
    "league": "royal-rumble",
    "flyer": "/flyers/august-2026-likkle-man.jpeg",
    "summary": "THE GZONE HAVE INITIATED WAR ON THE WHOLE SCENE WITH THIS ONE... THE FIRST OF ITS KIND IN THIS ENVIRONMENT AND OHHHHH IT WENT OFFFF! Featuring Tricky, Cookie, Passive, Deeno \"The Viking\", Mello, 1 Flaymah, Btizz, Badee Harz, Jai-D. Beats produced by Keegan - K.Sticky. Production: N.Studios.",
    "lineup": ["tricky", "cookie", "passive", "deeno", "mello", "1flaymr", "btizz", "badee-harz", "jai-d"]
  },
  {
    "id": "33",
    "slug": "royal-rumble-ep2",
    "mc1": "",
    "mc2": "",
    "title": "Royal Rumble EP2: Day of Reckoning",
    "videoUrl": "https://www.youtube-nocookie.com/embed/Cjh9PfQYe44",
    "views": "11.0K",
    "isPlaceholder": false,
    "isUnreleased": false,
    "episode": "EP2",
    "league": "royal-rumble",
    "lineup": ["Roman", "M.J", "Mello", "Deeno The Viking", "Btizz", "Marni Gramz", "Passive"]
  },
  {
    "id": "32",
    "slug": "1flaymah-vs-zk",
    "mc1": "1flaymr",
    "mc2": "zk",
    "title": "1Flaymah vs Z.K",
    "date": "26 Sep 2026",
    "winner": "1flaymr",
    "resultLabel": "Official Result",
    "isUnreleased": false,
    "isPlaceholder": false,
    "episode": "1x28",
    "videoUrl": "https://www.youtube-nocookie.com/embed/nIlog2sd0eY",
    "views": "7.2K",
    "flyer": "/flyers/september-26-2026-1flaymah-vs-zk.png",
    "summary": "Z.K and 1Flaymah opened the night at Peacocks Boxing with three rounds of personal jokes, punchlines and crowd-stopping reloads. Z.K brought Grimsby pride, scaffolding references and a run of comparisons ranging from the Jackson 5 to a Primark mannequin, while reminding the room he was chasing a third straight win. 1Flaymah answered with dancehall delivery, an alphabet scheme and a Bruno Fernandes punchline, before closing with a zombie-killer flip on Z.K's name. The host kept the energy moving through the pull-ups, and the final audience vote gave 1Flaymah the win."
  },
  ...novemberBattles,
  ...decemberBattles
];

export const seasonOneBattles = battles.filter((battle) => battle.league !== "freestyle" && battle.league !== "royal-rumble");
export const freestyleBattles = battles.filter((battle) => battle.league === "freestyle");
export const royalRumbleBattles = battles.filter((battle) => battle.league === "royal-rumble");

export const lastUpdated = "25 Dec 2026";

export const tapped24NotableBars: NotableBar[] = [
  {
    quote: "Welcome to the main event... I've got a violent pen. / In fact, fuck Deeno.",
    explanation: "Tapped immediately establishes the headline setting and removes any suggestion that the battle is friendly. The writing-as-a-weapon metaphor is simple, but the blunt follow-up sets the grudge-match tone."
  },
  {
    quote: "Is it alopecia or did you have chemo? / You've got Crohn's disease.",
    explanation: "These lines represent Tapped's medical and appearance angle. He uses visible traits and private health issues for shock and embarrassment rather than intricate wordplay."
  },
  {
    quote: "Who ate all the pies? / He's got the Mackies. / Burgers, chicken, fries, doughnuts...",
    explanation: "Tapped groups familiar football-terrace humour and fast-food imagery into a repeated body angle. The references are immediately understandable, helping the material land live."
  },
  {
    quote: "Smoke Deeno like I smoke California. / Get reloads and I break down all year.",
    explanation: "This is Tapped's strongest connected wordplay. Smoking Deeno means defeating him, while California and breaking down refer to cannabis. Reloads also links the scheme to crowd reaction."
  },
  {
    quote: "No D, no D, no, I'm your dad.",
    explanation: "Tapped breaks Deeno's name into \"D-no\" or \"no D,\" then turns the sound into a status and fatherhood insult that places him above his opponent."
  },
  {
    quote: "When I see Skamz, you let that slide. / Scams had you in a violent stitch.",
    explanation: "The Skamz references form a wider scene-history angle. Tapped argues that Deeno acts aggressively now but failed to respond when previously pressured."
  },
  {
    quote: "You let me stay in your yard. / Deeno's friend is dead.",
    explanation: "Tapped uses their personal history to make the clash more damaging, then declares that the former friendship is permanently finished."
  },
  {
    quote: "Pay for your Ubers, Pen Game didn't. / We don't take man serious.",
    explanation: "This combines status and credibility attacks. Tapped suggests Deeno was not valued by another platform and uses that claim to support his central argument that Deeno is not respected."
  },
  {
    quote: "I was gonna leak your postcode. / Chat shit, get banged.",
    explanation: "These lines move from performance into real-world menace. The simple UK phrasing makes the threat highly readable to the crowd."
  },
  {
    quote: "You went purple like Barney. / MJ treatment. / From Bruce to Willis.",
    explanation: "Tapped closes several appearance ideas through recognisable pop-culture images, using Barney, Michael Jackson, and Bruce Willis as quick visual shorthand."
  }
];

export const deenoNotableBars: NotableBar[] = [
  {
    quote: "Me and Tapp were the best of friends. / Then you spoke on my kids.",
    explanation: "Deeno opens with narrative rather than a random insult. The former friendship and crossed boundary frame everything that follows as retaliation and betrayal."
  },
  {
    quote: "Two of the three kids that are even yours... / You're a shit dad. / Go home and provide for your kids.",
    explanation: "These lines establish Deeno's central fatherhood angle by questioning paternity, responsibility, and Tapped's role as a parent. The cleaner final instruction reduces the whole argument to providing for his children."
  },
  {
    quote: "Your son told me I'm his favourite. / He said this in front of his dad.",
    explanation: "One of Deeno's strongest personal sequences. He claims Tapped's own child prefers him and heightens the humiliation by saying it happened directly in front of Tapped."
  },
  {
    quote: "Check the screenshots. / This is real messages.",
    explanation: "The key prop moment moves the angle from accusation to alleged visual evidence. It creates a major room reaction because the audience is given something tangible to inspect."
  },
  {
    quote: "After this we can never be friends. / You slept on my sofa.",
    explanation: "Deeno closes the friendship narrative with shared personal history. Tapped once relied on his hospitality, but the relationship is now presented as permanently finished."
  },
  {
    quote: "Cap 24. / Shit dad 24. / Act 24. / Bad 24.",
    explanation: "This repeated name-flip scheme turns Tapped24 into a reusable structure for accusations of lying, poor parenting, acting, and false toughness."
  },
  {
    quote: "Never really been tapped in your life. / More time with other people's kids than your own.",
    explanation: "Deeno dismantles the stage name and connects it to his fatherhood argument, claiming Tapped's public image does not match his real responsibilities."
  },
  {
    quote: "Smoking weed with your kids in the flats. / Robbed... with his kid in his hand. / Pressured by JC... Ambu... Drizz...",
    explanation: "Deeno stacks parenting allegations and a pressure list into a claimed pattern, challenging Tapped's responsibility and the tough image presented in his writing."
  },
  {
    quote: "Child support and council tax.",
    explanation: "One of Deeno's best real-world punches. It swaps street pressure for the unavoidable pressures of parenting costs, bills, and local authority debt."
  },
  {
    quote: "Watch man before you finish your sentence. / I'm a GOAT compared to the sheep.",
    explanation: "\"Sentence\" works as both a spoken line and a punishment, while GOAT versus sheep presents Deeno as exceptional and Tapped as an ordinary follower."
  }
];

