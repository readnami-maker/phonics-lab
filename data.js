/* Shared word data for Sound It Out! Phonics Lab. */
const VOWELS = [
  "a",
  "e",
  "i",
  "o",
  "u"
];

const VOWEL_META = {
  "a": {
    "kw": "apple",
    "emoji": "🍎",
    "ipa": "/Ǧ/",
    "sound": "ah",
    "color": "#FF6B6B",
    "color2": "#FF8E53",
    "bg": "#FFF0EE",
    "deep": "#C92A2A",
    "label": "Short a"
  },
  "e": {
    "kw": "egg",
    "emoji": "🥚",
    "ipa": "/ĕ/",
    "sound": "eh",
    "color": "#F5A623",
    "color2": "#FFC93C",
    "bg": "#FFF7E6",
    "deep": "#B35C00",
    "label": "Short e"
  },
  "i": {
    "kw": "insect",
    "emoji": "🐛",
    "ipa": "/ĭ/",
    "sound": "ih",
    "color": "#20C997",
    "color2": "#38D9A9",
    "bg": "#E9FBF5",
    "deep": "#087F5B",
    "label": "Short i"
  },
  "o": {
    "kw": "octopus",
    "emoji": "🐙",
    "ipa": "/ŏ/",
    "sound": "aw",
    "color": "#4C6EF5",
    "color2": "#748FFC",
    "bg": "#EEF1FF",
    "deep": "#364FC7",
    "label": "Short o"
  },
  "u": {
    "kw": "umbrella",
    "emoji": "☂️",
    "ipa": "/ŭ/",
    "sound": "uh",
    "color": "#9B5DE5",
    "color2": "#B197FC",
    "bg": "#F5EEFF",
    "deep": "#6B3FB8",
    "label": "Short u"
  }
};

