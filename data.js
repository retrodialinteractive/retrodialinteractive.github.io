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
    id: "huey-lewis",
    title: "The Heart of Rock & Roll: Huey Lewis & The News",
    subtitle: "Classic Music · Complete both Huey Lewis games to unlock your free 10 Wildest Rock Secrets Highlights PDF!",
    requiredGameIds: ["huey-wordfind", "huey-quiz"],
    giftTitle: "Huey Lewis & The News: 10 Wildest Rock Secrets (Free Highlights PDF)",
    giftFile: "guides/huey-lewis-highlights.pdf"
  },
  {
    id: "mayberry",
    title: "The Mayberry Collection",
    subtitle: "The Andy Griffith Show · Complete both Mayberry games to unlock your free Collector's Guide PDF!",
    requiredGameIds: ["mayberry-wordfind", "mayberry-quiz"],
    giftTitle: "The Ultimate Mayberry Compendium (PDF)",
    giftFile: "guides/mayberry-compendium.pdf"
  },
  {
    id: "lucy-desilu",
    title: "The I Love Lucy & Desilu Collection",
    subtitle: "1951–1974 Studio Legends · Complete both Lucy & Desilu games to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["lucy-wordfind", "lucy-quiz"],
    giftTitle: "I Love Lucy & Desilu: 10 Wildest Secrets (Free Highlights PDF)",
    giftFile: "guides/lucy-highlights.pdf"
  }
];

