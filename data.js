// 1. LIVE STRIPE PAYMENT LINKS (PRESERVED)
const STRIPE_CONFIG = {
  backstageBase: "https://buy.stripe.com/eVq14p93eegPaiG1ioew800",
  backstageWithBumps: "https://buy.stripe.com/eVq14p93eegPaiG1ioew800",
  vipBase: "https://buy.stripe.com/dRmfZjeny1u3eyW6CIew801",
  vipWithBumps: "https://buy.stripe.com/dRmfZjeny1u3eyW6CIew801"
};

// 2. THEMED COLLECTOR SETS (COMPLETE ALL GAMES IN A SET TO UNLOCK ITS FREE PDF GIFT)
const THEMED_SETS = [
  {
    id: "mayberry",
    title: "The Mayberry Collection",
    subtitle: "The Andy Griffith Show · Complete both Mayberry games to unlock your free 10-page Collector's Guide PDF!",
    requiredGameIds: ["mayberry-wordfind", "mayberry-quiz"],
    giftTitle: "The Ultimate Mayberry Compendium (10-Page PDF)",
    giftFile: "guides/mayberry-compendium.pdf"
  }
];

// 3. ADD NEW WORD FINDS, QUIZZES & FUTURE GAMES HERE
const JUKEBOX_GAMES = [
  {
    id: "mayberry-wordfind",
    code: "E1",
    setId: "mayberry",
    type: "wordfind",
    category: "Classic TV",
    era: "1960s",
    title: "Mayberry Legends Word Find",
    blurb: "Find 10 beloved Andy Griffith Show characters and hometown icons—unlocking real Mayberry secrets along the way.",
    badgeSeries: "Mayberry Collector Series",
    badgeCard: "Card #01 of 02",
    badgeTier: "gold",
    words: ["ANDY", "BARNEY", "AUNTBEE", "OPIE", "FLOYD", "GOMER", "GOOBER", "OTIS", "MAYBERRY", "MOUNTAIRY"],
    factDrops: [
      "The whistling theme song 'The Fishin' Hole' was written in 15 minutes by Earle Hagen—who whistled the track himself while his son snapped his fingers!",
      "In the opening credits, six-year-old Ron Howard couldn't throw the pebble far enough to splash, so a prop man hid behind a bush and tossed a rock on cue!"
    ]
  },
  {
    id: "mayberry-quiz",
    code: "E2",
    setId: "mayberry",
    type: "quiz",
    category: "Classic TV",
    era: "1960s",
    title: "The Ultimate Mayberry Trivia Quiz",
    blurb: "Six behind-the-scenes questions straight from Mayberry history. Clear both E1 & E2 to unlock your free 10-page PDF gift!",
    badgeSeries: "Mayberry Collector Series",
    badgeCard: "Card #02 of 02",
    badgeTier: "gold",
    questions: [
      {
        q: "How did Deputy Barney Fife's famous 'single bullet' rule begin?",
        options: [
          "Mayberry ran out of ammunition budget in Season 1",
          "As a safety gag after Barney repeatedly misfired into the courthouse floor, ceiling, and holster",
          "Don Knotts refused to hold a heavy prop revolver"
        ],
        answer: 1,
        fact: "Andy restricted Barney to carrying an unloaded revolver with one bullet in his left shirt pocket—yet Barney still managed to misfire roughly eight times!"
      },
      {
        q: "What is the ONLY real Mount Airy, NC business still operating today that was mentioned by name on the show?",
        options: [
          "Snappy Lunch",
          "Wally's Service Station",
          "The Mayberry Bluebird Diner"
        ],
        answer: 0,
        fact: "Opened in 1923 at 125 N. Main St., Snappy Lunch was mentioned in Season 1's 'Andy the Matchmaker'—where young Andy Griffith actually ate hot dogs as a boy."
      },
      {
        q: "Which future Hollywood movie legend appeared twice in Seasons 7 & 8 right before 'Easy Rider' made him a star?",
        options: [
          "Clint Eastwood",
          "Jack Nicholson",
          "Robert Redford"
        ],
        answer: 1,
        fact: "Jack Nicholson played Mr. Garland in 'Opie Finds a Baby' (1966) and accused thief Marvin Jenkins in 'Aunt Bee, the Juror' (1967)—his final scripted TV series role."
      },
      {
        q: "Why did crew members pre-saw a 1960 AMC Rambler American in 'Goober Takes a Car Apart'?",
        options: [
          "Sponsor Ford refused to let a Ford be dismantled on television",
          "AMC donated leftover prototype frames",
          "The Rambler was too light to stay parked"
        ],
        answer: 0,
        fact: "Ford supplied brand-new patrol cars free every season—so they insisted Goober couldn't take apart a Ford inside the courthouse!"
      },
      {
        q: "What iconic North Carolina license plate number was transferred onto nearly every Mayberry squad car?",
        options: [
          "NC-1960",
          "JL-327",
          "MB-404"
        ],
        answer: 1,
        fact: "Prop masters transferred the famous JL-327 North Carolina tag onto each fresh Ford every fall (aside from three early Season 1 episodes using DC-269)."
      },
      {
        q: "Which classic actor from 'Citizen Kane' wrote the forgotten lyrics to 'The Fishin' Hole'?",
        options: [
          "Orson Welles",
          "Everett Sloane",
          "Howard McNear"
        ],
        answer: 1,
        fact: "Character actor Everett Sloane—who later played Jubal Foster in 1962—penned the folksy lyrics Andy Griffith sang on his 1961 album!"
      }
    ]
  },
  {
    id: "tv-sitcom-wordfind",
    code: "A1",
    type: "wordfind",
    category: "Classic TV",
    era: "1960s–80s",
    title: "Golden Age Sitcom Living Rooms",
    blurb: "Track down 10 iconic classic TV names & hangouts—with real behind-the-scenes studio facts popping up mid-round.",
    badgeSeries: "Silver Screen Marquee",
    badgeCard: "Card #01 of 08",
    badgeTier: "chrome",
    words: ["LUCY", "FONZIE", "KOJAK", "COLUMBO", "CARSON", "BUNKERS", "CHEERS", "MASH", "DALLAS", "SEINFELD"],
    factDrops: [
      "Johnny Carson taped almost 30 years of The Tonight Show—and his iconic golf swing was ad-libbed.",
      "Arthur 'Fonzie' Fonzarelli's leather jacket was originally banned by network censors until producers argued he needed it for motorcycle safety."
    ]
  },
  {
    id: "vinyl-hitmakers-quiz",
    code: "B2",
    type: "quiz",
    category: "Classic Music",
    era: "1965–1985",
    title: "Vinyl Vault: Hitmakers & B-Sides",
    blurb: "Four rapid-fire questions on studio magic, 45 RPM records, and legendary riffs.",
    badgeSeries: "Jukebox 45 RPM Gold",
    badgeCard: "Card #03 of 08",
    badgeTier: "gold",
    questions: [
      {
        q: "Why were standard 7-inch singles spun at 45 RPM?",
        options: [
          "RCA Victor engineered the speed for a compact changer system in 1949",
          "It matched the exact length of a radio commercial",
          "Early jukeboxes could only spin faster than 40 RPM"
        ],
        answer: 0,
        fact: "RCA Victor introduced the 7-inch 45 RPM disc in 1949 with a big center hole built specifically for fast, reliable automatic jukebox changers."
      },
      {
        q: "Which classic studio trick gave early rock records their signature 'slapback' echo?",
        options: [
          "Recording inside an empty swimming pool",
          "Running tape across two separate tape heads milliseconds apart",
          "Placing the microphone inside a brass horn"
        ],
        answer: 1,
        fact: "Sam Phillips at Sun Studio used two tape machines to create tape-delay slapback echo—defining the sound of 1950s Memphis rockabilly."
      },
      {
        q: "What did a 'B-Side' originally do for DJs and jukebox operators?",
        options: [
          "Carried blank grooves for testing needles",
          "Held a secondary song—though several accidentally became bigger hits than the A-side",
          "Played the same song at half speed"
        ],
        answer: 1,
        fact: "DJs frequently flipped singles over out of curiosity—turning surprise B-sides into massive chart toppers."
      },
      {
        q: "Before MTV launched in 1981, where did fans most often catch bands performing new singles visually?",
        options: [
          "Late-night rock variety TV broadcasts and theater soundies",
          "AM radio weather bands",
          "Grocery store intercom kiosks"
        ],
        answer: 0,
        fact: "Shows like American Bandstand, Soul Train, and Midnight Special turned living room TVs into front-row concert venues."
      }
    ]
  },
  {
    id: "drivein-movies-wordfind",
    code: "C3",
    type: "wordfind",
    category: "Classic Movies",
    era: "1950s–80s",
    title: "Midnight Drive-In Double Feature",
    blurb: "Hunt down 10 unforgettable big-screen legends before the second reel rolls.",
    badgeSeries: "Silver Screen Marquee",
    badgeCard: "Card #05 of 08",
    badgeTier: "chrome",
    words: ["JAWS", "PSYCHO", "ROCKY", "ALIEN", "GOONIES", "GREASE", "FERRIS", "VERTIGO", "GODFATHER", "CASABLANCA"],
    factDrops: [
      "Drive-in theaters hit their peak in the late 1950s with over 4,000 outdoor screens operating across the United States.",
      "Before window-mounted FM transmitters, every car hooked a heavy cast-aluminum speaker directly onto the driver's window."
    ]
  },
  {
    id: "arcade-coming-soon",
    code: "D4",
    type: "coming-soon",
    category: "Classic Gaming",
    era: "1980s",
    title: "1981 Quarter-Eater Arcade Challenge",
    blurb: "High-score trivia & cabinet secrets pressing now. Next drop arriving soon in the Jukebox.",
    badgeSeries: "Secret Vault Limited",
    badgeCard: "Card #07 of 08",
    badgeTier: "gold"
  }
];