const WORDS = [
  {
    "w": "cat",
    "e": "🐱",
    "v": "a",
    "fam": "-at"
  },
  {
    "w": "bat",
    "e": "🦇",
    "v": "a",
    "fam": "-at"
  },
  {
    "w": "hat",
    "e": "🎩",
    "v": "a",
    "fam": "-at"
  },
  {
    "w": "map",
    "e": "🗺️",
    "v": "a",
    "fam": "-ap"
  },
  {
    "w": "cap",
    "e": "🧢",
    "v": "a",
    "fam": "-ap"
  },
  {
    "w": "nap",
    "e": "😴",
    "v": "a",
    "fam": "-ap"
  },
  {
    "w": "man",
    "e": "👨",
    "v": "a",
    "fam": "-an"
  },
  {
    "w": "can",
    "e": "🥫",
    "v": "a",
    "fam": "-an"
  },
  {
    "w": "van",
    "e": "🚐",
    "v": "a",
    "fam": "-an"
  },
  {
    "w": "bag",
    "e": "👜",
    "v": "a",
    "fam": "-ag"
  },
  {
    "w": "tag",
    "e": "🏷️",
    "v": "a",
    "fam": "-ag"
  },
  {
    "w": "jam",
    "e": "🍯",
    "v": "a",
    "fam": "-am"
  },
  {
    "w": "bed",
    "e": "🛏️",
    "v": "e",
    "fam": "-ed"
  },
  {
    "w": "red",
    "e": "🔴",
    "v": "e",
    "fam": "-ed"
  },
  {
    "w": "hen",
    "e": "🐔",
    "v": "e",
    "fam": "-en"
  },
  {
    "w": "pen",
    "e": "🖊️",
    "v": "e",
    "fam": "-en"
  },
  {
    "w": "ten",
    "e": "🔟",
    "v": "e",
    "fam": "-en"
  },
  {
    "w": "net",
    "e": "🥅",
    "v": "e",
    "fam": "-et"
  },
  {
    "w": "jet",
    "e": "✈️",
    "v": "e",
    "fam": "-et"
  },
  {
    "w": "wet",
    "e": "💧",
    "v": "e",
    "fam": "-et"
  },
  {
    "w": "pet",
    "e": "🐶",
    "v": "e",
    "fam": "-et"
  },
  {
    "w": "leg",
    "e": "🦵",
    "v": "e",
    "fam": "-eg"
  },
  {
    "w": "egg",
    "e": "🥚",
    "v": "e",
    "fam": "-eg"
  },
  {
    "w": "web",
    "e": "🕸️",
    "v": "e",
    "fam": "-eb"
  },
  {
    "w": "pig",
    "e": "🐷",
    "v": "i",
    "fam": "-ig"
  },
  {
    "w": "big",
    "e": "🐘",
    "v": "i",
    "fam": "-ig"
  },
  {
    "w": "dig",
    "e": "⛏️",
    "v": "i",
    "fam": "-ig"
  },
  {
    "w": "six",
    "e": "6️⃣",
    "v": "i",
    "fam": "-ix"
  },
  {
    "w": "sit",
    "e": "🪑",
    "v": "i",
    "fam": "-it"
  },
  {
    "w": "hit",
    "e": "🥊",
    "v": "i",
    "fam": "-it"
  },
  {
    "w": "kit",
    "e": "🧰",
    "v": "i",
    "fam": "-it"
  },
  {
    "w": "fin",
    "e": "🦈",
    "v": "i",
    "fam": "-in"
  },
  {
    "w": "pin",
    "e": "📌",
    "v": "i",
    "fam": "-in"
  },
  {
    "w": "win",
    "e": "🏆",
    "v": "i",
    "fam": "-in"
  },
  {
    "w": "lip",
    "e": "👄",
    "v": "i",
    "fam": "-ip"
  },
  {
    "w": "zip",
    "e": "🤐",
    "v": "i",
    "fam": "-ip"
  },
  {
    "w": "dog",
    "e": "🐶",
    "v": "o",
    "fam": "-og"
  },
  {
    "w": "log",
    "e": "🪵",
    "v": "o",
    "fam": "-og"
  },
  {
    "w": "fox",
    "e": "🦊",
    "v": "o",
    "fam": "-ox"
  },
  {
    "w": "box",
    "e": "📦",
    "v": "o",
    "fam": "-ox"
  },
  {
    "w": "top",
    "e": "🔝",
    "v": "o",
    "fam": "-op"
  },
  {
    "w": "mop",
    "e": "🧹",
    "v": "o",
    "fam": "-op"
  },
  {
    "w": "pop",
    "e": "🍿",
    "v": "o",
    "fam": "-op"
  },
  {
    "w": "hop",
    "e": "🐰",
    "v": "o",
    "fam": "-op"
  },
  {
    "w": "pot",
    "e": "🍲",
    "v": "o",
    "fam": "-ot"
  },
  {
    "w": "hot",
    "e": "🔥",
    "v": "o",
    "fam": "-ot"
  },
  {
    "w": "dot",
    "e": "⚫",
    "v": "o",
    "fam": "-ot"
  },
  {
    "w": "mom",
    "e": "👩",
    "v": "o",
    "fam": "-om"
  },
  {
    "w": "sun",
    "e": "☀️",
    "v": "u",
    "fam": "-un"
  },
  {
    "w": "run",
    "e": "🏃",
    "v": "u",
    "fam": "-un"
  },
  {
    "w": "fun",
    "e": "🎉",
    "v": "u",
    "fam": "-un"
  },
  {
    "w": "bug",
    "e": "🐛",
    "v": "u",
    "fam": "-ug"
  },
  {
    "w": "mug",
    "e": "☕",
    "v": "u",
    "fam": "-ug"
  },
  {
    "w": "hug",
    "e": "🤗",
    "v": "u",
    "fam": "-ug"
  },
  {
    "w": "cup",
    "e": "🥤",
    "v": "u",
    "fam": "-up"
  },
  {
    "w": "pup",
    "e": "🐕",
    "v": "u",
    "fam": "-up"
  },
  {
    "w": "cut",
    "e": "✂️",
    "v": "u",
    "fam": "-ut"
  },
  {
    "w": "nut",
    "e": "🥜",
    "v": "u",
    "fam": "-ut"
  },
  {
    "w": "hut",
    "e": "🛖",
    "v": "u",
    "fam": "-ut"
  },
  {
    "w": "tub",
    "e": "🛁",
    "v": "u",
    "fam": "-ub"
  }
];