// 3. ADD NEW WORD FINDS, QUIZZES & FUTURE GAMES HERE
const JUKEBOX_GAMES = [
  {
    id: "huey-wordfind",
    code: "G1",
    setId: "huey-lewis",
    type: "wordfind",
    category: "Classic Music",
    era: "1980s",
    title: "Huey Lewis & The News Word Find",
    blurb: "Track down 10 iconic band members, albums, and studio secrets from Marin County to stadium arenas.",
    badgeSeries: "Jukebox 45 RPM Gold",
    badgeCard: "Card #01 of 02",
    badgeTier: "gold",
    words: ["HUEY", "SPORTS", "FORE", "CLOVER", "LINNDRUM", "EXODISCO", "GIBSON", "COLLA", "HAYES", "HOPPER"],
    factDrops: [
      "Fearing corporate chaos during a 1983 merger, Huey hid the master tapes for Sports under his bed—letting engineer Bob Clearmountain mix only one tape at a time!",
      "While re-cutting 'I Want a New Drug' on a LinnDrum machine, Huey bumped the tempo by just 2 beats per minute (105 to 107 BPM) to lock in the smash groove!"
    ]
  },
  {
    id: "huey-quiz",
    code: "G2",
    setId: "huey-lewis",
    type: "quiz",
    category: "Classic Music",
    era: "1980s",
    title: "The Heart of Rock & Roll Trivia Quiz",
    blurb: "Six true stories from hiding Sports tapes under a bed to Back to the Future and the 49ers choir. Beat G1 & G2 for your free Highlights PDF!",
    badgeSeries: "Jukebox 45 RPM Gold",
    badgeCard: "Card #02 of 02",
    badgeTier: "gold",
    questions: [
      {
        q: "What original band name made Chrysalis Records panic just 24 hours before printing album sleeves in 1980?",
        options: [
          "Huey Lewis and the Bay Area Band",
          "Huey Lewis and the American Express",
          "Huey Lewis and the Marin County Rebels"
        ],
        answer: 1,
        fact: "Fearing a trademark lawsuit from the credit card giant with only one day before printing deadlines locked, someone suggested 'the News'—and history was made."
      },
      {
        q: "Which landmark 1977 debut album did Huey's bandmates from Clover secretly play on as the studio backing band?",
        options: [
          "Elvis Costello's My Aim Is True",
          "Tom Petty and the Heartbreakers",
          "The Cars' self-titled debut"
        ],
        answer: 0,
        fact: "While Huey was away on a trip, Clover's backing musicians (including future News keyboardist Sean Hopper) played on classics like 'Alison'!"
      },
      {
        q: "How did Huey Lewis and the News stop 15,000 Doobie Brothers fans from booing them on tour in 1980?",
        options: [
          "Played cover songs of Doobie Brothers hits",
          "Eliminated every second of dead air by counting off the next song instantly",
          "Passed out free cassette tapes at the doors"
        ],
        answer: 1,
        fact: "Remembering advice from Thin Lizzy's Phil Lynott, drummer Bill Gibson counted off the next track the exact millisecond one song ended—leaving zero quiet moments to boo!"
      },
      {
        q: "Which San Francisco 49ers legends joined Riki Ellison to shout backing vocals on 'Hip to Be Square'?",
        options: [
          "Joe Montana, Ronnie Lott, and Dwight Clark",
          "Jerry Rice, Steve Young, and Roger Craig",
          "Bill Walsh, Charles Haley, and Merton Hanks"
        ],
        answer: 0,
        fact: "The 49ers even sang the song onstage on New Year's Eve 1986—four days before a playoff loss where NFL broadcaster John Madden joked they lost focus partying with Huey!"
      },
      {
        q: "Whose solo line did Huey Lewis step in to sing at the last minute during the 1985 'We Are the World' session?",
        options: [
          "Bruce Springsteen",
          "Prince",
          "David Bowie"
        ],
        answer: 1,
        fact: "When Prince didn't show up, Kenny Loggins recommended Huey to take over the solo line right next to Michael Jackson—which Huey nailed unrehearsed with his right leg shaking from adrenaline!"
      },
      {
        q: "What two strict conditions did Huey require before doing his cameo in 'Back to the Future'?",
        options: [
          "A speaking scene with Doc Brown and a percentage of box office sales",
          "He had to wear a disguise and his name could not appear in the credits",
          "His bandmates had to play the prom band instead of Marvin Berry"
        ],
        answer: 1,
        fact: "Wearing thick horn-rimmed glasses, Huey played the Battle of the Bands judge who tells Marty's band—playing 'The Power of Love'—that they're 'just too darn loud!'"
      }
    ]
  },
  {
    id: "lucy-wordfind",
    code: "F1",
    setId: "lucy-desilu",
    type: "wordfind",
    category: "Classic TV",
    era: "1950s",
    title: "I Love Lucy & Desilu Word Find",
    blurb: "Hunt down 10 iconic Lucy & Desilu names, studios, and landmarks—unlocking real 1950s studio secrets as you play.",
    badgeSeries: "Desilu Studio Classics",
    badgeCard: "Card #01 of 02",
    badgeTier: "gold",
    words: ["LUCY", "RICKY", "FRED", "ETHEL", "DESILU", "MERTZ", "PEPITO", "TROPICANA", "WESTPORT", "RICARDO"],
    factDrops: [
      "In the lost 1951 pilot, Fred and Ethel didn't exist—the plot starred Pepito the Spanish Clown, whose widow kept the only 16mm print under her bed for nearly 40 years!",
      "Lucille Ball and Desi Arnaz took a pay cut across the first 39 episodes so they could film on 35mm movie stock and keep 100% ownership of the negatives—inventing modern reruns!"
    ]
  },
  {
    id: "lucy-quiz",
    code: "F2",
    setId: "lucy-desilu",
    type: "quiz",
    category: "Classic TV",
    era: "1950s",
    title: "I Love Lucy & Desilu Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the Ricardos' apartment to Lucille Ball running Desilu Studios. Finish F1 & F2 to unlock your free Highlights PDF!",
    badgeSeries: "Desilu Studio Classics",
    badgeCard: "Card #02 of 02",
    badgeTier: "gold",
    questions: [
      {
        q: "What did Desi Arnaz insist on using instead of lightweight foam for the giant bread gag in 'Pioneer Women'?",
        options: [
          "A painted inflatable balloon",
          "An actual 8-foot loaf of rye bread from a Los Angeles bakery",
          "Stacked cardboard boxes wrapped in foil"
        ],
        answer: 1,
        fact: "Once filming wrapped, the crew hauled the giant 8-foot loaf onto the stage floor, sliced it up with peanut butter and jelly, and fed sandwiches to the studio audience!"
      },
      {
        q: "What was actually inside the prop Vitameatavegamin bottle in 'Lucy Does a TV Commercial'?",
        options: [
          "Apple pectin",
          "Cold black coffee",
          "Root beer syrup"
        ],
        answer: 0,
        fact: "Prop technicians chose apple pectin because it had the exact syrupy look needed to pour cleanly on 35mm film—and Lucille Ball actually liked the sweet-tart flavor."
      },
      {
        q: "Why wasn't George Reeves credited by his real name in 'Lucy and Superman'?",
        options: [
          "He forgot to sign his Desilu contract",
          "Adventures of Superman was a rival syndicated hit—so credits listed 'Superman as Himself'",
          "He only appeared in silhouette"
        ],
        answer: 1,
        fact: "Crediting 'Superman as Himself' resolved the rival network conflict while keeping the magic alive for kids watching at home."
      },
      {
        q: "What unusual 'Yankees clause' did William Frawley negotiate in his contract?",
        options: [
          "He was excused from filming whenever the New York Yankees played in the World Series",
          "Every set snack table had to stock Yankee Stadium hot dogs",
          "He got front-row seats whenever the Yankees visited California"
        ],
        answer: 0,
        fact: "Die-hard Yankees fan William Frawley was written out of two episodes when the Yankees played in the World Series—and across six seasons, he never missed a single cue."
      },
      {
        q: "How much did CBS pay Desilu in 1956 to buy full syndication rights to the I Love Lucy library?",
        options: [
          "$450,000",
          "$4.3 million",
          "$12 million"
        ],
        answer: 1,
        fact: "CBS bought back the exact 35mm rerun rights executives had dismissed as 'yesterday's newspapers' five years earlier!"
      },
      {
        q: "Which groundbreaking 1966 sci-fi series did Lucille Ball greenlight as Desilu president after her board urged her to cancel it?",
        options: [
          "Lost in Space",
          "Star Trek",
          "The Twilight Zone"
        ],
        answer: 1,
        fact: "Ball overruled Desilu's board in 1966 to greenlight both Star Trek (even funding a rare second pilot) and Mission: Impossible!"
      }
    ]
  },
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
    blurb: "Six behind-the-scenes questions straight from Mayberry history. Clear both E1 & E2 to unlock your free PDF gift!",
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
    era: "1960s–90s",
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
    id: "palmsprings-1959",
    era: "1950s",
    title: "1959 · Palm Canyon Drive, Palm Springs",
    image: "images/palmsprings-1959.jpg",
    fallbackTheme: "diner",
    badgeSeries: "Route 66 Chrome",
    badgeCard: "Card #04 of 08",
    fact: "Postmarked in February 1959, Palm Canyon Drive was already a legendary 1950s desert playground lined with neon storefronts, palm trees, and mid-century Hollywood hideaways."
  },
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
    id: "story-huey-lewis",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "Why Huey Lewis Hid the 'Sports' Master Tapes Under His Bed",
    teaser: "Before selling 10 million copies, the band survived 15,000 booing fans, a 24-hour trademark scare, and a record label buyout.",
    relatedGameId: "huey-quiz",
    body: [
      "In 1980, Huey Lewis and the News had to change their name from 'Huey Lewis and the American Express' with just 24 hours left before record sleeves went to print—and then spent their first arena tour getting booed by 15,000 Doobie Brothers fans every night.",
      "By 1983, when Chrysalis Records was being sold during the recording of Sports, Huey physically carried the master tapes home and hid them under his bed so the label couldn't seize or shelve the album—bringing engineer Bob Clearmountain one tape at a time.",
      "Even after finishing Sports with live drums, Huey stopped the tour bus stereo mid-listen and marched back into the studio to re-cut four tracks with a LinnDrum machine, bumping 'I Want a New Drug' up by just two beats per minute from 105 to 107 BPM.",
      "Clear both Huey Lewis games (Slots G1 & G2) in the Chrome Jukebox to unlock your free 10 Wildest Rock Secrets Highlights PDF—or join Backstage/VIP for the complete uncut 13-page Anthology!"
    ]
  },
  {
    id: "story-lucy-desilu",
    category: "Classic TV",
    readTime: "5 Min Read",
    title: "How Lucille Ball & Desi Arnaz Took a Pay Cut and Invented Modern Reruns",
    teaser: "In 1951, live TV disappeared forever after airing once—until Ball and Arnaz gambled on 35mm film and built a Hollywood studio empire.",
    relatedGameId: "lucy-quiz",
    body: [
      "When I Love Lucy launched in 1951, roughly 80% of television aired live from New York, leaving West Coast viewers with blurry 16mm kinescopes filmed off a TV monitor. Lucille Ball and Desi Arnaz insisted on shooting in Los Angeles on crisp 35mm film—adding $10,000 per episode to the budget.",
      "When CBS and sponsor Philip Morris balked at the price, Arnaz offered to cut their joint weekly salary by $1,000 across the first 39 episodes in exchange for 100% ownership of the film negatives. Five years later, CBS paid Desilu $4.3 million to buy back syndication rights to the exact reruns executives once called 'yesterday's newspapers.'",
      "Desilu went on to buy RKO Studios' lots—the very studio that had fired Ball as a $50-a-week contract player in the 1930s—and in 1966 studio president Lucille Ball overruled her own board to greenlight Star Trek and Mission: Impossible.",
      "Complete both Lucy & Desilu games (Slots F1 & F2) in the Chrome Jukebox to unlock your free Highlights PDF—or join Backstage/VIP for the full uncut 9-page Archival Dossier!"
    ]
  },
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
      "Want the entire Ultimate Mayberry Compendium PDF free? Complete both Mayberry games (Slots E1 & E2) in the Chrome Jukebox to unlock your free copy!"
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