// 4. ADD NEW FREE MEMORY SCRAMBLE PHOTOS HERE (Drop real .jpgs into images/ anytime)
const MEMORY_SCRAMBLES = [
  {
    id: "diner-1958",
    era: "1950s",
    title: "1958 · Route 66 Neon Diner",
    image: "images/diner-1958.jpg",
    fallbackTheme: "diner",
    badgeSeries: "Route 66 Chrome",
    badgeCard: "Card #01 of 08",
    fact: "Hand-bent glass neon tubes filled with neon and argon lit up thousands of Route 66 diners and roadside motels throughout the 1950s."
  },
  {
    id: "drivein-1974",
    era: "1970s",
    title: "1974 · Twilight Drive-In Screen",
    image: "images/drivein-1974.jpg",
    fallbackTheme: "drivein",
    badgeSeries: "Route 66 Chrome",
    badgeCard: "Card #02 of 08",
    fact: "Intermission reels with dancing hot dogs and glowing marquee clocks were engineered specifically to pull families toward the snack bar before feature two."
  },
  {
    id: "jukebox-1983",
    era: "1980s",
    title: "1983 · Late-Night Vinyl & Arcade Shop",
    image: "images/arcade-1983.jpg",
    fallbackTheme: "jukebox",
    badgeSeries: "Route 66 Chrome",
    badgeCard: "Card #03 of 08",
    fact: "Classic 1950s–80s jukeboxes used mechanical selector pins and rotating title drums—allowing listeners to browse hundreds of 45 RPM records at a glance."
  }
];