const SOUND_HINT = {
  "a": "ah",
  "e": "eh",
  "i": "ih",
  "o": "aw",
  "u": "uh",
  "b": "buh",
  "c": "kuh",
  "d": "duh",
  "f": "fff",
  "g": "guh",
  "h": "huh",
  "j": "juh",
  "k": "kuh",
  "l": "ull",
  "m": "mmm",
  "n": "nnn",
  "p": "puh",
  "q": "kwuh",
  "r": "rrr",
  "s": "sss",
  "t": "tuh",
  "v": "vvv",
  "w": "wuh",
  "x": "ks",
  "y": "yuh",
  "z": "zzz"
};

const LETTER_IPA = {
  "a": "/ă/",
  "e": "/ĕ/",
  "i": "/ĭ/",
  "o": "/ŏ/",
  "u": "/ŭ/",
  "b": "/b/",
  "c": "/k/",
  "d": "/d/",
  "f": "/f/",
  "g": "/g/",
  "h": "/h/",
  "j": "/j/",
  "k": "/k/",
  "l": "/l/",
  "m": "/m/",
  "n": "/n/",
  "p": "/p/",
  "q": "/kw/",
  "r": "/r/",
  "s": "/s/",
  "t": "/t/",
  "v": "/v/",
  "w": "/w/",
  "x": "/ks/",
  "y": "/y/",
  "z": "/z/"
};

const AFFILIATE = {
  "amazonTag": "smartdaily0b5-20",
  "checkedOn": "December 28, 2026",
  "gumroadUrl": "https://readnami.gumroad.com/l/cvc-phonics-printable-pack",
  "gumroadPrice": "$4.99",
  "siteUrl": "https://readnami-maker.github.io/phonics-lab/",
  "books": [
    {
      "asin": "0439845009",
      "title": "Bob Books – Set 1: Beginning Readers Box Set",
      "author": "Bobby Lynn Maslen",
      "subtitle": "Phonics · Ages 4 and up · Kindergarten (Stage 1)",
      "ages": "Ages 4–7",
      "price": "$12.59",
      "listPrice": "$17.99",
      "rating": "4.8",
      "reviews": "22,898",
      "badge": "Parent favorite",
      "desc": "12 tiny books that grow from single letter sounds to simple stories — the classic first reader set.",
      "emoji": "📚",
      "c1": "#FF6B6B",
      "c2": "#FF8E53"
    },
    {
      "asin": "0838878016",
      "title": "Explode the Code 1: Essential Lessons for Phonics Mastery",
      "author": "Nancy Hall & Rena Price",
      "subtitle": "Workbook · Ages 4–6 · 2nd Edition",
      "ages": "Ages 4–6",
      "price": "$16.06",
      "listPrice": "",
      "rating": "4.8",
      "reviews": "492",
      "badge": "Teacher pick",
      "desc": "Workbook practice for short vowels, blending and handwriting — a kindergarten & 1st grade classroom staple.",
      "emoji": "✏️",
      "c1": "#F5A623",
      "c2": "#FFC93C"
    },
    {
      "asin": "B08DLRMRNC",
      "title": "Learning Resources 3 Letter Word Puzzle Cards",
      "author": "Learning Resources",
      "subtitle": "Hands-on puzzle · Ages 4–6 · 24 puzzles",
      "ages": "Ages 4–6",
      "price": "$11.99",
      "listPrice": "$13.99",
      "rating": "4.7",
      "reviews": "1,346",
      "badge": "Hands-on",
      "desc": "Self-checking three-letter word puzzles — match the picture to the word for tactile CVC practice.",
      "emoji": "🧩",
      "c1": "#20C997",
      "c2": "#38D9A9"
    }
  ]
};