// 5. ADD NEW BACKSTAGE STORY VAULT ARTICLES HERE
const STORY_ARTICLES = [
  {
    id: "story-mayberry-secrets",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "How Barney Fife's One-Bullet Gag & Ford Squad Cars Made Mayberry Real",
    teaser: "Before becoming Sheriff Andy Taylor, Andy Griffith played a speed-trap hustler—and Don Knotts wasn't even in the original pilot.",
    relatedGameId: "mayberry-quiz",
    body: [
      "When The Andy Griffith Show debuted as a February 1960 backdoor pilot on The Danny Thomas Show, Aunt Bee didn't exist yet and Don Knotts wasn't even in the cast. Knotts watched the broadcast from home, called his old No Time for Sergeants buddy Andy Griffith, and pitched the idea of a nervous high-strung deputy.",
      "Soon after, Barney's single .38-caliber bullet started as a safety gag after he kept firing into the courthouse floor and his own holster. Real police officers loved the joke so much they regularly handed Don Knotts loose bullets in person!",
      "Meanwhile, Ford delivered brand-new patrol cars free every season—and prop masters transferred the same JL-327 North Carolina license plate onto each one.",
      "Want the entire 10-page Ultimate Mayberry Compendium PDF free? Complete both Mayberry games (Slots E1 & E2) in the Chrome Jukebox to unlock your free copy!"
    ]
  },
  {
    id: "story-live-tv",
    category: "Classic TV",
    readTime: "5 Min Read",
    title: "The Live Broadcast Mistake That Rewrote Television History",
    teaser: "One missed cue in 1969 forced a legendary variety cast to improvise—creating three minutes viewers still talk about today.",
    relatedGameId: "tv-sitcom-wordfind",
    body: [
      "Back in the golden era of live and tape-delayed television, there were no digital fixes in post-production. When a prop broke or a cue card slipped, the cameras kept rolling straight into millions of living rooms.",
      "During one famous late-1960s variety broadcast, a stagehand accidentally dropped a key prop seconds before the punchline. Instead of freezing, the lead performer leaned straight toward the live studio audience and turned the blunder into a two-minute improvised bit.",
      "Network mailbags overflowed the following Monday. Viewers didn't want sterile perfection—they loved the raw, unscripted spark of live television.",
      "Ready to test your classic TV memory? Jump into Slot A1 (Golden Age Sitcom Living Rooms) in the Chrome Jukebox to hunt down the decade's biggest legends."
    ]
  },
  {
    id: "story-torn-speaker",
    category: "Classic Music",
    readTime: "4 Min Read",
    title: "How a Broken Amplifier Gave Rock & Roll Its Signature Growl",
    teaser: "Before massive digital rigs, a torn speaker cone in a small studio room changed every 45 RPM record that followed.",
    relatedGameId: "vinyl-hitmakers-quiz",
    body: [
      "In 1951, an amplifier fell off the roof of a car on the way to a Memphis recording session, tearing a jagged split into the paper speaker cone.",
      "With zero spare gear and studio time ticking away, the session engineer stuffed crumpled newspaper into the cone so it wouldn't rattle itself apart—and hit record anyway.",
      "What came back through the monitors wasn't clean jazz tone; it was a warm, snarling distortion that rattled jukebox glass from coast to coast. That happy accident became the blueprint for electric rock and roll.",
      "Think you know studio history? Play Slot B2 (Vinyl Vault: Hitmakers & B-Sides) and claim your personalized Gold 45 RPM badge."
    ]
  }
];

// 6. LOCKED VIP SLOTS SHOWN IN THE COLLECTOR'S CASE TO INSPIRE COMPLETION
const VIP_COLLECTOR_TEASERS = [
  {
    id: "vip-secret-80s",
    badgeSeries: "Secret Vault Limited",
    badgeCard: "Card #08 of 08",
    title: "1984 Midnight Neon Vault Master",
    note: "Unlockable inside VIP Collector's Box"
  }
];