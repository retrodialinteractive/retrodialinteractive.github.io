// 1. LIVE STRIPE PAYMENT LINKS (PRESERVED)
const STRIPE_CONFIG = {
  backstageBase: "https://buy.stripe.com/eVq14p93eegPaiG1ioew800",
  backstageWithBumps: "https://buy.stripe.com/eVq14p93eegPaiG1ioew800",
  vipBase: "https://buy.stripe.com/dRmfZjeny1u3eyW6CIew801",
  vipWithBumps: "https://buy.stripe.com/dRmfZjeny1u3eyW6CIew801"
};

// SHOP LINK PLACEHOLDERS (dormant — visitors see nothing)
// Larry's plan: build traffic for several months first, join the affiliate
// program later (it requires qualifying sales soon after applying, so
// applying too early risks being dropped). Until then these placeholders
// render NOTHING anywhere: no buttons, no text, no links.
// To activate later: paste each set's affiliate URL into its shop.url
// (or fill SHOP_LINKS.tag and let the generator build search links from
// each set's shop.query), set enabled: true, re-run
// ~/workspace/retrodial/generate-seo-pages.py, and push. The generator
// then adds a shop box with rel="sponsored nofollow noopener" and the
// required affiliate disclosure to each show page.
// Future sets MUST include a shop placeholder like the ones below.
const SHOP_LINKS = {
  enabled: false,
  tag: ""
};

// 2. THEMED COLLECTOR SETS (1 WORD FIND + 1 CROSSWORD + 1 TRIVIA QUIZ = FREE PDF GIFT!)
// Every set MUST declare category + decade + displayName (its permanent shelf)
// and a dormant shop placeholder (see SHOP_LINKS above).
// Larry's matching rule: 6 sets per category per decade — Classic TV, Classic Movies,
// Classic Music x 1950s-1990s x 6 = 90-set target. Classic Gaming is not counted.
// Larry's crossover rule: movies/music/TV connections are mentioned on BOTH sides.
// A set may carry crossovers: [{ setId, note }] — the SEO generator renders a
// "Crossover connections" section on its show page linking each existing target,
// and the target set should carry the reverse entry.
const THEMED_SETS = [
  {
    id: "michael-jackson",
    category: "Classic Music",
    decade: "1980s",
    displayName: "Michael Jackson",
    title: "The Michael Jackson Collection",
    subtitle: "Classic Music (1964\u20132009) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["michael-jackson-wordfind", "michael-jackson-crossword", "michael-jackson-quiz"],
    giftTitle: "Michael Jackson: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/michael-jackson-highlights.pdf",
    shop: { label: "Michael Jackson \u2014 Thriller on vinyl (the best-selling album of all time)", query: "Michael Jackson Thriller vinyl LP", url: "" },
    crossovers: [
      { setId: "footloose", note: "In April 1984 the Footloose soundtrack album reached number one in America, ending Thriller's run at the top \u2014 the small-town dance movie briefly dethroned the biggest album ever made. Bomont on our Classic Movies shelf." }
    ]
  },
  {
    id: "garth-brooks",
    category: "Classic Music",
    decade: "1990s",
    displayName: "Garth Brooks",
    title: "The Garth Brooks Collection",
    subtitle: "Classic Music (1989\u2013present) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["garth-brooks-wordfind", "garth-brooks-crossword", "garth-brooks-quiz"],
    giftTitle: "Garth Brooks: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/garth-brooks-highlights.pdf",
    shop: { label: "Garth Brooks \u2014 greatest hits on vinyl (the Capitol years)", query: "Garth Brooks greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "shania-twain", note: "The two faces of 1990s country crossover \u2014 Shania brought pop polish, Garth brought arena scale, and between them country became America's best-selling genre. The Come On Over singer on our Classic Music shelf." }
    ]
  },
  {
    id: "tlc",
    category: "Classic Music",
    decade: "1990s",
    displayName: "TLC",
    title: "The TLC Collection",
    subtitle: "Classic Music (1991\u2013present) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["tlc-wordfind", "tlc-crossword", "tlc-quiz"],
    giftTitle: "TLC: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/tlc-highlights.pdf",
    shop: { label: "TLC \u2014 greatest hits on vinyl (the LaFace years)", query: "TLC greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "the-supremes", note: "Billboard ranks TLC the second most successful girl group in chart history, behind only the Supremes \u2014 and the best-selling American girl group since them. Diana, Mary, and Florence on our Classic Music shelf." }
    ]
  },
  {
    id: "shania-twain",
    category: "Classic Music",
    decade: "1990s",
    displayName: "Shania Twain",
    title: "The Shania Twain Collection",
    subtitle: "Classic Music (1993\u2013present) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["shania-twain-wordfind", "shania-twain-crossword", "shania-twain-quiz"],
    giftTitle: "Shania Twain: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/shania-twain-highlights.pdf",
    shop: { label: "Shania Twain \u2014 greatest hits on vinyl (the Mercury years)", query: "Shania Twain greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "celine-dion", note: "Two Canadians conquered the 1990s from opposite sides \u2014 C\u00e9line with the ballad, Shania with country-pop \u2014 and both later headlined residencies at the Colosseum at Caesars Palace in Las Vegas. The Heart Will Go On singer on our Classic Music shelf." },
      { setId: "garth-brooks", note: "The two faces of 1990s country crossover \u2014 Shania brought pop polish, Garth brought arena scale, and between them country became America's best-selling genre. The Low Places singer on our Classic Music shelf." },
    ]
  },
  {
    id: "mariah-carey",
    category: "Classic Music",
    decade: "1990s",
    displayName: "Mariah Carey",
    title: "The Mariah Carey Collection",
    subtitle: "Classic Music (1990\u2013present) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["mariah-carey-wordfind", "mariah-carey-crossword", "mariah-carey-quiz"],
    giftTitle: "Mariah Carey: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/mariah-carey-highlights.pdf",
    shop: { label: "Mariah Carey \u2014 greatest hits on vinyl (the Columbia years)", query: "Mariah Carey greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "whitney-houston", note: "The industry cast Mariah as Columbia's answer to Whitney, but in 1998 the supposed rivals sang \u201cWhen You Believe\u201d together for The Prince of Egypt \u2014 and it won the Academy Award for Best Original Song. The Voice on our Classic Music shelf." }
    ]
  },
  {
    id: "ben-hur",
    category: "Classic Movies",
    decade: "1950s",
    displayName: "Ben-Hur",
    title: "The Ben-Hur Collection",
    subtitle: "Classic Movies (1959) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["ben-hur-wordfind", "ben-hur-crossword", "ben-hur-quiz"],
    giftTitle: "Ben-Hur: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/ben-hur-highlights.pdf",
    shop: { label: "Ben-Hur \u2014 on Blu-ray (1959 original; original soundtrack album sold separately)", query: "Ben-Hur 1959 Blu-ray", url: "" },
    crossovers: [
      { setId: "titanic", note: "Ben-Hur won a record eleven Academy Awards in 1960, and the mark stood alone for 38 years until Titanic tied it in 1997. Cameron's ship on our Classic Movies shelf." }
    ]
  },
  {
    id: "lady-and-the-tramp",
    category: "Classic Movies",
    decade: "1950s",
    displayName: "Lady and the Tramp",
    title: "The Lady and the Tramp Collection",
    subtitle: "Classic Movies (1955) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["lady-and-the-tramp-wordfind", "lady-and-the-tramp-crossword", "lady-and-the-tramp-quiz"],
    giftTitle: "Lady and the Tramp: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/lady-and-the-tramp-highlights.pdf",
    shop: { label: "Lady and the Tramp \u2014 on Blu-ray (1955 original; original soundtrack album sold separately)", query: "Lady and the Tramp 1955 Blu-ray", url: "" },
    crossovers: [
      { setId: "toy-story", note: "Animation firsts, forty years apart: Lady and the Tramp was the first animated feature filmed in CinemaScope in 1955, and Toy Story was the first fully computer-animated feature in 1995. Pixar's toys on our Classic Movies shelf." }
    ]
  },
  {
    id: "rear-window",
    category: "Classic Movies",
    decade: "1950s",
    displayName: "Rear Window",
    title: "The Rear Window Collection",
    subtitle: "Classic Movies (1954) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["rear-window-wordfind", "rear-window-crossword", "rear-window-quiz"],
    giftTitle: "Rear Window: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/rear-window-highlights.pdf",
    shop: { label: "Rear Window \u2014 on Blu-ray (Hitchcock's courtyard thriller)", query: "Rear Window 1954 Blu-ray", url: "" },
    crossovers: [
      { setId: "nat-king-cole", note: "Nat King Cole's Mona Lisa drifts across Hitchcock's courtyard from an open window \u2014 the sound of a 1954 New York summer. The King on our Classic Music shelf." }
    ]
  },
  {
    id: "some-like-it-hot",
    category: "Classic Movies",
    decade: "1950s",
    displayName: "Some Like It Hot",
    title: "The Some Like It Hot Collection",
    subtitle: "Classic Movies (1959) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["some-like-it-hot-wordfind", "some-like-it-hot-crossword", "some-like-it-hot-quiz"],
    giftTitle: "Some Like It Hot: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/some-like-it-hot-highlights.pdf",
    shop: { label: "Some Like It Hot \u2014 on Blu-ray (original soundtrack album sold separately)", query: "Some Like It Hot 1959 Blu-ray", url: "" },
    crossovers: [
      { setId: "frank-sinatra", note: "Wilder first wanted Frank Sinatra to play Jerry, the bass player who becomes Daphne \u2014 Sinatra stood him up at lunch, so Jack Lemmon got the role of a lifetime. The Chairman on our Classic Music shelf." }
    ]
  },
  {
    id: "little-richard",
    category: "Classic Music",
    decade: "1950s",
    displayName: "Little Richard",
    title: "The Little Richard Collection",
    subtitle: "Classic Music (1947–2020) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["little-richard-wordfind", "little-richard-crossword", "little-richard-quiz"],
    giftTitle: "Little Richard: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/little-richard-highlights.pdf",
    shop: { label: "Little Richard — greatest hits on vinyl (the Specialty years)", query: "Little Richard greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "the-beatles", note: "The Beatles opened for Little Richard in Hamburg and Britain in 1962, and Paul McCartney's whooping vocal style is a direct tribute — they recorded Long Tall Sally in 1964. The Fab Four on our Classic Music shelf." }
    ]
  },
  {
    id: "nat-king-cole",
    category: "Classic Music",
    decade: "1950s",
    displayName: "Nat King Cole",
    title: "The Nat King Cole Collection",
    subtitle: "Classic Music (1937–1965) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["nat-king-cole-wordfind", "nat-king-cole-crossword", "nat-king-cole-quiz"],
    giftTitle: "Nat King Cole: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/nat-king-cole-highlights.pdf",
    shop: { label: "Nat King Cole — greatest hits on vinyl (the Capitol years)", query: "Nat King Cole greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "frank-sinatra", note: "Capitol labelmates in the 1950s, both arranged by Nelson Riddle — Cole's Unforgettable in 1951, then Sinatra's great Capitol albums. The Chairman on our Classic Music shelf." },
      { setId: "rear-window", note: "Cole's Mona Lisa, a number one hit in 1950, drifts across the courtyard in Hitchcock's Rear Window \u2014 heard from an open window in the 1954 thriller. The courtyard on our Classic Movies shelf." }
    ]
  },
  {
    id: "goldfinger",
    category: "Classic Movies",
    decade: "1960s",
    displayName: "Goldfinger",
    title: "The Goldfinger Collection",
    subtitle: "Classic Movies (1964) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["goldfinger-wordfind", "goldfinger-crossword", "goldfinger-quiz"],
    giftTitle: "Goldfinger: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/goldfinger-highlights.pdf",
    shop: { label: "Goldfinger \u2014 on Blu-ray (original soundtrack album sold separately)", query: "Goldfinger 1964 Blu-ray", url: "" },
    crossovers: [
      { setId: "a-hard-days-night", note: "Margaret Nolan, the gold-painted model in Goldfinger's title sequence, also appears in the Beatles' film \u2014 and Barry's Goldfinger soundtrack album displaced A Hard Day's Night at number one in America. The Beatles on our Classic Movies shelf." }
    ]
  },
  {
    id: "west-side-story",
    category: "Classic Movies",
    decade: "1960s",
    displayName: "West Side Story",
    title: "The West Side Story Collection",
    subtitle: "Classic Movies (1961) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["west-side-story-wordfind", "west-side-story-crossword", "west-side-story-quiz"],
    giftTitle: "West Side Story: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/west-side-story-highlights.pdf",
    shop: { label: "West Side Story \u2014 on Blu-ray (1961 original; original soundtrack album sold separately)", query: "West Side Story 1961 Blu-ray", url: "" },
    crossovers: [
      { setId: "the-sound-of-music", note: "Robert Wise directed both: the Jets and Sharks in 1961, then the von Trapps in 1965 \u2014 two Best Picture winners in four years. The hills on our Classic Movies shelf." }
    ]
  },
  {
    id: "american-graffiti",
    category: "Classic Movies",
    decade: "1970s",
    displayName: "American Graffiti",
    title: "The American Graffiti Collection",
    subtitle: "Classic Movies (1973) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["american-graffiti-wordfind", "american-graffiti-crossword", "american-graffiti-quiz"],
    giftTitle: "American Graffiti: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/american-graffiti-highlights.pdf",
    shop: { label: "American Graffiti \u2014 on Blu-ray (41 Original Hits soundtrack album sold separately)", query: "American Graffiti 1973 Blu-ray", url: "" },
    crossovers: [
      { setId: "happy-days", note: "Ron Howard went straight from Steve Bolander's last night in Modesto to Richie Cunningham: ABC revived its shelved Happy Days pilot and styled it to echo this film. The sitcom on our Classic TV shelf." },
      { setId: "buddy-holly", note: "Buddy Holly sings twice on the soundtrack \u2014 That'll Be the Day and Maybe Baby \u2014 among 42 original hits Lucas licensed from his own record collection. The singer on our Classic Music shelf." }
    ]
  },
  {
    id: "rocky",
    category: "Classic Movies",
    decade: "1970s",
    displayName: "Rocky",
    title: "The Rocky Collection",
    subtitle: "Classic Movies (1976) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["rocky-wordfind", "rocky-crossword", "rocky-quiz"],
    giftTitle: "Rocky: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/rocky-highlights.pdf",
    shop: { label: "Rocky \u2014 on 4K Ultra HD/Blu-ray (original soundtrack album sold separately)", query: "Rocky 1976 4K Ultra HD Blu-ray", url: "" }
  },
  {
    id: "queen",
    category: "Classic Music",
    decade: "1970s",
    displayName: "Queen",
    title: "The Queen Collection",
    subtitle: "Classic Music (1970\u2013present) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["queen-wordfind", "queen-crossword", "queen-quiz"],
    giftTitle: "Queen: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/queen-highlights.pdf",
    shop: { label: "Queen \u2014 greatest hits on vinyl (the EMI years)", query: "Queen greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "abba", note: "ABBA's Mamma Mia ended Bohemian Rhapsody's nine-week run at number one in Britain in January 1976 \u2014 the two bands now share our Classic Music shelf." }
    ]
  },
  {
    id: "abba",
    category: "Classic Music",
    decade: "1970s",
    displayName: "ABBA",
    title: "The ABBA Collection",
    subtitle: "Classic Music (1972\u2013present) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["abba-wordfind", "abba-crossword", "abba-quiz"],
    giftTitle: "ABBA: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/abba-highlights.pdf",
    shop: { label: "ABBA \u2014 greatest hits on vinyl (the Polar years)", query: "ABBA greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "queen", note: "Mamma Mia knocked Queen's Bohemian Rhapsody off number one in Britain after nine weeks, in January 1976 \u2014 Queen hold their own set on this shelf." }
    ]
  },
  {
    id: "eagles",
    category: "Classic Music",
    decade: "1970s",
    displayName: "Eagles",
    title: "The Eagles Collection",
    subtitle: "Classic Music (1971\u2013present) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["eagles-wordfind", "eagles-crossword", "eagles-quiz"],
    giftTitle: "Eagles: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/eagles-highlights.pdf",
    shop: { label: "Eagles \u2014 greatest hits on vinyl (the Asylum years)", query: "Eagles greatest hits vinyl LP", url: "" }
  },
  {
    id: "aretha-franklin",
    category: "Classic Music",
    decade: "1960s",
    displayName: "Aretha Franklin",
    title: "The Aretha Franklin Collection",
    subtitle: "Classic Music (1956\u20132018) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["aretha-franklin-wordfind", "aretha-franklin-crossword", "aretha-franklin-quiz"],
    giftTitle: "Aretha Franklin: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/aretha-franklin-highlights.pdf",
    shop: { label: "Aretha Franklin \u2014 greatest hits on vinyl (the Atlantic years)", query: "Aretha Franklin greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "whitney-houston", note: "Whitney's mother, Cissy Houston, sang backup behind Aretha on the Atlantic sessions \u2014 and Clive Davis, who revived Aretha at Arista in 1980, signed Whitney three years later. The heir on our Classic Music shelf." }
    ]
  },
  {
    id: "the-bodyguard",
    category: "Classic Movies",
    decade: "1990s",
    displayName: "The Bodyguard",
    title: "The Bodyguard Collection",
    subtitle: "Classic Movies (1992) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["the-bodyguard-wordfind", "the-bodyguard-crossword", "the-bodyguard-quiz"],
    giftTitle: "The Bodyguard: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/the-bodyguard-highlights.pdf",
    shop: { label: "The Bodyguard — on Blu-ray (original soundtrack album sold separately)", query: "The Bodyguard 1992 Blu-ray", url: "" },
    crossovers: [
      { setId: "whitney-houston", note: "Whitney's first film role and her peak: six soundtrack performances, a 14-week number one, and the best-selling soundtrack album of all time. The singer on our Classic Music shelf." }
    ]
  },
  {
    id: "whitney-houston",
    category: "Classic Music",
    decade: "1990s",
    displayName: "Whitney Houston",
    title: "The Whitney Houston Collection",
    subtitle: "Classic Music (1985\u20132012) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["whitney-houston-wordfind", "whitney-houston-crossword", "whitney-houston-quiz"],
    giftTitle: "Whitney Houston: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/whitney-houston-highlights.pdf",
    shop: { label: "Whitney Houston \u2014 greatest hits on vinyl (the Arista years)", query: "Whitney Houston greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "aretha-franklin", note: "Whitney's mother, Cissy Houston, sang backup behind Aretha Franklin on the Atlantic sessions, and Aretha was close enough to the family to be called Aunt Ree. The Queen on our Classic Music shelf." },
      { setId: "mariah-carey", note: "Columbia signed Mariah Carey in 1988 as its answer to Whitney, but in 1998 the two supposed rivals sang \u201cWhen You Believe\u201d together for The Prince of Egypt \u2014 and it won the Academy Award for Best Original Song. The Butterfly on our Classic Music shelf." },
      { setId: "the-bodyguard", note: "Kevin Costner picked Dolly Parton's farewell song and insisted Whitney open it with her voice completely unaccompanied \u2014 nearly a minute with no band at all. Fourteen weeks at number one later, it was the best-selling single by a female artist in history. The movie holds its own set on our Classic Movies shelf." }
    ]
  },
  {
    id: "toy-story",
    category: "Classic Movies",
    decade: "1990s",
    displayName: "Toy Story",
    title: "The Toy Story Collection",
    subtitle: "Classic Movies (1995) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["toy-story-wordfind", "toy-story-crossword", "toy-story-quiz"],
    giftTitle: "Toy Story: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/toy-story-highlights.pdf",
    shop: { label: "Toy Story — on 4K Ultra HD/Blu-ray (original soundtrack album sold separately)", query: "Toy Story 1995 4K Ultra HD Blu-ray", url: "" },
    crossovers: [
      { setId: "lady-and-the-tramp", note: "Animation firsts, forty years apart: Toy Story was the first fully computer-animated feature in 1995, and Lady and the Tramp was the first animated feature filmed in CinemaScope in 1955. Disney\u2019s two dogs on our Classic Movies shelf." }
    ]
  },
  {
    id: "forrest-gump",
    category: "Classic Movies",
    decade: "1990s",
    displayName: "Forrest Gump",
    title: "The Forrest Gump Collection",
    subtitle: "Classic Movies (1994) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["forrest-gump-wordfind", "forrest-gump-crossword", "forrest-gump-quiz"],
    giftTitle: "Forrest Gump: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/forrest-gump-highlights.pdf",
    shop: { label: "Forrest Gump — on 4K Ultra HD/Blu-ray (soundtrack album sold separately; Alan Silvestri score album separate again)", query: "Forrest Gump 1994 4K Ultra HD Blu-ray", url: "" },
    crossovers: [
      { setId: "fleetwood-mac", note: "\"Go Your Own Way\" carries Forrest through the seventies on one of the best-selling film albums ever made — Lindsey Buckingham's farewell to Stevie Nicks, on the band's own Classic Music shelf." }
    ]
  },
  {
    id: "jurassic-park",
    category: "Classic Movies",
    decade: "1990s",
    displayName: "Jurassic Park",
    title: "The Jurassic Park Collection",
    subtitle: "Classic Movies (1993) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["jurassic-park-wordfind", "jurassic-park-crossword", "jurassic-park-quiz"],
    giftTitle: "Jurassic Park: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/jurassic-park-highlights.pdf",
    shop: { label: "Jurassic Park — on 4K Ultra HD/Blu-ray (original soundtrack album sold separately)", query: "Jurassic Park 1993 4K Ultra HD Blu-ray", url: "" },
    crossovers: [
      { setId: "star-wars", note: "John Williams wrote both scores — the London Symphony fanfare that launched that galaxy in 1977 and the dinosaur wonder of 1993. One composer, two shelves, sixteen years apart." }
    ]
  },
  {
    id: "elton-john",
    category: "Classic Music",
    decade: "1970s",
    displayName: "Elton John",
    title: "The Elton John Collection",
    subtitle: "Classic Music (1969–present) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["elton-john-wordfind", "elton-john-crossword", "elton-john-quiz"],
    giftTitle: "Elton John: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/elton-john-highlights.pdf",
    shop: { label: "Elton John — greatest hits on vinyl (the DJM and Rocket years)", query: "Elton John greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "the-lion-king", note: "Tim Rice brought Elton to Disney's Pride Lands, and together they wrote “Circle of Life,” “Hakuna Matata,” and the Oscar-winning “Can You Feel the Love Tonight.” The film on our Classic Movies shelf." }
    ]
  },
  {
    id: "the-lion-king",
    category: "Classic Movies",
    decade: "1990s",
    displayName: "The Lion King",
    title: "The Lion King Collection",
    subtitle: "Classic Movies (1994) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["the-lion-king-wordfind", "the-lion-king-crossword", "the-lion-king-quiz"],
    giftTitle: "The Lion King: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/the-lion-king-highlights.pdf",
    shop: { label: "The Lion King — on 4K Ultra HD/Blu-ray (original soundtrack album sold separately)", query: "The Lion King 1994 4K Ultra HD Blu-ray", url: "" },
    crossovers: [
      { setId: "elton-john", note: "Elton John wrote the songs with lyricist Tim Rice — “Circle of Life,” “Hakuna Matata,” and the Oscar-winning “Can You Feel the Love Tonight.” The singer on our Classic Music shelf." }
    ]
  },
  {
    id: "celine-dion",
    category: "Classic Music",
    decade: "1990s",
    displayName: "Céline Dion",
    title: "The Céline Dion Collection",
    subtitle: "Classic Music (1981–present) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["celine-dion-wordfind", "celine-dion-crossword", "celine-dion-quiz"],
    giftTitle: "Céline Dion: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/celine-dion-highlights.pdf",
    shop: { label: "Céline Dion — greatest hits on vinyl (the Falling Into You and Let's Talk About Love years)", query: "Celine Dion greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "titanic", note: "James Horner and Will Jennings wrote “My Heart Will Go On” from the film's love theme, and Céline sang it over the closing credits — the best-selling single of 1998 and an Oscar winner. The movie on our Classic Movies shelf." },
      { setId: "shania-twain", note: "Two Canadians conquered the 1990s from opposite sides — Céline with the ballad, Shania with country-pop — and both later headlined residencies at the Colosseum at Caesars Palace in Las Vegas. The Come On Over singer on our Classic Music shelf." }
    ]
  },
  {
    id: "titanic",
    category: "Classic Movies",
    decade: "1990s",
    displayName: "Titanic",
    title: "The Titanic Collection",
    subtitle: "Classic Movies (1997) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["titanic-wordfind", "titanic-crossword", "titanic-quiz"],
    giftTitle: "Titanic: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/titanic-highlights.pdf",
    shop: { label: "Titanic — on 4K Ultra HD/Blu-ray (original soundtrack album sold separately)", query: "Titanic 1997 4K Ultra HD Blu-ray", url: "" },
    crossovers: [
      { setId: "celine-dion", note: "James Horner and Will Jennings turned the film's love theme into “My Heart Will Go On” for Céline Dion — the best-selling single of 1998, and the signature hit of her career. The singer on our Classic Music shelf." },
      { setId: "ben-hur", note: "Titanic won eleven Academy Awards, tying the record Ben-Hur set in 1960 and held alone for 38 years. Wyler's epic on our Classic Movies shelf." }
    ]
  },
  {
    id: "bon-jovi",
    category: "Classic Music",
    decade: "1980s",
    displayName: "Bon Jovi",
    title: "The Bon Jovi Collection",
    subtitle: "Classic Music (1983\u2013present) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["bon-jovi-wordfind", "bon-jovi-crossword", "bon-jovi-quiz"],
    giftTitle: "Bon Jovi: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/bon-jovi-highlights.pdf",
    shop: { label: "Bon Jovi \u2014 greatest hits on vinyl (the Slippery When Wet and New Jersey years)", query: "Bon Jovi greatest hits vinyl LP", url: "" }
  },
  {
    id: "prince",
    category: "Classic Music",
    decade: "1980s",
    displayName: "Prince",
    title: "The Prince Collection",
    subtitle: "Classic Music (1978\u20132016) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["prince-wordfind", "prince-crossword", "prince-quiz"],
    giftTitle: "Prince: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/prince-highlights.pdf",
    shop: { label: "Prince \u2014 greatest hits on vinyl (the Warner Bros. years)", query: "Prince greatest hits vinyl LP", url: "" }
  },
  {
    id: "madonna",
    category: "Classic Music",
    decade: "1980s",
    displayName: "Madonna",
    title: "The Madonna Collection",
    subtitle: "Classic Music (1983\u2013present) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["madonna-wordfind", "madonna-crossword", "madonna-quiz"],
    giftTitle: "Madonna: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/madonna-highlights.pdf",
    shop: { label: "Madonna \u2014 greatest hits on vinyl (the Sire and Warner years)", query: "Madonna greatest hits vinyl LP", url: "" }
  },
  {
    id: "simon-and-garfunkel",
    category: "Classic Music",
    decade: "1960s",
    displayName: "Simon & Garfunkel",
    title: "The Simon & Garfunkel Collection",
    subtitle: "Classic Music (1957\u20131970) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["simon-and-garfunkel-wordfind", "simon-and-garfunkel-crossword", "simon-and-garfunkel-quiz"],
    giftTitle: "Simon & Garfunkel: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/simon-and-garfunkel-highlights.pdf",
    shop: { label: "Simon & Garfunkel \u2014 greatest hits on vinyl (the five studio albums and Central Park)", query: "Simon and Garfunkel greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "the-graduate", note: "Mike Nichols licensed their records as Benjamin Braddock's inner voice, and Paul Simon finished \u201cMrs. Robinson\u201d for the film \u2014 the first rock song to win the Grammy for Record of the Year. The movie on our Classic Movies shelf." }
    ]
  },
  {
    id: "the-graduate",
    category: "Classic Movies",
    decade: "1960s",
    displayName: "The Graduate",
    title: "The Graduate Collection",
    subtitle: "Classic Movies (1967) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["the-graduate-wordfind", "the-graduate-crossword", "the-graduate-quiz"],
    giftTitle: "The Graduate: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/the-graduate-highlights.pdf",
    shop: { label: "The Graduate \u2014 on Blu-ray (original soundtrack album sold separately)", query: "The Graduate 1967 Blu-ray", url: "" },
    crossovers: [
      { setId: "simon-and-garfunkel", note: "Mike Nichols licensed Simon & Garfunkel's records as Benjamin's inner voice, and Paul Simon finished \u201cMrs. Robinson\u201d for the film \u2014 it became the first rock song to win the Grammy for Record of the Year. The duo on our Classic Music shelf." }
    ]
  },
  {
    id: "the-beach-boys",
    category: "Classic Music",
    decade: "1960s",
    displayName: "The Beach Boys",
    title: "The Beach Boys Collection",
    subtitle: "Classic Music (1961\u2013present) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["the-beach-boys-wordfind", "the-beach-boys-crossword", "the-beach-boys-quiz"],
    giftTitle: "The Beach Boys: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/the-beach-boys-highlights.pdf",
    shop: { label: "The Beach Boys \u2014 greatest hits on vinyl (the surf years and Pet Sounds)", query: "The Beach Boys greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "the-beatles", note: "Brian Wilson made Pet Sounds to beat Rubber Soul; Paul McCartney said Pet Sounds inspired Sgt. Pepper and called \u201cGod Only Knows\u201d the greatest song ever written. The rivals on this same shelf." },
      { setId: "full-house", note: "In November 1988 the Beach Boys sang \u201cKokomo\u201d in the Tanner living room, in the Full House episode \u201cBeach Boy Bingo\u201d \u2014 John Stamos, their longtime onstage guest, brought them on. The sitcom on our Classic TV shelf." }
    ]
  },
  {
    id: "the-rolling-stones",
    category: "Classic Music",
    decade: "1960s",
    displayName: "The Rolling Stones",
    title: "The Rolling Stones Collection",
    subtitle: "Classic Music (1962\u2013present) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["the-rolling-stones-wordfind", "the-rolling-stones-crossword", "the-rolling-stones-quiz"],
    giftTitle: "The Rolling Stones: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/the-rolling-stones-highlights.pdf",
    shop: { label: "The Rolling Stones \u2014 greatest hits on vinyl (the Decca and Rolling Stones Records years)", query: "The Rolling Stones greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "the-beatles", note: "The famous rivalry began as friendship: Lennon and McCartney gave the Stones \"I Wanna Be Your Man,\" their first British Top 20 hit, and Paul McCartney played bass on their 2023 album. The friends on this same shelf." }
    ]
  },
  {
    id: "frank-sinatra",
    category: "Classic Music",
    decade: "1950s",
    displayName: "Frank Sinatra",
    title: "The Frank Sinatra Collection",
    subtitle: "Classic Music (1935\u20131995) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["frank-sinatra-wordfind", "frank-sinatra-crossword", "frank-sinatra-quiz"],
    giftTitle: "Frank Sinatra: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/frank-sinatra-highlights.pdf",
    shop: { label: "Frank Sinatra \u2014 greatest hits on vinyl (the Capitol and Reprise years)", query: "Frank Sinatra greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "nat-king-cole", note: "Capitol labelmates in the 1950s, both arranged by Nelson Riddle \u2014 and Capitol's Hollywood tower was called the house that Nat built, on the strength of Cole's sales. The King on our Classic Music shelf." },
      { setId: "some-like-it-hot", note: "Billy Wilder wanted Sinatra to play Jerry/Daphne in Some Like It Hot \u2014 Sinatra never showed for their lunch, and Jack Lemmon took the role instead. The farce on our Classic Movies shelf." }
    ]
  },
  {
    id: "singin-in-the-rain",
    category: "Classic Movies",
    decade: "1950s",
    displayName: "Singin' in the Rain",
    title: "The Singin' in the Rain Collection",
    subtitle: "Classic Movies (1952) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["singin-in-the-rain-wordfind", "singin-in-the-rain-crossword", "singin-in-the-rain-quiz"],
    giftTitle: "Singin' in the Rain: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/singin-in-the-rain-highlights.pdf",
    shop: { label: "Singin' in the Rain \u2014 on 4K Ultra HD/Blu-ray (original soundtrack album sold separately)", query: "Singin in the Rain 1952 4K Ultra HD Blu-ray", url: "" }
  },
  {
    id: "chuck-berry",
    category: "Classic Music",
    decade: "1950s",
    displayName: "Chuck Berry",
    title: "The Chuck Berry Collection",
    subtitle: "Classic Music (1955\u20132017) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["chuck-berry-wordfind", "chuck-berry-crossword", "chuck-berry-quiz"],
    giftTitle: "Chuck Berry: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/chuck-berry-highlights.pdf",
    shop: { label: "Chuck Berry \u2014 greatest hits on vinyl (the Chess Records years)", query: "Chuck Berry greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "back-to-the-future", note: "At the 1955 school dance, Marty McFly plays \"Johnny B. Goode\" three years early while Marvin Berry phones his cousin Chuck to hear that new sound. The movie on our Classic Movies shelf, built on this man's song." },
      { setId: "the-beatles", note: "The Beatles covered Berry more than any other writer \u2014 \"Roll Over Beethoven,\" \"Rock and Roll Music,\" and a stack more. Lennon said if you gave rock and roll another name, you might call it Chuck Berry. The students on our 1960s shelf." }
    ]
  },
  {
    id: "mary-poppins",
    category: "Classic Movies",
    decade: "1960s",
    displayName: "Mary Poppins",
    title: "The Mary Poppins Collection",
    subtitle: "Classic Movies (1964) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["mary-poppins-wordfind", "mary-poppins-crossword", "mary-poppins-quiz"],
    giftTitle: "Mary Poppins: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/mary-poppins-highlights.pdf",
    shop: { label: "Mary Poppins — on Blu-ray (original soundtrack album sold separately)", query: "Mary Poppins 1964 Blu-ray", url: "" },
    crossovers: [
      { setId: "the-sound-of-music", note: "Julie Andrews won her Oscar as Mary Poppins the same year she filmed Maria — two governesses, one voice, back to back. The abbey and the Alps are on this same shelf." },
      { setId: "dick-van-dyke", note: "Bert the chimney sweep was Rob Petrie the rest of the week — Dick Van Dyke holds his own set on our Classic TV shelf, ottoman trip and all." }
    ]
  },
  {
    id: "the-sound-of-music",
    category: "Classic Movies",
    decade: "1960s",
    displayName: "The Sound of Music",
    title: "The Sound of Music Collection",
    subtitle: "Classic Movies (1965) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["the-sound-of-music-wordfind", "the-sound-of-music-crossword", "the-sound-of-music-quiz"],
    giftTitle: "The Sound of Music: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/the-sound-of-music-highlights.pdf",
    shop: { label: "The Sound of Music — on 4K Ultra HD/Blu-ray (original soundtrack album sold separately)", query: "The Sound of Music 1965 4K Ultra HD Blu-ray", url: "" },
    crossovers: [
      { setId: "west-side-story", note: "Robert Wise directed both: the Jets and Sharks in 1961, then the von Trapps in 1965 \u2014 two Best Picture winners in four years. The gangs on our Classic Movies shelf." },
      { setId: "mary-poppins", note: "Julie Andrews filmed Maria the same year she won the Oscar as Mary Poppins — two governesses, one voice, back to back. The nanny on our Classic Movies shelf, practically perfect in every way." }
    ]
  },
  {
    id: "the-supremes",
    category: "Classic Music",
    decade: "1960s",
    displayName: "The Supremes",
    title: "The Supremes Collection",
    subtitle: "Classic Music (1959–1977) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["the-supremes-wordfind", "the-supremes-crossword", "the-supremes-quiz"],
    giftTitle: "The Supremes: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/the-supremes-highlights.pdf",
    shop: { label: "The Supremes — greatest hits on vinyl (the Holland-Dozier-Holland years)", query: "The Supremes greatest hits vinyl", url: "" },
    crossovers: [
      { setId: "tlc", note: "Thirty years later, TLC became the best-selling American girl group since the Supremes \u2014 Billboard still ranks the Supremes first, TLC second. T-Boz, Left Eye, and Chilli on our Classic Music shelf." }
    ]
  },
  {
    id: "a-hard-days-night",
    category: "Classic Movies",
    decade: "1960s",
    displayName: "A Hard Day's Night",
    title: "The A Hard Day's Night Collection",
    subtitle: "Classic Movies (1964) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["a-hard-days-night-wordfind", "a-hard-days-night-crossword", "a-hard-days-night-quiz"],
    giftTitle: "A Hard Day's Night: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/a-hard-days-night-highlights.pdf",
    shop: { label: "A Hard Day's Night — on Blu-ray (Criterion restoration; original soundtrack album sold separately)", query: "A Hard Day's Night 1964 Criterion Blu-ray", url: "" },
    crossovers: [
      { setId: "goldfinger", note: "Margaret Nolan, glimpsed in the casino scene here, is the gold-painted model in Goldfinger's title sequence \u2014 and Barry's Goldfinger album displaced this soundtrack at number one in America in 1965. Bond on our Classic Movies shelf." },
      { setId: "the-beatles", note: "The band on our Classic Music shelf, playing themselves at the height of Beatlemania — Liverpool, Hamburg, Sullivan, and the rooftop. Watch the day in the life, then play the records." }
    ]
  },
  {
    id: "the-beatles",
    category: "Classic Music",
    decade: "1960s",
    displayName: "The Beatles",
    title: "The Beatles Collection",
    subtitle: "Classic Music (1960\u20131970) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["the-beatles-wordfind", "the-beatles-crossword", "the-beatles-quiz"],
    giftTitle: "The Beatles: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/the-beatles-highlights.pdf",
    shop: { label: "The Beatles \u2014 studio albums vinyl box set (the UK catalogue, mono and stereo editions sold separately)", query: "The Beatles vinyl box set studio albums", url: "" },
    crossovers: [
      { setId: "little-richard", note: "Before Beatlemania, the Beatles opened for Little Richard in Hamburg and Britain in 1962, and Paul McCartney copied his whooping scream — they cut Long Tall Sally in 1964. The architect on our Classic Music shelf." },
      { setId: "a-hard-days-night", note: "Their first film, shot in black and white in a matter of weeks in 1964, captured Beatlemania at full scream \u2014 the band on our Classic Movies shelf, playing themselves. Play the records, then watch the day in the life." },
      { setId: "chuck-berry", note: "The Beatles covered Berry more than any other writer \u2014 \"Roll Over Beethoven,\" \"Rock and Roll Music,\" and a stack more. The teacher on our Classic Music \u00b7 1950s shelf." },
      { setId: "the-rolling-stones", note: "Lennon and McCartney gave the Stones \"I Wanna Be Your Man,\" their first British Top 20 hit \u2014 the rivalry was always part friendship, and McCartney played bass on their 2023 album. The anti-Beatles on this same shelf." },
      { setId: "the-beach-boys", note: "Brian Wilson made Pet Sounds to beat Rubber Soul; McCartney said Pet Sounds inspired Sgt. Pepper and called \u201cGod Only Knows\u201d the greatest song ever written. The California rivals on this same shelf." }
    ]
  },
  {
    id: "grease",
    category: "Classic Movies",
    decade: "1970s",
    displayName: "Grease",
    title: "The Grease Collection",
    subtitle: "Classic Movies (1978) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["grease-wordfind", "grease-crossword", "grease-quiz"],
    giftTitle: "Grease: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/grease-highlights.pdf",
    shop: { label: "Grease \u2014 on 4K Ultra HD/Blu-ray (original soundtrack album sold separately)", query: "Grease 1978 4K Ultra HD Blu-ray", url: "" },
    crossovers: [
      { setId: "bee-gees", note: "Barry Gibb wrote the Grease title song for Frankie Valli, a number one in the summer of 1978. The brothers on our Classic Music shelf, one songwriting family behind two giant soundtracks." },
      { setId: "saturday-night-fever", note: "Travolta danced from Tony Manero to Danny Zuko in six months, and Paramount later paired the PG Fever with Grease as a double feature. Two dance floors, one star." }
    ]
  },
  {
    id: "saturday-night-fever",
    category: "Classic Movies",
    decade: "1970s",
    displayName: "Saturday Night Fever",
    title: "The Saturday Night Fever Collection",
    subtitle: "Classic Movies (1977) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["saturday-night-fever-wordfind", "saturday-night-fever-crossword", "saturday-night-fever-quiz"],
    giftTitle: "Saturday Night Fever: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/saturday-night-fever-highlights.pdf",
    shop: { label: "Saturday Night Fever \u2014 on 4K Ultra HD/Blu-ray (original soundtrack album sold separately)", query: "Saturday Night Fever 1977 4K Ultra HD Blu-ray", url: "" },
    crossovers: [
      { setId: "bee-gees", note: "The Bee Gees wrote the Fever songs in a French chateau without ever visiting the set \u2014 and the soundtrack spent 24 weeks at number one. The brothers on our Classic Music shelf." },
      { setId: "grease", note: "Paramount later paired the PG Fever with Grease as a Travolta double feature, and Barry Gibb wrote the Grease title song for Frankie Valli. One star, one songwriter, two dance floors." }
    ]
  },
  {
    id: "bee-gees",
    category: "Classic Music",
    decade: "1970s",
    displayName: "Bee Gees",
    title: "The Bee Gees Collection",
    subtitle: "Classic Music (1958\u20132003) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["bee-gees-wordfind", "bee-gees-crossword", "bee-gees-quiz"],
    giftTitle: "Bee Gees: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/bee-gees-highlights.pdf",
    shop: { label: "Bee Gees \u2014 greatest hits on vinyl (the harmony years and the Fever years)", query: "Bee Gees greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "saturday-night-fever", note: "The brothers wrote the Fever songs in a French chateau without ever visiting the set \u2014 and the soundtrack spent 24 weeks at number one. The dance floor on our Classic Movies shelf." },
      { setId: "grease", note: "Barry Gibb wrote the Grease title song for Frankie Valli, a number one in the summer of 1978 \u2014 two of the biggest movie soundtracks ever, back to back, from one songwriting family." }
    ]
  },
  {
    id: "jailhouse-rock",
    category: "Classic Movies",
    decade: "1950s",
    displayName: "Jailhouse Rock",
    title: "The Jailhouse Rock Collection",
    subtitle: "Classic Movies (1957) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["jailhouse-rock-wordfind", "jailhouse-rock-crossword", "jailhouse-rock-quiz"],
    giftTitle: "Jailhouse Rock: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/jailhouse-rock-highlights.pdf",
    shop: { label: "Jailhouse Rock \u2014 on Blu-ray (no original soundtrack LP was ever issued \u2014 the 1957 songs came out as a five-song EP)", query: "Jailhouse Rock 1957 Blu-ray Elvis Presley", url: "" },
    crossovers: [
      { setId: "elvis-presley", note: "Elvis's third film and his best \u2014 the singer on our Classic Music shelf, in the cell-block number that invented the music video. Play the King, then play the convict." }
    ]
  },
  {
    id: "elvis-presley",
    category: "Classic Music",
    decade: "1950s",
    displayName: "Elvis Presley",
    title: "The Elvis Presley Collection",
    subtitle: "Classic Music (1954\u20131977) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["elvis-presley-wordfind", "elvis-presley-crossword", "elvis-presley-quiz"],
    giftTitle: "Elvis Presley: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/elvis-presley-highlights.pdf",
    shop: { label: "Elvis Presley \u2014 greatest hits on vinyl (the Sun, RCA and comeback years)", query: "Elvis Presley greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "jailhouse-rock", note: "Elvis's third film and his best \u2014 the 1957 prison musical whose title-song number turned a cell block into a stage. The King on the Classic Movies shelf." },
      { setId: "buddy-holly", note: "In Lubbock in 1955, a high-school senior named Buddy Holly opened for Elvis three times and shifted from country to rock and roll. Holly later said that without Elvis Presley, none of them would have made it." }
    ]
  },
  {
    id: "kenny-loggins",
    category: "Classic Music",
    decade: "1980s",
    displayName: "Kenny Loggins",
    title: "The Kenny Loggins Collection",
    subtitle: "Classic Music (1971\u2013present) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["kenny-loggins-wordfind", "kenny-loggins-crossword", "kenny-loggins-quiz"],
    giftTitle: "Kenny Loggins: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/kenny-loggins-highlights.pdf",
    shop: { label: "Kenny Loggins \u2014 greatest hits on vinyl (the solo and soundtrack years)", query: "Kenny Loggins greatest hits vinyl LP", url: "" },
    crossovers: [
      { setId: "footloose", note: "Loggins co-wrote and sang the Footloose title song \u2014 his only number-one single, recorded around broken ribs \u2014 plus \"I'm Free (Heaven Helps the Man).\" The film that crowned the king of the movie soundtrack." },
      { setId: "top-gun", note: "Two years after Footloose, Loggins sang \"Danger Zone\" over Top Gun's carrier launches and \"Playing with the Boys\" over the volleyball game \u2014 and sang it again into Maverick in 2022. One singer, two shelves." }
    ]
  },
  {
    id: "footloose",
    category: "Classic Movies",
    decade: "1980s",
    displayName: "Footloose",
    title: "The Footloose Collection",
    subtitle: "Classic Movies (1984) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["footloose-wordfind", "footloose-crossword", "footloose-quiz"],
    giftTitle: "Footloose: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/footloose-highlights.pdf",
    shop: { label: "Footloose \u2014 on Blu-ray (original soundtrack album sold separately)", query: "Footloose 1984 Blu-ray", url: "" },
    crossovers: [
      { setId: "michael-jackson", note: "In April 1984 this film's soundtrack album reached number one in America, ending Thriller's run at the top \u2014 the small-town dance movie briefly dethroned the biggest album ever made. The Thriller singer on our Classic Music shelf." },
      { setId: "kenny-loggins", note: "Kenny Loggins co-wrote and sang this film's title song \u2014 his only number-one single \u2014 plus \"I'm Free (Heaven Helps the Man).\" Two years later he sang \"Danger Zone\" for Top Gun. One singer, two shelves." }
    ]
  },
  {
    id: "ghostbusters",
    category: "Classic Movies",
    decade: "1980s",
    displayName: "Ghostbusters",
    title: "The Ghostbusters Collection",
    subtitle: "Classic Movies (1984) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["ghostbusters-wordfind", "ghostbusters-crossword", "ghostbusters-quiz"],
    giftTitle: "Ghostbusters: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/ghostbusters-highlights.pdf",
    shop: { label: "Ghostbusters \u2014 on 4K Ultra HD/Blu-ray (song soundtrack album and Elmer Bernstein score sold separately)", query: "Ghostbusters 1984 4K Ultra HD Blu-ray", url: "" },
    crossovers: [
      { setId: "huey-lewis", note: "Huey Lewis was asked to write this film's theme but was committed to Back to the Future; his \"I Want a New Drug\" was the temp track in the edit, and Ray Parker Jr.'s number-one theme led to a lawsuit settled out of court in 1985. The other door into the Huey Lewis story." }
    ]
  },
  {
    id: "top-gun",
    category: "Classic Movies",
    decade: "1980s",
    displayName: "Top Gun",
    title: "The Top Gun Collection",
    subtitle: "Classic Movies (1986) \u00b7 Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["top-gun-wordfind", "top-gun-crossword", "top-gun-quiz"],
    giftTitle: "Top Gun: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/top-gun-highlights.pdf",
    shop: { label: "Top Gun \u2014 on 4K Ultra HD/Blu-ray (original soundtrack album sold separately)", query: "Top Gun 1986 4K Ultra HD Blu-ray", url: "" },
    crossovers: [
      { setId: "kenny-loggins", note: "Kenny Loggins sings two songs in this film \u2014 \"Danger Zone\" over the carrier launches and \"Playing with the Boys\" over the volleyball game \u2014 the same voice that carried Footloose. One singer, two shelves." }
    ]
  },
  {
    id: "back-to-the-future",
    category: "Classic Movies",
    decade: "1980s",
    displayName: "Back to the Future",
    title: "The Back to the Future Collection",
    subtitle: "Classic Movies (1985) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["back-to-the-future-wordfind", "back-to-the-future-crossword", "back-to-the-future-quiz"],
    giftTitle: "Back to the Future: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/back-to-the-future-highlights.pdf",
    shop: { label: "Back to the Future — The Ultimate Trilogy on 4K Ultra HD/Blu-ray (all three films; original soundtrack album sold separately)", query: "Back to the Future ultimate trilogy 4K Ultra HD Blu-ray", url: "" },
    crossovers: [
      { setId: "huey-lewis", note: "Huey Lewis and the News wrote two songs for this film — \"The Power of Love,\" their first number one, and \"Back in Time\" — and Lewis himself plays the audition judge who tells Marty's band they are just too darn loud." },
      { setId: "chuck-berry", note: "Marty plays \"Johnny B. Goode\" at the 1955 dance while Marvin Berry phones his cousin Chuck \u2014 the guitarist on our Classic Music shelf whose 1958 song the whole joke is built on." }
    ]
  },
  {
    id: "star-wars",
    category: "Classic Movies",
    decade: "1970s",
    displayName: "Star Wars",
    title: "The Star Wars Collection",
    subtitle: "Classic Movies (1977) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["star-wars-wordfind", "star-wars-crossword", "star-wars-quiz"],
    giftTitle: "Star Wars: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/star-wars-highlights.pdf",
    shop: { label: "Star Wars — Original Trilogy on 4K Ultra HD/Blu-ray (revised Special Edition versions; the unaltered 1977 cut has no official HD disc — restored original returns to theaters Feb 2027)", query: "Star Wars original trilogy 4K Ultra HD Blu-ray", url: "" },
    crossovers: [
      { setId: "jurassic-park", note: "John Williams wrote both scores — the London Symphony fanfare that launched this galaxy in 1977 and the dinosaur wonder of 1993. One composer, two shelves, sixteen years apart." }
    ]
  },
  {
    id: "fleetwood-mac",
    category: "Classic Music",
    decade: "1970s",
    displayName: "Fleetwood Mac",
    title: "The Fleetwood Mac Collection",
    subtitle: "Classic Music (1967–2022) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["fleetwood-mac-wordfind", "fleetwood-mac-crossword", "fleetwood-mac-quiz"],
    giftTitle: "Fleetwood Mac: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/fleetwood-mac-highlights.pdf",
    shop: { label: "Fleetwood Mac — Rumours on vinyl (the 1977 album; deluxe editions add the Silver Springs outtake)", query: "Fleetwood Mac Rumours vinyl LP", url: "" },
    crossovers: [
      { setId: "forrest-gump", note: "\"Go Your Own Way\" rides the Forrest Gump soundtrack, one of the best-selling film albums ever made — Lindsey Buckingham's farewell to Stevie Nicks, carrying a movie through the seventies." }
    ]
  },
  {
    id: "buddy-holly",
    category: "Classic Music",
    decade: "1950s",
    displayName: "Buddy Holly",
    title: "The Buddy Holly Collection",
    subtitle: "Classic Music (1957–1959) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["buddy-holly-wordfind", "buddy-holly-crossword", "buddy-holly-quiz"],
    giftTitle: "Buddy Holly: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/buddy-holly-highlights.pdf",
    shop: { label: "Buddy Holly — greatest-hits collection on vinyl/CD (the Crickets and solo Coral sides together)", query: "Buddy Holly greatest hits vinyl CD Crickets", url: "" },
    crossovers: [
      { setId: "la-bamba", note: "Ritchie Valens won the last seat on Holly's chartered plane on a coin toss — and in the 1987 film La Bamba, Marshall Crenshaw plays Holly at the Surf Ballroom and sings his song on the soundtrack." },
      { setId: "elvis-presley", note: "Holly opened for Elvis in Lubbock three times in 1955 and shifted from country to rock and roll on the spot. He later said that without Elvis Presley, none of them would have made it." },
      { setId: "american-graffiti", note: "Holly sings That'll Be the Day and Maybe Baby on the American Graffiti soundtrack \u2014 two of 42 original hits George Lucas licensed from his own record collection to score one night in 1962. The film on our Classic Movies shelf." }
    ]
  },
  {
    id: "la-bamba",
    category: "Classic Movies",
    decade: "1980s",
    displayName: "La Bamba",
    title: "The La Bamba Collection",
    subtitle: "Classic Movies (1987) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["la-bamba-wordfind", "la-bamba-crossword", "la-bamba-quiz"],
    giftTitle: "La Bamba: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/la-bamba-highlights.pdf",
    shop: { label: "La Bamba — on Blu-ray (limited editions; original soundtrack album sold separately — not Volume 2)", query: "La Bamba 1987 Blu-ray Lou Diamond Phillips", url: "" },
    crossovers: [
      { setId: "buddy-holly", note: "Ritchie Valens died beside Buddy Holly and the Big Bopper on February 3, 1959 — the day the music died. Marshall Crenshaw plays Holly inside this film and sings his song on its soundtrack." }
    ]
  },
  {
    id: "dirty-dancing",
    category: "Classic Movies",
    decade: "1980s",
    displayName: "Dirty Dancing",
    title: "The Dirty Dancing Collection",
    subtitle: "Classic Movies (1987) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["dirty-dancing-wordfind", "dirty-dancing-crossword", "dirty-dancing-quiz"],
    giftTitle: "Dirty Dancing: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/dirty-dancing-highlights.pdf",
    shop: { label: "Dirty Dancing — 35th Anniversary Edition on 4K Ultra HD/Blu-ray (original soundtrack album sold separately)", query: "Dirty Dancing 35th anniversary 4K Blu-ray", url: "" }
  },
  {
    id: "smokey-and-the-bandit",
    category: "Classic Movies",
    decade: "1970s",
    displayName: "Smokey and the Bandit",
    title: "The Smokey and the Bandit Collection",
    subtitle: "Classic Movies (1977) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["smokey-and-the-bandit-wordfind", "smokey-and-the-bandit-crossword", "smokey-and-the-bandit-quiz"],
    giftTitle: "Smokey and the Bandit: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/smokey-bandit-highlights.pdf",
    shop: { label: "Smokey and the Bandit — 40th Anniversary Edition on Blu-ray (original soundtrack intact)", query: "Smokey and the Bandit 40th anniversary Blu-ray", url: "" },
    crossovers: [
      { setId: "honeymooners", note: "Jackie Gleason went from Ralph Kramden, Brooklyn's blustering bus driver, to Sheriff Buford T. Justice — the same comic engine, twenty years and a badge later." }
    ]
  },
  {
    id: "home-improvement",
    category: "Classic TV",
    decade: "1990s",
    displayName: "Home Improvement",
    title: "The Home Improvement Collection",
    subtitle: "Classic TV (1991–1999) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["home-improvement-wordfind", "home-improvement-crossword", "home-improvement-quiz"],
    giftTitle: "Home Improvement: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/home-improvement-highlights.pdf",
    shop: { label: "Home Improvement — The Complete Series on DVD", query: "Home Improvement complete series DVD toolbox", url: "" }
  },
  {
    id: "full-house",
    category: "Classic TV",
    decade: "1990s",
    displayName: "Full House",
    title: "The Full House Collection",
    subtitle: "Classic TV (1987–1995) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["full-house-wordfind", "full-house-crossword", "full-house-quiz"],
    giftTitle: "Full House: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/full-house-highlights.pdf",
    shop: { label: "Full House — The Complete Series on DVD", query: "Full House complete series DVD", url: "" },
    crossovers: [
      { setId: "the-beach-boys", note: "In the November 1988 episode \u201cBeach Boy Bingo,\u201d the Beach Boys sang \u201cKokomo\u201d and \u201cBarbara Ann\u201d with the Tanners \u2014 John Stamos had played onstage with the group for years. The harmonies on our Classic Music shelf." }
    ]
  },
  {
    id: "fresh-prince",
    category: "Classic TV",
    decade: "1990s",
    displayName: "The Fresh Prince of Bel-Air",
    title: "The Fresh Prince of Bel-Air Collection",
    subtitle: "Classic TV (1990–1996) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["fresh-prince-wordfind", "fresh-prince-crossword", "fresh-prince-quiz"],
    giftTitle: "The Fresh Prince of Bel-Air: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/fresh-prince-highlights.pdf",
    shop: { label: "The Fresh Prince of Bel-Air — The Complete Series on DVD", query: "Fresh Prince of Bel-Air complete series DVD", url: "" }
  },
  {
    id: "frasier",
    category: "Classic TV",
    decade: "1990s",
    displayName: "Frasier",
    title: "The Frasier Collection",
    subtitle: "Classic TV (1993–2004) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["frasier-wordfind", "frasier-crossword", "frasier-quiz"],
    giftTitle: "Frasier: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/frasier-highlights.pdf",
    shop: { label: "Frasier — The Complete Series on DVD/Blu-ray", query: "Frasier complete series DVD Blu-ray", url: "" }
  },
  {
    id: "friends",
    category: "Classic TV",
    decade: "1990s",
    displayName: "Friends",
    title: "The Friends Collection",
    subtitle: "Classic TV (1994–2004) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["friends-wordfind", "friends-crossword", "friends-quiz"],
    giftTitle: "Friends: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/friends-highlights.pdf",
    shop: { label: "Friends — The Complete Series on DVD/Blu-ray/4K (extended episodes on DVD only; broadcast versions in HD)", query: "Friends complete series DVD Blu-ray 4K", url: "" }
  },
  {
    id: "seinfeld",
    category: "Classic TV",
    decade: "1990s",
    displayName: "Seinfeld",
    title: "The Seinfeld Collection",
    subtitle: "Classic TV (1989–1998) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["seinfeld-wordfind", "seinfeld-crossword", "seinfeld-quiz"],
    giftTitle: "Seinfeld: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/seinfeld-highlights.pdf",
    shop: { label: "Seinfeld — The Complete Series on DVD/Blu-ray/4K", query: "Seinfeld complete series DVD Blu-ray 4K", url: "" }
  },
  {
    id: "alf",
    category: "Classic TV",
    decade: "1980s",
    displayName: "ALF",
    title: "The ALF Collection",
    subtitle: "Classic TV (1986–1990) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["alf-wordfind", "alf-crossword", "alf-quiz"],
    giftTitle: "ALF: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/alf-highlights.pdf",
    shop: { label: "ALF — The Complete Series Deluxe Edition on DVD", query: "ALF complete series deluxe edition DVD", url: "" }
  },
  {
    id: "different-world",
    category: "Classic TV",
    decade: "1980s",
    displayName: "A Different World",
    title: "The A Different World Collection",
    subtitle: "Classic TV (1987–1993) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["different-world-wordfind", "different-world-crossword", "different-world-quiz"],
    giftTitle: "A Different World: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/different-world-highlights.pdf",
    shop: { label: "A Different World — Season 1 on DVD (edited syndicated versions; no complete-series set exists)", query: "A Different World season 1 DVD", url: "" }
  },
  {
    id: "night-court",
    category: "Classic TV",
    decade: "1980s",
    displayName: "Night Court",
    title: "The Night Court Collection",
    subtitle: "Classic TV (1984–1992) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["night-court-wordfind", "night-court-crossword", "night-court-quiz"],
    giftTitle: "Night Court: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/night-court-highlights.pdf",
    shop: { label: "Night Court — The Complete Series on DVD", query: "Night Court complete series DVD", url: "" }
  },
  {
    id: "family-ties",
    category: "Classic TV",
    decade: "1980s",
    displayName: "Family Ties",
    title: "The Family Ties Collection",
    subtitle: "Classic TV (1982–1989) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["family-ties-wordfind", "family-ties-crossword", "family-ties-quiz"],
    giftTitle: "Family Ties: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/family-ties-highlights.pdf",
    shop: { label: "Family Ties — The Complete Series on DVD", query: "Family Ties complete series DVD", url: "" }
  },
  {
    id: "golden-girls",
    category: "Classic TV",
    decade: "1980s",
    displayName: "The Golden Girls",
    title: "The Golden Girls Collection",
    subtitle: "Classic TV (1985–1992) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["golden-girls-wordfind", "golden-girls-crossword", "golden-girls-quiz"],
    giftTitle: "The Golden Girls: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/golden-girls-highlights.pdf",
    shop: { label: "The Golden Girls — The Complete Series on DVD", query: "The Golden Girls complete series DVD", url: "" }
  },
  {
    id: "cheers",
    category: "Classic TV",
    decade: "1980s",
    displayName: "Cheers",
    title: "The Cheers Collection",
    subtitle: "Classic TV (1982–1993) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["cheers-wordfind", "cheers-crossword", "cheers-quiz"],
    giftTitle: "Cheers: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/cheers-highlights.pdf",
    shop: { label: "Cheers — The Complete Series on DVD/Blu-ray", query: "Cheers complete series DVD Blu-ray", url: "" }
  },
  {
    id: "threes-company",
    category: "Classic TV",
    decade: "1970s",
    displayName: "Three's Company",
    title: "The Three's Company Collection",
    subtitle: "Classic TV (1977–1984) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["threes-company-wordfind", "threes-company-crossword", "threes-company-quiz"],
    giftTitle: "Three's Company: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/threes-company-highlights.pdf",
    shop: { label: "Three's Company — The Complete Series on DVD", query: "Three's Company complete series DVD", url: "" }
  },
  {
    id: "brady-bunch",
    category: "Classic TV",
    decade: "1970s",
    displayName: "The Brady Bunch",
    title: "The Brady Bunch Collection",
    subtitle: "Classic TV (1969–1974) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["brady-bunch-wordfind", "brady-bunch-crossword", "brady-bunch-quiz"],
    giftTitle: "The Brady Bunch: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/brady-bunch-highlights.pdf",
    shop: { label: "The Brady Bunch — The Complete Series on DVD", query: "The Brady Bunch complete series DVD", url: "" }
  },
  {
    id: "mary-tyler-moore",
    category: "Classic TV",
    decade: "1970s",
    displayName: "The Mary Tyler Moore Show",
    title: "The Mary Tyler Moore Show Collection",
    subtitle: "Classic TV (1970–1977) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["mary-tyler-moore-wordfind", "mary-tyler-moore-crossword", "mary-tyler-moore-quiz"],
    giftTitle: "The Mary Tyler Moore Show: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/mary-tyler-moore-highlights.pdf",
    shop: { label: "The Mary Tyler Moore Show — The Complete Series on DVD", query: "The Mary Tyler Moore Show complete series DVD", url: "" }
  },
  {
    id: "mash",
    category: "Classic TV",
    decade: "1970s",
    displayName: "M*A*S*H",
    title: "The M*A*S*H Collection",
    subtitle: "Classic TV (1972–1983) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["mash-wordfind", "mash-crossword", "mash-quiz"],
    giftTitle: "M*A*S*H: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/mash-highlights.pdf",
    shop: { label: "M*A*S*H — The Complete Series on DVD", query: "MASH complete series DVD", url: "" }
  },
  {
    id: "happy-days",
    category: "Classic TV",
    decade: "1970s",
    displayName: "Happy Days",
    title: "The Happy Days Collection",
    subtitle: "Classic TV (1974–1984) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["happy-days-wordfind", "happy-days-crossword", "happy-days-quiz"],
    giftTitle: "Happy Days: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/happy-days-highlights.pdf",
    shop: { label: "Happy Days — Seasons 1–6 on DVD", query: "Happy Days seasons 1-6 DVD", url: "" },
    crossovers: [
      { setId: "american-graffiti", note: "This series exists because of that film: ABC revived its shelved pilot after American Graffiti became a phenomenon, styled it to echo the movie, and cast Ron Howard straight from Steve Bolander to Richie Cunningham. The film on our Classic Movies shelf." }
    ]
  },
  {
    id: "addams-family",
    category: "Classic TV",
    decade: "1960s",
    displayName: "The Addams Family",
    title: "The Addams Family Collection",
    subtitle: "Classic TV (1964–1966) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["addams-family-wordfind", "addams-family-crossword", "addams-family-quiz"],
    giftTitle: "The Addams Family: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/addams-family-highlights.pdf",
    shop: { label: "The Addams Family — The Complete Series on DVD", query: "The Addams Family complete series DVD", url: "" }
  },
  {
    id: "gilligans-island",
    category: "Classic TV",
    decade: "1960s",
    displayName: "Gilligan's Island",
    title: "The Gilligan's Island Collection",
    subtitle: "Classic TV (1964–1967) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["gilligans-island-wordfind", "gilligans-island-crossword", "gilligans-island-quiz"],
    giftTitle: "Gilligan's Island: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/gilligans-island-highlights.pdf",
    shop: { label: "Gilligan's Island — The Complete Series on DVD", query: "Gilligan's Island complete series DVD", url: "" }
  },
  {
    id: "bewitched",
    category: "Classic TV",
    decade: "1960s",
    displayName: "Bewitched",
    title: "The Bewitched Collection",
    subtitle: "Classic TV (1964–1972) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["bewitched-wordfind", "bewitched-crossword", "bewitched-quiz"],
    giftTitle: "Bewitched: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/bewitched-highlights.pdf",
    shop: { label: "Bewitched — The Complete Series on DVD", query: "Bewitched complete series DVD", url: "" }
  },
  {
    id: "dick-van-dyke",
    category: "Classic TV",
    decade: "1960s",
    displayName: "The Dick Van Dyke Show",
    title: "The Dick Van Dyke Show Collection",
    subtitle: "Classic TV (1961–1966) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["dick-van-dyke-wordfind", "dick-van-dyke-crossword", "dick-van-dyke-quiz"],
    giftTitle: "The Dick Van Dyke Show: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/dick-van-dyke-highlights.pdf",
    shop: { label: "The Dick Van Dyke Show — The Complete Series on DVD/Blu-ray", query: "The Dick Van Dyke Show complete series DVD Blu-ray", url: "" },
    crossovers: [
      { setId: "mary-poppins", note: "Rob Petrie spent his 1963 summer break as Bert the chimney sweep — and, under old-age makeup, as Mr. Dawes Sr. The nanny holds her own set on our Classic Movies shelf." }
    ]
  },
  {
    id: "beverly-hillbillies",
    category: "Classic TV",
    decade: "1960s",
    displayName: "The Beverly Hillbillies",
    title: "The Beverly Hillbillies Collection",
    subtitle: "Classic TV (1962–1971) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["beverly-hillbillies-wordfind", "beverly-hillbillies-crossword", "beverly-hillbillies-quiz"],
    giftTitle: "The Beverly Hillbillies: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/beverly-hillbillies-highlights.pdf",
    shop: { label: "The Beverly Hillbillies — The Complete Series on DVD", query: "The Beverly Hillbillies complete series DVD", url: "" }
  },
  {
    id: "donna-reed",
    category: "Classic TV",
    decade: "1950s",
    displayName: "The Donna Reed Show",
    title: "The Donna Reed Collection",
    subtitle: "Classic TV (1958–1966) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["donna-reed-wordfind", "donna-reed-crossword", "donna-reed-quiz"],
    giftTitle: "The Donna Reed Show: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/donna-reed-highlights.pdf",
    shop: { label: "The Donna Reed Show on DVD", query: "The Donna Reed Show DVD", url: "" }
  },
  {
    id: "danny-thomas",
    category: "Classic TV",
    decade: "1950s",
    displayName: "The Danny Thomas Show",
    title: "The Danny Thomas Collection",
    subtitle: "Classic TV (1953–1964) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["danny-thomas-wordfind", "danny-thomas-crossword", "danny-thomas-quiz"],
    giftTitle: "The Danny Thomas Show: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/danny-thomas-highlights.pdf",
    shop: { label: "The Danny Thomas Show / Make Room for Daddy on DVD", query: "Make Room for Daddy Danny Thomas DVD", url: "" }
  },
  {
    id: "burns-and-allen",
    category: "Classic TV",
    decade: "1950s",
    displayName: "Burns and Allen",
    title: "The Burns and Allen Collection",
    subtitle: "Classic TV (1950–1958) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["burns-allen-wordfind", "burns-allen-crossword", "burns-allen-quiz"],
    giftTitle: "Burns and Allen: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/burns-allen-highlights.pdf",
    shop: { label: "The Burns and Allen Show on DVD", query: "Burns and Allen show DVD", url: "" }
  },
  {
    id: "honeymooners",
    category: "Classic TV",
    decade: "1950s",
    displayName: "The Honeymooners",
    title: "The Honeymooners Collection",
    subtitle: "Classic TV (1955–1956) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["honeymooners-wordfind", "honeymooners-crossword", "honeymooners-quiz"],
    giftTitle: "The Honeymooners: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/honeymooners-highlights.pdf",
    shop: { label: "The Honeymooners — The Classic 39 Episodes on Blu-ray/DVD", query: "The Honeymooners classic 39 episodes Blu-ray DVD", url: "" },
    crossovers: [
      { setId: "smokey-and-the-bandit", note: "Jackie Gleason's Ralph Kramden grew up into Sheriff Buford T. Justice in the 1977 chase classic — catch him on the Classic Movies · 1970s shelf." }
    ]
  },
  {
    id: "leave-it-to-beaver",
    category: "Classic TV",
    decade: "1950s",
    displayName: "Leave It to Beaver",
    title: "The Leave It to Beaver Collection",
    subtitle: "Classic TV (1957–1963) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["beaver-wordfind", "beaver-crossword", "beaver-quiz"],
    giftTitle: "Leave It to Beaver: 10 Wildest Behind-the-Scenes Secrets (Free Highlights PDF)",
    giftFile: "guides/beaver-highlights.pdf",
    shop: { label: "Leave It to Beaver — The Complete Series on DVD", query: "Leave It to Beaver complete series DVD", url: "" }
  },
  {
    id: "all-in-the-family",
    category: "Classic TV",
    decade: "1970s",
    displayName: "All in the Family",
    title: "The All in the Family Collection",
    subtitle: "Classic TV (1971–1979) · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["all-in-the-family-wordfind", "all-in-the-family-crossword", "all-in-the-family-quiz"],
    giftTitle: "All in the Family: 10 Wildest Behind-the-Scenes Secrets (Highlights PDF)",
    giftFile: "guides/all-in-the-family-highlights.pdf",
    shop: { label: "All in the Family — The Complete Series on DVD", query: "All in the Family complete series DVD", url: "" }
  },
  {
    id: "huey-lewis",
    category: "Classic Music",
    decade: "1980s",
    displayName: "Huey Lewis & The News",
    title: "The Heart of Rock & Roll: Huey Lewis & The News",
    subtitle: "Classic Music · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Rock Secrets Highlights PDF!",
    requiredGameIds: ["huey-wordfind", "huey-crossword", "huey-quiz"],
    giftTitle: "Huey Lewis & The News: 10 Wildest Rock Secrets (Free Highlights PDF)",
    giftFile: "guides/huey-lewis-highlights.pdf",
    shop: { label: "Huey Lewis & The News — Greatest Hits on Vinyl", query: "Huey Lewis and the News greatest hits vinyl", url: "" },
    crossovers: [
      { setId: "back-to-the-future", note: "The band wrote \"The Power of Love\" and \"Back in Time\" for Back to the Future — and Huey Lewis cameos as the judge who rejects Marty's band for playing his own song too darn loud." },
      { setId: "ghostbusters", note: "The theme Huey Lewis didn't write: committed to Back to the Future, he passed on Ghostbusters, his \"I Want a New Drug\" became the temp track, and Ray Parker Jr.'s number-one theme led to a lawsuit settled out of court in 1985." }
    ]
  },
  {
    id: "mayberry",
    category: "Classic TV",
    decade: "1960s",
    displayName: "The Andy Griffith Show (Mayberry)",
    title: "The Mayberry Collection",
    subtitle: "The Andy Griffith Show · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free Collector's Guide PDF!",
    requiredGameIds: ["mayberry-wordfind", "mayberry-crossword", "mayberry-quiz"],
    giftTitle: "The Ultimate Mayberry Compendium (PDF)",
    giftFile: "guides/mayberry-compendium.pdf",
    shop: { label: "The Andy Griffith Show — The Complete Series on DVD", query: "The Andy Griffith Show complete series DVD", url: "" }
  },
  {
    id: "lucy-desilu",
    category: "Classic TV",
    decade: "1950s",
    displayName: "I Love Lucy & Desilu",
    title: "The I Love Lucy & Desilu Collection",
    subtitle: "1951–1974 Studio Legends · Beat the Word Find, Crossword, and Trivia Quiz to unlock your free 10 Wildest Secrets Highlights PDF!",
    requiredGameIds: ["lucy-wordfind", "lucy-crossword", "lucy-quiz"],
    giftTitle: "I Love Lucy & Desilu: 10 Wildest Secrets (Free Highlights PDF)",
    giftFile: "guides/lucy-highlights.pdf",
    shop: { label: "I Love Lucy — The Complete Series on DVD/Blu-ray", query: "I Love Lucy complete series DVD Blu-ray", url: "" }
  }
];

// 3. JUKEBOX GAMES (WORD FINDS, CROSSWORDS & TRIVIA QUIZZES)
const JUKEBOX_GAMES = [
  {
    id: "michael-jackson-wordfind",
    code: "CQ1",
    setId: "michael-jackson",
    type: "wordfind",
    category: "Classic Music",
    era: "1980s",
    title: "Michael Jackson Word Find",
    blurb: "From a two-bedroom house in Gary to the best-selling album ever made \u2014 hunt down 10 names from the Thriller years.",
    badgeSeries: "Thriller Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["THRILLER", "BILLIEJEAN", "MOONWALK", "OFFTHEWALL", "BEATIT", "MOTOWN", "GARY", "GLOVE", "EPIC", "DANGEROUS"],
    factDrops: [
      "Thriller (1982) was the first album to generate seven top-ten singles on the Billboard Hot 100, and spent 37 non-consecutive weeks at number one in America.",
      "Jackson debuted the moonwalk on the Motown 25 television special in 1983, performing Billie Jean in a single rhinestone glove before an estimated 47 million viewers."
    ]
  },
  {
    id: "michael-jackson-crossword",
    code: "CQ2",
    setId: "michael-jackson",
    type: "crossword",
    category: "Classic Music",
    era: "1980s",
    title: "Michael Jackson Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from the Scarecrow to eight Grammys\u2014100% fresh words, different from the word find!",
    badgeSeries: "Thriller Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Thriller won eight Grammy Awards in a single night in February 1984, including Album of the Year \u2014 a record at the time.",
    entries: [
      { dir: "A", row: 2, col: 1, answer: "VINCENT", clue: "___ Price, who speaks the passage on Thriller" },
      { dir: "D", row: 0, col: 3, answer: "LANDIS", clue: "John ___, director of the Thriller short film" },
      { dir: "D", row: 5, col: 3, answer: "SWEDIEN", clue: "Bruce ___, engineer of Off the Wall, Thriller, and Bad" },
      { dir: "A", row: 7, col: 2, answer: "TEMPERTON", clue: "Rod ___, songwriter of the title track Thriller" },
      { dir: "D", row: 5, col: 5, answer: "PEPSI", clue: "Soda commercial that burned him in 1984" },
      { dir: "D", row: 0, col: 6, answer: "DANIEL", clue: "Jeffrey ___, dancer who taught him the moonwalk" },
      { dir: "A", row: 3, col: 0, answer: "GORDY", clue: "Berry ___, Motown founder who signed the Jackson 5" },
      { dir: "D", row: 1, col: 10, answer: "MCCARTNEY", clue: "Paul ___, his duet partner on The Girl Is Mine" },
      { dir: "A", row: 1, col: 2, answer: "VANHALEN", clue: "Eddie ___, guitarist on Beat It" },
      { dir: "D", row: 0, col: 0, answer: "DANGEROUS", clue: "His 1991 album, made with Teddy Riley" }
    ]
  },
  {
    id: "michael-jackson-quiz",
    code: "CQ3",
    setId: "michael-jackson",
    type: "quiz",
    category: "Classic Music",
    era: "1980s",
    title: "Michael Jackson Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Gary to Thriller. Beat all three for your free PDF!",
    badgeSeries: "Thriller Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where was Michael Jackson born?",
        options: ["Detroit, Michigan", "Gary, Indiana", "Chicago, Illinois"],
        answer: 1,
        fact: "He was born in Gary, Indiana, in 1958, the eighth of ten children. The Jackson 5 signed to Motown in 1968, and their first four singles all reached number one in 1970."
      },
      {
        q: "How did Jackson meet producer Quincy Jones?",
        options: ["Jones supervised the music of The Wiz, where Jackson played the Scarecrow", "Motown assigned Jones to the Jackson 5", "They met at the Grammy Awards"],
        answer: 0,
        fact: "Jones supervised the music for The Wiz (1978). Jackson asked him to recommend producers for his solo album, and Jones offered to do it himself. The result was Off the Wall."
      },
      {
        q: "What record did Thriller set for singles?",
        options: ["First album with seven top-ten singles", "First album with ten number ones", "First album released only as singles"],
        answer: 0,
        fact: "Thriller was the first album to generate seven top-ten singles on the Billboard Hot 100, including the number ones Billie Jean and Beat It. It spent 37 weeks at number one in America."
      },
      {
        q: "Where did the moonwalk debut?",
        options: ["The Thriller video", "The Motown 25 television special in 1983", "The Bad tour"],
        answer: 1,
        fact: "Jackson performed Billie Jean on Motown 25 in March 1983, wearing a single rhinestone glove, and glided backward in the moonwalk Jeffrey Daniel had taught him. An estimated 47 million watched the broadcast."
      },
      {
        q: "How many Grammy Awards did Thriller win in one night?",
        options: ["Three", "Five", "Eight"],
        answer: 2,
        fact: "At the February 1984 Grammys, Thriller won eight awards, including Album of the Year and Record of the Year for Beat It \u2014 a single-night record at the time."
      },
      {
        q: "What did Bad achieve that no album had before?",
        options: ["Five number-one singles from one album", "A million copies in a day", "Number one in every country"],
        answer: 0,
        fact: "Bad (1987) was the first album to produce five Hot 100 number ones, from I Just Can't Stop Loving You to Dirty Diana. Jackson wrote nine of its eleven tracks."
      }
    ]
  },
  {
    id: "garth-brooks-wordfind",
    code: "CP1",
    setId: "garth-brooks",
    type: "wordfind",
    category: "Classic Music",
    era: "1990s",
    title: "Garth Brooks Word Find",
    blurb: "From a Yukon talent night to a million people in Central Park \u2014 hunt down 10 names from the Low Places singer.",
    badgeSeries: "Low Places Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["OKLAHOMA", "NOFENCES", "THEDANCE", "LOWPLACES", "CENTRALPARK", "DOUBLELIVE", "SEVENS", "YEARWOOD", "NASHVILLE", "CAPITOL"],
    factDrops: [
      "Ropin' the Wind (1991) was the first album in history to debut at number one on both the Billboard 200 and the country albums chart.",
      "On August 7, 1997, an estimated 980,000 people filled Central Park for Brooks's free concert \u2014 the largest crowd in the park's history."
    ]
  },
  {
    id: "garth-brooks-crossword",
    code: "CP2",
    setId: "garth-brooks",
    type: "crossword",
    category: "Classic Music",
    era: "1990s",
    title: "Garth Brooks Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Stillwater bouncer to nine diamond albums\u2014100% fresh words, different from the word find!",
    badgeSeries: "Low Places Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Brooks is the only artist with nine RIAA diamond albums, passing the Beatles' former record of six \u2014 though multi-disc sets count each disc as a unit.",
    entries: [
      { dir: "D", row: 5, col: 4, answer: "DIAMOND", clue: "Certification nine of his albums have earned" },
      { dir: "A", row: 7, col: 0, answer: "TROYAL", clue: "His first name; Garth is the middle one" },
      { dir: "D", row: 4, col: 5, answer: "ENGLAND", clue: "Bob ___, songwriter and publisher who helped open Nashville doors" },
      { dir: "A", row: 9, col: 1, answer: "YUKON", clue: "Oklahoma town where he was raised" },
      { dir: "A", row: 4, col: 1, answer: "SHAMELESS", clue: "Billy Joel song he took to country number one" },
      { dir: "D", row: 0, col: 6, answer: "STILLWATER", clue: "Home of Oklahoma State, where he threw the javelin" },
      { dir: "D", row: 1, col: 5, answer: "ALLEN", clue: "___ Reynolds, his longtime producer" },
      { dir: "A", row: 6, col: 5, answer: "GAINES", clue: "Chris ___, the fictional rocker he became in 1999" },
      { dir: "D", row: 2, col: 3, answer: "GRAMMY", clue: "He won his first of these for Ropin' the Wind" },
      { dir: "D", row: 1, col: 7, answer: "JAVELIN", clue: "Track event he competed in at Oklahoma State" }
    ]
  },
  {
    id: "garth-brooks-quiz",
    code: "CP3",
    setId: "garth-brooks",
    type: "quiz",
    category: "Classic Music",
    era: "1990s",
    title: "Garth Brooks Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Yukon to Central Park. Beat all three for your free PDF!",
    badgeSeries: "Low Places Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where was Garth Brooks raised?",
        options: ["Yukon, Oklahoma", "Nashville, Tennessee", "Austin, Texas"],
        answer: 0,
        fact: "Born Troyal Garth Brooks in Tulsa in 1962, he was raised in Yukon, Oklahoma, the youngest of six. His mother Colleen had recorded for Capitol in the 1950s, and the family held weekly talent nights."
      },
      {
        q: "What did Ropin' the Wind do in 1991 that no album had done before?",
        options: ["Sold a million copies in a day", "Debuted at number one on both the pop and country charts", "Won Album of the Year"],
        answer: 1,
        fact: "Ropin' the Wind was the first album to debut at number one on both the Billboard 200 and the country albums chart. It has been certified for more than 14 million U.S. units."
      },
      {
        q: "How many people came to his free Central Park concert in 1997?",
        options: ["About 50,000", "About 250,000", "An estimated 980,000"],
        answer: 2,
        fact: "The fire department estimated 980,000 people on the North Meadow on August 7, 1997 \u2014 the largest concert crowd in Central Park history. HBO's broadcast drew 14.6 million viewers."
      },
      {
        q: "Who was Chris Gaines?",
        options: ["His first producer", "A fictional rock singer Brooks recorded as in 1999", "His brother"],
        answer: 1,
        fact: "Chris Gaines was an invented goateed rocker created for a film that was never made. The album sold below expectations, but Lost in You reached number five on the Hot 100 \u2014 his only top-ten pop single."
      },
      {
        q: "How many diamond albums does Brooks have?",
        options: ["Three", "Six", "Nine"],
        answer: 2,
        fact: "He is the only artist with nine RIAA diamond albums, passing the Beatles' former record of six. The honest footnote: multi-disc sets count each disc as a unit."
      },
      {
        q: "Why did he step away from touring in 2000?",
        options: ["To raise his daughters", "A vocal injury", "To run for office"],
        answer: 0,
        fact: "He announced his retirement from touring in October 2000 to raise his three daughters, married Trisha Yearwood in 2005, and returned years later with a Las Vegas residency and a record-breaking comeback tour."
      }
    ]
  },
  {
    id: "tlc-wordfind",
    code: "CO1",
    setId: "tlc",
    type: "wordfind",
    category: "Classic Music",
    era: "1990s",
    title: "TLC Word Find",
    blurb: "From an Atlanta hair salon to a diamond album \u2014 hunt down 10 names from T-Boz, Left Eye, and Chilli.",
    badgeSeries: "Waterfalls Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["WATERFALLS", "NOSCRUBS", "UNPRETTY", "FANMAIL", "ATLANTA", "TBOZ", "LEFTEYE", "CHILLI", "BABYFACE", "CREEP"],
    factDrops: [
      "CrazySexyCool (1994) was the first album by a girl group certified diamond in the United States \u2014 and all four of its singles reached the top five.",
      "Waterfalls spent seven weeks at number one in 1995, and its video made TLC the first Black act to win Video of the Year at the MTV Video Music Awards."
    ]
  },
  {
    id: "tlc-crossword",
    code: "CO2",
    setId: "tlc",
    type: "crossword",
    category: "Classic Music",
    era: "1990s",
    title: "TLC Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Philadelphia keyboard to a diamond certification\u2014100% fresh words, different from the word find!",
    badgeSeries: "Waterfalls Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "At the height of CrazySexyCool, TLC filed for bankruptcy in 1995, saying their contracts left them a fraction of what the sales suggested.",
    entries: [
      { dir: "A", row: 3, col: 5, answer: "ROZONDA", clue: "Chilli's first name" },
      { dir: "D", row: 1, col: 9, answer: "HONDURAS", clue: "Country where Left Eye died in 2002" },
      { dir: "A", row: 2, col: 5, answer: "DIAMOND", clue: "Certification CrazySexyCool earned, a first for a girl group" },
      { dir: "D", row: 1, col: 6, answer: "TIONNE", clue: "T-Boz's first name" },
      { dir: "A", row: 6, col: 1, answer: "PEBBLES", clue: "Singer-manager who renamed the group TLC" },
      { dir: "A", row: 4, col: 1, answer: "AUSTIN", clue: "Dallas ___, their longtime producer" },
      { dir: "A", row: 7, col: 7, answer: "GRAMMY", clue: "They have won five of these awards" },
      { dir: "D", row: 6, col: 5, answer: "LAFACE", clue: "L.A. Reid and Babyface's label" },
      { dir: "A", row: 5, col: 8, answer: "DUPRI", clue: "Jermaine ___, producer on CrazySexyCool" },
      { dir: "D", row: 3, col: 2, answer: "SUPERNOVA", clue: "Left Eye's 2001 solo album" }
    ]
  },
  {
    id: "tlc-quiz",
    code: "CO3",
    setId: "tlc",
    type: "quiz",
    category: "Classic Music",
    era: "1990s",
    title: "TLC Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Atlanta to FanMail. Beat all three for your free PDF!",
    badgeSeries: "Waterfalls Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What do the letters TLC stand for?",
        options: ["Tender Loving Care", "T-Boz, Left Eye, and Chilli", "The Ladies of Cool"],
        answer: 1,
        fact: "The name began as Tionne, Lisa, and Crystal, then settled into the stage names when Rozonda \u201cChilli\u201d Thomas joined Tionne \u201cT-Boz\u201d Watkins and Lisa \u201cLeft Eye\u201d Lopes in Atlanta."
      },
      {
        q: "In CrazySexyCool, who was who?",
        options: ["Left Eye crazy, Chilli sexy, T-Boz cool", "T-Boz crazy, Left Eye sexy, Chilli cool", "Chilli crazy, T-Boz sexy, Left Eye cool"],
        answer: 0,
        fact: "The 1994 album title was a casting sheet: Left Eye the Crazy, Chilli the Sexy, T-Boz the Cool \u2014 three sides of the same women."
      },
      {
        q: "How long did Waterfalls spend at number one?",
        options: ["One week", "Seven weeks", "Sixteen weeks"],
        answer: 1,
        fact: "Waterfalls held number one for seven weeks in the summer of 1995, the biggest hit of TLC's career, and its video won MTV's Video of the Year."
      },
      {
        q: "What happened at the height of CrazySexyCool's success?",
        options: ["They broke up", "They filed for bankruptcy", "They moved to London"],
        answer: 1,
        fact: "In 1995, with a diamond album on the charts, TLC filed for bankruptcy, saying their contracts left them a fraction of what the sales suggested. The fight delayed FanMail for years."
      },
      {
        q: "Why is the third album called FanMail?",
        options: ["It was recorded by mail", "It honored letters fans sent during the long wait", "A fan won a naming contest"],
        answer: 1,
        fact: "FanMail (1999) was named for the letters fans sent during the four-year silence. It debuted at number one and gave them No Scrubs and Unpretty."
      },
      {
        q: "What did T-Boz and Chilli decide after Left Eye's death in 2002?",
        options: ["Replace her with a new singer", "Never replace her; continue as a duo", "Retire the name forever"],
        answer: 1,
        fact: "Lisa Lopes was killed in a car accident in Honduras on April 25, 2002, at age 30. T-Boz and Chilli finished 3D with her recorded verses and have kept her place in the group open ever since."
      }
    ]
  },
  {
    id: "shania-twain-wordfind",
    code: "CN1",
    setId: "shania-twain",
    type: "wordfind",
    category: "Classic Music",
    era: "1990s",
    title: "Shania Twain Word Find",
    blurb: "From a Timmins club at age eight to forty million albums \u2014 hunt down 10 names from the Queen of Country Pop.",
    badgeSeries: "Come On Over Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["COMEONOVER", "WOMANINME", "STILLTHEONE", "TIMMINS", "WINDSOR", "MERCURY", "EILLEEN", "ANYMAN", "FOREVER", "LEOPARD"],
    factDrops: [
      "Come On Over (1997) has sold roughly 40 million copies worldwide \u2014 estimates cluster just under to just over \u2014 making it the best-selling country album ever and the best-selling studio album by a female solo artist.",
      "Shania Twain is the only female artist in history with three consecutive diamond-certified albums in the United States: The Woman in Me, Come On Over, and Up!"
    ]
  },
  {
    id: "shania-twain-crossword",
    code: "CN2",
    setId: "shania-twain",
    type: "crossword",
    category: "Classic Music",
    era: "1990s",
    title: "Shania Twain Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Deerhurst resort revue to a Las Vegas residency\u2014100% fresh words, different from the word find!",
    badgeSeries: "Come On Over Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Mutt Lange, the rock producer behind AC/DC and Def Leppard, heard Shania's quiet 1993 debut, contacted her wanting to try country music, and married her that December.",
    entries: [
      { dir: "D", row: 3, col: 7, answer: "OJIBWE", clue: "Her stepfather Jerry's heritage; her stage name nods to it" },
      { dir: "A", row: 8, col: 6, answer: "VEGAS", clue: "City of her 2012 Colosseum residency" },
      { dir: "D", row: 1, col: 10, answer: "DEERHURST", clue: "Ontario resort where she sang to support her siblings" },
      { dir: "A", row: 3, col: 3, answer: "WILSON", clue: "Norro ___, producer who helped bring her to Nashville" },
      { dir: "D", row: 6, col: 9, answer: "GRAMMY", clue: "She has won five of these awards" },
      { dir: "D", row: 2, col: 4, answer: "DIAMOND", clue: "Certification three of her albums earned in a row" },
      { dir: "D", row: 1, col: 8, answer: "CANADA", clue: "Her home country; Windsor and Timmins are there" },
      { dir: "A", row: 1, col: 1, answer: "FREDERIC", clue: "___ Thiebaud, her husband since 2011" },
      { dir: "A", row: 4, col: 6, answer: "EJA", clue: "Her son, born in 2001" },
      { dir: "D", row: 3, col: 5, answer: "LYME", clue: "Disease that damaged the nerves of her vocal cords" }
    ]
  },
  {
    id: "shania-twain-quiz",
    code: "CN3",
    setId: "shania-twain",
    type: "quiz",
    category: "Classic Music",
    era: "1990s",
    title: "Shania Twain Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Timmins to three diamonds. Beat all three for your free PDF!",
    badgeSeries: "Come On Over Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where was Shania Twain raised?",
        options: ["Timmins, Ontario", "Nashville, Tennessee", "Toronto, Ontario"],
        answer: 0,
        fact: "Born Eilleen Regina Edwards in Windsor, Ontario, in 1965, she was raised in the northern mining town of Timmins, singing in local clubs by about age eight. Her stepfather Jerry Twain, an Ojibwe man, gave her the surname she kept."
      },
      {
        q: "Why did her career wait until she was in her late twenties?",
        options: ["She was finishing a college degree", "Her parents died and she raised her younger siblings", "Nashville banned Canadian singers"],
        answer: 1,
        fact: "Her mother and stepfather were killed in a car crash in November 1987. Twain came home from Toronto, raised her sister and two brothers, and supported them singing at the Deerhurst Resort in Huntsville, Ontario."
      },
      {
        q: "Who produced her breakthrough albums?",
        options: ["Quincy Jones", "Mutt Lange, the AC/DC and Def Leppard producer", "George Martin"],
        answer: 1,
        fact: "Robert John \u201cMutt\u201d Lange heard her quiet 1993 debut, contacted her wanting to try country, and married her that December. Together they made The Woman in Me and Come On Over."
      },
      {
        q: "How many copies has Come On Over sold worldwide?",
        options: ["About 4 million", "Roughly 40 million, estimates vary slightly", "Over 100 million"],
        answer: 1,
        fact: "Sales are commonly reported around 40 million copies, some estimates just under, some just over. Either way it is the best-selling country album ever and the best-selling studio album by a female solo artist."
      },
      {
        q: "What record do The Woman in Me, Come On Over, and Up! hold together?",
        options: ["Three consecutive diamond albums, a first for a female artist", "All recorded in one week", "All banned from country radio"],
        answer: 0,
        fact: "Each earned diamond certification in the United States, making Twain the only female artist in history with three consecutive diamond albums, per the RIAA."
      },
      {
        q: "What nearly ended her singing career in the 2000s?",
        options: ["A lost record contract", "Lyme disease damaging her vocal cords", "A broken jaw"],
        answer: 1,
        fact: "Lyme disease damaged the nerves controlling her vocal cords. After years away and vocal therapy, she returned with a Las Vegas residency in 2012 and the number-one album Now in 2017."
      }
    ]
  },
  {
    id: "mariah-carey-wordfind",
    code: "CM1",
    setId: "mariah-carey",
    type: "wordfind",
    category: "Classic Music",
    era: "1990s",
    title: "Mariah Carey Word Find",
    blurb: "From a Long Island demo tape to the song that owns December \u2014 hunt down 10 names from the Songbird Supreme.",
    badgeSeries: "Butterfly Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["HUNTINGTON", "CHRISTMAS", "BUTTERFLY", "COLUMBIA", "DAYDREAM", "EMOTIONS", "FANTASY", "RAINBOW", "VISION", "HERO"],
    factDrops: [
      "Mariah Carey's first five singles all reached number one in America \u2014 Vision of Love through Emotions \u2014 a feat no other artist has matched.",
      "All I Want for Christmas Is You was written in the summer of 1994 and recorded that August with Christmas decorations up in the studio. It reached number one twenty-five years later, in December 2019."
    ]
  },
  {
    id: "mariah-carey-crossword",
    code: "CM2",
    setId: "mariah-carey",
    type: "crossword",
    category: "Classic Music",
    era: "1990s",
    title: "Mariah Carey Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a backup singer's demo tape to the Songwriters Hall of Fame\u2014100% fresh words, different from the word find!",
    badgeSeries: "Butterfly Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Tommy Mottola played Mariah's demo tape in his car, ordered the driver to turn around, and spent about two weeks tracking her down after she had left the party.",
    entries: [
      { dir: "A", row: 10, col: 0, answer: "AFANASIEFF", clue: "Walter ___, co-writer of the Christmas song" },
      { dir: "A", row: 7, col: 2, answer: "MARGULIES", clue: "Ben ___, Long Island co-writer of her demo songs" },
      { dir: "D", row: 4, col: 0, answer: "MOTTOLA", clue: "Tommy ___, Columbia chief who signed her" },
      { dir: "D", row: 1, col: 4, answer: "GLITTER", clue: "Her 2001 film and soundtrack that stumbled" },
      { dir: "A", row: 2, col: 2, answer: "WALDEN", clue: "Narada Michael ___, debut-album producer" },
      { dir: "A", row: 4, col: 3, answer: "STARR", clue: "Brenda K. ___, the singer she backed up" },
      { dir: "D", row: 6, col: 6, answer: "DUPRI", clue: "Jermaine ___, producer of We Belong Together" },
      { dir: "D", row: 4, col: 9, answer: "HONEY", clue: "Butterfly's lead single, debuted at number one" },
      { dir: "D", row: 5, col: 2, answer: "MIMI", clue: "The Emancipation of ___, her 2005 comeback" },
      { dir: "D", row: 0, col: 7, answer: "MONARC", clue: "Her own record label, founded in 2002" }
    ]
  },
  {
    id: "mariah-carey-quiz",
    code: "CM3",
    setId: "mariah-carey",
    type: "quiz",
    category: "Classic Music",
    era: "1990s",
    title: "Mariah Carey Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a demo tape in a car to nineteen number ones. Beat all three for your free PDF!",
    badgeSeries: "Butterfly Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did Mariah Carey get signed to Columbia Records?",
        options: ["She won a televised talent show", "Her demo tape reached label chief Tommy Mottola at a party", "She was discovered singing in a subway"],
        answer: 1,
        fact: "Carey was singing backup for Brenda K. Starr when she handed her demo tape to Mottola at an industry party in December 1988. He played it in his car, turned around to find her, and spent about two weeks tracking her down."
      },
      {
        q: "What record did her first five singles set?",
        options: ["They all reached number one in America", "They were all recorded in one day", "They all featured guest rappers"],
        answer: 0,
        fact: "Vision of Love, Love Takes Time, Someday, I Don't Wanna Cry, and Emotions all topped the Hot 100. No other artist has started a career with five consecutive American number ones."
      },
      {
        q: "Which album is her best-selling worldwide?",
        options: ["Daydream", "Music Box", "Butterfly"],
        answer: 1,
        fact: "Music Box (1993), powered by Dreamlover and Hero, has worldwide sales commonly estimated above 28 million copies. Daydream and Butterfly are the critics' favorites, but Music Box is the sales champion."
      },
      {
        q: "When was All I Want for Christmas Is You written and recorded?",
        options: ["In December 1994, just before release", "In the summer of 1994, months before Christmas", "In 1989, for her debut album"],
        answer: 1,
        fact: "Carey and Walter Afanasieff wrote it through the summer of 1994 and recorded it that August, decorations up in the studio. It finally reached number one in December 2019, twenty-five years after release."
      },
      {
        q: "What did the Butterfly album mark in her life?",
        options: ["Her retirement from recording", "Her separation from Mottola and a new R&B direction", "Her first Christmas album"],
        answer: 1,
        fact: "Released in September 1997 as she separated from husband and label chief Tommy Mottola, Butterfly leaned into R&B and hip-hop with Honey debuting at number one. Carey calls it her magnum opus."
      },
      {
        q: "How many Billboard Hot 100 number ones does she have?",
        options: ["Fourteen", "Nineteen, the most by a solo artist", "Twenty-five"],
        answer: 1,
        fact: "Nineteen, from Vision of Love in 1990 to the Christmas song in 2019, and she co-wrote eighteen of them. Sales totals are quoted in a range \u2014 over 200 million albums by her official biography, over 220 million records by reference estimates."
      }
    ]
  },
  {
    id: "ben-hur-wordfind",
    code: "CL1",
    setId: "ben-hur",
    type: "wordfind",
    category: "Classic Movies",
    era: "1950s",
    title: "Ben-Hur Word Find",
    blurb: "From a Jerusalem rooftop to an eighteen-acre arena \u2014 hunt down 10 names from the epic that saved MGM.",
    badgeSeries: "Chariot Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["JERUSALEM", "MESSALA", "GALLEY", "ESTHER", "TIRZAH", "MIRIAM", "LEPERS", "ARENA", "ARRIUS", "JUDEA"],
    factDrops: [
      "Ben-Hur cost about $15.2 million, the largest budget of any film made up to 1959, and its eighteen-acre chariot arena was the largest single set ever built.",
      "The most famous moment of the chariot race was an accident: stuntman Joe Canutt was flipped over the tongue between the horses and clawed his way back aboard \u2014 and the take stayed in the film."
    ]
  },
  {
    id: "ben-hur-crossword",
    code: "CL2",
    setId: "ben-hur",
    type: "crossword",
    category: "Classic Movies",
    era: "1950s",
    title: "Ben-Hur Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Lew Wallace novel to eleven Oscars\u2014100% fresh words, different from the word find!",
    badgeSeries: "Chariot Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Producer Sam Zimbalist died of a heart attack in Rome during production in November 1958 \u2014 and won the Best Picture Oscar posthumously.",
    entries: [
      { dir: "D", row: 3, col: 7, answer: "ZIMBALIST", clue: "Sam ___, producer who died during production" },
      { dir: "A", row: 4, col: 2, answer: "GRIFFITH", clue: "Hugh ___, Oscar-winning Sheik Ilderim" },
      { dir: "D", row: 0, col: 4, answer: "HAWKINS", clue: "Jack ___, the consul Arrius" },
      { dir: "A", row: 8, col: 5, answer: "WALLACE", clue: "Lew ___, author of the 1880 novel" },
      { dir: "D", row: 4, col: 11, answer: "TUNBERG", clue: "Karl ___, credited screenwriter" },
      { dir: "A", row: 11, col: 2, answer: "CANUTT", clue: "Yakima ___, stunt coordinator of the race" },
      { dir: "A", row: 0, col: 4, answer: "HESTON", clue: "Charlton ___, Judah Ben-Hur" },
      { dir: "A", row: 2, col: 4, answer: "WYLER", clue: "William ___, director" },
      { dir: "A", row: 1, col: 0, answer: "ROZSA", clue: "Miklos ___, composer of the score" },
      { dir: "D", row: 0, col: 1, answer: "BOYD", clue: "Stephen ___, Messala" }
    ]
  },
  {
    id: "ben-hur-quiz",
    code: "CL3",
    setId: "ben-hur",
    type: "quiz",
    category: "Classic Movies",
    era: "1950s",
    title: "Ben-Hur Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a bet-the-company budget to a record eleven Oscars. Beat all three for your free PDF!",
    badgeSeries: "Chariot Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Why did MGM make Ben-Hur on such a huge scale?",
        options: ["To use up a tax surplus", "Television was draining audiences and the studio was in trouble", "A rival studio dared them"],
        answer: 1,
        fact: "With TV emptying theaters and MGM's profits collapsed, producer Sam Zimbalist argued only an event film could bring audiences back. The $15.2 million budget was the largest ever spent on a film at the time \u2014 and it worked."
      },
      {
        q: "Where was most of the film shot?",
        options: ["On location in Jerusalem", "At Cinecitta Studios in Rome", "On the MGM back lot in California"],
        answer: 1,
        fact: "Italian craftsmen built Jerusalem and Antioch at Cinecitta. Filming ran from May 1958 to January 1959 with some 10,000 extras, 100,000 costumes, and 2,500 horses. Only the sea battle miniatures were shot in California."
      },
      {
        q: "What happened to producer Sam Zimbalist?",
        options: ["He quit halfway through", "He died during production and won Best Picture posthumously", "He directed the chariot race himself"],
        answer: 1,
        fact: "Zimbalist, who had shepherded the project for years, died of a heart attack in Rome in November 1958. The Best Picture Oscar went to him posthumously."
      },
      {
        q: "What is special about Judah's chariot flip during the race?",
        options: ["It was done with wires", "It was a real accident that stayed in the film", "It was filmed in reverse"],
        answer: 1,
        fact: "Stuntman Joe Canutt, doubling Heston, was thrown over the tongue between the galloping horses and hauled himself back aboard. He was not seriously hurt, and director William Wyler kept the take."
      },
      {
        q: "How many Academy Awards did Ben-Hur win?",
        options: ["Eight", "Eleven, a record that has only been tied", "Fourteen"],
        answer: 1,
        fact: "Eleven wins from twelve nominations, including Picture, Director, and Actor. The record stood alone until Titanic tied it in 1997, and The Lord of the Rings: The Return of the King tied it again in 2003."
      },
      {
        q: "Which nomination did the film lose?",
        options: ["Best Actor", "Best Adapted Screenplay", "Best Cinematography"],
        answer: 1,
        fact: "The screenplay credit had been disputed for years: Karl Tunberg was credited, while Gore Vidal, Christopher Fry, and others who contributed went uncredited. Many connected the loss to that controversy."
      }
    ]
  },
  {
    id: "lady-and-the-tramp-wordfind",
    code: "CK1",
    setId: "lady-and-the-tramp",
    type: "wordfind",
    category: "Classic Movies",
    era: "1950s",
    title: "Lady and the Tramp Word Find",
    blurb: "From a hatbox on Christmas morning to a plate of spaghetti \u2014 hunt down 10 names from Disney's dog's-eye romance.",
    badgeSeries: "Bella Notte Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["CINEMASCOPE", "SPAGHETTI", "BELLANOTTE", "AUNTSARAH", "MUZZLE", "TRUSTY", "SCAMP", "POUND", "JOCK", "TONY"],
    factDrops: [
      "Lady and the Tramp was the first full-length animated feature filmed in CinemaScope \u2014 and Disney issued a second, reframed Academy-ratio version for theaters that could not show it.",
      "Walt Disney wanted to cut the spaghetti scene, thinking dogs eating pasta would look silly. Animator Frank Thomas animated it anyway, and Walt kept it."
    ]
  },
  {
    id: "lady-and-the-tramp-crossword",
    code: "CK2",
    setId: "lady-and-the-tramp",
    type: "crossword",
    category: "Classic Movies",
    era: "1950s",
    title: "Lady and the Tramp Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a hatbox puppy to a courtroom victory\u2014100% fresh words, different from the word find!",
    badgeSeries: "Bella Notte Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Peggy Lee co-wrote the songs and voiced four characters \u2014 Darling, Peg, and both Siamese cats. Decades later she won $2.3 million from Disney over videocassette royalties.",
    entries: [
      { dir: "A", row: 5, col: 2, answer: "GRANT", clue: "Joe ___, story artist whose spaniel inspired Lady" },
      { dir: "D", row: 3, col: 3, answer: "BURKE", clue: "Sonny ___, Peggy Lee's songwriting partner" },
      { dir: "D", row: 1, col: 4, answer: "WALLACE", clue: "Oliver ___, composer of the score" },
      { dir: "A", row: 7, col: 1, answer: "GREENE", clue: "Ward ___, author of Happy Dan, the Cynical Dog" },
      { dir: "A", row: 3, col: 4, answer: "LUDDY", clue: "Barbara ___, voice of Lady" },
      { dir: "D", row: 6, col: 6, answer: "FELTON", clue: "Verna ___, voice of Aunt Sarah" },
      { dir: "A", row: 9, col: 6, answer: "THOMAS", clue: "Frank ___, animator who saved the spaghetti scene" },
      { dir: "D", row: 7, col: 10, answer: "COATS", clue: "Claude ___, art director of the gingerbread town" },
      { dir: "D", row: 1, col: 1, answer: "FREBERG", clue: "Stan ___, voice of the beaver" },
      { dir: "A", row: 10, col: 5, answer: "ROBERTS", clue: "Larry ___, voice of Tramp" }
    ]
  },
  {
    id: "lady-and-the-tramp-quiz",
    code: "CK3",
    setId: "lady-and-the-tramp",
    type: "quiz",
    category: "Classic Movies",
    era: "1950s",
    title: "Lady and the Tramp Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a hatbox to a landmark lawsuit. Beat all three for your free PDF!",
    badgeSeries: "Bella Notte Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What first did the film achieve in 1955?",
        options: ["First animated feature in CinemaScope", "First animated feature in color", "First animated feature with songs"],
        answer: 0,
        fact: "Midway through production Walt ordered the film into the new widescreen process, making it the first full-length animated feature filmed in CinemaScope \u2014 and pushing the budget from $2.5 million to $4 million."
      },
      {
        q: "Why were two versions of the film released?",
        options: ["One was censored for television", "Many theaters could not yet project CinemaScope", "Walt preferred the shorter cut"],
        answer: 1,
        fact: "Disney issued the widescreen original plus a second edition recomposed for the standard Academy ratio, with layout artists restructuring scenes so edge characters were not lost. It was an alternate composition, not a crop."
      },
      {
        q: "How many characters did Peggy Lee voice?",
        options: ["One: Darling", "Two: Darling and Peg", "Four: Darling, Peg, and both Siamese cats"],
        answer: 2,
        fact: "Lee also co-wrote the songs with Sonny Burke, including Bella Notte and He's a Tramp. Peg was renamed for her after Walt dropped the original name, Mame, a nod to First Lady Mamie Eisenhower."
      },
      {
        q: "What did Walt Disney think of the spaghetti scene?",
        options: ["He storyboarded it himself", "He wanted it cut, thinking it would look silly", "He demanded a second helping scene"],
        answer: 1,
        fact: "Animator Frank Thomas found the discarded story reel and animated the whole sequence himself without layouts. Walt saw the finished scene \u2014 meatball, shared strand, accidental kiss \u2014 and kept it."
      },
      {
        q: "Where did Lady's story come from?",
        options: ["A Grimms' fairy tale", "An original story, Disney's first for an animated feature", "A bestselling children's novel"],
        answer: 1,
        fact: "Joe Grant's spaniel, pushed aside by a new baby, met Ward Greene's cynical stray from a magazine story. Greene novelized the film in 1953, two years before release, at Walt's insistence."
      },
      {
        q: "Why did Peggy Lee sue Disney in 1988?",
        options: ["Over videocassette royalties her contract reserved", "Over a remake she disliked", "Over billing on the poster"],
        answer: 0,
        fact: "Lee, originally paid $3,500, argued her 1952 contract barred Disney from selling transcriptions of her work \u2014 and a cassette was one. A jury awarded her $2.3 million in 1991, upheld on appeal."
      }
    ]
  },
  {
    id: "rear-window-wordfind",
    code: "CJ1",
    setId: "rear-window",
    type: "wordfind",
    category: "Classic Movies",
    era: "1950s",
    title: "Rear Window Word Find",
    blurb: "From a wheelchair in Greenwich Village \u2014 hunt down 10 names from Hitchcock's courtyard thriller.",
    badgeSeries: "Courtyard Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["WHEELCHAIR", "COURTYARD", "JEFFERIES", "FLASHBULB", "TELEPHOTO", "NEWLYWEDS", "THORWALD", "STELLA", "LISA", "CAST"],
    factDrops: [
      "The courtyard was built indoors at Paramount: 31 apartments, 98 feet wide and 185 feet long, dug down into the basement so Jeff's second floor sat at street level.",
      "Hitchcock directed the neighbors across the courtyard by short-wave radio to earpieces \u2014 and appears himself, winding a clock in the songwriter's apartment."
    ]
  },
  {
    id: "rear-window-crossword",
    code: "CJ2",
    setId: "rear-window",
    type: "crossword",
    category: "Classic Movies",
    era: "1950s",
    title: "Rear Window Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Woolrich story to a forbidden classic\u2014100% fresh words, different from the word find!",
    badgeSeries: "Courtyard Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Hitchcock owned the rights and withdrew Rear Window from circulation for nearly twenty years \u2014 one of the famous forbidden five, unseen until Universal re-released it in 1983.",
    entries: [
      { dir: "A", row: 5, col: 1, answer: "KELLY", clue: "Grace ___, Lisa Fremont" },
      { dir: "D", row: 2, col: 4, answer: "WOOLRICH", clue: "Cornell ___, author of It Had to Be Murder" },
      { dir: "A", row: 6, col: 2, answer: "BURR", clue: "Raymond ___, Lars Thorwald" },
      { dir: "A", row: 3, col: 3, answer: "DOYLE", clue: "Detective Tom ___, played by Wendell Corey" },
      { dir: "A", row: 9, col: 4, answer: "HAYES", clue: "John Michael ___, screenwriter" },
      { dir: "D", row: 6, col: 2, answer: "BURKS", clue: "Robert ___, cinematographer" },
      { dir: "A", row: 2, col: 4, answer: "WAXMAN", clue: "Franz ___, credited composer" },
      { dir: "A", row: 7, col: 3, answer: "HITCHCOCK", clue: "Alfred ___, director" },
      { dir: "D", row: 3, col: 7, answer: "EDITHHEAD", clue: "Designer of Lisa's dresses, first and last name" },
      { dir: "A", row: 6, col: 5, answer: "RITTER", clue: "Thelma ___, nurse Stella" }
    ]
  },
  {
    id: "rear-window-quiz",
    code: "CJ3",
    setId: "rear-window",
    type: "quiz",
    category: "Classic Movies",
    era: "1950s",
    title: "Rear Window Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a broken leg to a forbidden classic. Beat all three for your free PDF!",
    badgeSeries: "Courtyard Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Why is Jeff confined to a wheelchair?",
        options: ["He broke his leg photographing an auto race", "He fell off a fire escape", "He was wounded in the war"],
        answer: 0,
        fact: "Photojournalist L. B. Jefferies got too close to a crashing racing car. Hitchcock shows it without dialogue: a smashed camera and a framed photograph of the car flipping toward the lens."
      },
      {
        q: "What story is the film based on?",
        options: ["A Raymond Chandler novel", "Cornell Woolrich's It Had to Be Murder", "An original Hitchcock idea with no source"],
        answer: 1,
        fact: "Woolrich's 1942 short story gave Hitchcock the watching invalid and the suspected murder. Screenwriter John Michael Hayes invented Lisa and Stella, who do not exist in the story."
      },
      {
        q: "Where was the Greenwich Village courtyard?",
        options: ["On location in New York", "Built indoors on a Paramount soundstage", "A miniature with painted backings"],
        answer: 1,
        fact: "The set held 31 apartments across 98 by 185 feet. The stage floor was removed and the courtyard dug into the basement, so Jeff's second-floor apartment actually sat at street level."
      },
      {
        q: "What role did Grace Kelly turn down to play Lisa?",
        options: ["Edie Doyle in On the Waterfront", "The lead in Sabrina", "A Hitchcock role she had already played"],
        answer: 0,
        fact: "Kelly chose Hitchcock over Elia Kazan's On the Waterfront; Eva Marie Saint took that role and won an Oscar. Kelly won her own Oscar that year for The Country Girl."
      },
      {
        q: "Where is Hitchcock's cameo?",
        options: ["Delivering Jeff's dinner", "Winding a clock in the songwriter's apartment", "Walking a dog in the courtyard"],
        answer: 1,
        fact: "Hitchcock directed the neighbors by short-wave radio to earpieces from Jeff's room \u2014 and stepped across the courtyard himself to wind the songwriter's clock."
      },
      {
        q: "Why was the film nearly impossible to see for twenty years?",
        options: ["The negative was lost in a fire", "Hitchcock owned the rights and withdrew it from circulation", "Censors banned it"],
        answer: 1,
        fact: "Ownership reverted to Hitchcock under his Paramount deal, and Rear Window became one of the forbidden five. Universal bought the rights from his estate and re-released it in 1983."
      }
    ]
  },
  {
    id: "some-like-it-hot-wordfind",
    code: "CI1",
    setId: "some-like-it-hot",
    type: "wordfind",
    category: "Classic Movies",
    era: "1950s",
    title: "Some Like It Hot Word Find",
    blurb: "From a Chicago garage to the Seminole Ritz \u2014 hunt down 10 names from the greatest comedy ever made.",
    badgeSeries: "Seminole Ritz Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["JOSEPHINE", "SUGARKANE", "SEMINOLE", "MOBSTERS", "UKULELE", "DAPHNE", "OSGOOD", "SPATS", "TANGO", "CHICAGO"],
    factDrops: [
      "The Seminole Ritz Hotel in Miami was really the Hotel del Coronado near San Diego \u2014 it still claims the film today.",
      "In 2000 the American Film Institute named Some Like It Hot the greatest American comedy of all time."
    ]
  },
  {
    id: "some-like-it-hot-crossword",
    code: "CI2",
    setId: "some-like-it-hot",
    type: "crossword",
    category: "Classic Movies",
    era: "1950s",
    title: "Some Like It Hot Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a French farce to a green-faced color test\u2014100% fresh words, different from the word find!",
    badgeSeries: "Seminole Ritz Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "The film was released without Production Code approval because of its cross-dressing \u2014 and became a hit anyway, helping loosen the censors' grip.",
    entries: [
      { dir: "A", row: 0, col: 4, answer: "DEUTSCH", clue: "Adolph ___, composer of the score" },
      { dir: "D", row: 0, col: 4, answer: "DIAMOND", clue: "I. A. L. ___, Wilder's co-writer" },
      { dir: "D", row: 0, col: 8, answer: "SHAWLEE", clue: "Joan ___, bandleader Sweet Sue" },
      { dir: "D", row: 0, col: 9, answer: "CORONADO", clue: "Hotel del ___, the real Seminole Ritz" },
      { dir: "A", row: 6, col: 1, answer: "WILDER", clue: "Billy ___, director and co-writer" },
      { dir: "D", row: 4, col: 6, answer: "BARBETTE", clue: "Female impersonator hired to coach the actors' walk" },
      { dir: "D", row: 3, col: 1, answer: "BROWN", clue: "Joe E. ___, millionaire Osgood Fielding III" },
      { dir: "A", row: 5, col: 2, answer: "FANFARE", clue: "___ of Love, the 1935 French original" },
      { dir: "A", row: 2, col: 3, answer: "RAFT", clue: "George ___, gangster Spats Colombo" },
      { dir: "D", row: 3, col: 7, answer: "ORRYKELLY", clue: "Costume designer who won the film's only Oscar" }
    ]
  },
  {
    id: "some-like-it-hot-quiz",
    code: "CI3",
    setId: "some-like-it-hot",
    type: "quiz",
    category: "Classic Movies",
    era: "1950s",
    title: "Some Like It Hot Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a stood-up lunch to the greatest comedy ever made. Beat all three for your free PDF!",
    badgeSeries: "Seminole Ritz Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Why do Joe and Jerry disguise themselves as women?",
        options: ["To win a talent contest", "They witnessed a mob massacre in Chicago and join an all-girl band to escape", "They lost a bet"],
        answer: 1,
        fact: "Working a one-night job in a garage, the saxophone and bass players witness Spats Colombo's gang execute a rival crew. The only train out of Chicago belongs to Sweet Sue's all-girl band, so Joe becomes Josephine and Jerry becomes Daphne."
      },
      {
        q: "Who did Billy Wilder first want to play Jerry?",
        options: ["Frank Sinatra", "Dean Martin", "Bob Hope"],
        answer: 0,
        fact: "Sinatra never showed up for their lunch meeting, so Wilder moved on. Jerry Lewis refused to dress as a woman on screen \u2014 later calling it his biggest regret \u2014 and Jack Lemmon got the role."
      },
      {
        q: "Why was the film shot in black and white?",
        options: ["The budget ran out", "Color tests made Curtis and Lemmon's makeup look sickly green and grotesque", "Monroe demanded it"],
        answer: 1,
        fact: "Monroe's contract favored color, but the heavy makeup hiding the men's beard stubble photographed terribly in Technicolor. Wilder showed her the tests, she agreed, and black and white also suited 1929 and the gangster parody."
      },
      {
        q: "Where was the Seminole Ritz Hotel really?",
        options: ["Miami Beach", "The Hotel del Coronado near San Diego", "A studio backlot only"],
        answer: 1,
        fact: "The Victorian Hotel del Coronado in Coronado, California, played the Miami hotel during the autumn 1958 location shoot. It still proudly claims the film today."
      },
      {
        q: "How did the censors treat the film?",
        options: ["They gave it their seal proudly", "It was released without Production Code approval, and became a hit anyway", "It was banned for a decade"],
        answer: 1,
        fact: "The Code office objected to the cross-dressing and the playful treatment of homosexuality, above all the final exchange with Osgood. United Artists released it without the seal, audiences came, and the Code's grip loosened."
      },
      {
        q: "What honor did the film receive in 2000?",
        options: ["Best Picture, retroactively", "The AFI named it the greatest American comedy of all time", "A second Oscar for Monroe"],
        answer: 1,
        fact: "The American Film Institute ranked it number one on its 100 Years... 100 Laughs list. It had already entered the National Film Registry in its first year, 1989, and won six Oscar nominations with Orry-Kelly's costumes taking the prize."
      }
    ]
  },
  {
    id: "little-richard-wordfind",
    code: "CH1",
    setId: "little-richard",
    type: "wordfind",
    category: "Classic Music",
    era: "1950s",
    title: "Little Richard Word Find",
    blurb: "From Macon to New Orleans — hunt down 10 names from the architect of rock and roll.",
    badgeSeries: "Tutti Frutti Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["PENNIMAN", "SPECIALTY", "READYTEDDY", "JENNYJENNY", "RIPITUP", "LUCILLE", "GOSPEL", "PIANO", "MOLLY", "MACON"],
    factDrops: [
      "Tutti Frutti was recorded in New Orleans on September 14, 1955, after Dorothy LaBostrie cleaned up the lyrics during the session.",
      "In 1962 the Beatles opened for Little Richard in Hamburg and Britain — Paul McCartney's whoops are a direct tribute."
    ]
  },
  {
    id: "little-richard-crossword",
    code: "CH2",
    setId: "little-richard",
    type: "crossword",
    category: "Classic Music",
    era: "1950s",
    title: "Little Richard Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Sydney Harbour ring to a Hamburg opening act—100% fresh words, different from the word find!",
    badgeSeries: "Tutti Frutti Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "At the peak of his fame in October 1957, Little Richard quit rock and roll on tour in Australia to study for the ministry.",
    entries: [
      { dir: "D", row: 3, col: 4, answer: "LABOSTRIE", clue: "Dorothy ___, who cleaned up the Tutti Frutti lyrics during the session" },
      { dir: "A", row: 5, col: 1, answer: "HAMBURG", clue: "German city where the Beatles opened for Richard in 1962" },
      { dir: "D", row: 5, col: 3, answer: "MATASSA", clue: "Cosimo ___, owner of the New Orleans studio where Tutti Frutti was cut" },
      { dir: "D", row: 5, col: 1, answer: "HENDRIX", clue: "Jimi ___, guitarist in Richard's band before he was famous" },
      { dir: "D", row: 3, col: 2, answer: "THARPE", clue: "Sister Rosetta ___, who gave 14-year-old Richard his first paid gig" },
      { dir: "A", row: 6, col: 4, answer: "OAKWOOD", clue: "Alabama college where Richard studied for the ministry" },
      { dir: "D", row: 4, col: 10, answer: "SYDNEY", clue: "Australian city whose harbour received his thrown ring" },
      { dir: "A", row: 9, col: 4, answer: "RUPE", clue: "Art ___, founder of Specialty Records" },
      { dir: "D", row: 5, col: 8, answer: "BOONE", clue: "Pat ___, whose polite Tutti Frutti cover outsold the original" },
      { dir: "A", row: 3, col: 3, answer: "BLACKWELL", clue: "Robert Bumps ___, producer of the New Orleans session" }
    ]
  },
  {
    id: "little-richard-quiz",
    code: "CH3",
    setId: "little-richard",
    type: "quiz",
    category: "Classic Music",
    era: "1950s",
    title: "Little Richard Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a Macon dish pit to the first Hall of Fame class. Beat all three for your free PDF!",
    badgeSeries: "Tutti Frutti Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where was Little Richard born, and what was his real name?",
        options: ["Richard Wayne Penniman, born in Macon, Georgia", "Richard Penniman, born in New Orleans", "Wayne Richard, born in Atlanta"],
        answer: 0,
        fact: "Born December 5, 1932, in Macon, the third of twelve children, he grew up singing in Baptist and Pentecostal churches — the shouting gospel style became his rock and roll engine."
      },
      {
        q: "Who gave him his first paid performance, at age fourteen?",
        options: ["Elvis Presley", "Sister Rosetta Tharpe", "Fats Domino"],
        answer: 1,
        fact: "Selling refreshments at the Macon City Auditorium in 1947, he befriended gospel pioneer Sister Rosetta Tharpe, who let him open her show."
      },
      {
        q: "What happened at the September 1955 New Orleans session?",
        options: ["He recorded an album of gospel songs", "The session was going nowhere until he tore into Tutti Frutti on a break, and Dorothy LaBostrie cleaned up the lyrics on the spot", "He quit music"],
        answer: 1,
        fact: "Producer Bumps Blackwell recognized the ribald club number as a hit, LaBostrie rewrote the words during the session, and the record cut on September 14, 1955, sold 200,000 copies in about ten days."
      },
      {
        q: "How did he answer Pat Boone's cover outselling Tutti Frutti?",
        options: ["He sued Boone", "He wrote faster — Long Tall Sally reached number six pop and beat Boone's cover", "He stopped recording"],
        answer: 1,
        fact: "Boone's polite Tutti Frutti reached number 12 pop to Richard's 17. Long Tall Sally topped the R&B chart and hit number six pop, ahead of Boone's version."
      },
      {
        q: "What did he do at the peak of his fame in October 1957?",
        options: ["Retired to Las Vegas", "Quit rock and roll on tour in Australia to study for the ministry", "Joined the Army"],
        answer: 1,
        fact: "Touring Australia with Gene Vincent and Eddie Cochran, he announced he was following a life in the ministry, later telling of a vision and a ring thrown into Sydney Harbour. He studied at Oakwood College and recorded gospel for five years."
      },
      {
        q: "Which unknown group opened for him on his 1962 European comeback?",
        options: ["The Rolling Stones only", "The Beatles", "The Beach Boys"],
        answer: 1,
        fact: "The Beatles opened in Hamburg and Britain in 1962; the Rolling Stones did the same a year later. Paul McCartney's whooping style is a direct tribute, and the Beatles recorded Long Tall Sally in 1964."
      }
    ]
  },
  {
    id: "nat-king-cole-wordfind",
    code: "CG1",
    setId: "nat-king-cole",
    type: "wordfind",
    category: "Classic Music",
    era: "1950s",
    title: "Nat King Cole Word Find",
    blurb: "From Montgomery to the Capitol tower — hunt down 10 names from a minister's son who became a King.",
    badgeSeries: "Unforgettable Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["MONTGOMERY", "NATUREBOY", "CHRISTMAS", "MONALISA", "TOOYOUNG", "STARDUST", "CAPITOL", "CHICAGO", "NATALIE", "PIANO"],
    factDrops: [
      "Capitol Records' round Hollywood tower was called the house that Nat built — his sales paid for it.",
      "In 1991 Natalie Cole sang Unforgettable as a duet with her father's 1951 vocal, and won Album, Record, and Song of the Year."
    ]
  },
  {
    id: "nat-king-cole-crossword",
    code: "CG2",
    setId: "nat-king-cole",
    type: "crossword",
    category: "Classic Music",
    era: "1950s",
    title: "Nat King Cole Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a trio with no drummer to a television show no sponsor would touch—100% fresh words, different from the word find!",
    badgeSeries: "Unforgettable Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "The Nat King Cole Show, which debuted on NBC on November 5, 1956, was the first nationally broadcast television variety show hosted by a Black American — and no national sponsor would sign.",
    entries: [
      { dir: "A", row: 1, col: 3, answer: "JENKINS", clue: "Gordon ___, arranger who shared the TV show's music with Nelson Riddle" },
      { dir: "D", row: 0, col: 4, answer: "MERCER", clue: "Johnny ___, songwriter who co-founded Capitol Records" },
      { dir: "A", row: 5, col: 4, answer: "RIDDLE", clue: "Nelson ___, arranger of Unforgettable and Sinatra's Capitol albums" },
      { dir: "D", row: 3, col: 8, answer: "MILLER", clue: "Johnny ___, the trio's bassist from 1943" },
      { dir: "A", row: 3, col: 0, answer: "PRINCE", clue: "Wesley ___, the trio's original bassist" },
      { dir: "A", row: 7, col: 5, answer: "AHBEZ", clue: "eden ___, lowercase-signed writer of Nature Boy who lived outdoors" },
      { dir: "D", row: 7, col: 5, answer: "ASHBY", clue: "Irving ___, guitarist who replaced Oscar Moore in the trio" },
      { dir: "D", row: 0, col: 1, answer: "MOORE", clue: "Oscar ___, the trio's original guitarist" },
      { dir: "A", row: 11, col: 1, answer: "HANDY", clue: "W. C. ___, blues pioneer Cole played in St. Louis Blues" },
      { dir: "D", row: 7, col: 2, answer: "MARIA", clue: "___ Hawkins Ellington, the Duke Ellington singer Cole married" }
    ]
  },
  {
    id: "nat-king-cole-quiz",
    code: "CG3",
    setId: "nat-king-cole",
    type: "quiz",
    category: "Classic Music",
    era: "1950s",
    title: "Nat King Cole Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a father's sermon to a duet across time. Beat all three for your free PDF!",
    badgeSeries: "Unforgettable Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where was Nat King Cole born, and where was he raised?",
        options: ["Born in Chicago, raised in Los Angeles", "Born in Montgomery, Alabama, raised in Chicago", "Born in New Orleans, raised in Harlem"],
        answer: 1,
        fact: "Nathaniel Adams Coles was born March 17, 1919, in Montgomery. At four he moved to Chicago's Bronzeville, where his father pastored a Baptist church and his mother played the organ he learned on."
      },
      {
        q: "What was unusual about the King Cole Trio?",
        options: ["It had no drummer — piano, guitar, and bass only", "It had three pianos", "Nobody sang"],
        answer: 0,
        fact: "Cole, guitarist Oscar Moore, and bassist Wesley Prince (later Johnny Miller) swung without drums, piano and guitar voicing lines like one instrument. The trio became the model for small jazz groups that followed."
      },
      {
        q: "Where did Straighten Up and Fly Right come from?",
        options: ["A Broadway musical", "One of his father's sermons — a buzzard and a monkey who talks too much", "A Johnny Mercer lyric"],
        answer: 1,
        fact: "Recorded at the trio's first Capitol session on November 30, 1943, it topped the Black music charts, crossed to pop, and sold half a million copies — Capitol's first great star was born."
      },
      {
        q: "Why was Capitol's Hollywood tower called the house that Nat built?",
        options: ["Cole designed it", "His record sales paid for it — he was Capitol's top-selling artist of the 1940s", "He lived in it"],
        answer: 1,
        fact: "The round tower at Hollywood and Vine, shaped like a stack of records, rose on the strength of Cole's hits, from The Christmas Song to Mona Lisa and Unforgettable."
      },
      {
        q: "What happened to The Nat King Cole Show on NBC?",
        options: ["It ran for a decade", "It was cancelled after one episode", "No national sponsor would sign, so Cole ended it himself after thirteen months"],
        answer: 2,
        fact: "Debuting November 5, 1956, it was the first nationally broadcast TV variety show hosted by a Black American. Ella Fitzgerald and Tony Bennett guested, some for scale or nothing, but sponsors feared boycotts. Cole's verdict: Madison Avenue was afraid of the dark."
      },
      {
        q: "How did Unforgettable return in 1991?",
        options: ["Natalie Cole sang it as a duet with her father's 1951 vocal", "It was re-recorded by Frank Sinatra", "It topped the charts as an instrumental"],
        answer: 0,
        fact: "Natalie's album Unforgettable... with Love spent five weeks at number one and won Album of the Year at the 1992 Grammys, making her the first Black woman to win it. The duet won Record and Song of the Year."
      }
    ]
  },
  {
    id: "goldfinger-wordfind",
    code: "CF1",
    setId: "goldfinger",
    type: "wordfind",
    category: "Classic Movies",
    era: "1960s",
    title: "Goldfinger Word Find",
    blurb: "A gold-obsessed villain, a gadget car, and Fort Knox \u2014 hunt down 10 names from Miami to Kentucky.",
    badgeSeries: "Fort Knox Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["GOLDFINGER", "MONEYPENNY", "FORTKNOX", "CONNERY", "ODDJOB", "BASSEY", "AURIC", "MIAMI", "TILLY", "JILL"],
    factDrops: [
      "Shirley Bassey held the final note of the title song until she nearly fainted \u2014 and sang two more Bond themes, more than any other singer.",
      "Corgi's die-cast Aston Martin DB5, painted gold with a working ejector seat, was the biggest-selling toy of 1964."
    ]
  },
  {
    id: "goldfinger-crossword",
    code: "CF2",
    setId: "goldfinger",
    type: "crossword",
    category: "Classic Movies",
    era: "1960s",
    title: "Goldfinger Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a dubbed villain to a gold-painted girl\u2014100% fresh words, different from the word find!",
    badgeSeries: "Fort Knox Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Goldfinger cost about $3 million \u2014 as much as the first two Bond films combined \u2014 and became the first Bond film to gross over $100 million.",
    entries: [
      { dir: "A", row: 3, col: 0, answer: "BLACKMAN", clue: "Honor ___, Pussy Galore, fresh from The Avengers" },
      { dir: "D", row: 1, col: 7, answer: "PINEWOOD", clue: "The studio where the Fort Knox vault was built" },
      { dir: "A", row: 4, col: 0, answer: "BRICUSSE", clue: "Leslie ___, co-lyricist of the title song" },
      { dir: "A", row: 2, col: 4, answer: "HAMILTON", clue: "Guy ___, the director who added the swagger" },
      { dir: "D", row: 4, col: 5, answer: "SAKATA", clue: "Harold ___, Olympic weightlifter who played Oddjob" },
      { dir: "D", row: 2, col: 11, answer: "NEWLEY", clue: "Anthony ___, co-lyricist who sang the demo" },
      { dir: "A", row: 9, col: 4, answer: "BARRY", clue: "John ___, composer of score and title song" },
      { dir: "D", row: 0, col: 10, answer: "FROBE", clue: "Gert ___, the villain, dubbed by Michael Collins" },
      { dir: "A", row: 7, col: 4, answer: "EATON", clue: "Shirley ___, Jill Masterson, the golden girl" },
      { dir: "D", row: 0, col: 5, answer: "ADAM", clue: "Ken ___, production designer of the vault and the DB5" }
    ]
  },
  {
    id: "goldfinger-quiz",
    code: "CF3",
    setId: "goldfinger",
    type: "quiz",
    category: "Classic Movies",
    era: "1960s",
    title: "Goldfinger Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a dubbed villain to a number-one album. Beat all three for your free PDF!",
    badgeSeries: "Fort Knox Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What is Goldfinger's actual plan for Fort Knox?",
        options: ["Steal all the gold", "Irradiate the gold with a dirty bomb so his own gold soars in value", "Melt it into a Rolls-Royce"],
        answer: 1,
        fact: "Ian Fleming's novel had him stealing the gold, but screenwriter Richard Maibaum pointed out that hauling it away would take days. Operation Grand Slam instead makes America's gold untouchable."
      },
      {
        q: "What car does Q give Bond?",
        options: ["An Aston Martin DB5 with an ejector seat", "A gold Rolls-Royce Phantom III", "A Ford Mustang convertible"],
        answer: 0,
        fact: "Fleming's Bond drove a DB Mark III. Designer Ken Adam upgraded to the brand-new DB5, and John Stears' team spent about six weeks adding machine guns, revolving plates, and the ejector seat."
      },
      {
        q: "Who sang the title song?",
        options: ["Matt Monro", "Shirley Bassey", "Honor Blackman"],
        answer: 1,
        fact: "John Barry composed it, Anthony Newley and Leslie Bricusse wrote the lyric without seeing the film, and Bassey held the final note until she nearly fainted. She sang two more Bond themes, more than any other singer."
      },
      {
        q: "What is unusual about Gert Frobe's performance as Goldfinger?",
        options: ["He improvised every line", "He spoke little English, so Michael Collins dubbed nearly all his dialogue", "He played Oddjob too"],
        answer: 1,
        fact: "Frobe learned his lines phonetically and delivered them too slowly. Collins' redub is praised as one of the most successful dubs in cinema history."
      },
      {
        q: "Who played Oddjob?",
        options: ["A professional wrestler and Olympic silver-medalist weightlifter", "A former MI6 agent", "Sean Connery in disguise"],
        answer: 0,
        fact: "Harold Sakata won weightlifting silver at the 1948 London Olympics and wrestled as Tosh Togo. He burned his hands filming Oddjob's electrocution and finished the take."
      },
      {
        q: "How did the soundtrack album do in America?",
        options: ["It never charted", "It reached number one, the first Bond soundtrack to top the chart", "It was banned"],
        answer: 1,
        fact: "Barry's album hit number one on the Billboard 200 in March 1965, displacing the Beatles' A Hard Day's Night, and stayed on the chart 70 weeks. The film also won the series' first Oscar, for sound effects editing."
      }
    ]
  },
  {
    id: "west-side-story-wordfind",
    code: "CE1",
    setId: "west-side-story",
    type: "wordfind",
    category: "Classic Movies",
    era: "1960s",
    title: "West Side Story Word Find",
    blurb: "Two gangs, one playground, and a love story \u2014 hunt down 10 names from the Jets to the Sharks.",
    badgeSeries: "Jets & Sharks Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["SOMEWHERE", "BERNARDO", "TONIGHT", "AMERICA", "SHARKS", "ANITA", "MARIA", "TONY", "RIFF", "JETS"],
    factDrops: [
      "George Chakiris won the Oscar as Bernardo, leader of the Sharks \u2014 after playing Riff, leader of the Jets, in the London stage production.",
      "The soundtrack album was the best-performing album in America in both 1962 and 1963."
    ]
  },
  {
    id: "west-side-story-crossword",
    code: "CE2",
    setId: "west-side-story",
    type: "crossword",
    category: "Classic Movies",
    era: "1960s",
    title: "West Side Story Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from ghost singers to the Rivoli Theatre\u2014100% fresh words, different from the word find!",
    badgeSeries: "Jets & Sharks Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "West Side Story won 10 of its 11 Academy Award nominations \u2014 still the most Oscars ever won by a musical.",
    entries: [
      { dir: "A", row: 5, col: 2, answer: "CHAKIRIS", clue: "George ___, Oscar-winning Bernardo who had played Riff in London" },
      { dir: "D", row: 4, col: 4, answer: "TAMBLYN", clue: "Russ ___, the gymnast who played Riff" },
      { dir: "D", row: 4, col: 7, answer: "KRUPKE", clue: "Officer ___, the policeman the Jets sing about" },
      { dir: "A", row: 10, col: 0, answer: "MORENO", clue: "Rita ___, Anita, the first Latina actress to win an Oscar" },
      { dir: "A", row: 8, col: 0, answer: "RIVOLI", clue: "The New York theatre where the film premiered in October 1961" },
      { dir: "A", row: 9, col: 6, answer: "LEHMAN", clue: "Ernest ___, who wrote the screenplay" },
      { dir: "D", row: 4, col: 11, answer: "LAURENTS", clue: "Arthur ___, who wrote the stage musical's book" },
      { dir: "D", row: 0, col: 2, answer: "MIRISCH", clue: "The ___ Company, which produced the film" },
      { dir: "D", row: 7, col: 1, answer: "NIXON", clue: "Marni ___, Maria's uncredited singing voice" },
      { dir: "A", row: 2, col: 1, answer: "BRYANT", clue: "Jimmy ___, Tony's uncredited singing voice" }
    ]
  },
  {
    id: "west-side-story-quiz",
    code: "CE3",
    setId: "west-side-story",
    type: "quiz",
    category: "Classic Movies",
    era: "1960s",
    title: "West Side Story Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a fired director to a record-breaking album. Beat all three for your free PDF!",
    badgeSeries: "Jets & Sharks Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What was the musical originally called?",
        options: ["East Side Story \u2014 a Catholic boy and a Jewish girl on the Lower East Side", "Jets and Sharks", "Romeo in New York"],
        answer: 0,
        fact: "Jerome Robbins pitched it in 1949 and Arthur Laurents drafted East Side Story. Shelved for years, it returned as rival gangs on the Upper West Side, with Stephen Sondheim writing lyrics in his Broadway debut."
      },
      {
        q: "What happened to co-director Jerome Robbins during filming?",
        options: ["He quit to return to Broadway", "He was dismissed for running behind schedule \u2014 then shared the Best Director Oscar", "He was replaced by Leonard Bernstein"],
        answer: 1,
        fact: "After 45 days the film was 24 days behind schedule. Robert Wise finished it but insisted Robbins keep co-directing credit, and both men won Best Director \u2014 the first shared directing Oscar."
      },
      {
        q: "Who actually sang Maria's songs?",
        options: ["Natalie Wood", "Rita Moreno", "Marni Nixon, uncredited at the time"],
        answer: 2,
        fact: "Wood pre-recorded and filmed to her own voice, but the music team used soprano Marni Nixon, who re-recorded to match the filmed performance and later won a share of the soundtrack royalties."
      },
      {
        q: "What is unusual about George Chakiris as Bernardo?",
        options: ["He had played Riff, leader of the rival Jets, in London", "He had never danced before", "He was dubbed by Jimmy Bryant"],
        answer: 0,
        fact: "Chakiris switched gangs for the film and won the Best Supporting Actor Oscar. He was also the only principal who did all of his own singing."
      },
      {
        q: "Where were the opening street scenes filmed?",
        options: ["On a Hollywood backlot", "On real Manhattan blocks about to be demolished for Lincoln Center", "In Puerto Rico"],
        answer: 1,
        fact: "West 68th Street and an East 110th Street playground stood in for the neighborhood; the 68th Street blocks were inside the San Juan Hill clearance zone and were torn down soon after."
      },
      {
        q: "How did the film do at the Academy Awards?",
        options: ["It won Best Picture only", "It was shut out", "It won 10 of 11 nominations \u2014 the most Oscars ever for a musical"],
        answer: 2,
        fact: "Only the screenplay nomination lost. Rita Moreno became the first Latina actress to win an Oscar, and the soundtrack album was America's best-performing album in both 1962 and 1963."
      }
    ]
  },
  {
    id: "american-graffiti-wordfind",
    code: "CD1",
    setId: "american-graffiti",
    type: "wordfind",
    category: "Classic Movies",
    era: "1970s",
    title: "American Graffiti Word Find",
    blurb: "One night, four friends, and a whole town cruising \u2014 hunt down 10 names from Modesto to the Thunderbird.",
    badgeSeries: "Modesto Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["THUNDERBIRD", "CRUISING", "MODESTO", "IMPALA", "MILNER", "LAURIE", "DEBBIE", "FALFA", "CAROL", "TOAD"],
    factDrops: [
      "Lucas said he was all four boys: he started as Terry the Toad, became drag champion John Milner, and ended as Curt, who leaves for college.",
      "Buddy Holly sings That'll Be the Day and Maybe Baby on the soundtrack \u2014 he holds his own set on our Classic Music shelf."
    ]
  },
  {
    id: "american-graffiti-crossword",
    code: "CD2",
    setId: "american-graffiti",
    type: "crossword",
    category: "Classic Movies",
    era: "1970s",
    title: "American Graffiti Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a carpenter named Harrison Ford to the Wolfman himself\u2014100% fresh words, different from the word find!",
    badgeSeries: "Modesto Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "American Graffiti cost roughly $770,000, was shot in about 28 nights, and became one of the most profitable films ever made.",
    entries: [
      { dir: "A", row: 2, col: 3, answer: "PETALUMA", clue: "The town that stood in for Modesto after San Rafael said no" },
      { dir: "D", row: 0, col: 6, answer: "PHARAOHS", clue: "The gang that makes Curt help rip out a police car's axle" },
      { dir: "A", row: 0, col: 3, answer: "COPPOLA", clue: "Francis Ford ___, the producer who backed Lucas" },
      { dir: "A", row: 4, col: 3, answer: "HOWARD", clue: "Ron ___, Steve Bolander, soon to be Richie Cunningham" },
      { dir: "A", row: 7, col: 2, answer: "LUCAS", clue: "George ___, the Modesto boy who directed it" },
      { dir: "A", row: 6, col: 6, answer: "HUYCK", clue: "Willard ___, co-writer with Gloria Katz" },
      { dir: "D", row: 5, col: 2, answer: "WOLFMAN", clue: "___ Jack, the voice on every car radio in town" },
      { dir: "A", row: 9, col: 0, answer: "SOMERS", clue: "Suzanne ___, the blonde in the white Thunderbird" },
      { dir: "D", row: 1, col: 10, answer: "KATZ", clue: "Gloria ___, co-writer with Willard Huyck" },
      { dir: "D", row: 2, col: 0, answer: "DREYFUSS", clue: "Richard ___, who played Curt Henderson" }
    ]
  },
  {
    id: "american-graffiti-quiz",
    code: "CD3",
    setId: "american-graffiti",
    type: "quiz",
    category: "Classic Movies",
    era: "1970s",
    title: "American Graffiti Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from 42 licensed hits to the epilogue that broke hearts. Beat all three for your free PDF!",
    badgeSeries: "Modesto Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Why did Lucas call the film a musical?",
        options: ["42 original rock and roll records carry it like songs in a stage musical", "The cast sang between takes", "It was adapted from a Broadway show"],
        answer: 0,
        fact: "Nobody sings or dances, but Lucas wrote specific 1955\u20131962 hits into the script scene by scene. Licensing the 42 songs took about a tenth of the whole budget."
      },
      {
        q: "Which giant of rock and roll is missing from the soundtrack?",
        options: ["Elvis Presley \u2014 his songs cost too much to license", "Buddy Holly", "Chuck Berry"],
        answer: 0,
        fact: "Buddy Holly sings That'll Be the Day and Maybe Baby, and Chuck Berry sings Johnny B. Goode. Elvis was priced out of the night entirely."
      },
      {
        q: "What was Harrison Ford doing before he played Bob Falfa?",
        options: ["Working as a carpenter", "Starring in westerns", "Directing commercials"],
        answer: 0,
        fact: "Ford had mostly given up acting and had done carpentry for casting director Fred Roos. Falfa was his first significant role; four years later Lucas cast him as Han Solo."
      },
      {
        q: "Where was Modesto actually filmed?",
        options: ["Mostly Petaluma, after San Rafael revoked permission", "On a Universal backlot", "In Modesto itself"],
        answer: 0,
        fact: "Filming began in San Rafael in June 1972, but the city would not allow a third day. The production moved to Petaluma and shot about 28 nights there."
      },
      {
        q: "What is the connection to Happy Days?",
        options: ["ABC revived its shelved pilot and styled it to echo the film, casting Ron Howard", "It was a direct spin-off with the same characters", "There is none at all"],
        answer: 0,
        fact: "The Happy Days pilot had aired in 1972 as part of Love, American Style. The film's success revived it, with Steve Bolander himself, Ron Howard, as Richie Cunningham. Happy Days holds its own set on our Classic TV shelf."
      },
      {
        q: "What did the film's success make possible?",
        options: ["Star Wars \u2014 the profits bankrolled Lucasfilm", "A sequel the following year", "Lucas retiring from directing"],
        answer: 0,
        fact: "On roughly $770,000, the film earned over $55 million in its first run. The American Film Institute has said that without it, Star Wars would have been impossible."
      }
    ]
  },
  {
    id: "rocky-wordfind",
    code: "CC1",
    setId: "rocky",
    type: "wordfind",
    category: "Classic Movies",
    era: "1970s",
    title: "Rocky Word Find",
    blurb: "From a debt collector's turtles to the top of the museum steps \u2014 hunt down 10 names from Philadelphia to Butkus.",
    badgeSeries: "Philadelphia Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["PHILADELPHIA", "STALLONE", "BALBOA", "ADRIAN", "APOLLO", "MICKEY", "PAULIE", "BUTKUS", "CREED", "TURTLES"],
    factDrops: [
      "Stallone wrote Rocky in about three days after watching Chuck Wepner go fifteen rounds with Muhammad Ali in March 1975.",
      "The empty ice rink was a budget cut: the production could not afford extras, so Rocky and Adrian skated alone."
    ]
  },
  {
    id: "rocky-crossword",
    code: "CC2",
    setId: "rocky",
    type: "crossword",
    category: "Classic Movies",
    era: "1970s",
    title: "Rocky Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Bayonne liquor salesman to a brand-new camera\u2014100% fresh words, different from the word find!",
    badgeSeries: "Philadelphia Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Rocky cost about one million dollars, shot in 28 days, and became the highest-grossing film of 1976.",
    entries: [
      { dir: "D", row: 7, col: 7, answer: "CONTI", clue: "Bill ___, composer of Gonna Fly Now" },
      { dir: "A", row: 9, col: 0, answer: "AVILDSEN", clue: "John G. ___, the Oscar-winning director" },
      { dir: "D", row: 5, col: 3, answer: "WINKLER", clue: "Irwin ___, producer who bet on Stallone" },
      { dir: "D", row: 0, col: 2, answer: "BICENTENNIAL", clue: "America's 200th birthday, the year of the Creed fight" },
      { dir: "A", row: 10, col: 4, answer: "WEATHERS", clue: "Carl ___, the ex-Raider who played Apollo" },
      { dir: "D", row: 6, col: 9, answer: "SHIRE", clue: "Talia ___, who played Adrian" },
      { dir: "A", row: 3, col: 0, answer: "STEADICAM", clue: "Garrett Brown's new camera rig that ran with Rocky" },
      { dir: "A", row: 5, col: 3, answer: "WEPNER", clue: "Chuck ___, the real underdog who inspired the script" },
      { dir: "D", row: 3, col: 8, answer: "MEREDITH", clue: "Burgess ___, who played Mickey" },
      { dir: "A", row: 2, col: 2, answer: "CHARTOFF", clue: "Robert ___, Winkler's producing partner" }
    ]
  },
  {
    id: "rocky-quiz",
    code: "CC3",
    setId: "rocky",
    type: "quiz",
    category: "Classic Movies",
    era: "1970s",
    title: "Rocky Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a three-day script to Best Picture. Beat all three for your free PDF!",
    badgeSeries: "Philadelphia Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What inspired Stallone to write Rocky?",
        options: ["Chuck Wepner lasting fifteen rounds against Muhammad Ali", "A newspaper story about a Philadelphia gym", "His own amateur boxing career"],
        answer: 0,
        fact: "On March 24, 1975, liquor salesman Chuck Wepner knocked Ali down and survived into the fifteenth round. Stallone went home and wrote the screenplay in about three days."
      },
      {
        q: "Why was the budget only about one million dollars?",
        options: ["The studio hedged because Stallone insisted on starring", "Boxing films were out of fashion", "It was shot entirely on location for free"],
        answer: 0,
        fact: "United Artists wanted a proven star and offered Stallone six figures for the script alone. He refused unless he played Rocky, so the studio agreed \u2014 with a shoestring budget and a 28-day schedule."
      },
      {
        q: "Why is the ice rink empty on Rocky and Adrian's first date?",
        options: ["The production could not afford extras", "It was filmed at 4 a.m. for the light", "Adrian asked Rocky to rent the whole rink"],
        answer: 0,
        fact: "The scene was written for a crowded public rink. With no money for hundreds of extras, it became ten stolen minutes alone after closing \u2014 the film's tenderest scene."
      },
      {
        q: "Who was Butkus?",
        options: ["Stallone's own bullmastiff", "A studio dog rented by the day", "Carl Weathers' dog"],
        answer: 0,
        fact: "Butkus belonged to Stallone, who has said he once sold the dog for about forty dollars to buy food, then bought him back when the script sold. The turtles Cuff and Link were his too."
      },
      {
        q: "How did Gonna Fly Now do on the charts?",
        options: ["Number one on the Billboard Hot 100 in July 1977", "It never charted", "Number one only in Philadelphia"],
        answer: 0,
        fact: "Bill Conti's theme, with barely thirty words of lyric, was Oscar-nominated, then topped the Hot 100 on July 2, 1977. Four different versions charted that year."
      },
      {
        q: "What did Rocky win at the Oscars?",
        options: ["Best Picture, Director, and Film Editing", "Best Actor for Stallone", "Nothing \u2014 it was a box-office hit only"],
        answer: 0,
        fact: "Ten nominations, three wins, beating Network, All the President's Men, Bound for Glory, and Taxi Driver. Stallone was nominated as both actor and writer \u2014 only the third person ever, after Chaplin and Welles."
      }
    ]
  },
  {
    id: "queen-wordfind",
    code: "CB1",
    setId: "queen",
    type: "wordfind",
    category: "Classic Music",
    era: "1970s",
    title: "Queen Word Find",
    blurb: "From Stone Town, Zanzibar to twenty minutes at Wembley \u2014 hunt down 10 names from Killer Queen to the Champions.",
    badgeSeries: "Bohemian Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["CHAMPIONS", "BOHEMIAN", "RHAPSODY", "ZANZIBAR", "MERCURY", "WEMBLEY", "RADIO", "DEACON", "TAYLOR", "KILLER"],
    factDrops: [
      "Kenny Everett was told not to play Bohemian Rhapsody. He played it fourteen times in one weekend, and EMI surrendered.",
      "ABBA's Mamma Mia ended Bohemian Rhapsody's nine-week run at number one in Britain \u2014 ABBA share our Classic Music shelf."
    ]
  },
  {
    id: "queen-crossword",
    code: "CB2",
    setId: "queen",
    type: "crossword",
    category: "Classic Music",
    era: "1970s",
    title: "Queen Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a fireplace guitar to Knebworth\u2014100% fresh words, different from the word find!",
    badgeSeries: "Bohemian Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Queen's 1981 Greatest Hits is the best-selling album in British chart history.",
    entries: [
      { dir: "D", row: 4, col: 0, answer: "TRIDENT", clue: "The London studio company that first signed Queen" },
      { dir: "A", row: 8, col: 0, answer: "EVERETT", clue: "Kenny ___, the DJ who played Bohemian Rhapsody fourteen times" },
      { dir: "D", row: 7, col: 3, answer: "CREST", clue: "The coat of arms Freddie designed from the four zodiac signs" },
      { dir: "A", row: 5, col: 0, answer: "REDSPECIAL", clue: "Brian May's homemade guitar, built with his father" },
      { dir: "D", row: 1, col: 5, answer: "BOWIE", clue: "David ___, their Under Pressure duet partner" },
      { dir: "A", row: 3, col: 1, answer: "KNEBWORTH", clue: "The park where Freddie played his last Queen concert, 1986" },
      { dir: "A", row: 10, col: 3, answer: "SMILE", clue: "The band May and Taylor played in before Queen" },
      { dir: "A", row: 1, col: 5, answer: "BULSARA", clue: "Freddie's birth surname" },
      { dir: "D", row: 0, col: 3, answer: "GOWERS", clue: "Bruce ___, director of the Bohemian Rhapsody video" },
      { dir: "D", row: 0, col: 11, answer: "BAKER", clue: "Roy Thomas ___, producer of A Night at the Opera" }
    ]
  },
  {
    id: "queen-quiz",
    code: "CB3",
    setId: "queen",
    type: "quiz",
    category: "Classic Music",
    era: "1970s",
    title: "Queen Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Zanzibar to Live Aid. Beat all three for your free PDF!",
    badgeSeries: "Bohemian Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where was Freddie Mercury born?",
        options: ["Stone Town, Zanzibar", "Bombay, India", "Feltham, London"],
        answer: 0,
        fact: "He was born Farrokh Bulsara on September 5, 1946, to Parsi parents from western India. The family fled the Zanzibar Revolution to Feltham, Middlesex, in 1964."
      },
      {
        q: "Who renamed the band Smile to Queen?",
        options: ["Freddie Mercury, the new singer", "Brian May", "Their record label"],
        answer: 0,
        fact: "Freddie joined May and Taylor in 1970, persuaded them to become Queen over their reservations, changed his own surname to Mercury, and designed the crest from the four zodiac signs. John Deacon completed the line-up in 1971."
      },
      {
        q: "How did Bohemian Rhapsody get released unedited?",
        options: ["DJ Kenny Everett played it fourteen times in one weekend", "EMI loved it immediately", "It was shortened for radio first"],
        answer: 0,
        fact: "EMI thought six minutes unplayable. Everett, given a copy not to broadcast, played it fourteen times over one October weekend in 1975 until listeners besieged record shops. It spent nine weeks at number one in Britain."
      },
      {
        q: "Which record ended Bohemian Rhapsody's nine weeks at number one?",
        options: ["ABBA's Mamma Mia", "Elton John's Island Girl", "David Bowie's Golden Years"],
        answer: 0,
        fact: "Mamma Mia displaced it in January 1976. ABBA hold their own set on our Classic Music \u00b7 1970s shelf \u2014 a small piece of chart history preserved."
      },
      {
        q: "Who wrote Another One Bites the Dust?",
        options: ["John Deacon, the quiet bassist", "Freddie Mercury", "Brian May"],
        answer: 0,
        fact: "All four members wrote hits: Freddie's Bohemian Rhapsody, Brian's We Will Rock You, Roger's Radio Ga Ga, and Deacon's Another One Bites the Dust, an American number one in 1980."
      },
      {
        q: "What happened on July 13, 1985?",
        options: ["Queen stole Live Aid at Wembley in twenty minutes", "Freddie's last concert", "Bohemian Rhapsody was recorded"],
        answer: 0,
        fact: "Written off as a seventies band, Queen rehearsed a short set to the second and conquered 72,000 people at Wembley. Freddie's last Queen concert came a year later, at Knebworth in August 1986."
      }
    ]
  },
  {
    id: "abba-wordfind",
    code: "CA1",
    setId: "abba",
    type: "wordfind",
    category: "Classic Music",
    era: "1970s",
    title: "ABBA Word Find",
    blurb: "From a Brighton song contest to a London arena of digital avatars \u2014 hunt down 10 names from Stockholm to Chiquitita.",
    badgeSeries: "Dancing Queen Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["DANCINGQUEEN", "CHIQUITITA", "STOCKHOLM", "ANDERSSON", "WATERLOO", "FERNANDO", "MAMMAMIA", "LYNGSTAD", "ULVAEUS", "AGNETHA"],
    factDrops: [
      "\"Dancing Queen\" reached number one in America on April 9, 1977 \u2014 for exactly one week. It is ABBA's only US chart-topper.",
      "ABBA won Eurovision in Brighton on April 6, 1974. The Mamma Mia! musical opened in London on April 6, 1999 \u2014 twenty-five years to the day."
    ]
  },
  {
    id: "abba-crossword",
    code: "CA2",
    setId: "abba",
    type: "crossword",
    category: "Classic Music",
    era: "1970s",
    title: "ABBA Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Napoleon costume to digital avatars\u2014100% fresh words, different from the word find!",
    badgeSeries: "Dancing Queen Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "ABBA Gold became the first album ever to spend 1,000 weeks on the British albums chart, in July 2021.",
    entries: [
      { dir: "A", row: 5, col: 1, answer: "EUROVISION", clue: "The song contest ABBA won in 1974" },
      { dir: "D", row: 1, col: 7, answer: "HALLSTROM", clue: "Lasse ___, director of ABBA's famous promo clips" },
      { dir: "A", row: 1, col: 3, answer: "BRIGHTON", clue: "The English seaside city where Waterloo won" },
      { dir: "D", row: 4, col: 10, answer: "ANDERSON", clue: "Stig ___, the manager who named the group (one S)" },
      { dir: "A", row: 11, col: 4, answer: "RINGRING", clue: "Their 1973 contest entry, which finished third" },
      { dir: "D", row: 4, col: 3, answer: "ARRIVAL", clue: "The 1976 album carrying Dancing Queen" },
      { dir: "A", row: 9, col: 0, answer: "VOYAGE", clue: "Their first album in forty years, in 2021" },
      { dir: "D", row: 3, col: 1, answer: "CHESS", clue: "The Björn-and-Benny musical written with Tim Rice" },
      { dir: "A", row: 8, col: 6, answer: "POLAR", clue: "Stig Anderson's Stockholm record label" },
      { dir: "A", row: 3, col: 5, answer: "GOLD", clue: "The 1992 compilation that spent 1,000 weeks on the UK chart" }
    ]
  },
  {
    id: "abba-quiz",
    code: "CA3",
    setId: "abba",
    type: "quiz",
    category: "Classic Music",
    era: "1970s",
    title: "ABBA Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Brighton to the ABBAtars. Beat all three for your free PDF!",
    badgeSeries: "Dancing Queen Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where did ABBA win the Eurovision Song Contest in 1974?",
        options: ["Brighton, England", "Stockholm, Sweden", "Dublin, Ireland"],
        answer: 0,
        fact: "On April 6, 1974, \"Waterloo\" won in Brighton with 24 points \u2014 Sweden's first Eurovision title. The conductor led the orchestra dressed as Napoleon."
      },
      {
        q: "What is ABBA's only American number-one single?",
        options: ["Dancing Queen", "Waterloo", "Take a Chance on Me"],
        answer: 0,
        fact: "It reached number one on the Billboard Hot 100 on April 9, 1977, for exactly one week. Britain, meanwhile, gave ABBA nine number-one singles."
      },
      {
        q: "Which country adopted ABBA first, before Britain or America?",
        options: ["Australia", "Canada", "Japan"],
        answer: 0,
        fact: "The TV show Countdown played their promo clips until Australia surrendered: \"Fernando\" held number one there for fourteen weeks in 1976."
      },
      {
        q: "When did the Mamma Mia! stage musical open in London?",
        options: ["April 6, 1999 \u2014 twenty-five years to the day after Brighton", "New Year's Eve 1999", "The same week as the film, in 2008"],
        answer: 0,
        fact: "The musical opened at the Prince Edward Theatre exactly a quarter-century after the Eurovision win. More than 70 million people have seen it since."
      },
      {
        q: "Who sang \"The Winner Takes It All,\" Björn's lyric about a marriage ending?",
        options: ["Agnetha \u2014 his own ex-wife", "Frida", "Both women together"],
        answer: 0,
        fact: "Björn and Agnetha separated in 1979; the song became a British number one in 1980, sung by the woman it was about."
      },
      {
        q: "What happened in 2021 and 2022?",
        options: ["A new album, Voyage, then a London residency with digital ABBAtars", "A farewell world tour", "A Eurovision comeback"],
        answer: 0,
        fact: "Voyage was their first album in forty years and reached number two in America. Since May 2022, motion-captured avatars have performed nightly in London with a live band."
      }
    ]
  },
  {
    id: "eagles-wordfind",
    code: "BZ1",
    setId: "eagles",
    type: "wordfind",
    category: "Classic Music",
    era: "1970s",
    title: "Eagles Word Find",
    blurb: "From Linda Ronstadt's backing band to the best-selling album in American history \u2014 hunt down 10 names from Winslow to the Hotel California.",
    badgeSeries: "Hotel California Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["CALIFORNIA", "TAKEITEASY", "DESPERADO", "MEISNER", "WINSLOW", "TEQUILA", "WITCHY", "HENLEY", "WALSH", "FREY"],
    factDrops: [
      "Their Greatest Hits (1971-1975) was a stopgap the band did not want. It is now the best-selling album in United States history, over 40 million units.",
      "The four founding Eagles first played together as Linda Ronstadt's backing band \u2014 once, at Disneyland."
    ]
  },
  {
    id: "eagles-crossword",
    code: "BZ2",
    setId: "eagles",
    type: "crossword",
    category: "Classic Music",
    era: "1970s",
    title: "Eagles Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Disneyland gig to a Mexican Reggae demo\u2014100% fresh words, different from the word find!",
    badgeSeries: "Hotel California Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Hotel California lost the Album of the Year Grammy to Fleetwood Mac's Rumours \u2014 both bands sit on our Classic Music shelf.",
    entries: [
      { dir: "A", row: 5, col: 2, answer: "TROUBADOUR", clue: "The Los Angeles club where Frey and Henley first crossed paths" },
      { dir: "D", row: 1, col: 2, answer: "RONSTADT", clue: "Linda ___, whose backing band became the Eagles" },
      { dir: "A", row: 4, col: 2, answer: "SZYMCZYK", clue: "Bill ___, the producer who brought in Don Felder and Joe Walsh's sound" },
      { dir: "A", row: 2, col: 1, answer: "SOUTHER", clue: "J.D. ___, songwriter friend who pointed Ronstadt to Frey" },
      { dir: "D", row: 5, col: 6, answer: "BROWNE", clue: "Jackson ___, who co-wrote Take It Easy with Frey" },
      { dir: "A", row: 10, col: 2, answer: "GEFFEN", clue: "David ___, who signed them to his brand-new label" },
      { dir: "A", row: 9, col: 1, answer: "LEADON", clue: "Bernie ___, founding guitarist who quit in 1975" },
      { dir: "D", row: 0, col: 11, answer: "FELDER", clue: "Don ___, hired mid-album, co-wrote Hotel California" },
      { dir: "D", row: 2, col: 1, answer: "SCHMIT", clue: "Timothy B. ___, bassist who replaced Meisner in 1977" },
      { dir: "D", row: 1, col: 10, answer: "ASYLUM", clue: "The Geffen label that released their seventies albums" }
    ]
  },
  {
    id: "eagles-quiz",
    code: "BZ3",
    setId: "eagles",
    type: "quiz",
    category: "Classic Music",
    era: "1970s",
    title: "Eagles Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Disneyland to Hell Freezes Over. Beat all three for your free PDF!",
    badgeSeries: "Hotel California Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did the founding Eagles first play together?",
        options: ["As Linda Ronstadt's backing band", "As a high-school band in Detroit", "As session men at Abbey Road"],
        answer: 0,
        fact: "Frey, Henley, Leadon, and Meisner were recruited for Ronstadt's band in 1971. They played live behind her once, at Disneyland, all appear on her 1972 album, then signed to Geffen's new Asylum label as the Eagles."
      },
      {
        q: "What did Glenn Frey add to Take It Easy?",
        options: ["The Winslow, Arizona corner and the flatbed Ford", "The guitar solo", "The title"],
        answer: 0,
        fact: "Jackson Browne had written most of the song but stalled on verse two. Frey, his neighbor, supplied the famous corner and earned a co-writing credit. It reached number 12 in 1972."
      },
      {
        q: "What is the best-selling album in United States history?",
        options: ["Their Greatest Hits (1971-1975)", "Hotel California", "Thriller"],
        answer: 0,
        fact: "Released in February 1976 as a stopgap, it was the first album ever certified Platinum and in January 2026 became the first certified Quadruple Diamond \u2014 over 40 million American units."
      },
      {
        q: "Who replaced Bernie Leadon in 1975?",
        options: ["Joe Walsh", "Don Felder", "Timothy B. Schmit"],
        answer: 0,
        fact: "Leadon, the country conscience, quit in December 1975. Walsh, from the James Gang, brought the harder edge \u2014 and the Life in the Fast Lane riff. Felder had already joined in 1974; Schmit replaced Meisner in 1977."
      },
      {
        q: "What was Hotel California's working nickname?",
        options: ["Mexican Reggae", "Desert Rose", "The Beverly Hills Song"],
        answer: 0,
        fact: "It began as one of Don Felder's instrumental demos. Henley wrote the lyric of the beautiful trap, and the Felder-Walsh guitar duel closed it. Record of the Year at the 1978 Grammys."
      },
      {
        q: "What happened in 1994?",
        options: ["Hell froze over \u2014 the band reunited", "They entered the Rock Hall", "Glenn Frey left the band"],
        answer: 0,
        fact: "After the 1980 breakup Henley said a reunion would come when hell froze over. The 1994 Hell Freezes Over album topped the charts; the Hall of Fame followed in 1998, with all seven Eagles playing together."
      }
    ]
  },
  {
    id: "aretha-franklin-wordfind",
    code: "BY1",
    setId: "aretha-franklin",
    type: "wordfind",
    category: "Classic Music",
    era: "1960s",
    title: "Aretha Franklin Word Find",
    blurb: "From a Detroit choir loft to the Queen of Soul \u2014 hunt down 10 names from Memphis to Lady Soul.",
    badgeSeries: "Queen of Soul Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["ATLANTIC", "LADYSOUL", "MEMPHIS", "DETROIT", "RESPECT", "GOSPEL", "NATURAL", "PIANO", "THINK", "CHAIN"],
    factDrops: [
      "Columbia had Aretha for six years and managed one Top 40 single. Atlantic put her at the piano \u2014 and her first single there sold a million.",
      "Her best-selling album was not a soul record. It was Amazing Grace, recorded live in a Los Angeles church in 1972."
    ]
  },
  {
    id: "aretha-franklin-crossword",
    code: "BY2",
    setId: "aretha-franklin",
    type: "crossword",
    category: "Classic Music",
    era: "1960s",
    title: "Aretha Franklin Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Chicago DJ to an opera stand-in\u2014100% fresh words, different from the word find!",
    badgeSeries: "Queen of Soul Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Aretha won Best Female R&B Vocal Performance the first eight times the Grammy was given, 1968 through 1975 \u2014 18 Grammys in all.",
    entries: [
      { dir: "D", row: 4, col: 8, answer: "VANDROSS", clue: "Luther ___, who produced her 1982 comeback album Jump to It" },
      { dir: "A", row: 7, col: 2, answer: "HAMMOND", clue: "John ___, the Columbia scout who signed her at eighteen" },
      { dir: "A", row: 5, col: 2, answer: "CLEVELAND", clue: "James ___, the gospel great whose choir backed Amazing Grace" },
      { dir: "A", row: 9, col: 3, answer: "PAVAROTTI", clue: "The opera star she replaced at the 1998 Grammys, singing Nessun dorma" },
      { dir: "A", row: 4, col: 6, answer: "COVAY", clue: "Don ___, who wrote Chain of Fools" },
      { dir: "D", row: 2, col: 9, answer: "SPANN", clue: "Pervis ___, the Chicago DJ who introduced her as Queen of Soul" },
      { dir: "D", row: 1, col: 7, answer: "CAROLYN", clue: "Her sister ___, who helped rework Respect and wrote Ain't No Way" },
      { dir: "A", row: 3, col: 2, answer: "WEXLER", clue: "Jerry ___, the Atlantic producer who sat her at the piano" },
      { dir: "A", row: 11, col: 2, answer: "CLEMONS", clue: "Clarence ___, the saxophonist on Freeway of Love" },
      { dir: "D", row: 5, col: 11, answer: "REDDING", clue: "Otis ___, who wrote and first recorded Respect" }
    ]
  },
  {
    id: "aretha-franklin-quiz",
    code: "BY3",
    setId: "aretha-franklin",
    type: "quiz",
    category: "Classic Music",
    era: "1960s",
    title: "Aretha Franklin Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Muscle Shoals to the Kennedy Center. Beat all three for your free PDF!",
    badgeSeries: "Queen of Soul Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What did Columbia Records get wrong for six years?",
        options: ["They dressed her in standards and show tunes instead of gospel-rooted soul", "They never released her albums", "They made her sing only duets"],
        answer: 0,
        fact: "John Hammond signed her at eighteen in 1960, but Columbia kept her away from the piano and the church. Only one single cracked the pop Top 40, and she owed the label money when she left in 1966."
      },
      {
        q: "Where was her Atlantic breakthrough recorded?",
        options: ["FAME Studios in Muscle Shoals, Alabama", "Sun Studio in Memphis", "Abbey Road in London"],
        answer: 0,
        fact: "Producer Jerry Wexler took her to Muscle Shoals in January 1967. The first song cut, I Never Loved a Man (The Way I Love You), sold a million and topped the R&B chart. The session broke up after one day; the album was finished in New York."
      },
      {
        q: "What did Aretha add to Otis Redding's Respect?",
        options: ["The spelled-out chorus and call-and-response with her sisters", "A guitar solo", "A spoken introduction"],
        answer: 0,
        fact: "Reworked at the piano with Carolyn and Erma, Redding's plea became a demand. It spent two weeks at number one in 1967, eight atop the R&B chart, and won two Grammys."
      },
      {
        q: "How was A Natural Woman written?",
        options: ["Overnight, after Wexler asked King and Goffin for the title on a Broadway sidewalk", "Over two years in Nashville", "Aretha wrote it alone at fourteen"],
        answer: 0,
        fact: "Wexler spotted Carole King and Gerry Goffin walking on Broadway in 1967 and asked for a song called A Natural Woman. They wrote it that night; it anchored Lady Soul."
      },
      {
        q: "What is her best-selling album?",
        options: ["Amazing Grace, the 1972 live gospel album", "Lady Soul", "Who's Zoomin' Who?"],
        answer: 0,
        fact: "Recorded over two nights at New Temple Missionary Baptist Church in Los Angeles with James Cleveland's choir, Amazing Grace sold more than two million copies."
      },
      {
        q: "What happened in 1987?",
        options: ["First woman in the Rock Hall \u2014 and back at number one with George Michael", "She retired from recording", "She moved to London"],
        answer: 0,
        fact: "In January 1987 she became the first woman inducted into the Rock and Roll Hall of Fame. Three months later I Knew You Were Waiting (For Me) topped the chart, twenty years after Respect."
      }
    ]
  },
  {
    id: "the-bodyguard-wordfind",
    code: "BX1",
    setId: "the-bodyguard",
    type: "wordfind",
    category: "Classic Movies",
    era: "1990s",
    title: "The Bodyguard Word Find",
    blurb: "From a script rejected 67 times to the best-selling soundtrack ever — hunt down 10 names from Rachel to the Oscars.",
    badgeSeries: "Rachel Marron Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["WHITNEY", "COSTNER", "RACHEL", "FARMER", "STALKER", "PARTON", "FOSTER", "KASDAN", "TAHOE", "OSCARS"],
    factDrops: [
      "Lawrence Kasdan finished the script in 1975 for Steve McQueen and Diana Ross. It waited seventeen years to be filmed.",
      "The soundtrack sold more than 45 million copies — the best-selling soundtrack album of all time."
    ]
  },
  {
    id: "the-bodyguard-crossword",
    code: "BX2",
    setId: "the-bodyguard",
    type: "crossword",
    category: "Classic Movies",
    era: "1990s",
    title: "The Bodyguard Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Kurosawa inspiration to the only film that out-grossed it—100% fresh words, different from the word find!",
    badgeSeries: "Rachel Marron Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "I Will Always Love You could not win the Oscar — it predated the film. The nominations went to I Have Nothing and Run to You.",
    entries: [
      { dir: "A", row: 5, col: 1, answer: "DEBECKER", clue: "Gavin ___, the celebrity-protection expert Costner consulted" },
      { dir: "D", row: 1, col: 7, answer: "SILVERADO", clue: "The 1985 Kasdan western on whose set Costner read the script" },
      { dir: "A", row: 2, col: 4, answer: "YOJIMBO", clue: "The 1961 Kurosawa film that partly inspired Kasdan" },
      { dir: "A", row: 9, col: 2, answer: "JACKSON", clue: "Mick ___, the film's director" },
      { dir: "A", row: 8, col: 1, answer: "RONSTADT", clue: "Linda ___, whose 1975 cover was the blueprint for the big song" },
      { dir: "D", row: 1, col: 2, answer: "MCQUEEN", clue: "Steve ___, the star Kasdan originally wrote Frank Farmer for" },
      { dir: "A", row: 7, col: 5, answer: "ALADDIN", clue: "The only 1992 film that out-grossed The Bodyguard" },
      { dir: "A", row: 6, col: 6, answer: "GRAMMY", clue: "The soundtrack won this award for Album of the Year" },
      { dir: "A", row: 4, col: 1, answer: "RUFFIN", clue: "Jimmy ___, whose Motown classic was the planned showpiece" },
      { dir: "D", row: 0, col: 9, answer: "COBBS", clue: "Bill ___, who played Rachel's loyal aide Devaney" }
    ]
  },
  {
    id: "the-bodyguard-quiz",
    code: "BX3",
    setId: "the-bodyguard",
    type: "quiz",
    category: "Classic Movies",
    era: "1990s",
    title: "The Bodyguard Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a 1975 script to the best-selling soundtrack ever. Beat all three for your free PDF!",
    badgeSeries: "Rachel Marron Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Who did Lawrence Kasdan originally write the film for in 1975?",
        options: ["Steve McQueen and Diana Ross", "Kevin Costner and Whitney Houston", "Ryan O'Neal and Barbra Streisand"],
        answer: 0,
        fact: "Kasdan, then a Detroit advertising copywriter, finished the script by 1975. It was reportedly rejected 67 times and waited seventeen years to be filmed."
      },
      {
        q: "Where did Kevin Costner first read the script?",
        options: ["On a break from shooting the western Silverado in 1985", "In a studio slush pile in 1990", "Diana Ross mailed it to him"],
        answer: 0,
        fact: "Costner had met Kasdan on The Big Chill. He later based Frank Farmer on Steve McQueen, even cutting his hair like McQueen's."
      },
      {
        q: "How experienced an actress was Whitney Houston?",
        options: ["It was her feature-film debut; she had wanted smaller roles first", "She had starred in three films", "She was a Broadway veteran"],
        answer: 0,
        fact: "Costner contacted her in 1989 and assured her he would help her through production. The film waited for her world tour to finish."
      },
      {
        q: "What was the planned closing showpiece song?",
        options: ["Jimmy Ruffin's What Becomes of the Brokenhearted", "Dolly Parton's Jolene", "A song written by Costner"],
        answer: 0,
        fact: "The Ruffin song turned out to be earmarked for another film, so Costner suggested Parton's I Will Always Love You, known from Linda Ronstadt's cover."
      },
      {
        q: "Which songs received the film's Oscar nominations?",
        options: ["I Have Nothing and Run to You", "I Will Always Love You and Queen of the Night", "I'm Every Woman and Jesus Loves Me"],
        answer: 0,
        fact: "I Will Always Love You predated the film, so it was ineligible for Best Original Song. The two new ballads took the nominations."
      },
      {
        q: "How did the soundtrack finish?",
        options: ["Over 45 million copies — the best-selling soundtrack of all time", "A modest seller behind the film's gross", "It was released only on cassette"],
        answer: 0,
        fact: "Twenty weeks at number one, a SoundScan-era first million-copy week, Grammy Album of the Year — ahead of Saturday Night Fever and Titanic."
      }
    ]
  },
  {
    id: "whitney-houston-wordfind",
    code: "BW1",
    setId: "whitney-houston",
    type: "wordfind",
    category: "Classic Music",
    era: "1990s",
    title: "Whitney Houston Word Find",
    blurb: "From the Newark choir loft to the Bodyguard peak \u2014 hunt down 10 names from gospel royalty to the anthem.",
    badgeSeries: "Voice Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["BODYGUARD", "NEWARK", "ARISTA", "COSTNER", "PARTON", "GOSPEL", "EXHALE", "ANTHEM", "RACHEL", "CISSY"],
    factDrops: [
      "Whitney's debut remains the best-selling debut album by a solo artist \u2014 more than 25 million copies worldwide.",
      "Her seven consecutive number-one singles broke a record held by the Beatles and shared by the Bee Gees. It still stands."
    ]
  },
  {
    id: "whitney-houston-crossword",
    code: "BW2",
    setId: "whitney-houston",
    type: "crossword",
    category: "Classic Music",
    era: "1990s",
    title: "Whitney Houston Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a nightclub audition to a country goodbye\u2014100% fresh words, different from the word find!",
    badgeSeries: "Voice Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "The Bodyguard soundtrack is the best-selling soundtrack album of all time \u2014 more than 45 million copies, ahead of Saturday Night Fever and Titanic.",
    entries: [
      { dir: "A", row: 5, col: 1, answer: "SWEETWATERS", clue: "The New York nightclub where Clive Davis heard her sing" },
      { dir: "D", row: 4, col: 10, answer: "GRIFFITH", clue: "Gerry ___, the A&R man who brought Davis to hear her" },
      { dir: "A", row: 10, col: 3, answer: "RONSTADT", clue: "Linda ___, whose 1975 cover was the Bodyguard blueprint" },
      { dir: "D", row: 0, col: 7, answer: "BABYFACE", clue: "He wrote Exhale (Shoop Shoop) for Waiting to Exhale" },
      { dir: "A", row: 1, col: 1, answer: "SAVANNAH", clue: "Her character's name in Waiting to Exhale" },
      { dir: "D", row: 0, col: 4, answer: "WAGONER", clue: "Porter ___, the mentor Dolly Parton wrote her farewell to" },
      { dir: "A", row: 6, col: 2, answer: "WARWICK", clue: "Dionne ___, her famous cousin" },
      { dir: "D", row: 1, col: 9, answer: "FOSTER", clue: "David ___, who produced I Will Always Love You" },
      { dir: "D", row: 6, col: 2, answer: "WHALUM", clue: "Kirk ___, the saxophonist on the Bodyguard hit" },
      { dir: "D", row: 1, col: 11, answer: "DAVIS", clue: "Clive ___, the Arista chief who signed her at nineteen" }
    ]
  },
  {
    id: "whitney-houston-quiz",
    code: "BW3",
    setId: "whitney-houston",
    type: "quiz",
    category: "Classic Music",
    era: "1990s",
    title: "Whitney Houston Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Sweetwaters to the best-selling soundtrack ever. Beat all three for your free PDF!",
    badgeSeries: "Voice Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How was Whitney discovered?",
        options: ["Clive Davis heard her at the Sweetwaters nightclub and signed her at nineteen", "She won a televised talent show", "She mailed a demo tape to Arista"],
        answer: 0,
        fact: "A&R man Gerry Griffith persuaded Davis to hear her at Sweetwaters in 1983. She signed on April 10, 1983 \u2014 then Davis waited two years to assemble the right debut."
      },
      {
        q: "What record did her first two albums set?",
        options: ["Seven consecutive number-one singles, breaking the Beatles' record", "Five number-one albums in one year", "The longest song ever to top the chart"],
        answer: 0,
        fact: "Three straight number ones from the debut plus four from Whitney made seven in a row \u2014 a Hot 100 record no artist has matched since."
      },
      {
        q: "What was historic about the album Whitney (1987)?",
        options: ["It was the first album by a female artist to debut at number one", "It was recorded in a single day", "It had no singles"],
        answer: 0,
        fact: "It entered the Billboard 200 at number one in June 1987 \u2014 and topped the British chart the same week \u2014 then stayed on top for eleven consecutive weeks."
      },
      {
        q: "Who wrote I Will Always Love You, and why?",
        options: ["Dolly Parton, as a farewell to her mentor Porter Wagoner", "David Foster, for the film", "Kevin Costner, on the set"],
        answer: 0,
        fact: "Parton wrote it in 1973, the same day as Jolene, and took it to country number one twice before Costner suggested it for The Bodyguard."
      },
      {
        q: "What did Kevin Costner insist on for the recording?",
        options: ["That Whitney open completely unaccompanied, with no band", "That it be recorded live in a stadium", "That Dolly Parton sing harmony"],
        answer: 0,
        fact: "Nearly a minute of a cappella singing before the band enters. Producer David Foster and Clive Davis feared radio would refuse it; it spent 14 weeks at number one."
      },
      {
        q: "How did The Bodyguard soundtrack finish?",
        options: ["The best-selling soundtrack of all time, over 45 million copies", "A modest seller carried by the film", "It was never released as an album"],
        answer: 0,
        fact: "Twenty weeks at number one, Grammy Album of the Year, and sales ahead of Saturday Night Fever and Titanic. The film itself earned $411 million worldwide."
      }
    ]
  },
  {
    id: "toy-story-wordfind",
    code: "BV1",
    setId: "toy-story",
    type: "wordfind",
    category: "Classic Movies",
    era: "1990s",
    title: "Toy Story Word Find",
    blurb: "Andy's room is hiding in the grid — hunt down 10 names from the toy box to Pizza Planet.",
    badgeSeries: "Andy's Room Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["PIZZAPLANET", "LIGHTYEAR", "BOPEEP", "SLINKY", "WOODY", "ARMYMEN", "BUZZ", "ANDY", "HAMM", "SID"],
    factDrops: [
      "Toy Story was the first entirely computer-animated feature film ever made — no photographed frames at all.",
      "To learn how plastic army men walk, Pixar animators nailed planks to their own shoes for a day."
    ]
  },
  {
    id: "toy-story-crossword",
    code: "BV2",
    setId: "toy-story",
    type: "crossword",
    category: "Classic Movies",
    era: "1990s",
    title: "Toy Story Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a tin toy to Black Friday—100% fresh words, different from the word find!",
    badgeSeries: "Andy's Room Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Toy Story was the first animated film ever nominated for the Academy Award for Best Original Screenplay.",
    entries: [
      { dir: "A", row: 9, col: 3, answer: "LASSETER", clue: "John ___, director who got a Special Achievement Oscar" },
      { dir: "D", row: 5, col: 4, answer: "NEWMAN", clue: "Randy ___, who wrote You've Got a Friend in Me" },
      { dir: "D", row: 5, col: 10, answer: "PIXAR", clue: "The little studio that bet everything on computers" },
      { dir: "A", row: 7, col: 4, answer: "WHEDON", clue: "Joss ___, one of the screenwriters" },
      { dir: "D", row: 5, col: 3, answer: "RICKLES", clue: "Don ___, the voice of Mr. Potato Head" },
      { dir: "A", row: 5, col: 1, answer: "VARNEY", clue: "Jim ___, Slinky Dog's drawl" },
      { dir: "D", row: 6, col: 8, answer: "POTTS", clue: "Annie ___, the porcelain Bo Peep" },
      { dir: "D", row: 1, col: 4, answer: "SHAWN", clue: "Wallace ___, the anxious Rex" },
      { dir: "D", row: 0, col: 6, answer: "TINTOY", clue: "The 1988 Oscar-winning short that started it all" },
      { dir: "D", row: 2, col: 9, answer: "KATZENBERG", clue: "Jeffrey ___, Disney chief who demanded edge" }
    ]
  },
  {
    id: "toy-story-quiz",
    code: "BV3",
    setId: "toy-story",
    type: "quiz",
    category: "Classic Movies",
    era: "1990s",
    title: "Toy Story Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Black Friday to the Special Oscar. Beat all three for your free PDF!",
    badgeSeries: "Andy's Room Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What was Toy Story the first film ever to be?",
        options: ["The first entirely computer-animated feature film", "The first animated film in color", "The first film with a G rating"],
        answer: 0,
        fact: "Released November 22, 1995, it was Pixar's first feature and the first feature made entirely with computer animation — not one photographed frame."
      },
      {
        q: "What happened at the Black Friday screening in November 1993?",
        options: ["Disney halted production because Woody had become unlikable", "The computers all crashed", "Tom Hanks quit the film"],
        answer: 0,
        fact: "Disney's push for edge had turned Woody cruel — bullying toys and deliberately knocking Buzz out the window. Executives shut production down; Pixar got about two weeks to rewrite him around fear instead of cruelty."
      },
      {
        q: "Who voices Woody and Buzz Lightyear?",
        options: ["Tom Hanks and Tim Allen", "Robin Williams and Billy Crystal", "Mel Gibson and Danny Glover"],
        answer: 0,
        fact: "Hanks gave Woody warmth with a crack in it; Allen, then starring on Home Improvement, played Buzz with total sincerity. They recorded their lines separately."
      },
      {
        q: "How did Randy Newman's songs work in the film?",
        options: ["They play over the action — no toy ever stops to sing", "Woody and Buzz sing a duet", "There are no songs, only score"],
        answer: 0,
        fact: "Lasseter refused the Disney musical format. Newman's three songs — including You've Got a Friend in Me — comment on the action like a friend narrating, and earned him two Oscar nominations."
      },
      {
        q: "Where did the idea for the film come from?",
        options: ["Pixar's 1988 Oscar-winning short Tin Toy", "A comic book", "A theme park ride"],
        answer: 0,
        fact: "John Lasseter's Tin Toy, about a wind-up toy terrified of a baby, won the Oscar for Best Animated Short and proved a toy's-eye view of a child's room could carry a story."
      },
      {
        q: "How did the film finish at the box office and Oscars?",
        options: ["Over $360 million worldwide, three nominations and a Special Achievement Oscar", "A modest hit with no nominations", "It lost money until the sequel"],
        answer: 0,
        fact: "Made for about $30 million, it was among 1995's top films, became the first animated film nominated for Best Original Screenplay, and Lasseter received a Special Achievement Oscar for the techniques that made it possible."
      }
    ]
  },
  {
    id: "forrest-gump-wordfind",
    code: "BU1",
    setId: "forrest-gump",
    type: "wordfind",
    category: "Classic Movies",
    era: "1990s",
    title: "Forrest Gump Word Find",
    blurb: "Greenbow is hiding in the grid — hunt down 10 names from the feather to the shrimp boat.",
    badgeSeries: "Greenbow Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["CHOCOLATES", "LIEUTENANT", "GREENBOW", "SAVANNAH", "PINGPONG", "FEATHER", "ALABAMA", "SHRIMP", "JENNY", "BUBBA"],
    factDrops: [
      "The famous bench was a fiberglass prop brought to Chippewa Square in Savannah; one now sits in the Savannah History Museum.",
      "The box of chocolates Forrest offers strangers was packed with sand so it would hold its shape under the lights."
    ]
  },
  {
    id: "forrest-gump-crossword",
    code: "BU2",
    setId: "forrest-gump",
    type: "crossword",
    category: "Classic Movies",
    era: "1990s",
    title: "Forrest Gump Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from the novel to the run its makers paid for—100% fresh words, different from the word find!",
    badgeSeries: "Greenbow Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Forrest Gump won six of its thirteen Oscar nominations, including Best Picture, Best Director, and Best Actor.",
    entries: [
      { dir: "A", row: 5, col: 2, answer: "HANKS", clue: "Tom ___, who copied young Forrest's accent" },
      { dir: "A", row: 5, col: 6, answer: "SINISE", clue: "Gary ___, Lieutenant Dan, legs erased frame by frame" },
      { dir: "D", row: 1, col: 11, answer: "SILVESTRI", clue: "Alan ___, composer of the feather theme" },
      { dir: "D", row: 0, col: 5, answer: "ZEMECKIS", clue: "Robert ___, director who helped pay for the run" },
      { dir: "D", row: 3, col: 7, answer: "WRIGHT", clue: "Robin ___, Jenny across three decades" },
      { dir: "A", row: 8, col: 2, answer: "BRYANT", clue: "Coach Bear ___, who spots Forrest running" },
      { dir: "D", row: 1, col: 8, answer: "VIETNAM", clue: "The war where Forrest meets Bubba and Lieutenant Dan" },
      { dir: "A", row: 2, col: 1, answer: "GROOM", clue: "Winston ___, author of the 1986 novel" },
      { dir: "D", row: 0, col: 3, answer: "FOOTBALL", clue: "The sport that takes Forrest to college" },
      { dir: "D", row: 2, col: 2, answer: "ROTH", clue: "Eric ___, screenwriter of the bench frame" }
    ]
  },
  {
    id: "forrest-gump-quiz",
    code: "BU3",
    setId: "forrest-gump",
    type: "quiz",
    category: "Classic Movies",
    era: "1990s",
    title: "Forrest Gump Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the feather on a wire to the six Oscars. Beat all three for your free PDF!",
    badgeSeries: "Greenbow Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How was the opening feather filmed?",
        options: ["A real feather on a wire against blue screen, composited in", "Dropped from a helicopter over Savannah", "Entirely drawn by hand"],
        answer: 0,
        fact: "A real feather was guided on a thin wire against blue screen and composited into the shots, with its final landing at Forrest's feet completed digitally — chance, landing exactly on its mark."
      },
      {
        q: "Who paid for Forrest's cross-country run?",
        options: ["Tom Hanks and Robert Zemeckis, out of their own pockets", "A shoe company, for product placement", "The state of Alabama"],
        answer: 0,
        fact: "Paramount balked at the cost and the budget ran dry, so Hanks and Zemeckis split the cost themselves in exchange for a larger share of the gross. Each later received a reported $40 million."
      },
      {
        q: "How were Lieutenant Dan's missing legs achieved?",
        options: ["Blue-screen socks, a false-bottomed wheelchair, and digital erasure", "Gary Sinise is a double amputee", "Mirrors under the wheelchair"],
        answer: 0,
        fact: "Sinise wore blue-screen socks and tucked his legs into a wheelchair designed by magician Ricky Jay; ILM removed his lower legs frame by frame. Veterans' groups honored the portrayal within weeks."
      },
      {
        q: "Where is Greenbow, Alabama?",
        options: ["Fictional — filmed mostly around Beaufort, South Carolina", "A real town near Montgomery", "A suburb of Savannah"],
        answer: 0,
        fact: "Greenbow is invented. Downtown was Varnville, South Carolina, the Vietnam jungle was Hunting Island and Fripp Island, and the bench sat in Savannah, Georgia — a fiberglass prop, now in a museum."
      },
      {
        q: "Whose voice did Tom Hanks copy for Forrest?",
        options: ["Michael Conner Humphreys, the boy playing young Forrest", "His own grandfather", "A recording of Winston Groom"],
        answer: 0,
        fact: "Zemeckis insisted on the novel's heavy accent, and Hanks modeled it on Humphreys's natural Mississippi speech — the adult star copying the child. It took three days of unusable footage to learn the role."
      },
      {
        q: "How did the film finish at the box office and Oscars?",
        options: ["Over $678 million worldwide and six Academy Awards", "A modest hit that won one Oscar", "It lost money until home video"],
        answer: 0,
        fact: "Made for about $55 million, it was America's top-grossing film of 1994 and second worldwide behind The Lion King, winning Best Picture, Director, Actor, Adapted Screenplay, Visual Effects, and Film Editing."
      }
    ]
  },
  {
    id: "jurassic-park-wordfind",
    code: "BT1",
    setId: "jurassic-park",
    type: "wordfind",
    category: "Classic Movies",
    era: "1990s",
    title: "Jurassic Park Word Find",
    blurb: "Isla Nublar is hiding in the grid — hunt down 10 names from the amber mine to the raptor pen.",
    badgeSeries: "Isla Nublar Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["ISLANUBLAR", "HAMMOND", "MALCOLM", "SATTLER", "GRANT", "RAPTORS", "AMBER", "MOSQUITO", "GENNARO", "MULDOON"],
    factDrops: [
      "The whole film contains only about fifteen minutes of dinosaurs — nine minutes of animatronics and six minutes of computer imagery.",
      "Hurricane Iniki hit the Hawaii shoot on its last scheduled day; some real storm footage is in the finished film."
    ]
  },
  {
    id: "jurassic-park-crossword",
    code: "BT2",
    setId: "jurassic-park",
    type: "crossword",
    category: "Classic Movies",
    era: "1990s",
    title: "Jurassic Park Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from the bidding war to the hurricane—100% fresh words, different from the word find!",
    badgeSeries: "Isla Nublar Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Jurassic Park won all three Oscars it was nominated for — visual effects and both sound categories.",
    entries: [
      { dir: "D", row: 0, col: 3, answer: "RYDSTROM", clue: "Gary ___, sound designer who voiced dinosaurs with a zoo" },
      { dir: "D", row: 3, col: 1, answer: "SPIELBERG", clue: "Director who bought the rights before the novel was published" },
      { dir: "D", row: 4, col: 5, answer: "TIPPETT", clue: "Phil ___, the stop-motion master who joked he was extinct" },
      { dir: "D", row: 4, col: 7, answer: "WINSTON", clue: "Stan ___, builder of the life-sized animatronic dinosaurs" },
      { dir: "D", row: 4, col: 9, answer: "WILLIAMS", clue: "John ___, composer of this score and the Star Wars fanfare" },
      { dir: "A", row: 5, col: 5, answer: "INIKI", clue: "Hurricane that struck the Hawaii shoot in September 1992" },
      { dir: "D", row: 6, col: 2, answer: "KAUAI", clue: "Hawaiian island that played Isla Nublar" },
      { dir: "A", row: 6, col: 2, answer: "KOEPP", clue: "David ___, who reworked Crichton's screenplay" },
      { dir: "A", row: 10, col: 0, answer: "CRICHTON", clue: "Michael ___, author of the 1990 novel" },
      { dir: "A", row: 11, col: 1, answer: "GOLDBLUM", clue: "Jeff ___, the chaos mathematician Ian Malcolm" }
    ]
  },
  {
    id: "jurassic-park-quiz",
    code: "BT3",
    setId: "jurassic-park",
    type: "quiz",
    category: "Classic Movies",
    era: "1990s",
    title: "Jurassic Park Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the extinct craftsman to the billion-dollar gate. Beat all three for your free PDF!",
    badgeSeries: "Isla Nublar Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did Spielberg get the film rights?",
        options: ["Universal bought them before the novel was published", "He won them in a poker game", "Crichton gave them away free"],
        answer: 0,
        fact: "Universal paid $1.5 million for the rights in 1990, before Michael Crichton's novel reached stores, plus $500,000 for Crichton to adapt it. Four studios wanted it; Crichton chose Spielberg."
      },
      {
        q: "What replaced Phil Tippett's go-motion dinosaurs?",
        options: ["Computer-generated imagery from ILM", "Men in dinosaur suits only", "Clay animation"],
        answer: 0,
        fact: "Two young ILM artists secretly built a walking CGI T. rex. Spielberg scrapped go-motion on the spot; Tippett joked he was extinct, stayed on as dinosaur supervisor, and heard his line given to Ian Malcolm."
      },
      {
        q: "How much dinosaur is actually in the film?",
        options: ["About fifteen minutes total", "Nearly an hour", "Every scene"],
        answer: 0,
        fact: "Roughly nine minutes of Stan Winston animatronics and six minutes of ILM computer imagery, across just 52 CGI shots. The restraint is why the reveals still land."
      },
      {
        q: "What struck the Hawaii location shoot?",
        options: ["Hurricane Iniki", "An earthquake", "A volcanic eruption"],
        answer: 0,
        fact: "Iniki, the most destructive hurricane in Hawaii's recorded history, hit Kauai on the last scheduled day, September 11, 1992. Sets were destroyed, a death scene was scrapped, and real storm footage reached the film."
      },
      {
        q: "How was the rippling glass of water done?",
        options: ["Guitar strings rigged inside the car", "A tiny earthquake machine", "Computer animation"],
        answer: 0,
        fact: "Effects supervisor Michael Lantieri solved it at home with a glass of water on his guitar. On set, strings inside the car were plucked from below to make those perfect concentric ripples."
      },
      {
        q: "What box-office record did the film set?",
        options: ["Highest-grossing film of all time, until Titanic", "First film to earn a billion in a weekend", "Biggest opening in Hawaii"],
        answer: 0,
        fact: "Over $914 million in its original run passed Spielberg's own E.T. as the all-time champion, a title held until Titanic in 1997. Re-releases pushed it past a billion, and it entered the National Film Registry in 2018."
      }
    ]
  },
  {
    id: "elton-john-wordfind",
    code: "BS1",
    setId: "elton-john",
    type: "wordfind",
    category: "Classic Music",
    era: "1970s",
    title: "Elton John Word Find",
    blurb: "The Rocket Man is hiding in the grid — hunt down 10 names from Pinner to the Pride Lands.",
    badgeSeries: "Rocket Man Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["ROCKETMAN", "CROCODILE", "GLASSES", "WATFORD", "TAUPIN", "PINNER", "CANDLE", "DANIEL", "BENNIE", "PIANO"],
    factDrops: [
      "Elton and Bernie Taupin were paired by a record-company advertisement in 1967 and have rarely written in the same room since — Taupin writes the words alone, Elton sets them at the piano.",
      "Between 1972 and 1975 Elton placed seven consecutive albums at number one in America, a run nobody had ever managed."
    ]
  },
  {
    id: "elton-john-crossword",
    code: "BS2",
    setId: "elton-john",
    type: "crossword",
    category: "Classic Music",
    era: "1970s",
    title: "Elton John Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from the Troubadour to Stockholm—100% fresh words, different from the word find!",
    badgeSeries: "Rocket Man Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "“Candle in the Wind 1997” has sold some 33 million copies — the best-selling physical single since charts began.",
    entries: [
      { dir: "D", row: 0, col: 0, answer: "HERCULES", clue: "The middle name Elton added by deed poll, after a sitcom horse" },
      { dir: "D", row: 0, col: 2, answer: "TROUBADOUR", clue: "Los Angeles club where his American debut made him a star in 1970" },
      { dir: "D", row: 1, col: 7, answer: "DIANA", clue: "Princess whose funeral he sang “Candle in the Wind” at in 1997" },
      { dir: "A", row: 3, col: 5, answer: "CHATEAU", clue: "Honky ___, the French studio album that began seven straight number ones" },
      { dir: "D", row: 3, col: 5, answer: "COLDHEART", clue: "2021 Dua Lipa duet that gave him Top 10 hits in six decades (two words)" },
      { dir: "D", row: 3, col: 9, answer: "EGOT", clue: "Emmy-Grammy-Oscar-Tony sweep he completed in 2024" },
      { dir: "D", row: 5, col: 11, answer: "KIKIDEE", clue: "His “Don't Go Breaking My Heart” duet partner (two words)" },
      { dir: "A", row: 7, col: 0, answer: "STOCKHOLM", clue: "City where the Farewell tour ended in July 2023" },
      { dir: "A", row: 9, col: 4, answer: "BALDRY", clue: "Long John ___, the singer who lent Elton half his stage name" },
      { dir: "A", row: 11, col: 5, answer: "TIMRICE", clue: "The lyricist who brought Elton to The Lion King (two words)" }
    ]
  },
  {
    id: "elton-john-quiz",
    code: "BS3",
    setId: "elton-john",
    type: "quiz",
    category: "Classic Music",
    era: "1970s",
    title: "Elton John Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a magazine advertisement to the EGOT. Beat all three for your free PDF!",
    badgeSeries: "Rocket Man Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did Elton John meet lyricist Bernie Taupin?",
        options: ["They both answered a record-company talent advertisement", "They were school friends in Pinner", "They met backing a soul singer on tour"],
        answer: 0,
        fact: "In June 1967 both answered Liberty Records' “Liberty Wants Talent” ad in the New Musical Express. A&R man Ray Williams paired them, and the partnership has lasted nearly sixty years — writing, famously, in separate rooms."
      },
      {
        q: "Where did the name Elton John come from?",
        options: ["Two bandmates: Elton Dean and Long John Baldry", "A character in a musical", "His grandfather and his father"],
        answer: 0,
        fact: "Reg Dwight borrowed the names of Bluesology saxophonist Elton Dean and singer Long John Baldry. In 1972 he made it legal, adding Hercules — after the horse in the sitcom Steptoe and Son."
      },
      {
        q: "What chart run did Elton achieve between 1972 and 1975?",
        options: ["Seven consecutive number-one albums in America", "Seven number-one singles in one year", "Seven years without leaving the Top 10"],
        answer: 0,
        fact: "From Honky Château through Rock of the Westies, seven straight albums topped the Billboard 200 — thirty-nine weeks at number one. Captain Fantastic even entered the chart at the top, a first in chart history."
      },
      {
        q: "Which song did Elton and Tim Rice win the Oscar for?",
        options: ["Can You Feel the Love Tonight", "Hakuna Matata", "Circle of Life"],
        answer: 0,
        fact: "Three of the five Best Original Song nominees that year came from The Lion King. “Can You Feel the Love Tonight” won. The film holds its own set on our Classic Movies shelf."
      },
      {
        q: "What record does “Candle in the Wind 1997” hold?",
        options: ["Best-selling physical single since charts began", "Longest song ever to top the charts", "First single released on the internet"],
        answer: 0,
        fact: "Rewritten for Diana, Princess of Wales, and sung at her funeral, it sold some 33 million copies, spent fourteen weeks atop the Billboard Hot 100, and sent every penny of royalties to her charities."
      },
      {
        q: "How did the Farewell Yellow Brick Road tour end?",
        options: ["330 shows, $939 million, finishing in Stockholm in 2023", "Cancelled after the pandemic", "A single final show at Wembley"],
        answer: 0,
        fact: "The tour ran from Allentown in 2018 to Stockholm on July 8, 2023 — then the highest-grossing tour in history. Its Dodger Stadium special won him an Emmy, completing the EGOT."
      }
    ]
  },
  {
    id: "the-lion-king-wordfind",
    code: "BR1",
    setId: "the-lion-king",
    type: "wordfind",
    category: "Classic Movies",
    era: "1990s",
    title: "The Lion King Word Find",
    blurb: "The Pride Lands are hiding in the grid — hunt down 10 names from Pride Rock to the elephant graveyard.",
    badgeSeries: "Pride Rock Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["PRIDEROCK", "MUFASA", "RAFIKI", "SARABI", "PUMBAA", "HYENAS", "SIMBA", "TIMON", "NALA", "ZAZU"],
    factDrops: [
      "Disney's top animators mostly chose to work on Pocahontas; The Lion King was made by the so-called B-team — and out-grossed it by hundreds of millions.",
      "Nathan Lane and Ernie Sabella auditioned for hyena roles, were found funnier together, and were recast as Timon and Pumbaa."
    ]
  },
  {
    id: "the-lion-king-crossword",
    code: "BR2",
    setId: "the-lion-king",
    type: "crossword",
    category: "Classic Movies",
    era: "1990s",
    title: "The Lion King Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from the B-team to Broadway—100% fresh words, different from the word find!",
    badgeSeries: "Pride Rock Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Three of the five Best Original Song Oscar nominees that year came from The Lion King — only the second time that had ever happened.",
    entries: [
      { dir: "A", row: 0, col: 2, answer: "ELTON", clue: "___ John, who wrote the songs with Tim Rice" },
      { dir: "D", row: 0, col: 4, answer: "TIMRICE", clue: "The lyricist who brought Elton John to the Pride Lands (two words)" },
      { dir: "D", row: 0, col: 9, answer: "HAMLET", clue: "Shakespeare tragedy behind the murdered king and exiled prince" },
      { dir: "D", row: 0, col: 11, answer: "ALLERS", clue: "Roger ___, co-director with Rob Minkoff" },
      { dir: "A", row: 2, col: 1, answer: "TAYMOR", clue: "Julie ___, director of the Broadway stage musical" },
      { dir: "D", row: 3, col: 7, answer: "BRODERICK", clue: "Matthew ___, voice of adult Simba" },
      { dir: "A", row: 5, col: 2, answer: "POCAHONTAS", clue: "The Disney film that drew most of the studio's top animators away" },
      { dir: "A", row: 8, col: 2, answer: "ZIMMER", clue: "Hans ___, Oscar-winning composer of the score" },
      { dir: "A", row: 9, col: 7, answer: "IRONS", clue: "Jeremy ___, the silky voice of Scar" },
      { dir: "A", row: 11, col: 4, answer: "MINKOFF", clue: "Rob ___, co-director with Roger Allers" }
    ]
  },
  {
    id: "the-lion-king-quiz",
    code: "BR3",
    setId: "the-lion-king",
    type: "quiz",
    category: "Classic Movies",
    era: "1990s",
    title: "The Lion King Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the B-team to the eleven-billion-dollar stage show. Beat all three for your free PDF!",
    badgeSeries: "Pride Rock Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Which Disney film drew most of the studio's top animators away from The Lion King?",
        options: ["Pocahontas", "Aladdin", "Hercules"],
        answer: 0,
        fact: "Pocahontas was the prestige project executives believed in; The Lion King was staffed by the so-called B-team. The B-team's film earned $763 million in its first run and became the highest-grossing film of 1994."
      },
      {
        q: "Who wrote the songs for The Lion King?",
        options: ["Elton John and Tim Rice", "Alan Menken and Howard Ashman", "Randy Newman"],
        answer: 0,
        fact: "Lyricist Tim Rice first approached ABBA's Benny Andersson, who was unavailable, then suggested Elton John. Together they wrote five songs, including “Circle of Life” and “Hakuna Matata.” Elton John holds his own set on our Classic Music shelf."
      },
      {
        q: "How did Nathan Lane and Ernie Sabella become Timon and Pumbaa?",
        options: ["They auditioned for hyenas and were funnier together", "They were the directors' first and only choices", "They won a radio contest"],
        answer: 0,
        fact: "Lane and Sabella came in to audition for hyena roles; the filmmakers found them funnier as a pair than apart and recast them as Timon and Pumbaa. The hyenas went to Whoopi Goldberg, Cheech Marin, and Jim Cummings."
      },
      {
        q: "Which song won the Academy Award for Best Original Song?",
        options: ["Can You Feel the Love Tonight", "Hakuna Matata", "Circle of Life"],
        answer: 0,
        fact: "Three of the five Oscar song nominees that year came from The Lion King — only the second time that had happened. “Can You Feel the Love Tonight” won, and Hans Zimmer won Best Original Score."
      },
      {
        q: "What record does the film still hold?",
        options: ["Highest-grossing hand-drawn animated film of all time", "Longest animated film ever made", "First film released on DVD"],
        answer: 0,
        fact: "With roughly $980 million worldwide after re-releases, The Lion King remains the highest-grossing traditionally animated, hand-drawn film in history — and its soundtrack is the only animated-film soundtrack certified Diamond in America."
      },
      {
        q: "What did Julie Taymor's Broadway version become?",
        options: ["The highest-grossing stage musical in history", "A one-season experiment", "A touring ice show"],
        answer: 0,
        fact: "Opened on Broadway in November 1997 with actors in masks and giant puppets, the stage Lion King won six Tony Awards and has grossed more than eleven billion dollars worldwide across all productions — more than any single film ever made."
      }
    ]
  },
  {
    id: "celine-dion-wordfind",
    code: "BQ1",
    setId: "celine-dion",
    type: "wordfind",
    category: "Classic Music",
    era: "1990s",
    title: "Céline Dion Word Find",
    blurb: "The voice from Charlemagne is hiding in the grid — hunt down 10 names from Québec to the Colosseum.",
    badgeSeries: "Heart Will Go On Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["CHARLEMAGNE", "COLOSSEUM", "PAVAROTTI", "STREISAND", "ANGELIL", "GOLDMAN", "TITANIC", "QUEBEC", "UNISON", "DEUX"],
    factDrops: [
      "Céline Dion was the youngest of fourteen children in Charlemagne, Québec, and sang in her parents' piano bar as a small child.",
      "Her manager René Angélil believed in the twelve-year-old's demo tape so completely that he mortgaged his house to finance her first album."
    ]
  },
  {
    id: "celine-dion-crossword",
    code: "BQ2",
    setId: "celine-dion",
    type: "crossword",
    category: "Classic Music",
    era: "1990s",
    title: "Céline Dion Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Eurovision to the Eiffel Tower—100% fresh words, different from the word find!",
    badgeSeries: "Heart Will Go On Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Céline Dion won the Eurovision Song Contest for Switzerland in 1988, a decade before “My Heart Will Go On” made her the voice of Titanic.",
    entries: [
      { dir: "A", row: 1, col: 4, answer: "DRAGONE", clue: "Franco ___, the Cirque du Soleil director who staged A New Day..." },
      { dir: "D", row: 1, col: 3, answer: "CAESARS", clue: "___ Palace, home of the Colosseum built for her residency" },
      { dir: "D", row: 1, col: 8, answer: "OLYMPICS", clue: "She closed the Paris ___ opening ceremony from the Eiffel Tower in 2024" },
      { dir: "D", row: 2, col: 10, answer: "STEINMAN", clue: "Jim ___, writer of “It's All Coming Back to Me Now”" },
      { dir: "A", row: 4, col: 1, answer: "FOSTER", clue: "David ___, producer behind “The Power of Love” and “All by Myself”" },
      { dir: "D", row: 5, col: 1, answer: "JENNINGS", clue: "Will ___, who wrote the words to “My Heart Will Go On”" },
      { dir: "D", row: 5, col: 9, answer: "MONTREAL", clue: "The city near Charlemagne where she married René in Notre-Dame Basilica" },
      { dir: "A", row: 6, col: 1, answer: "EUROVISION", clue: "The song contest she won for Switzerland in 1988" },
      { dir: "D", row: 7, col: 12, answer: "WARREN", clue: "Diane ___, songwriter of “Because You Loved Me”" },
      { dir: "A", row: 9, col: 7, answer: "HORNER", clue: "James ___, composer of the Titanic love theme" }
    ]
  },
  {
    id: "celine-dion-quiz",
    code: "BQ3",
    setId: "celine-dion",
    type: "quiz",
    category: "Classic Music",
    era: "1990s",
    title: "Céline Dion Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a Québec piano bar to the Colosseum. Beat all three for your free PDF!",
    badgeSeries: "Heart Will Go On Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did manager René Angélil finance Céline's first album?",
        options: ["He mortgaged his house", "He won a radio contest", "A record label paid in advance"],
        answer: 0,
        fact: "Céline was twelve when her family sent Angélil a demo of a song she had co-written with her mother and brother. He heard a star, signed her, and mortgaged his own home to pay for her 1981 debut album."
      },
      {
        q: "Which country did Céline represent when she won Eurovision in 1988?",
        options: ["Switzerland", "Canada", "France"],
        answer: 0,
        fact: "The French-speaking Canadian sang “Ne partez pas sans moi” for Switzerland and won the contest in Dublin by a single point — years before her English-language breakthrough."
      },
      {
        q: "What is D'eux (1995) famous for?",
        options: ["It is the best-selling French-language album in history", "It was recorded in one night", "It contains no singing"],
        answer: 0,
        fact: "Written with Jean-Jacques Goldman, D'eux sold some ten million copies worldwide and remains the biggest-selling French album ever — proof her French career was never a warm-up act."
      },
      {
        q: "Which album won the Grammy for Album of the Year?",
        options: ["Falling Into You", "Unison", "Miracle"],
        answer: 0,
        fact: "Falling Into You (1996), carrying “Because You Loved Me” and “It's All Coming Back to Me Now,” was the biggest-selling album of 1996 worldwide, sold more than 30 million copies, and won Album of the Year."
      },
      {
        q: "Who wrote “My Heart Will Go On”?",
        options: ["James Horner and Will Jennings", "Céline Dion alone", "Jim Steinman"],
        answer: 0,
        fact: "Horner shaped his Titanic love theme into a song with lyricist Will Jennings. Céline's closing-credits recording became the best-selling single of 1998 and won the Oscar and the Grammys for Record and Song of the Year."
      },
      {
        q: "What did Céline change about Las Vegas?",
        options: ["She made the long-term artist residency the city's biggest draw", "She banned slot machines", "She performed only on weekends"],
        answer: 0,
        fact: "A New Day... opened in 2003 in the 4,000-seat Colosseum at Caesars Palace, built for her show. Across two residencies she played 1,141 shows to more than 4.5 million fans — the template every modern Vegas residency follows."
      }
    ]
  },
  {
    id: "titanic-wordfind",
    code: "BP1",
    setId: "titanic",
    type: "wordfind",
    category: "Classic Movies",
    era: "1990s",
    title: "Titanic Word Find",
    blurb: "The ship of dreams is hiding in the grid — hunt down 10 names from Southampton to the Heart of the Ocean.",
    badgeSeries: "Heart of Ocean Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["SOUTHAMPTON", "MOLLYBROWN", "STEERAGE", "LIFEBOAT", "ICEBERG", "WINSLET", "DICAPRIO", "HOCKLEY", "FABRIZIO", "ANDREWS"],
    factDrops: [
      "James Cameron made twelve dives to the real Titanic wreck in 1995 to film the footage that opens the movie.",
      "The ship set at Rosarito Beach in Mexico was 775 feet long — about ninety percent of the real Titanic — sitting in a 17-million-gallon tank."
    ]
  },
  {
    id: "titanic-crossword",
    code: "BP2",
    setId: "titanic",
    type: "crossword",
    category: "Classic Movies",
    era: "1990s",
    title: "Titanic Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from the wreck dives to eleven Oscars—100% fresh words, different from the word find!",
    badgeSeries: "Heart of Ocean Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Titanic stayed at number one at the North American box office for fifteen consecutive weekends, a record no film has matched since.",
    entries: [
      { dir: "D", row: 2, col: 1, answer: "ROSARITO", clue: "The Mexican beach town where Fox built a studio and a near-full-size ship" },
      { dir: "A", row: 3, col: 4, answer: "CELINE", clue: "___ Dion, who sang the closing-credits theme" },
      { dir: "D", row: 3, col: 6, answer: "LANDAU", clue: "Jon ___, Cameron's producing partner" },
      { dir: "D", row: 4, col: 3, answer: "JENNINGS", clue: "Will ___, who wrote the words to the love theme" },
      { dir: "A", row: 5, col: 0, answer: "CAMERON", clue: "James ___, who wrote, directed, and dived to the wreck" },
      { dir: "D", row: 5, col: 8, answer: "BATES", clue: "Kathy ___, the unsinkable Molly Brown" },
      { dir: "D", row: 5, col: 10, answer: "ZANE", clue: "Billy ___, who played Cal Hockley" },
      { dir: "A", row: 7, col: 5, answer: "PAXTON", clue: "Bill ___, the modern-day treasure hunter Brock Lovett" },
      { dir: "A", row: 9, col: 0, answer: "HORNER", clue: "James ___, composer of the Oscar-winning score" },
      { dir: "A", row: 11, col: 3, answer: "STUART", clue: "Gloria ___, Oscar-nominated at eighty-seven as the elderly Rose" }
    ]
  },
  {
    id: "titanic-quiz",
    code: "BP3",
    setId: "titanic",
    type: "quiz",
    category: "Classic Movies",
    era: "1990s",
    title: "Titanic Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the wreck dives to the eleven Oscars. Beat all three for your free PDF!",
    badgeSeries: "Heart of Ocean Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did James Cameron film the wreck footage that opens the movie?",
        options: ["He dived to the real wreck twelve times in 1995", "He used newsreel film from 1912", "It was all computer-generated"],
        answer: 0,
        fact: "Cameron made twelve dives to the wreck, some 12,500 feet down, working from the Russian research vessel Akademik Mstislav Keldysh. The modern-day scenes were filmed aboard that same ship."
      },
      {
        q: "Where was the near-full-size ship set built?",
        options: ["Rosarito Beach, Mexico", "A backlot in Hollywood", "Belfast, where the real ship was built"],
        answer: 0,
        fact: "Fox built a whole studio at Rosarito Beach around a 17-million-gallon tank holding a 775-foot replica — about ninety percent of the real ship's length, finished in detail on one side only."
      },
      {
        q: "What did Cameron give up when the budget climbed to about $200 million?",
        options: ["His director's fee and share of initial profits", "The final cut of the film", "His director's chair"],
        answer: 0,
        fact: "With Titanic the most expensive film ever made at the time, Cameron voluntarily surrendered his roughly eight-million-dollar director's fee and his share of the initial profits. Paramount also came in with $65 million for domestic rights."
      },
      {
        q: "How long did Titanic stay at number one in North America?",
        options: ["Fifteen consecutive weekends", "Three weekends", "One weekend"],
        answer: 0,
        fact: "Audiences returned again and again, and the film held the top spot for fifteen straight weekends — a record no film has matched. In March 1998 it became the first movie to gross a billion dollars worldwide."
      },
      {
        q: "Who wrote “My Heart Will Go On”?",
        options: ["James Horner and Will Jennings", "Céline Dion alone", "Andrew Lloyd Webber"],
        answer: 0,
        fact: "Composer James Horner shaped his love theme into a song with lyricist Will Jennings, and Céline Dion sang it over the closing credits. It became the best-selling single of 1998 and won the Oscar for Best Original Song."
      },
      {
        q: "How many Academy Awards did Titanic win?",
        options: ["Eleven, tying the record", "Four", "None — it was shut out"],
        answer: 0,
        fact: "Eleven wins from fourteen nominations, including Best Picture and Best Director, tying Ben-Hur's record. Kate Winslet and Gloria Stuart were both nominated for playing Rose; Leonardo DiCaprio was not nominated at all."
      }
    ]
  },
  {
    id: "bon-jovi-wordfind",
    code: "BO1",
    setId: "bon-jovi",
    type: "wordfind",
    category: "Classic Music",
    era: "1980s",
    title: "Bon Jovi Word Find",
    blurb: "The Jersey kids are hiding in the grid \u2014 hunt down 10 names from Sayreville to the Prayer.",
    badgeSeries: "Prayer Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["SAYREVILLE", "SLIPPERY", "NEWJERSEY", "MEDICINE", "SAMBORA", "RUNAWAY", "TALKBOX", "WANTED", "PRAYER", "GINA"],
    factDrops: [
      "Jon Bon Jovi swept floors at his cousin Tony's Power Station studio and recorded demos after hours \u2014 one of them, \u201cRunaway,\u201d got him a record deal before he had a band.",
      "Bon Jovi tested the Slippery When Wet demos on local New Jersey and New York teenagers and let the kids help pick the songs."
    ]
  },
  {
    id: "bon-jovi-crossword",
    code: "BO2",
    setId: "bon-jovi",
    type: "crossword",
    category: "Classic Music",
    era: "1980s",
    title: "Bon Jovi Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from the basement sessions to the Hall of Fame\u2014100% fresh words, different from the word find!",
    badgeSeries: "Prayer Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Richie Sambora left Bon Jovi in April 2013, just before a concert in Calgary, after thirty years as guitarist and co-songwriter.",
    entries: [
      { dir: "D", row: 0, col: 9, answer: "PHILX", clue: "The guitarist who stepped in when Sambora left, billed with an initial" },
      { dir: "A", row: 1, col: 0, answer: "DESMOND", clue: "___ Child, the professional songwriter behind the big choruses" },
      { dir: "A", row: 2, col: 0, answer: "FOREVER", clue: "Their sixteenth studio album, released in 2024" },
      { dir: "A", row: 3, col: 0, answer: "TORRES", clue: "Tico ___, the drummer from the beginning" },
      { dir: "A", row: 3, col: 5, answer: "STANLEY", clue: "Paul ___, the Kiss star who passed along Desmond Child's number" },
      { dir: "A", row: 4, col: 3, answer: "CRUSH", clue: "The 2000 album that delivered \u201cIt's My Life\u201d" },
      { dir: "A", row: 5, col: 1, answer: "SOUL", clue: "___ Kitchen, the community restaurant Jon founded in New Jersey" },
      { dir: "A", row: 6, col: 0, answer: "FAIRBAIRN", clue: "Bruce ___, producer of Slippery When Wet and New Jersey" },
      { dir: "A", row: 7, col: 1, answer: "BRYAN", clue: "David ___, the keyboard player and Jon's school friend" },
      { dir: "D", row: 1, col: 3, answer: "MERCURY", clue: "The label that signed Jon in 1983" }
    ]
  },
  {
    id: "bon-jovi-quiz",
    code: "BO3",
    setId: "bon-jovi",
    type: "quiz",
    category: "Classic Music",
    era: "1980s",
    title: "Bon Jovi Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Sayreville to the Hall of Fame. Beat all three for your free PDF!",
    badgeSeries: "Prayer Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where was Bon Jovi formed in 1983?",
        options: ["Asbury Park, New Jersey", "Sayreville, New Jersey", "Hoboken, New Jersey"],
        answer: 1,
        fact: "Jon Bon Jovi assembled the band in Sayreville, the New Jersey town where he grew up: David Bryan on keyboards, Richie Sambora on guitar, Alec John Such on bass, and Tico Torres on drums."
      },
      {
        q: "How did Jon get his record deal?",
        options: ["A demo called \u201cRunaway\u201d became a local radio hit", "He won a television talent show", "Bruce Springsteen recommended him"],
        answer: 0,
        fact: "Jon swept floors at his cousin Tony Bongiovi's Power Station studio and recorded demos after hours. \u201cRunaway\u201d caught on with local radio, Mercury Records signed him in 1983, and the song reached number 39 in 1984."
      },
      {
        q: "Who co-wrote \u201cLivin' on a Prayer\u201d with Jon and Richie?",
        options: ["Desmond Child", "Diane Warren", "Jim Steinman"],
        answer: 0,
        fact: "Professional songwriter Desmond Child, whose number Paul Stanley passed along, wrote some thirty songs with Jon and Richie, many in the basement of Sambora's parents' house. The band tested the demos on local teenagers."
      },
      {
        q: "What record did the album New Jersey (1988) set?",
        options: ["Five Top Ten singles from one hard-rock album", "The longest album ever released", "Ten number-one singles"],
        answer: 0,
        fact: "New Jersey produced five Top Ten singles \u2014 a record for a hard-rock album \u2014 including the number ones \u201cBad Medicine\u201d and \u201cI'll Be There for You.\u201d"
      },
      {
        q: "Which song introduced Bon Jovi to a new generation in 2000?",
        options: ["It's My Life", "Always", "Blaze of Glory"],
        answer: 0,
        fact: "\u201cIt's My Life,\u201d from the album Crush and co-written again with Desmond Child, became a worldwide hit in 2000. Crush sold eight million copies."
      },
      {
        q: "What happened in April 2013?",
        options: ["Richie Sambora left the band", "The band retired", "Jon Bon Jovi changed his name"],
        answer: 0,
        fact: "Just before a concert in Calgary, guitarist and co-songwriter Richie Sambora left after thirty years, later saying he needed time with his daughter. Phil X stepped in, and the band carried on."
      }
    ]
  },
  {
    id: "prince-wordfind",
    code: "BN1",
    setId: "prince",
    type: "wordfind",
    category: "Classic Music",
    era: "1980s",
    title: "Prince Word Find",
    blurb: "The Purple One is hiding in the grid \u2014 hunt down 10 names from Minneapolis to Paisley Park.",
    badgeSeries: "Paisley Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["PAISLEYPARK", "REVOLUTION", "PURPLERAIN", "APOLLONIA", "MORRISDAY", "CORVETTE", "SHEILAE", "NELSON", "VAULT", "KISS"],
    factDrops: [
      "Prince Rogers Nelson was born in Minneapolis in 1958, named for his father John's stage name, Prince Rogers.",
      "In the summer of 1984 Prince held the number-one film, album, and single in America at the same time \u2014 the first singer ever to do it."
    ]
  },
  {
    id: "prince-crossword",
    code: "BN2",
    setId: "prince",
    type: "crossword",
    category: "Classic Music",
    era: "1980s",
    title: "Prince Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Chanhassen to the symbol\u2014100% fresh words, different from the word find!",
    badgeSeries: "Paisley Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "In 1993, fighting Warner Bros. over his masters and release pace, Prince changed his name to an unpronounceable symbol. He won the masters back in 2014.",
    entries: [
      { dir: "D", row: 0, col: 9, answer: "MELVOIN", clue: "Wendy ___, the Revolution guitarist" },
      { dir: "D", row: 1, col: 2, answer: "COLEMAN", clue: "Lisa ___, the Revolution keyboardist" },
      { dir: "A", row: 2, col: 1, answer: "BOBBYZ", clue: "The Revolution drummer, billed with an initial" },
      { dir: "D", row: 2, col: 3, answer: "BROWNMARK", clue: "The Revolution bassist, two words run together" },
      { dir: "D", row: 4, col: 6, answer: "HUSNEY", clue: "Owen ___, the Minneapolis manager who shopped his demo" },
      { dir: "A", row: 5, col: 8, answer: "FINK", clue: "Matt \u201cDoctor\u201d ___, the Revolution keyboardist" },
      { dir: "A", row: 6, col: 0, answer: "CHANHASSEN", clue: "Minnesota suburb where Paisley Park stands" },
      { dir: "A", row: 7, col: 3, answer: "MOON", clue: "Chris ___, who recorded the teenage Prince's demo" },
      { dir: "A", row: 8, col: 2, answer: "WARNER", clue: "The Bros. label he signed with at nineteen \u2014 and later fought" },
      { dir: "A", row: 9, col: 5, answer: "SYMBOL", clue: "What he changed his name to in 1993" }
    ]
  },
  {
    id: "prince-quiz",
    code: "BN3",
    setId: "prince",
    type: "quiz",
    category: "Classic Music",
    era: "1980s",
    title: "Prince Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Minneapolis to the Super Bowl rain. Beat all three for your free PDF!",
    badgeSeries: "Paisley Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where was Prince born and raised?",
        options: ["Detroit, Michigan", "Minneapolis, Minnesota", "Chicago, Illinois"],
        answer: 1,
        fact: "Prince Rogers Nelson was born in Minneapolis on June 7, 1958, to jazz singer Mattie Shaw and pianist John Nelson, who performed as Prince Rogers \u2014 the stage name his son inherited. He never really left: his studio home, Paisley Park, stood in nearby Chanhassen."
      },
      {
        q: "What was unusual about his debut album, For You (1978)?",
        options: ["It was recorded live in one take", "He played all 27 instruments listed in its credits", "It had no vocals"],
        answer: 1,
        fact: "Prince signed with Warner Bros. in 1977, at nineteen, with creative control almost unheard of for a new artist. On For You he wrote, arranged, composed, and produced everything and played every instrument credited. One-man records became his method for life."
      },
      {
        q: "What did Prince achieve in the summer of 1984?",
        options: ["The number-one film, album, and single in America at once", "Three albums in the Top Ten at once", "A concert on every continent in one month"],
        answer: 0,
        fact: "Purple Rain the film topped the box office, Purple Rain the album spent 24 straight weeks at number one, and \u201cWhen Doves Cry\u201d \u2014 recorded with no bass line \u2014 was his first number-one single. No singer had held all three at once before. He also won the Academy Award for the film's song score."
      },
      {
        q: "Which Sin\u00e9ad O'Connor hit did Prince write?",
        options: ["Nothing Compares 2 U", "Manic Monday", "I Feel for You"],
        answer: 0,
        fact: "Prince first released \u201cNothing Compares 2 U\u201d through his side project the Family in 1985; O'Connor's 1990 version became a worldwide number one. The other two are his as well \u2014 \u201cManic Monday\u201d for the Bangles and \u201cI Feel for You\u201d for Chaka Khan."
      },
      {
        q: "Why did Prince change his name to a symbol in 1993?",
        options: ["He lost a bet", "A contract fight with Warner Bros. over his masters and release pace", "A court ordered it"],
        answer: 1,
        fact: "Warner Bros. owned his master recordings and would not release music as fast as he made it. Prince adopted an unpronounceable symbol, appeared with \u201cslave\u201d written on his cheek, and left the label in 1996 with a triple album called Emancipation. In 2014 a new deal returned his masters to him."
      },
      {
        q: "What happened during his 2007 Super Bowl halftime show?",
        options: ["The power failed", "He closed with \u201cPurple Rain\u201d in a downpour", "He performed entirely acoustically"],
        answer: 1,
        fact: "On February 4, 2007, in Miami Gardens, Florida, Prince played the halftime show in pouring rain on a slick, symbol-shaped stage. Producer Don Mischer recalled Prince asking if it could rain harder. The set is widely considered the greatest halftime show of all time."
      }
    ]
  },
  {
    id: "madonna-wordfind",
    code: "BM1",
    setId: "madonna",
    type: "wordfind",
    category: "Classic Music",
    era: "1980s",
    title: "Madonna Word Find",
    blurb: "The Queen of Pop is hiding in the grid \u2014 hunt down 10 names from Michigan to Vogue.",
    badgeSeries: "Material Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["BORDERLINE", "MICHIGAN", "LUCKYSTAR", "CICCONE", "MATERIAL", "TRUEBLUE", "HOLIDAY", "PRAYER", "EVITA", "VOGUE"],
    factDrops: [
      "Madonna Louise Ciccone was born in Bay City, Michigan, and came to New York in 1978 to be a dancer \u2014 pop stardom was the detour that took over.",
      "Guinness World Records recognizes Madonna as the best-selling female recording artist of all time, with an estimated 300 to 400 million records sold."
    ]
  },
  {
    id: "madonna-crossword",
    code: "BM2",
    setId: "madonna",
    type: "crossword",
    category: "Classic Music",
    era: "1980s",
    title: "Madonna Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Danceteria to Copacabana\u2014100% fresh words, different from the word find!",
    badgeSeries: "Material Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "In 1989 Pepsi cancelled its five-million-dollar Madonna campaign after the \u201cLike a Prayer\u201d video drew Vatican condemnation and boycott calls. Madonna kept the fee, and the song spent three weeks at number one.",
    entries: [
      { dir: "A", row: 0, col: 0, answer: "MAVERICK", clue: "The record label Madonna founded in 1992" },
      { dir: "D", row: 0, col: 6, answer: "CROUCH", clue: "Andra\u00e9 ___, whose choir sang on \u201cLike a Prayer\u201d" },
      { dir: "A", row: 2, col: 5, answer: "RODGERS", clue: "Nile ___, Chic guitarist who produced Like a Virgin" },
      { dir: "D", row: 2, col: 3, answer: "KAMINS", clue: "Mark ___, the Danceteria DJ who played her demo" },
      { dir: "D", row: 2, col: 11, answer: "STEIN", clue: "Seymour ___, Sire Records president who signed her" },
      { dir: "D", row: 4, col: 8, answer: "ORBIT", clue: "William ___, producer of Ray of Light" },
      { dir: "A", row: 5, col: 2, answer: "FINCHER", clue: "David ___, director of the black-and-white \u201cVogue\u201d video" },
      { dir: "A", row: 8, col: 5, answer: "PETTIBONE", clue: "Shep ___, remixer who built \u201cVogue\u201d on a tiny budget" },
      { dir: "D", row: 8, col: 10, answer: "BRAY", clue: "Stephen ___, co-writer and co-producer on True Blue" },
      { dir: "A", row: 10, col: 6, answer: "LEONARD", clue: "Patrick ___, her other True Blue collaborator" }
    ]
  },
  {
    id: "madonna-quiz",
    code: "BM3",
    setId: "madonna",
    type: "quiz",
    category: "Classic Music",
    era: "1980s",
    title: "Madonna Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Michigan to the record books. Beat all three for your free PDF!",
    badgeSeries: "Material Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Why did Madonna move to New York City in 1978?",
        options: ["To pursue a career in dance", "To sign with Sire Records", "To act on Broadway"],
        answer: 0,
        fact: "Born in Bay City, Michigan, and raised near Detroit, Madonna won a dance scholarship to the University of Michigan, then left college for New York. She worked as a hatcheck girl and elevator operator, studied modern dance, and played in bands before the clubs turned her toward pop."
      },
      {
        q: "How did she get her record deal?",
        options: ["A televised talent show", "She persuaded club DJs to play her demo", "Her father knew the label president"],
        answer: 1,
        fact: "In 1982 Madonna carried her demo around New York nightclubs. DJ Mark Kamins at Danceteria took an interest and arranged a meeting with Sire Records president Seymour Stein, who signed her to a two-single deal. Her debut album followed in July 1983."
      },
      {
        q: "What did Madonna perform atop at the first MTV Video Music Awards in 1984?",
        options: ["A giant wedding cake", "A grand piano", "A replica of the Statue of Liberty"],
        answer: 0,
        fact: "Opening the inaugural VMAs on September 14, 1984, she sang \u201cLike a Virgin\u201d in a wedding gown atop a giant wedding cake. The song became her first number one, spending six weeks on top, and the album was the first by a woman to sell over five million copies in the United States."
      },
      {
        q: "What happened after the \u201cLike a Prayer\u201d video aired in 1989?",
        options: ["MTV banned it permanently", "Pepsi cancelled its campaign, but Madonna kept the fee", "The song was withdrawn from sale"],
        answer: 1,
        fact: "Pepsi had paid a reported five million dollars to premiere the song in a commercial and sponsor her tour. The video's religious imagery drew Vatican condemnation and boycott calls, so Pepsi cancelled the deal. Madonna kept the fee, MTV kept the video in heavy rotation, and the song spent three weeks at number one."
      },
      {
        q: "How was \u201cVogue\u201d originally meant to be released?",
        options: ["As a movie theme", "As a B-side made on a small budget", "As a charity single"],
        answer: 1,
        fact: "Warner Bros. gave remixer Shep Pettibone about five thousand dollars to build a track intended as a B-side. Madonna wrote words celebrating voguing, the pose-striking dance from New York's Black and Latino ballroom scene. Released as a single in 1990, it spent three weeks at number one in America."
      },
      {
        q: "What record does Guinness World Records credit to Madonna?",
        options: ["Most number-one albums by any artist", "Best-selling female recording artist of all time", "Longest concert tour ever"],
        answer: 1,
        fact: "Estimates put her sales between 300 and 400 million records worldwide; only the Beatles, Elvis Presley, and Michael Jackson have conclusively sold more. She has twelve Billboard Hot 100 number ones and entered the Rock and Roll Hall of Fame in 2008, her first year of eligibility."
      }
    ]
  },
  {
    id: "simon-and-garfunkel-wordfind",
    code: "BL1",
    setId: "simon-and-garfunkel",
    type: "wordfind",
    category: "Classic Music",
    era: "1960s",
    title: "Simon & Garfunkel Word Find",
    blurb: "The harmonies are hiding in the grid \u2014 hunt down 10 names from Queens to Central Park.",
    badgeSeries: "Central Park Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["CENTRALPARK", "SCARBOROUGH", "GARFUNKEL", "BOOKENDS", "THEBOXER", "PARSLEY", "SILENCE", "AMERICA", "QUEENS", "BRIDGE"],
    factDrops: [
      "Paul Simon and Art Garfunkel grew up a few blocks apart in Kew Gardens Hills, Queens, and became friends in a sixth-grade school play in 1953.",
      "Their 1981 free concert on Central Park's Great Lawn drew an estimated 400,000 to more than 500,000 people \u2014 eleven years after they split."
    ]
  },
  {
    id: "simon-and-garfunkel-crossword",
    code: "BL2",
    setId: "simon-and-garfunkel",
    type: "crossword",
    category: "Classic Music",
    era: "1960s",
    title: "Simon & Garfunkel Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Tom & Jerry to the Great Lawn\u2014100% fresh words, different from the word find!",
    badgeSeries: "Central Park Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Producer Tom Wilson overdubbed an electric rhythm section onto \u201cThe Sound of Silence\u201d without the singers' knowledge. The remix they never asked for reached number one in January 1966.",
    entries: [
      { dir: "D", row: 0, col: 9, answer: "GRAMMY", clue: "Award \u201cMrs. Robinson\u201d won for Record of the Year \u2014 a first for a rock song" },
      { dir: "A", row: 1, col: 6, answer: "EVERLY", clue: "The ___ Brothers, the harmony duo the schoolboys copied" },
      { dir: "D", row: 2, col: 2, answer: "HALEE", clue: "Roy ___, the engineer who helped shape their studio sound" },
      { dir: "A", row: 2, col: 4, answer: "FREEMAN", clue: "Ernie ___, arranger on \u201cBridge Over Troubled Water\u201d" },
      { dir: "A", row: 4, col: 0, answer: "COLUMBIA", clue: "The record label that signed them in 1963" },
      { dir: "A", row: 5, col: 1, answer: "WEDNESDAY", clue: "___ Morning, 3 A.M., their flop 1964 debut album" },
      { dir: "D", row: 5, col: 4, answer: "NICHOLS", clue: "Mike ___, who put their records in The Graduate" },
      { dir: "A", row: 8, col: 0, answer: "KNECHTEL", clue: "Larry ___, pianist on \u201cBridge Over Troubled Water\u201d" },
      { dir: "A", row: 9, col: 2, answer: "ROOSEVELT", clue: "\u201cMrs. ___\u201d was the unfinished song renamed for The Graduate" },
      { dir: "A", row: 11, col: 1, answer: "WILSON", clue: "Tom ___, the producer who remixed \u201cThe Sound of Silence\u201d behind their backs" }
    ]
  },
  {
    id: "simon-and-garfunkel-quiz",
    code: "BL3",
    setId: "simon-and-garfunkel",
    type: "quiz",
    category: "Classic Music",
    era: "1960s",
    title: "Simon & Garfunkel Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Tom & Jerry to Central Park. Beat all three for your free PDF!",
    badgeSeries: "Central Park Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What name did the teenage duo record under in 1957?",
        options: ["Tom & Jerry", "Kane & Garr", "The Peptones"],
        answer: 0,
        fact: "Modeling themselves on the Everly Brothers, fifteen-year-olds Paul Simon and Art Garfunkel had a Top 50 hit with \u201cHey Schoolgirl\u201d as Tom & Jerry and appeared on American Bandstand. The follow-ups failed and they split for college."
      },
      {
        q: "How did \u201cThe Sound of Silence\u201d become a hit?",
        options: ["A movie featured it", "A producer overdubbed electric instruments without telling them", "They re-recorded it in England"],
        answer: 1,
        fact: "Their 1964 debut album flopped and Simon moved to England. When the acoustic track caught on with some radio stations, producer Tom Wilson overdubbed an electric rhythm section behind their backs. The remix reached number one in January 1966."
      },
      {
        q: "What was \u201cMrs. Robinson\u201d originally called?",
        options: ["Mrs. Roosevelt", "Mrs. Braddock", "Mrs. Elaine"],
        answer: 0,
        fact: "Paul Simon's unfinished song used a placeholder three-syllable name. Mike Nichols asked the duo to rename it for The Graduate; only fragments are heard in the film. The finished single spent three weeks at number one and became the first rock song to win the Grammy for Record of the Year."
      },
      {
        q: "Who sings the lead on \u201cBridge Over Troubled Water\u201d?",
        options: ["Paul Simon", "Art Garfunkel", "They trade every line"],
        answer: 1,
        fact: "Simon wrote it for Garfunkel's voice, over Larry Knechtel's piano. It spent six weeks at number one and won Record and Song of the Year. Simon later admitted a twinge of jealousy that audiences thought of it as Garfunkel's song."
      },
      {
        q: "When did the duo split for good as a recording act?",
        options: ["After their debut flopped in 1964", "At their peak in 1970, after Bridge Over Troubled Water", "After Central Park in 1981"],
        answer: 1,
        fact: "Their fifth album won Album of the Year and became one of the best-selling albums ever. That summer they played final concerts at Forest Hills Tennis Stadium in Queens, near where they grew up, and went their separate ways."
      },
      {
        q: "How many people came to their 1981 Central Park concert?",
        options: ["About 50,000", "An estimated 400,000 to more than 500,000", "It was cancelled for rain"],
        answer: 1,
        fact: "The free Great Lawn concert on September 19, 1981, eleven years after the split, drew one of the largest concert audiences in history despite afternoon rain. The live album became a hit of its own."
      }
    ]
  },
  {
    id: "the-graduate-wordfind",
    code: "BK1",
    setId: "the-graduate",
    type: "wordfind",
    category: "Classic Movies",
    era: "1960s",
    title: "The Graduate Word Find",
    blurb: "One word is hiding in the grid \u2014 hunt down 10 names from the graduation party to the bus ride.",
    badgeSeries: "Plastics Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["ALFAROMEO", "BRADDOCK", "BENJAMIN", "ROBINSON", "PLASTICS", "BERKELEY", "GRADUATE", "WEDDING", "ELAINE", "SCUBA"],
    factDrops: [
      "The most quoted word in the film is one piece of career advice: \u201cplastics.\u201d It became shorthand for a generation's suspicion that the adult world was synthetic.",
      "Anne Bancroft was only about six or seven years older than Dustin Hoffman. Makeup, hair, and costume supplied the generational gap the story implies."
    ]
  },
  {
    id: "the-graduate-crossword",
    code: "BK2",
    setId: "the-graduate",
    type: "crossword",
    category: "Classic Movies",
    era: "1960s",
    title: "The Graduate Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Charles Webb's novel to the Grammy podium\u2014100% fresh words, different from the word find!",
    badgeSeries: "Plastics Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Paul Simon's unfinished song was called \u201cMrs. Roosevelt\u201d before Mike Nichols asked the duo to rename it for the character. Only fragments are heard in the film; the finished version came later.",
    entries: [
      { dir: "A", row: 6, col: 1, answer: "DIMAGGIO", clue: "Joe ___, the baseball hero name-checked in \u201cMrs. Robinson\u201d" },
      { dir: "D", row: 5, col: 2, answer: "NICHOLS", clue: "Mike ___, the stage director who won the Oscar for this, his second film" },
      { dir: "D", row: 1, col: 8, answer: "BANCROFT", clue: "Anne ___, Mrs. Robinson herself" },
      { dir: "A", row: 11, col: 2, answer: "SIMON", clue: "Paul ___, who finished \u201cMrs. Robinson\u201d for the film" },
      { dir: "A", row: 8, col: 5, answer: "SURTEES", clue: "Robert ___, the Oscar-nominated cinematographer" },
      { dir: "D", row: 6, col: 6, answer: "GRUSIN", clue: "Dave ___, composer of the instrumental score" },
      { dir: "A", row: 2, col: 3, answer: "HOFFMAN", clue: "Dustin ___, the unknown cast as Benjamin" },
      { dir: "A", row: 5, col: 6, answer: "TURMAN", clue: "Lawrence ___, the producer who optioned the novel" },
      { dir: "D", row: 7, col: 10, answer: "HENRY", clue: "Buck ___, co-writer who also plays the hotel desk clerk" },
      { dir: "A", row: 1, col: 5, answer: "WEBB", clue: "Charles ___, who wrote the 1963 novel just out of college" }
    ]
  },
  {
    id: "the-graduate-quiz",
    code: "BK3",
    setId: "the-graduate",
    type: "quiz",
    category: "Classic Movies",
    era: "1960s",
    title: "The Graduate Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the plastics party to the bus ride. Beat all three for your free PDF!",
    badgeSeries: "Plastics Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Who was Mike Nichols's early idea for Benjamin?",
        options: ["Robert Redford", "Dustin Hoffman", "Warren Beatty"],
        answer: 0,
        fact: "Webb's Benjamin was a handsome California type, but Nichols concluded Redford could not convincingly play a young man crippled by insecurity. The unknown Hoffman, thirty playing twenty-one, got the role instead."
      },
      {
        q: "Which star turned down Mrs. Robinson first?",
        options: ["Anne Bancroft", "Doris Day", "Patricia Neal"],
        answer: 1,
        fact: "Nichols first approached Doris Day, America's 1950s sweetheart. She was horrified by the subject matter and feared for her clean-cut image. Bancroft, only a few years older than Hoffman, took the role and earned an Oscar nomination."
      },
      {
        q: "What one word of career advice does Benjamin get?",
        options: ["Computers", "Plastics", "Real estate"],
        answer: 1,
        fact: "Mr. McGuire's flat \u201cplastics\u201d became shorthand for a generation's suspicion that the adult world was synthetic \u2014 its jobs, its manners, its marriages. It is the whole movie in one word."
      },
      {
        q: "What was \u201cMrs. Robinson\u201d originally called?",
        options: ["Mrs. Roosevelt", "Mrs. Braddock", "Mrs. Elaine"],
        answer: 0,
        fact: "Paul Simon's unfinished song used a placeholder three-syllable name. Nichols asked the duo to rename it for the character; only fragments are heard in the film, and the finished version was completed afterward."
      },
      {
        q: "How did the soundtrack album do?",
        options: ["It barely charted", "It reached number one and sold over two million U.S. copies", "It was never released"],
        answer: 1,
        fact: "Mixing five Simon & Garfunkel songs with Dave Grusin's instrumentals, the album topped the Billboard 200 in April 1968. \u201cMrs. Robinson\u201d spent three weeks at number one and became the first rock song to win the Grammy for Record of the Year."
      },
      {
        q: "What happened at the Academy Awards?",
        options: ["It won Best Picture", "Seven nominations, with Nichols winning Best Director", "It was not nominated"],
        answer: 1,
        fact: "The film earned seven nominations including Best Picture and acting nods for Hoffman, Bancroft, and Katharine Ross. Nichols won Best Director, its sole Oscar \u2014 for the highest-grossing film of 1967 in North America."
      }
    ]
  },
  {
    id: "the-beach-boys-wordfind",
    code: "BJ1",
    setId: "the-beach-boys",
    type: "wordfind",
    category: "Classic Music",
    era: "1960s",
    title: "The Beach Boys Word Find",
    blurb: "The harmonies are hiding in the grid \u2014 hunt down 10 names from Hawthorne to Kokomo.",
    badgeSeries: "Pet Sounds Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["CALIFORNIA", "SURFERGIRL", "PETSOUNDS", "HAWTHORNE", "SURFBOARD", "MIKELOVE", "JARDINE", "DENNIS", "KOKOMO", "BRIAN"],
    factDrops: [
      "Only one Beach Boy actually surfed: Dennis Wilson, the drummer. It was Dennis who suggested surfing as a song subject in 1961, and Brian and Mike Love who turned it into \u201cSurfin'.\u201d",
      "Paul McCartney has called \u201cGod Only Knows\u201d the greatest song ever written, and said Pet Sounds inspired the Beatles to make Sgt. Pepper."
    ]
  },
  {
    id: "the-beach-boys-crossword",
    code: "BJ2",
    setId: "the-beach-boys",
    type: "crossword",
    category: "Classic Music",
    era: "1960s",
    title: "The Beach Boys Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from the Pendletones to the lost album\u2014100% fresh words, different from the word find!",
    badgeSeries: "Pet Sounds Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "The group started as the Pendletones, after the plaid shirts surfers wore. Their first label renamed them the Beach Boys without asking \u2014 and the name stuck.",
    entries: [
      { dir: "A", row: 5, col: 0, answer: "PENDLETONES", clue: "The group's original name, after the plaid shirts surfers wore" },
      { dir: "D", row: 2, col: 10, answer: "FRESHMEN", clue: "The Four ___, the harmony group Brian studied record by record" },
      { dir: "D", row: 0, col: 6, answer: "JOHNSTON", clue: "Bruce ___, who joined in 1965 when Brian quit touring" },
      { dir: "A", row: 1, col: 1, answer: "CAPITOL", clue: "The label that signed them in 1962" },
      { dir: "D", row: 1, col: 5, answer: "TANNER", clue: "Paul ___, inventor-player of the electro-theremin on \u201cGood Vibrations\u201d" },
      { dir: "A", row: 4, col: 6, answer: "SMILE", clue: "The lost album, shelved in 1967 and finished in 2004" },
      { dir: "D", row: 0, col: 2, answer: "MARKS", clue: "David ___, guitarist on the earliest records" },
      { dir: "D", row: 2, col: 1, answer: "ASHER", clue: "Tony ___, the advertising copywriter who wrote Pet Sounds lyrics with Brian" },
      { dir: "A", row: 2, col: 0, answer: "PARKS", clue: "Van Dyke ___, Brian's Smile lyricist" },
      { dir: "A", row: 3, col: 7, answer: "MURRY", clue: "___ Wilson, father of the brothers and the group's first manager" }
    ]
  },
  {
    id: "the-beach-boys-quiz",
    code: "BJ3",
    setId: "the-beach-boys",
    type: "quiz",
    category: "Classic Music",
    era: "1960s",
    title: "The Beach Boys Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a Hawthorne bedroom to the Tanner living room. Beat all three for your free PDF!",
    badgeSeries: "Pet Sounds Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Which Beach Boy actually surfed?",
        options: ["Brian Wilson", "Dennis Wilson", "Mike Love"],
        answer: 1,
        fact: "Dennis, the drummer, was the only real surfer in the founding five \u2014 and it was his idea in 1961 to write songs about surfing. Brian rarely touched a board except for publicity photos."
      },
      {
        q: "What spurred Brian Wilson to make Pet Sounds?",
        options: ["A Capitol Records deadline", "Hearing the Beatles' Rubber Soul and resolving to beat it", "A surfing accident"],
        answer: 1,
        fact: "Brian heard Rubber Soul as an album with no filler. Working with lyricist Tony Asher and the Wrecking Crew, he answered with Pet Sounds in May 1966."
      },
      {
        q: "What did Paul McCartney say Pet Sounds inspired?",
        options: ["Sgt. Pepper's Lonely Hearts Club Band", "The White Album", "Abbey Road"],
        answer: 0,
        fact: "McCartney has said Pet Sounds pushed the Beatles toward Sgt. Pepper, and he calls \u201cGod Only Knows,\u201d sung by Carl Wilson, the greatest song ever written."
      },
      {
        q: "What makes the sliding line in \u201cGood Vibrations\u201d?",
        options: ["A slide guitar", "An electro-theremin played by its inventor, Paul Tanner", "A synthesizer Brian built"],
        answer: 1,
        fact: "The 1966 single was assembled from modular sections recorded over seven months in four studios, at a cost estimated from fifty thousand dollars upward \u2014 then the most expensive single ever made."
      },
      {
        q: "What happened to the album Smile?",
        options: ["It topped the charts in 1967", "It was shelved in 1967 and finished by Brian in 2004", "Capitol released it under another name"],
        answer: 1,
        fact: "Band resistance, a Capitol lawsuit, and Brian's deteriorating health killed Smile in 1967. Brian Wilson Presents Smile completed it in 2004, and The Smile Sessions assembled the original tapes in 2011."
      },
      {
        q: "How did \u201cKokomo\u201d reach the Tanner living room?",
        options: ["The group guest-starred on Full House in 1988", "It was the show's theme song", "Bob Saget co-wrote it"],
        answer: 0,
        fact: "\u201cKokomo\u201d was their first number one in twenty-two years. John Stamos, a longtime onstage guest of the band, brought them onto Full House for the November 1988 episode \u201cBeach Boy Bingo.\u201d"
      }
    ]
  },
  {
    id: "the-rolling-stones-wordfind",
    code: "BI1",
    setId: "the-rolling-stones",
    type: "wordfind",
    category: "Classic Music",
    era: "1960s",
    title: "The Rolling Stones Word Find",
    blurb: "The tongue is hiding in the grid — hunt down 10 names from Dartford to the Marquee.",
    badgeSeries: "Tongue Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["HONKYTONK", "DARTFORD", "RICHARDS", "MARQUEE", "JAGGER", "TONGUE", "WATTS", "WYMAN", "EXILE", "ANGIE"],
    factDrops: [
      "Jagger and Richards met again on platform two of Dartford railway station on October 17, 1961, over the American blues records under Jagger's arm. A blue plaque marks the spot.",
      "The tongue-and-lips logo was designed by art student John Pasche in 1970, after Jagger pointed him to the stuck-out tongue of the Hindu goddess Kali."
    ]
  },
  {
    id: "the-rolling-stones-crossword",
    code: "BI2",
    setId: "the-rolling-stones",
    type: "crossword",
    category: "Classic Music",
    era: "1960s",
    title: "The Rolling Stones Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Brian Jones's advert to the tongue logo—100% fresh words, different from the word find!",
    badgeSeries: "Tongue Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Lennon and McCartney gave the Stones \"I Wanna Be Your Man\" in 1963. It became their first British Top 20 hit — the famous rivalry began as friendship.",
    entries: [
      { dir: "A", row: 5, col: 2, answer: "ALTAMONT", clue: "California speedway of the tragic free concert, December 1969" },
      { dir: "D", row: 4, col: 4, answer: "STEWART", clue: "Ian ___, pianist sidelined from photos but kept for life" },
      { dir: "A", row: 6, col: 0, answer: "KORNER", clue: "Alexis ___, whose Blues Incorporated incubated the band" },
      { dir: "D", row: 5, col: 9, answer: "TAYLOR", clue: "Mick ___, the twenty-year-old guitarist who replaced Brian Jones" },
      { dir: "A", row: 8, col: 3, answer: "PASCHE", clue: "John ___, art student who designed the tongue logo" },
      { dir: "D", row: 5, col: 7, answer: "OLDHAM", clue: "Andrew Loog ___, the teenage manager who made them the anti-Beatles" },
      { dir: "D", row: 5, col: 1, answer: "JONES", clue: "Brian ___, founder who named the band" },
      { dir: "A", row: 7, col: 5, answer: "MUDDY", clue: "___ Waters, whose \"Rollin' Stone\" named the band" },
      { dir: "D", row: 7, col: 8, answer: "DECCA", clue: "Label that signed the Stones after rejecting the Beatles" },
      { dir: "A", row: 4, col: 1, answer: "CHESS", clue: "Chicago studio where \"Satisfaction\" was first tried" }
    ]
  },
  {
    id: "the-rolling-stones-quiz",
    code: "BI3",
    setId: "the-rolling-stones",
    type: "quiz",
    category: "Classic Music",
    era: "1960s",
    title: "The Rolling Stones Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a station platform to sixty years on. Beat all three for your free PDF!",
    badgeSeries: "Tongue Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where did Jagger and Richards reconnect in 1961?",
        options: ["At the Marquee Club", "On platform two of Dartford railway station", "In a London record shop"],
        answer: 1,
        fact: "Primary-school classmates who had lost touch, they met on October 17, 1961, over the Chuck Berry and Muddy Waters records under Jagger's arm."
      },
      {
        q: "Who founded and named the band?",
        options: ["Mick Jagger", "Andrew Loog Oldham", "Brian Jones"],
        answer: 2,
        fact: "Jones advertised for musicians in 1962, assembled the group, and named it after Muddy Waters' \"Rollin' Stone.\" Their first public show was at the Marquee Club that July."
      },
      {
        q: "What did the Beatles give the Stones in 1963?",
        options: ["\"I Wanna Be Your Man,\" their first British Top 20 hit", "A recording contract", "Their first tour bus"],
        answer: 0,
        fact: "Lennon and McCartney handed over the unfinished song, and Jones's slide guitar drove the Stones' version into the Top 20. The rivalry began as friendship."
      },
      {
        q: "How did \"Satisfaction\" begin?",
        options: ["As a horn arrangement", "Keith Richards dreamed the riff and taped it half-asleep", "Brian Jones wrote it on sitar"],
        answer: 1,
        fact: "Richards woke, played the riff into a cassette, and slept on. The fuzzbox version he considered a sketch became their first American number one in 1965."
      },
      {
        q: "What happened at Altamont in December 1969?",
        options: ["Their biggest crowd ever", "A fan, Meredith Hunter, was killed during their set", "They announced their retirement"],
        answer: 1,
        fact: "Violence around the Hells Angels working security ended in the killing of eighteen-year-old Meredith Hunter near the stage. It remains the darkest day in the band's history."
      },
      {
        q: "What did the Stones achieve in 2023?",
        options: ["A reunion tour", "Hackney Diamonds, a Grammy-winning album of new songs", "Their first number one"],
        answer: 1,
        fact: "Their first album of new material in eighteen years reached number one in Britain, included two tracks with Charlie Watts, and won the Grammy for Best Rock Album."
      }
    ]
  },
  {
    id: "frank-sinatra-wordfind",
    code: "BH1",
    setId: "frank-sinatra",
    type: "wordfind",
    category: "Classic Music",
    era: "1950s",
    title: "Frank Sinatra Word Find",
    blurb: "The Chairman is hiding in the grid \u2014 hunt down 10 names from Hoboken to the Sands.",
    badgeSeries: "Chairman Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["CHAIRMAN", "HOBOKEN", "CAPITOL", "RATPACK", "FEDORA", "DORSEY", "RIDDLE", "MAGGIO", "VEGAS", "MYWAY"],
    factDrops: [
      "Sinatra never learned to read music. Everything was by ear \u2014 breath, phrasing, and an actor's sense of what a lyric meant, learned from Harry James's trumpet and Tommy Dorsey's trombone.",
      "His 1956 album Songs for Swingin' Lovers! was the first album ever to top the UK Albums Chart, published for the first time that July."
    ]
  },
  {
    id: "frank-sinatra-crossword",
    code: "BH2",
    setId: "frank-sinatra",
    type: "crossword",
    category: "Classic Music",
    era: "1950s",
    title: "Frank Sinatra Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from the Paramount screams to a label of his own\u2014100% fresh words, different from the word find!",
    badgeSeries: "Chairman Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Paul Anka bought the rights to a French song and rewrote it in English as \"My Way,\" tailored to Sinatra reportedly in a single night. It became his signature closer.",
    entries: [
      { dir: "A", row: 5, col: 1, answer: "JAMES", clue: "Harry ___, the bandleader who taught Sinatra to breathe" },
      { dir: "D", row: 1, col: 4, answer: "ZINNEMANN", clue: "Fred ___, director of From Here to Eternity" },
      { dir: "A", row: 4, col: 0, answer: "GARDNER", clue: "Ava ___, the great love whose marriage to Sinatra collapsed as his career did" },
      { dir: "D", row: 0, col: 5, answer: "BASIE", clue: "Count ___, whose band backed Sinatra on two Reprise albums" },
      { dir: "A", row: 7, col: 4, answer: "ANKA", clue: "Paul ___, who rewrote a French song into \"My Way\"" },
      { dir: "A", row: 0, col: 1, answer: "CROSBY", clue: "Bing ___, the microphone crooner young Sinatra studied" },
      { dir: "A", row: 2, col: 0, answer: "REPRISE", clue: "The record label Sinatra founded in 1960" },
      { dir: "D", row: 2, col: 2, answer: "PARAMOUNT", clue: "The New York theatre where bobby-soxers screamed for him" },
      { dir: "D", row: 5, col: 1, answer: "JOBIM", clue: "Antonio Carlos ___, his bossa nova partner on a 1967 album" },
      { dir: "D", row: 0, col: 7, answer: "COLUMBIA", clue: "The label that signed him solo in 1943 \u2014 and later let him go" }
    ]
  },
  {
    id: "frank-sinatra-quiz",
    code: "BH3",
    setId: "frank-sinatra",
    type: "quiz",
    category: "Classic Music",
    era: "1950s",
    title: "Frank Sinatra Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Hoboken to the Chairman's boardroom. Beat all three for your free PDF!",
    badgeSeries: "Chairman Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did Sinatra learn music?",
        options: ["At a conservatory in New Jersey", "Entirely by ear \u2014 he never learned to read music", "From his father, a bandleader"],
        answer: 1,
        fact: "Born in Hoboken in 1915 to Italian immigrants, Sinatra trained his voice by imitation, especially of Bing Crosby, and by studying Harry James's and Tommy Dorsey's horn phrasing."
      },
      {
        q: "Who were the bobby-soxers?",
        options: ["His backup singers", "Teenage fans whose Paramount Theatre screams invented teen-idol mania", "A Hoboken street gang"],
        answer: 1,
        fact: "Signed to Columbia in 1943, Sinatra became the first modern pop idol. The press called the hysteria Sinatramania, and his 1946 debut album reached number one."
      },
      {
        q: "What relaunched his career in 1953?",
        options: ["A hit single", "Winning the Best Supporting Actor Oscar as Maggio in From Here to Eternity", "A Las Vegas residency"],
        answer: 1,
        fact: "Nearly finished by the early fifties, Sinatra begged for the role of Private Angelo Maggio, worked for a fraction of his old salary, and won the Academy Award."
      },
      {
        q: "Who arranged his great Capitol albums?",
        options: ["Nelson Riddle", "Quincy Jones", "Phil Spector"],
        answer: 0,
        fact: "Riddle's settings framed In the Wee Small Hours (1955) and Songs for Swingin' Lovers! (1956) \u2014 the latter the first album ever to top the UK Albums Chart."
      },
      {
        q: "What did Sinatra found in 1960?",
        options: ["A film studio", "Reprise Records, his own label", "The Sands casino"],
        answer: 1,
        fact: "Leaving Capitol, he started Reprise and recorded with Count Basie, Duke Ellington, and Antonio Carlos Jobim, while the Rat Pack turned Las Vegas into their living room."
      },
      {
        q: "Where did \"My Way\" come from?",
        options: ["Sinatra wrote it himself", "Paul Anka rewrote a French song in English, tailored to Sinatra", "It was a Tommy Dorsey standard"],
        answer: 1,
        fact: "Anka bought the rights and rewrote the lyric reportedly in one night. Released in 1969, it became Sinatra's signature closer for the rest of his life."
      }
    ]
  },
  {
    id: "singin-in-the-rain-wordfind",
    code: "BG1",
    setId: "singin-in-the-rain",
    type: "wordfind",
    category: "Classic Movies",
    era: "1950s",
    title: "Singin' in the Rain Word Find",
    blurb: "The lamppost is hiding in the grid \u2014 hunt down 10 names from Monumental Pictures to the puddles.",
    badgeSeries: "Lamppost Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["MONUMENTAL", "LAMPPOST", "LOCKWOOD", "UMBRELLA", "BROADWAY", "PUDDLES", "SIMPSON", "COSMO", "KATHY", "LINA"],
    factDrops: [
      "The songs came first: producer Arthur Freed built the film around the catalog he had written with Nacio Herb Brown for MGM's early talkies, then hired Betty Comden and Adolph Green to invent a story to hold them.",
      "Gene Kelly shot the title number running a fever of about 103 degrees. The rain held no milk or ink \u2014 it shows because cinematographer Harold Rosson backlit the drops."
    ]
  },
  {
    id: "singin-in-the-rain-crossword",
    code: "BG2",
    setId: "singin-in-the-rain",
    type: "crossword",
    category: "Classic Movies",
    era: "1950s",
    title: "Singin' in the Rain Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a song catalog to a dubbing hall of mirrors\u2014100% fresh words, different from the word find!",
    badgeSeries: "Lamppost Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "The dubbing joke ran backward: Jean Hagen, who played Lina, recorded the refined dialogue Kathy is supposed to dub for Lina \u2014 while uncredited Betty Noyes sang some of Debbie Reynolds's songs.",
    entries: [
      { dir: "D", row: 4, col: 9, answer: "CHARISSE", clue: "Cyd ___, who vamps Kelly in the Broadway Melody ballet" },
      { dir: "A", row: 11, col: 4, answer: "PLUNKETT", clue: "Walter ___, the costume designer" },
      { dir: "D", row: 6, col: 7, answer: "COMDEN", clue: "Betty ___, co-writer of the screenplay with Adolph Green" },
      { dir: "A", row: 7, col: 3, answer: "HAYTON", clue: "Lennie ___, musical director, Oscar-nominated for the scoring" },
      { dir: "D", row: 2, col: 8, answer: "ROSSON", clue: "Harold ___, cinematographer who backlit the rain" },
      { dir: "A", row: 3, col: 7, answer: "DONEN", clue: "Stanley ___, co-director with Gene Kelly" },
      { dir: "D", row: 0, col: 10, answer: "HAGEN", clue: "Jean ___, Lina Lamont and the film's acting Oscar nominee" },
      { dir: "D", row: 5, col: 5, answer: "NOYES", clue: "Betty ___, uncredited singer who dubbed some of Reynolds's songs" },
      { dir: "A", row: 9, col: 1, answer: "MOSES", clue: "The tongue-twister diction number: \"___ Supposes\"" },
      { dir: "A", row: 3, col: 3, answer: "FREED", clue: "Arthur ___, producer whose old song catalog inspired the film" }
    ]
  },
  {
    id: "singin-in-the-rain-quiz",
    code: "BG3",
    setId: "singin-in-the-rain",
    type: "quiz",
    category: "Classic Movies",
    era: "1950s",
    title: "Singin' in the Rain Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a recycled songbook to the greatest musical ever made. Beat all three for your free PDF!",
    badgeSeries: "Lamppost Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where did most of the film's songs come from?",
        options: ["A Broadway stage musical", "Arthur Freed and Nacio Herb Brown's catalog from MGM's early talkies", "They were all written new for the film"],
        answer: 1,
        fact: "Freed built the picture around songs he and Brown had written from 1929 to 1939. Only two numbers were new: \"Moses\" and \"Make 'Em Laugh.\""
      },
      {
        q: "Why did writers Comden and Green set the story in 1927?",
        options: ["Kelly insisted on period costumes", "Hollywood was learning to talk, so the old songs would sound brand new", "MGM had leftover silent-film sets"],
        answer: 1,
        fact: "The transition from silents to talkies let a 1929 songbook become the plot: a silent idol, a leading lady with a dreadful voice, and a chorus girl hired to dub her."
      },
      {
        q: "What was Debbie Reynolds's dance background when cast at 19?",
        options: ["Broadway chorus veteran", "Ballet school graduate", "A gymnast with no formal dance training"],
        answer: 2,
        fact: "Kelly cast her for her youth and trained her for months. The \"Good Morning\" marathon left burst blood vessels in her feet; she called the film and childbirth the two hardest things she ever did."
      },
      {
        q: "What is true about the famous title number?",
        options: ["Milk was added to the rain so it would show", "Kelly danced it with a fever of about 103 degrees", "It was filmed in one take on a real street"],
        answer: 1,
        fact: "Kelly rested in the sun between takes to bake out the fever. The milk story is a myth \u2014 the rain shows because Harold Rosson backlit it against the shop windows."
      },
      {
        q: "In real life, who recorded the refined dialogue Kathy dubs for Lina?",
        options: ["Debbie Reynolds herself", "Jean Hagen, who played Lina", "Judy Garland"],
        answer: 1,
        fact: "Reynolds's accent was judged wrong for those lines, so Hagen supplied them \u2014 the actress being dubbed dubbed her own dubber. Betty Noyes sang some of Reynolds's songs, uncredited."
      },
      {
        q: "How was the film received in 1952, and where does it stand now?",
        options: ["A huge hit then, forgotten now", "A modest hit then; now number one on the AFI's Greatest Movie Musicals list", "A flop that bankrupted the Freed unit"],
        answer: 1,
        fact: "It cost about $2.54 million, earned roughly $7.2 million, and won no Oscars. It later entered the National Film Registry's first class in 1989 and topped the AFI musicals list."
      }
    ]
  },
  {
    id: "chuck-berry-wordfind",
    code: "BF1",
    setId: "chuck-berry",
    type: "wordfind",
    category: "Classic Music",
    era: "1950s",
    title: "Chuck Berry Word Find",
    blurb: "The duckwalk is hiding in the grid \u2014 hunt down 10 names from Maybellene to Memphis.",
    badgeSeries: "Duckwalk Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["MAYBELLENE", "BEETHOVEN", "DUCKWALK", "CADILLAC", "MEMPHIS", "STLOUIS", "GUITAR", "NADINE", "CAROL", "CHESS"],
    factDrops: [
      "Muddy Waters sent Berry to Leonard Chess in Chicago in May 1955. Chess liked the country reworking \"Ida Red\" best \u2014 renamed \"Maybellene,\" it topped the R&B chart and reached number five pop.",
      "\"Johnny B. Goode\" is the only rock and roll song on the Voyager Golden Record, launched in 1977 \u2014 still traveling into interstellar space aboard both Voyager spacecraft."
    ]
  },
  {
    id: "chuck-berry-crossword",
    code: "BF2",
    setId: "chuck-berry",
    type: "crossword",
    category: "Classic Music",
    era: "1950s",
    title: "Chuck Berry Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Chicago audition to a record in space\u2014100% fresh words, different from the word find!",
    badgeSeries: "Duckwalk Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "John Lennon said that if you had to give rock and roll another name, you might call it Chuck Berry \u2014 and the Beatles covered him more than any other songwriter.",
    entries: [
      { dir: "A", row: 5, col: 2, answer: "JOHNSON", clue: "Johnnie ___, the pianist whose trio Berry joined in East St. Louis" },
      { dir: "D", row: 0, col: 6, answer: "WATERS", clue: "Muddy ___, who sent Berry to Leonard Chess" },
      { dir: "A", row: 3, col: 3, answer: "BLUEBERRY", clue: "___ Hill, the St. Louis club where Berry played into his late eighties" },
      { dir: "D", row: 5, col: 4, answer: "HACKFORD", clue: "Taylor ___, director of Hail! Hail! Rock 'n' Roll" },
      { dir: "D", row: 3, col: 10, answer: "RICHARDS", clue: "Keith ___, musical director of Berry's 60th-birthday concert film" },
      { dir: "A", row: 10, col: 3, answer: "VOYAGER", clue: "The spacecraft carrying \"Johnny B. Goode\" on its Golden Record" },
      { dir: "A", row: 1, col: 5, answer: "SAGAN", clue: "Carl ___, who led the team that assembled the Golden Record" },
      { dir: "A", row: 12, col: 3, answer: "IDARED", clue: "The country tune Berry reworked into \"Maybellene\" (two words)" },
      { dir: "D", row: 2, col: 8, answer: "LENNON", clue: "John ___, who said rock and roll's other name might be Chuck Berry" },
      { dir: "D", row: 8, col: 8, answer: "FREED", clue: "Alan ___, the disc jockey who shared the \"Maybellene\" writing credit" }
    ]
  },
  {
    id: "chuck-berry-quiz",
    code: "BF3",
    setId: "chuck-berry",
    type: "quiz",
    category: "Classic Music",
    era: "1950s",
    title: "Chuck Berry Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a country fiddle tune to a record in interstellar space. Beat all three for your free PDF!",
    badgeSeries: "Duckwalk Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Who pointed Chuck Berry to Chess Records in Chicago in 1955?",
        options: ["Elvis Presley", "Muddy Waters", "Alan Freed"],
        answer: 1,
        fact: "Berry traveled to Chicago in May 1955, watched his idol Muddy Waters, and asked whom to see about making records. Waters sent him to Leonard Chess."
      },
      {
        q: "\"Maybellene\" began as a reworking of which country tune?",
        options: ["Ida Red", "Blue Moon of Kentucky", "Wabash Cannonball"],
        answer: 0,
        fact: "Chess liked Berry's version of the western-swing song \"Ida Red\" best. Renamed \"Maybellene,\" it topped the R&B chart and reached number five on the pop chart in 1955."
      },
      {
        q: "What happened to Berry's career in the early 1960s?",
        options: ["He retired to run a nightclub", "He served about twenty months in federal prison under the Mann Act", "He moved to England"],
        answer: 1,
        fact: "Charged in 1959 for transporting a 14-year-old girl across state lines, Berry's first conviction was overturned over the judge's racist remarks; convicted at retrial, he served from early 1962 to October 1963."
      },
      {
        q: "Which song was Chuck Berry's only number-one pop single?",
        options: ["Johnny B. Goode", "Sweet Little Sixteen", "My Ding-a-Ling"],
        answer: 2,
        fact: "The 1972 novelty, first written and recorded by Dave Bartholomew in 1952, topped the chart in America and Britain \u2014 the classics never did."
      },
      {
        q: "In Back to the Future, who phones Chuck Berry during the school dance?",
        options: ["His cousin Marvin Berry", "Doc Brown", "Principal Strickland"],
        answer: 0,
        fact: "Bandleader Marvin Berry calls his cousin Chuck and holds the phone toward Marty McFly playing \"Johnny B. Goode\" \u2014 three years before the song's 1958 release."
      },
      {
        q: "Where is \"Johnny B. Goode\" traveling today?",
        options: ["On the Voyager Golden Record, into interstellar space", "In a time capsule in St. Louis", "Aboard the International Space Station"],
        answer: 0,
        fact: "Placed on the Golden Record in 1977, it is the only rock and roll song aboard both Voyager spacecraft \u2014 the farthest-traveled music in human history."
      }
    ]
  },
  {
    id: "mary-poppins-wordfind",
    code: "BE1",
    setId: "mary-poppins",
    type: "wordfind",
    category: "Classic Movies",
    era: "1960s",
    title: "Mary Poppins Word Find",
    blurb: "Cherry Tree Lane is hiding in the grid — hunt down 10 names from the umbrella to the kite.",
    badgeSeries: "Cherry Tree Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["PENGUINS", "CAROUSEL", "UMBRELLA", "WINIFRED", "MICHAEL", "GEORGE", "BANKS", "SWEEP", "BERT", "KITE"],
    factDrops: [
      "Walt Disney chased the rights for more than twenty years, starting in 1938, after his daughters made him promise to film the books. P. L. Travers finally agreed in 1961 — with script approval.",
      "The soundtrack album spent 14 weeks at number one in 1965, dislodging the Beatles, and finished as the best-selling album of the year."
    ]
  },
  {
    id: "mary-poppins-crossword",
    code: "BE2",
    setId: "mary-poppins",
    type: "crossword",
    category: "Classic Movies",
    era: "1960s",
    title: "Mary Poppins Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a twenty-year pursuit to a Burbank London—100% fresh words, different from the word find!",
    badgeSeries: "Cherry Tree Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Dick Van Dyke played two roles: Bert, and the ancient bank chairman Mr. Dawes Sr. — billed in the credits as \u201cNavckid Keyd,\u201d an anagram that unscrambles on screen.",
    entries: [
      { dir: "A", row: 0, col: 0, answer: "ANDREWS", clue: "Julie ___, who played Mary Poppins in her film debut" },
      { dir: "D", row: 0, col: 2, answer: "DOTRICE", clue: "Karen ___, who played Jane Banks" },
      { dir: "D", row: 1, col: 8, answer: "TOMLINSON", clue: "David ___, who played Mr. Banks" },
      { dir: "A", row: 2, col: 1, answer: "STEVENSON", clue: "Robert ___, the director" },
      { dir: "A", row: 4, col: 6, answer: "WALSH", clue: "Bill ___, co-writer of the screenplay" },
      { dir: "D", row: 5, col: 4, answer: "TRAVERS", clue: "P. L. ___, author of the books" },
      { dir: "D", row: 6, col: 10, answer: "GARBER", clue: "Matthew ___, who played Michael Banks" },
      { dir: "A", row: 7, col: 6, answer: "KOSTAL", clue: "Irwin ___, who arranged and conducted the score" },
      { dir: "A", row: 9, col: 2, answer: "SHERMAN", clue: "Richard and Robert ___, the songwriting brothers" },
      { dir: "A", row: 11, col: 0, answer: "JOHNS", clue: "Glynis ___, who played Mrs. Banks" }
    ]
  },
  {
    id: "mary-poppins-quiz",
    code: "BE3",
    setId: "mary-poppins",
    type: "quiz",
    category: "Classic Movies",
    era: "1960s",
    title: "Mary Poppins Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a twenty-year pursuit to fourteen weeks at number one. Beat all three for your free PDF!",
    badgeSeries: "Cherry Tree Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How long did Walt Disney pursue the film rights before P. L. Travers agreed?",
        options: ["About a year", "More than twenty years", "He never asked; she offered"],
        answer: 1,
        fact: "Disney first tried in 1938, after his daughters Diane and Sharon fell in love with the books. Travers refused for over two decades before agreeing in 1961, with script approval."
      },
      {
        q: "Julie Andrews had originated which stage role before being passed over for its film version?",
        options: ["Maria in The Sound of Music", "Eliza Doolittle in My Fair Lady", "Annie Oakley in Annie Get Your Gun"],
        answer: 1,
        fact: "Jack Warner cast Audrey Hepburn as Eliza instead. Andrews made her film debut as Mary Poppins and won the Best Actress Oscar — Hepburn was not nominated."
      },
      {
        q: "Besides Bert, who else does Dick Van Dyke play in the film?",
        options: ["Admiral Boom", "Mr. Dawes Sr., the bank chairman", "Uncle Albert"],
        answer: 1,
        fact: "Van Dyke lobbied for the ancient chairman, offered to play him for free, and is billed in the credits as \u201cNavckid Keyd\u201d — an anagram of his name."
      },
      {
        q: "Which Sherman brothers song won the Academy Award for Best Original Song?",
        options: ["A Spoonful of Sugar", "Supercalifragilisticexpialidocious", "Chim Chim Cher-ee"],
        answer: 2,
        fact: "It began as a chimney-sweep sketch co-screenwriter Don DaGradi drew during a song session. The brothers also won Best Original Music Score."
      },
      {
        q: "What did the soundtrack album do on the Billboard chart in 1965?",
        options: ["It never charted", "14 weeks at number one, the year's best-seller", "One week at number ten"],
        answer: 1,
        fact: "It dislodged the Beatles' Beatles '65 in March 1965, survived a three-week interruption by Goldfinger, and finished as the best-selling album of the year."
      },
      {
        q: "How many Academy Awards did the film win, from how many nominations?",
        options: ["Five wins from thirteen nominations", "Thirteen wins from thirteen nominations", "Two wins from five nominations"],
        answer: 0,
        fact: "Thirteen nominations is still a record for a Disney studio release, and it was the only Disney film nominated for Best Picture in Walt's lifetime."
      }
    ]
  },
  {
    id: "the-sound-of-music-wordfind",
    code: "BD1",
    setId: "the-sound-of-music",
    type: "wordfind",
    category: "Classic Movies",
    era: "1960s",
    title: "The Sound of Music Word Find",
    blurb: "Salzburg is hiding in the grid — hunt down 10 names from the abbey to the Alps.",
    badgeSeries: "Salzburg Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["GOVERNESS", "EDELWEISS", "VONTRAPP", "MIRABELL", "SALZBURG", "WHISTLE", "GRETL", "LIESL", "MARIA", "ROLF"],
    factDrops: [
      "The film passed Gone with the Wind in 1966 to become the highest-grossing movie of all time, and is credited with saving 20th Century-Fox after Cleopatra.",
      "Julie Andrews filmed Maria the same year she won the Oscar as Mary Poppins — her set sits beside this one on the shelf, and the crossover link walks you from the abbey to Cherry Tree Lane."
    ]
  },
  {
    id: "the-sound-of-music-crossword",
    code: "BD2",
    setId: "the-sound-of-music",
    type: "crossword",
    category: "Classic Movies",
    era: "1960s",
    title: "The Sound of Music Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Broadway farewell to a Salzburg roadshow—100% fresh words, different from the word find!",
    badgeSeries: "Salzburg Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "With Oscar Hammerstein gone, Richard Rodgers wrote both music and lyrics for the film's two new songs, \u201cI Have Confidence\u201d and \u201cSomething Good.\u201d",
    entries: [
      { dir: "A", row: 5, col: 0, answer: "HAMMERSTEIN", clue: "Oscar ___, lyricist of the Rodgers and Hammerstein score" },
      { dir: "D", row: 2, col: 7, answer: "KOSTAL", clue: "Irwin ___, who arranged and conducted the film score" },
      { dir: "D", row: 4, col: 0, answer: "CHARMIAN", clue: "___ Carr, who played Liesl" },
      { dir: "A", row: 8, col: 0, answer: "MARTIN", clue: "Mary ___, Broadway's original Maria in 1959" },
      { dir: "D", row: 0, col: 5, answer: "RODGERS", clue: "Richard ___, composer of the score" },
      { dir: "A", row: 0, col: 0, answer: "PARKER", clue: "Eleanor ___, who played the Baroness" },
      { dir: "D", row: 0, col: 10, answer: "LEHMAN", clue: "Ernest ___, who wrote the screenplay" },
      { dir: "D", row: 2, col: 2, answer: "PLUMMER", clue: "Christopher ___, who played Captain von Trapp" },
      { dir: "A", row: 10, col: 0, answer: "ANDREWS", clue: "Julie ___, who played Maria" },
      { dir: "D", row: 7, col: 4, answer: "WISE", clue: "Robert ___, the producer-director" }
    ]
  },
  {
    id: "the-sound-of-music-quiz",
    code: "BD3",
    setId: "the-sound-of-music",
    type: "quiz",
    category: "Classic Movies",
    era: "1960s",
    title: "The Sound of Music Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a real memoir to the film that saved a studio. Beat all three for your free PDF!",
    badgeSeries: "Salzburg Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Who played Maria in the original 1959 Broadway production?",
        options: ["Julie Andrews", "Mary Martin", "Ethel Merman"],
        answer: 1,
        fact: "Mary Martin originated Maria opposite Theodore Bikel's Captain. The show ran 1,443 performances and was Rodgers and Hammerstein's last collaboration — Hammerstein died in August 1960."
      },
      {
        q: "What had Julie Andrews just filmed when she was cast as Maria?",
        options: ["Mary Poppins", "My Fair Lady", "Thoroughly Modern Millie"],
        answer: 0,
        fact: "Mary Poppins was still unreleased when director Robert Wise screened Disney footage and cast her. She won the Oscar for the nanny role the same year she filmed Maria."
      },
      {
        q: "Whose singing voice is heard for Captain von Trapp in the film?",
        options: ["Christopher Plummer's own", "Bill Lee's", "Richard Rodgers's"],
        answer: 1,
        fact: "Plummer recorded his own vocals, but in post-production they were replaced by veteran playback singer Bill Lee. Andrews sang every note herself."
      },
      {
        q: "How did the real von Trapp family leave Austria in 1938?",
        options: ["Hiking over the Alps", "By train to Italy", "By boat from Salzburg"],
        answer: 1,
        fact: "They left openly by train in June 1938 with an American concert contract signed. As daughter Maria put it, they told people they were going to America to sing — no mountain climb with suitcases."
      },
      {
        q: "Which film did The Sound of Music pass in 1966 as the highest-grossing of all time?",
        options: ["Ben-Hur", "Gone with the Wind", "Cleopatra"],
        answer: 1,
        fact: "By November 1966 it had passed Gone with the Wind and held the all-time crown for five years — and it is credited with saving Fox after Cleopatra nearly bankrupted the studio."
      },
      {
        q: "How many Academy Awards did the film win?",
        options: ["Two", "Five", "Ten"],
        answer: 1,
        fact: "Five wins from ten nominations, including Best Picture and Best Director for Robert Wise. Andrews was nominated again the year after her Mary Poppins win."
      }
    ]
  },
  {
    id: "the-supremes-wordfind",
    code: "BC1",
    setId: "the-supremes",
    type: "wordfind",
    category: "Classic Music",
    era: "1960s",
    title: "The Supremes Word Find",
    blurb: "Detroit is hiding in the grid — hunt down 10 names from the Brewster projects to the Copacabana.",
    badgeSeries: "Motown Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["COPACABANA", "PRIMETTES", "FLORENCE", "SULLIVAN", "BREWSTER", "DETROIT", "HOLLAND", "BALLARD", "MOTOWN", "WILSON"],
    factDrops: [
      "The Supremes scored twelve number-one singles — among groups, only the Beatles topped the Hot 100 more often.",
      "In October 1966 their album The Supremes A' Go-Go knocked the Beatles' Revolver off the top of the American chart."
    ]
  },
  {
    id: "the-supremes-crossword",
    code: "BC2",
    setId: "the-supremes",
    type: "crossword",
    category: "Classic Music",
    era: "1960s",
    title: "The Supremes Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Hitsville to a farewell in Las Vegas—100% fresh words, different from the word find!",
    badgeSeries: "Motown Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Florence Ballard chose the name the Supremes from a list Berry Gordy offered when he signed the group in January 1961.",
    entries: [
      { dir: "A", row: 5, col: 4, answer: "BIRDSONG", clue: "Cindy ___, who replaced Florence Ballard in 1967" },
      { dir: "D", row: 3, col: 6, answer: "TERRELL", clue: "Jean ___, who succeeded Diana Ross in 1970" },
      { dir: "A", row: 3, col: 5, answer: "ATKINS", clue: "Cholly ___, the choreographer who drilled their stage moves" },
      { dir: "D", row: 0, col: 7, answer: "FUNK", clue: "The ___ Brothers, Motown's legendary house band" },
      { dir: "A", row: 8, col: 0, answer: "HITSVILLE", clue: "Motown's Detroit headquarters, ___ U.S.A." },
      { dir: "D", row: 5, col: 8, answer: "SOMEDAY", clue: "“___ We'll Be Together,” their twelfth and final number one" },
      { dir: "D", row: 3, col: 2, answer: "ANDANTES", clue: "The background singers behind many Motown sessions" },
      { dir: "A", row: 11, col: 3, answer: "SMOKEY", clue: "___ Robinson, the neighbor who got them their audition" },
      { dir: "A", row: 1, col: 4, answer: "SEQUINS", clue: "What covered the famous matching evening gowns" },
      { dir: "D", row: 3, col: 0, answer: "LOVECHILD", clue: "The 1968 hit that returned them to number one" }
    ]
  },
  {
    id: "the-supremes-quiz",
    code: "BC3",
    setId: "the-supremes",
    type: "quiz",
    category: "Classic Music",
    era: "1960s",
    title: "The Supremes Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the Primettes to twelve number ones. Beat all three for your free PDF!",
    badgeSeries: "Motown Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What was the group called before Motown signed them?",
        options: ["The Primettes", "The Marvelettes", "The Vandellas"],
        answer: 0,
        fact: "Florence Ballard, Mary Wilson, Diana Ross, and Betty McGlown formed the Primettes in Detroit in 1959, a sister act to the Primes."
      },
      {
        q: "Who chose the name the Supremes?",
        options: ["Berry Gordy", "Florence Ballard", "Diana Ross"],
        answer: 1,
        fact: "When Gordy signed them in January 1961 he required a new name, and Ballard picked the Supremes from a list he offered."
      },
      {
        q: "What was their first number-one single in 1964?",
        options: ["Baby Love", "Stop! In the Name of Love", "Where Did Our Love Go"],
        answer: 2,
        fact: "The Marvelettes had rejected the song and the Supremes did not care for it either — but it reached number one in August 1964, first of five in a row."
      },
      {
        q: "Which songwriting team powered the classic hits?",
        options: ["Holland-Dozier-Holland", "Leiber and Stoller", "Goffin and King"],
        answer: 0,
        fact: "Brian Holland, Lamont Dozier, and Eddie Holland wrote and produced ten of the group's twelve number-one singles."
      },
      {
        q: "Which Beatles album did The Supremes A' Go-Go knock off the top in 1966?",
        options: ["Rubber Soul", "Revolver", "Sgt. Pepper"],
        answer: 1,
        fact: "In October 1966 it became the first album by an all-female group to top the American chart, displacing Revolver."
      },
      {
        q: "Who replaced Florence Ballard in 1967?",
        options: ["Jean Terrell", "Cindy Birdsong", "Scherrie Payne"],
        answer: 1,
        fact: "Birdsong, formerly of Patti LaBelle and the Bluebelles, stepped in that July as the billing became Diana Ross & the Supremes."
      }
    ]
  },
  {
    id: "a-hard-days-night-wordfind",
    code: "BB1",
    setId: "a-hard-days-night",
    type: "wordfind",
    category: "Classic Movies",
    era: "1960s",
    title: "A Hard Day's Night Word Find",
    blurb: "Marylebone is hiding in the grid — hunt down 10 names from the train to the television studio.",
    badgeSeries: "Train Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["GRANDFATHER", "MARYLEBONE", "TELEVISION", "CASINO", "PATTIE", "LONDON", "TRAIN", "SCALA", "FIELD", "CHORD"],
    factDrops: [
      "The film was shot in under seven weeks for about $500,000 — and grossed roughly $14 million.",
      "The Beatles hold their own set on our Classic Music shelf — the crossover link walks you from this train back to the band."
    ]
  },
  {
    id: "a-hard-days-night-crossword",
    code: "BB2",
    setId: "a-hard-days-night",
    type: "crossword",
    category: "Classic Movies",
    era: "1960s",
    title: "A Hard Day's Night Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Ringoism to a very clean old man—100% fresh words, different from the word find!",
    badgeSeries: "Train Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "John Lennon wrote the title song overnight after the title was settled, and it was recorded on April 16, 1964.",
    entries: [
      { dir: "A", row: 5, col: 2, answer: "SPINETTI", clue: "Victor ___, the harassed television director in the garish sweater" },
      { dir: "D", row: 2, col: 8, answer: "LESTER", clue: "Richard ___, who directed the film in under seven weeks" },
      { dir: "D", row: 5, col: 2, answer: "SHENSON", clue: "Walter ___, the producer who brought the film together" },
      { dir: "A", row: 8, col: 0, answer: "MONKEES", clue: "The television band this film helped inspire two years later" },
      { dir: "D", row: 1, col: 4, answer: "SARRIS", clue: "Critic Andrew ___, who called it the Citizen Kane of jukebox musicals" },
      { dir: "A", row: 6, col: 6, answer: "OWEN", clue: "Alun ___, the screenwriter who rode along with the band first" },
      { dir: "A", row: 10, col: 1, answer: "BOYD", clue: "Pattie ___, the train schoolgirl George Harrison later married" },
      { dir: "A", row: 2, col: 5, answer: "TAYLOR", clue: "Gilbert ___, the cinematographer who shot hand-held on real streets" },
      { dir: "D", row: 1, col: 9, answer: "COLLINS", clue: "Phil ___, the schoolboy extra in the concert audience" },
      { dir: "A", row: 3, col: 3, answer: "BRAMBELL", clue: "Wilfrid ___, Paul's very clean grandfather" }
    ]
  },
  {
    id: "a-hard-days-night-quiz",
    code: "BB3",
    setId: "a-hard-days-night",
    type: "quiz",
    category: "Classic Movies",
    era: "1960s",
    title: "A Hard Day's Night Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a Ringoism to 14 weeks at number one. Beat all three for your free PDF!",
    badgeSeries: "Train Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where did the film's title come from?",
        options: ["A Lennon poem", "A Ringo malapropism", "A studio executive"],
        answer: 1,
        fact: "Ringo came out after working all day and into the night, said it had been a hard day, noticed the dark, and added “…night.” Lennon loved the accidental poetry."
      },
      {
        q: "How long did filming take in 1964?",
        options: ["Under seven weeks", "Six months", "A full year"],
        answer: 0,
        fact: "Filming began March 2, 1964 at Marylebone station and wrapped in under seven weeks, shot in near-sequential order for about $500,000."
      },
      {
        q: "Who played Paul's grandfather?",
        options: ["Victor Spinetti", "Norman Rossington", "Wilfrid Brambell"],
        answer: 2,
        fact: "Brambell was known to British audiences as Albert Steptoe, forever called a dirty old man — so the film keeps insisting this grandfather is very clean."
      },
      {
        q: "How fast did Lennon write the title song?",
        options: ["Overnight", "Over a month", "It was an old song"],
        answer: 0,
        fact: "Once the title was settled in April 1964, Lennon wrote the song that evening and brought it in the next morning. It was recorded on April 16."
      },
      {
        q: "How long did the American soundtrack album top the chart?",
        options: ["Two weeks", "14 weeks", "40 weeks"],
        answer: 1,
        fact: "Released June 26, 1964 with George Martin's orchestral pieces beside the seven film songs, it spent 14 weeks at number one — the longest run of any album that year."
      },
      {
        q: "What did critic Andrew Sarris call the film?",
        options: ["A disposable pop picture", "The Citizen Kane of jukebox musicals", "A British Elvis film"],
        answer: 1,
        fact: "Sarris's verdict stuck. The film earned two Oscar nominations, for Alun Owen's screenplay and George Martin's score, and helped inspire the Monkees and the music video."
      }
    ]
  },
  {
    id: "the-beatles-wordfind",
    code: "BA1",
    setId: "the-beatles",
    type: "wordfind",
    category: "Classic Music",
    era: "1960s",
    title: "The Beatles Word Find",
    blurb: "Liverpool is hiding in the grid \u2014 hunt down 10 names from the Cavern to Abbey Road.",
    badgeSeries: "Abbey Road Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["LIVERPOOL", "MCCARTNEY", "ABBEYROAD", "HARRISON", "SULLIVAN", "HAMBURG", "LETITBE", "LENNON", "CAVERN", "PEPPER"],
    factDrops: [
      "On February 9, 1964, an estimated 73 million people watched the Beatles on The Ed Sullivan Show \u2014 then the largest American television audience ever.",
      "Their first film, A Hard Day's Night, is next on our Classic Movies shelf \u2014 the crossover link walks you from the band to Beatlemania on screen."
    ]
  },
  {
    id: "the-beatles-crossword",
    code: "BA2",
    setId: "the-beatles",
    type: "crossword",
    category: "Classic Music",
    era: "1960s",
    title: "The Beatles Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a church fete to a London rooftop\u2014100% fresh words, different from the word find!",
    badgeSeries: "Abbey Road Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Most of the debut album Please Please Me was recorded in a single day, February 11, 1963, with Lennon fighting a heavy cold.",
    entries: [
      { dir: "A", row: 5, col: 1, answer: "DECCA", clue: "The label that rejected them after a New Year's Day 1962 audition" },
      { dir: "A", row: 5, col: 5, answer: "APPLE", clue: "Their own company, whose Savile Row roof hosted the last performance" },
      { dir: "D", row: 3, col: 5, answer: "QUARRYMEN", clue: "Lennon's skiffle group, where McCartney and Harrison first joined him" },
      { dir: "A", row: 7, col: 5, answer: "ROOFTOP", clue: "Where they played their final public set, January 30, 1969" },
      { dir: "D", row: 4, col: 9, answer: "BEST", clue: "Pete ___, the drummer replaced by Ringo Starr in August 1962" },
      { dir: "A", row: 10, col: 1, answer: "EPSTEIN", clue: "Brian ___, the record-shop owner who became their manager" },
      { dir: "D", row: 1, col: 8, answer: "SUTCLIFFE", clue: "Stuart ___, the original bassist who stayed in Hamburg to paint" },
      { dir: "A", row: 11, col: 0, answer: "MARTIN", clue: "George ___, the Parlophone producer called the fifth Beatle" },
      { dir: "D", row: 0, col: 7, answer: "PARLOPHONE", clue: "The EMI label that signed them when others passed" },
      { dir: "D", row: 8, col: 1, answer: "SHEA", clue: "The New York stadium where 55,000 fans screamed in August 1965" }
    ]
  },
  {
    id: "the-beatles-quiz",
    code: "BA3",
    setId: "the-beatles",
    type: "quiz",
    category: "Classic Music",
    era: "1960s",
    title: "The Beatles Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a church fete to 600 million records. Beat all three for your free PDF!",
    badgeSeries: "Abbey Road Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where did Lennon and McCartney first meet in 1957?",
        options: ["The Cavern Club", "A church fete in Woolton", "A Hamburg club"],
        answer: 1,
        fact: "McCartney watched Lennon's Quarrymen play the Woolton church fete on July 6, 1957, then showed Lennon how to tune a guitar. He was invited to join."
      },
      {
        q: "Which city gave the Beatles their marathon club education?",
        options: ["Hamburg", "Paris", "New York"],
        answer: 0,
        fact: "From 1960 they played Hamburg's Reeperbahn clubs for hours a night, seven nights a week. The schedule forged their live act and their haircut."
      },
      {
        q: "Who replaced Pete Best on drums in August 1962?",
        options: ["Andy White", "Ringo Starr", "Charlie Watts"],
        answer: 1,
        fact: "Starr left Rory Storm and the Hurricanes to join weeks before the first single, \u201cLove Me Do,\u201d completing the classic line-up."
      },
      {
        q: "How many people watched their Ed Sullivan debut in 1964?",
        options: ["About 7 million", "About 73 million", "About 20 million"],
        answer: 1,
        fact: "An estimated 73 million viewers tuned in on February 9, 1964 \u2014 more than 60 percent of that evening's American television audience."
      },
      {
        q: "What did the Beatles hold in April 1964 that no act has matched?",
        options: ["The top five Hot 100 places at once", "Five albums at number one", "The top ten in Britain"],
        answer: 0,
        fact: "In the week of April 4, 1964, they held the top five places on the Billboard Hot 100, with twelve songs on the chart in all."
      },
      {
        q: "Where was their last public performance together?",
        options: ["Shea Stadium", "Candlestick Park", "A London rooftop"],
        answer: 2,
        fact: "On January 30, 1969, they played an unannounced set on the Apple offices roof at 3 Savile Row until the police asked them to stop."
      }
    ]
  },
  {
    id: "grease-wordfind",
    code: "AZ1",
    setId: "grease",
    type: "wordfind",
    category: "Classic Movies",
    era: "1970s",
    title: "Grease Word Find",
    blurb: "Rydell is hiding in the grid \u2014 hunt down 10 names from the Pink Ladies to the carnival.",
    badgeSeries: "Rydell Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["PINKLADIES", "KENICKIE", "FRENCHY", "CARNIVAL", "RYDELL", "RIZZO", "SANDY", "DANNY", "DOODY", "MARTY"],
    factDrops: [
      "Barry Gibb wrote the Grease title song for Frankie Valli \u2014 it spent two weeks at number one in August 1978.",
      "The Bee Gees and Saturday Night Fever hold their own sets on our shelves \u2014 the crossover links walk the triangle between the brothers, Brooklyn, and Rydell."
    ]
  },
  {
    id: "grease-crossword",
    code: "AZ2",
    setId: "grease",
    type: "crossword",
    category: "Classic Movies",
    era: "1970s",
    title: "Grease Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Chicago nightclub to a sewn-in pair of pants\u2014100% fresh words, different from the word find!",
    badgeSeries: "Rydell Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "John Travolta had played Doody in stage productions of Grease years before he became Danny Zuko on film.",
    entries: [
      { dir: "A", row: 5, col: 2, answer: "VALLI", clue: "Frankie ___, who sang Barry Gibb's title song to number one" },
      { dir: "D", row: 3, col: 3, answer: "CHANNING", clue: "Stockard ___, 33 when she played Rizzo" },
      { dir: "D", row: 2, col: 5, answer: "AVALON", clue: "Frankie ___, Frenchy's Teen Angel" },
      { dir: "A", row: 2, col: 1, answer: "FARRAR", clue: "John ___, who wrote the film's two defining new songs" },
      { dir: "A", row: 4, col: 4, answer: "JACOBS", clue: "Jim ___, co-creator of the stage musical" },
      { dir: "A", row: 8, col: 0, answer: "KLEISER", clue: "Randal ___, directing his first feature film" },
      { dir: "A", row: 7, col: 0, answer: "SHANANA", clue: "The revival group who played Johnny Casino and the Gamblers" },
      { dir: "A", row: 6, col: 4, answer: "CONAWAY", clue: "Jeff ___, Kenickie on film after playing Danny on stage" },
      { dir: "D", row: 0, col: 3, answer: "BIRCH", clue: "Patricia ___, choreographer of stage show and film alike" },
      { dir: "D", row: 6, col: 4, answer: "CASEY", clue: "Warren ___, Jacobs's writing partner" }
    ]
  },
  {
    id: "grease-quiz",
    code: "AZ3",
    setId: "grease",
    type: "quiz",
    category: "Classic Movies",
    era: "1970s",
    title: "Grease Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a Chicago nightclub to 30 million records. Beat all three for your free PDF!",
    badgeSeries: "Rydell Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where did Grease first open in 1971?",
        options: ["A Chicago nightclub", "Broadway", "A London theater"],
        answer: 0,
        fact: "Jim Jacobs and Warren Casey's musical premiered at Chicago's Kingston Mines nightclub in February 1971, drawn from Jacobs's own high-school years. Broadway followed in 1972."
      },
      {
        q: "Which role had Travolta played in stage productions of Grease?",
        options: ["Danny", "Kenickie", "Doody"],
        answer: 2,
        fact: "Travolta played Doody, the guitar-playing T-Bird, and watched Danny from the edge of the gang before becoming Danny on film."
      },
      {
        q: "What did Olivia Newton-John insist on before accepting Sandy?",
        options: ["A screen test with Travolta", "Top billing", "A rewritten ending"],
        answer: 0,
        fact: "Worried she was too old at 28 and unsure of her accent, Newton-John asked for a screen test. Sandy was rewritten as an Australian transfer student for her."
      },
      {
        q: "Who wrote the Grease title song Frankie Valli sang?",
        options: ["John Farrar", "Barry Gibb", "Jim Jacobs"],
        answer: 1,
        fact: "Barry Gibb wrote and produced it, with Peter Frampton on guitar. It spent two weeks at number one in August 1978 \u2014 the Bee Gees crossover in one song."
      },
      {
        q: "Which Grease song earned the film's only Oscar nomination?",
        options: ["Summer Nights", "You're the One That I Want", "Hopelessly Devoted to You"],
        answer: 2,
        fact: "John Farrar wrote it new for the film. It reached number three, while his duet \u201cYou're the One That I Want\u201d topped the chart."
      },
      {
        q: "How long was Grease the highest-grossing movie musical ever?",
        options: ["Five years", "Thirty years", "It still is"],
        answer: 1,
        fact: "It passed The Sound of Music in 1978 and held the title until Mamma Mia! in 2008, grossing roughly $396 million worldwide with re-releases."
      }
    ]
  },
  {
    id: "saturday-night-fever-wordfind",
    code: "AY1",
    setId: "saturday-night-fever",
    type: "wordfind",
    category: "Classic Movies",
    era: "1970s",
    title: "Saturday Night Fever Word Find",
    blurb: "The dance floor is hiding in the grid \u2014 hunt down 10 names from Bay Ridge to the white suit.",
    badgeSeries: "Disco Floor Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["VERRAZANO", "WHITESUIT", "STEPHANIE", "BROOKLYN", "BAYRIDGE", "ODYSSEY", "ANNETTE", "MANERO", "BOBBY", "DISCO"],
    factDrops: [
      "The Bee Gees wrote the Fever songs in France without ever visiting the set \u2014 the soundtrack spent 24 weeks at number one.",
      "The Bee Gees hold their own set on our Classic Music \u00b7 1970s shelf \u2014 the crossover links walk you between the brothers and the dance floor."
    ]
  },
  {
    id: "saturday-night-fever-crossword",
    code: "AY2",
    setId: "saturday-night-fever",
    type: "crossword",
    category: "Classic Movies",
    era: "1970s",
    title: "Saturday Night Fever Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from an invented article to an off-the-rack white suit\u2014100% fresh words, different from the word find!",
    badgeSeries: "Disco Floor Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Nik Cohn later admitted he fabricated most of the magazine article the film was based on \u2014 Tony Manero began as an English mod he knew.",
    entries: [
      { dir: "A", row: 5, col: 0, answer: "BRANDENSTEIN", clue: "Patrizia von ___, the costume designer who insisted the suit be white" },
      { dir: "D", row: 5, col: 5, answer: "ELLIMAN", clue: "Yvonne ___, whose \"If I Can't Have You\" was a Gibb-written number one" },
      { dir: "D", row: 3, col: 7, answer: "PESCOW", clue: "Donna ___, who played Annette" },
      { dir: "A", row: 7, col: 3, answer: "WILSON", clue: "Lester ___, the choreographer who shaped the dance numbers" },
      { dir: "A", row: 4, col: 3, answer: "WEXLER", clue: "Norman ___, the Serpico writer who adapted the article" },
      { dir: "A", row: 10, col: 1, answer: "BADHAM", clue: "John ___, the director who shot Bay Ridge on location" },
      { dir: "A", row: 11, col: 2, answer: "COHN", clue: "Nik ___, whose mostly invented article started it all" },
      { dir: "A", row: 8, col: 3, answer: "STIGWOOD", clue: "Robert ___, producer of the film and manager of the Bee Gees" },
      { dir: "D", row: 1, col: 9, answer: "GORNEY", clue: "Karen Lynn ___, who played Stephanie" },
      { dir: "D", row: 3, col: 2, answer: "TRAVOLTA", clue: "John ___, who rehearsed three hours a day and refused a dance double" }
    ]
  },
  {
    id: "saturday-night-fever-quiz",
    code: "AY3",
    setId: "saturday-night-fever",
    type: "quiz",
    category: "Classic Movies",
    era: "1970s",
    title: "Saturday Night Fever Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from an invented article to 24 weeks at number one. Beat all three for your free PDF!",
    badgeSeries: "Disco Floor Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What did Nik Cohn later admit about the article behind the film?",
        options: ["He wrote it in one night", "He fabricated most of it", "He based it on his brother"],
        answer: 1,
        fact: "Cohn's 1976 New York magazine piece was presented as reporting, but he later admitted inventing most of it, modeling his dancer on an English mod he knew."
      },
      {
        q: "Where did the Bee Gees write the Fever songs?",
        options: ["On the Brooklyn set", "In a French chateau", "In a Miami disco"],
        answer: 1,
        fact: "The brothers were recording in France when Robert Stigwood commissioned the songs. They never visited the set, and the soundtrack spent 24 weeks at number one."
      },
      {
        q: "What color was Tony's contest suit originally supposed to be?",
        options: ["Black", "Red", "Silver"],
        answer: 0,
        fact: "Costume designer Patrizia von Brandenstein argued for white, partly because a dark suit vanishes in a dark club. She bought three identical suits off the rack."
      },
      {
        q: "How did Travolta prepare for the dancing?",
        options: ["A body double did it", "Three hours of rehearsal a day", "He improvised every number"],
        answer: 1,
        fact: "Travolta rehearsed with choreographer Lester Wilson and coach Deney Terrio, lost about twenty pounds, and insisted on wide shots that showed his feet."
      },
      {
        q: "What happened in 1979 so teenagers could see the film?",
        options: ["It was re-released in a PG version", "The rating was abolished", "It became a stage musical"],
        answer: 0,
        fact: "Paramount released an edited PG version in 1979 and later paired it with Grease as a Travolta double feature."
      },
      {
        q: "Which honor did the film receive in 2010?",
        options: ["A Best Picture Oscar", "National Film Registry selection", "A Grammy for Album of the Year"],
        answer: 1,
        fact: "The Library of Congress selected Saturday Night Fever for the National Film Registry in 2010. The Grammy Album of the Year belonged to its soundtrack."
      }
    ]
  },
  {
    id: "bee-gees-wordfind",
    code: "AX1",
    setId: "bee-gees",
    type: "wordfind",
    category: "Classic Music",
    era: "1970s",
    title: "Bee Gees Word Find",
    blurb: "The harmony is hiding in the grid \u2014 hunt down 10 names from the falsetto to the Fever.",
    badgeSeries: "Falsetto Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["FALSETTO", "MAURICE", "STIGWOOD", "HARMONY", "BROADWAY", "TRAVOLTA", "ISLANDS", "GUILTY", "TRAGEDY", "EMOTION"],
    factDrops: [
      "Barry Gibb discovered his falsetto in 1975 when producer Arif Mardin asked if one of the brothers could scream in tune.",
      "Saturday Night Fever and Grease are both coming to our Classic Movies shelf \u2014 the crossover links will walk you between the brothers and the dance floor."
    ]
  },
  {
    id: "bee-gees-crossword",
    code: "AX2",
    setId: "bee-gees",
    type: "crossword",
    category: "Classic Music",
    era: "1970s",
    title: "Bee Gees Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a Miami studio to five songs in the top ten\u2014100% fresh words, different from the word find!",
    badgeSeries: "Falsetto Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "On the chart of March 25, 1978, five songs in the American top ten were written by the Gibb brothers \u2014 at the same time.",
    entries: [
      { dir: "A", row: 4, col: 3, answer: "STREISAND", clue: "Barbra ___, who took their \"Woman in Love\" to number one in 1980" },
      { dir: "D", row: 3, col: 5, answer: "CRITERIA", clue: "The Miami studio where Main Course reinvented the brothers" },
      { dir: "A", row: 10, col: 0, answer: "ELLIMAN", clue: "Yvonne ___, whose \"If I Can't Have You\" was a Gibb-written number one" },
      { dir: "A", row: 7, col: 4, answer: "KENDALL", clue: "Alan ___, the longtime lead guitarist behind the brothers" },
      { dir: "D", row: 0, col: 7, answer: "MARDIN", clue: "Arif ___, the producer who asked Barry to scream in tune" },
      { dir: "D", row: 6, col: 0, answer: "UNICEF", clue: "The charity that received the royalties from \"Too Much Heaven\"" },
      { dir: "A", row: 1, col: 5, answer: "WEAVER", clue: "Blue ___, the keyboard player whose synth bass doubled Maurice's" },
      { dir: "D", row: 7, col: 2, answer: "VALLI", clue: "Frankie ___, who sang Barry's \"Grease\" title song to number one" },
      { dir: "D", row: 0, col: 10, answer: "BRYON", clue: "Dennis ___, the drummer of the Fever-era band" },
      { dir: "D", row: 7, col: 8, answer: "ANDY", clue: "___ Gibb, the youngest brother, a teen idol in the Fever years" }
    ]
  },
  {
    id: "bee-gees-quiz",
    code: "AX3",
    setId: "bee-gees",
    type: "quiz",
    category: "Classic Music",
    era: "1970s",
    title: "Bee Gees Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a broken record to five songs in the top ten. Beat all three for your free PDF!",
    badgeSeries: "Falsetto Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where did the name Bee Gees actually come from?",
        options: ["Brothers Gibb", "The initials of Bill Gates, Bill Goode, and Barry Gibb", "A Brisbane bee farm"],
        answer: 1,
        fact: "Radio presenter Bill Gates named them the BGs after his initials, promoter Bill Goode's, and Barry Gibb's. The spelling became Bee Gees \u2014 Brothers Gibb came later as the tidy explanation."
      },
      {
        q: "How did Barry Gibb discover his famous falsetto?",
        options: ["A singing teacher trained it", "Producer Arif Mardin asked if he could scream in tune", "He lost his normal voice for a year"],
        answer: 1,
        fact: "Recording \"Nights on Broadway\" in Miami in 1975, Mardin wanted a scream in the chorus. Barry sang higher and higher until the falsetto came out \u2014 a voice he had never used before."
      },
      {
        q: "How long did the Saturday Night Fever soundtrack top the American album chart?",
        options: ["Four weeks", "24 consecutive weeks", "It never reached number one"],
        answer: 1,
        fact: "The soundtrack spent 24 consecutive weeks at number one and won five Grammy Awards, including Album of the Year. The brothers wrote the songs in France without ever visiting the film set."
      },
      {
        q: "What happened on the American chart of March 25, 1978?",
        options: ["Five Gibb-written songs were in the top ten at once", "The brothers held every top-ten spot", "Their album outsold the Beatles"],
        answer: 0,
        fact: "Their own \"Night Fever\" and \"Stayin' Alive,\" plus songs for Yvonne Elliman, Samantha Sang, and brother Andy \u2014 five of the top ten, all written by the Gibbs."
      },
      {
        q: "Who sang the Grease title song Barry Gibb wrote?",
        options: ["John Travolta", "Frankie Valli", "Andy Gibb"],
        answer: 1,
        fact: "Barry wrote \"Grease\" for Frankie Valli, and it reached number one in the summer of 1978 \u2014 two of the biggest movie soundtracks ever, back to back, from one songwriting family."
      },
      {
        q: "What did Barry and Robin do after Maurice died in 2003?",
        options: ["Hired a replacement brother", "Retired the Bee Gees name", "Changed the name to the BGs"],
        answer: 1,
        fact: "They decided the name belonged to the three of them together. Robin died in 2012, leaving Barry as the last of the three voices."
      }
    ]
  },
  {
    id: "jailhouse-rock-wordfind",
    code: "AW1",
    setId: "jailhouse-rock",
    type: "wordfind",
    category: "Classic Movies",
    era: "1950s",
    title: "Jailhouse Rock Word Find",
    blurb: "The cell block is hiding in the grid \u2014 hunt down 10 names from Vince Everett to Laurel Records.",
    badgeSeries: "Cell Block Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["EVERETT", "HOUGHTON", "CELLBLOCK", "LAUREL", "GENEVA", "PEGGY", "WARDEN", "GUITAR", "RECORDS", "PRISON"],
    factDrops: [
      "\"Jailhouse Rock\" spent seven weeks at number one in 1957 \u2014 and entered the British chart at number one, a first.",
      "Elvis holds his own set on our Classic Music \u00b7 1950s shelf \u2014 the crossover links walk you between the singer and the cell block."
    ]
  },
  {
    id: "jailhouse-rock-crossword",
    code: "AW2",
    setId: "jailhouse-rock",
    type: "crossword",
    category: "Classic Movies",
    era: "1950s",
    title: "Jailhouse Rock Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a locked hotel room to a tooth cap in the King's lung\u2014100% fresh words, different from the word find!",
    badgeSeries: "Cell Block Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "There was never a Jailhouse Rock soundtrack LP \u2014 RCA issued a five-song EP that spent 28 weeks at number one on the EP chart.",
    entries: [
      { dir: "A", row: 5, col: 1, answer: "ABERBACH", clue: "Jean ___, the publisher who locked Leiber and Stoller in a hotel room until they wrote" },
      { dir: "D", row: 1, col: 4, answer: "ROMERO", clue: "Alex ___, the uncredited choreographer who rebuilt the dance from Elvis's own moves" },
      { dir: "A", row: 1, col: 1, answer: "NEDRICK", clue: "___ Young, the blacklisted writer whose story MGM declined to announce" },
      { dir: "A", row: 4, col: 2, answer: "ALEXANDER", clue: "Jeff ___, the music supervisor with the official producer credit" },
      { dir: "D", row: 2, col: 1, answer: "PANAVISION", clue: "The new anamorphic lens MGM used for the first time on this film" },
      { dir: "D", row: 2, col: 3, answer: "TYLER", clue: "Judy ___, Peggy Van Alden, lost in a car crash days after filming wrapped" },
      { dir: "D", row: 0, col: 9, answer: "LEIBER", clue: "Jerry ___, half the team that wrote four songs in about four hours" },
      { dir: "D", row: 1, col: 10, answer: "THORPE", clue: "Richard ___, the single-take director who wrapped in five weeks" },
      { dir: "A", row: 6, col: 2, answer: "TROSPER", clue: "Guy ___, who wrote the screenplay from Young's story" },
      { dir: "A", row: 2, col: 2, answer: "STOLLER", clue: "Mike ___, who plays piano on screen in Vince's first recording session" }
    ]
  },
  {
    id: "jailhouse-rock-quiz",
    code: "AW3",
    setId: "jailhouse-rock",
    type: "quiz",
    category: "Classic Movies",
    era: "1950s",
    title: "Jailhouse Rock Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the locked hotel room to the National Film Registry. Beat all three for your free PDF!",
    badgeSeries: "Cell Block Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did Leiber and Stoller finally write the film's songs?",
        options: ["On a beach in Malibu", "Locked in a hotel room until they produced", "By telegram from Nashville"],
        answer: 1,
        fact: "After months of sending MGM nothing, publisher Jean Aberbach locked them in their New York hotel room. About four hours later they emerged with four songs, title track included."
      },
      {
        q: "What happened to Elvis during the title dance number?",
        options: ["He broke an ankle", "A dental cap lodged in his lung", "He lost his voice for a month"],
        answer: 1,
        fact: "Sliding down a pole from the upper tier of the cell-block set, Elvis aspirated a tooth cap. After a night in hospital to remove it, he resumed filming the next day."
      },
      {
        q: "Why did MGM leave the film off its planned-releases list?",
        options: ["Elvis was about to be drafted", "The story writer was blacklisted", "The budget had doubled"],
        answer: 1,
        fact: "The story came from Nedrick Young, a blacklisted writer. A year later Young won an Academy Award for The Defiant Ones \u2014 another film that begins behind bars."
      },
      {
        q: "What format did the 1957 soundtrack take?",
        options: ["A full LP album", "A five-song EP", "No record at all"],
        answer: 1,
        fact: "Unlike Loving You, Jailhouse Rock never got a soundtrack LP. The five-song EP spent 28 weeks at number one on Billboard's EP chart and was 1958's best-selling EP."
      },
      {
        q: "Who had Judy Tyler played on television as a teenager?",
        options: ["Princess Summerfall Winterspring", "Daisy Duck", "Little Orphan Annie"],
        answer: 0,
        fact: "Tyler was Princess Summerfall Winterspring on Howdy Doody from 1950 to 1953. Days after Jailhouse Rock wrapped, she was killed in a Wyoming car crash at 24; Elvis skipped the premiere."
      },
      {
        q: "How long did the title single top the American chart?",
        options: ["One week", "Seven weeks", "It never charted"],
        answer: 1,
        fact: "\"Jailhouse Rock\" spent seven weeks at number one in the fall of 1957, also topped the country and R&B charts, and debuted at number one in Britain \u2014 a first."
      }
    ]
  },
  {
    id: "elvis-presley-wordfind",
    code: "AV1",
    setId: "elvis-presley",
    type: "wordfind",
    category: "Classic Music",
    era: "1950s",
    title: "Elvis Presley Word Find",
    blurb: "The King is hiding in the grid \u2014 hunt down 10 names from Tupelo to Graceland.",
    badgeSeries: "Graceland Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["GRACELAND", "TUPELO", "MEMPHIS", "PARKER", "SCOTTY", "FONTANA", "HAWAII", "VEGAS", "SUN", "ARMY"],
    factDrops: [
      "\"Heartbreak Hotel\" topped the chart for seven weeks in 1956 \u2014 Elvis's first million-seller and the biggest-selling single of the year.",
      "Buddy Holly opened for Elvis in Lubbock three times in 1955 \u2014 Holly holds his own set on this same Classic Music \u00b7 1950s shelf."
    ]
  },
  {
    id: "elvis-presley-crossword",
    code: "AV2",
    setId: "elvis-presley",
    type: "crossword",
    category: "Classic Music",
    era: "1950s",
    title: "Elvis Presley Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a four-dollar acetate to a satellite concert\u2014100% fresh words, different from the word find!",
    badgeSeries: "Graceland Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Elvis's competitive Grammy Awards all came for gospel recordings \u2014 the music he grew up singing in church.",
    entries: [
      { dir: "A", row: 6, col: 1, answer: "CRUDUP", clue: "Arthur ___, who wrote \"That's All Right\" before Elvis sped it up" },
      { dir: "D", row: 4, col: 3, answer: "HOUNDDOG", clue: "The flip side that shared eleven weeks at number one with \"Don't Be Cruel\"" },
      { dir: "D", row: 4, col: 2, answer: "GERMANY", clue: "Where Sergeant Presley served with the 3rd Armored Division" },
      { dir: "D", row: 0, col: 6, answer: "PHILLIPS", clue: "Sam ___, the Sun Studio owner who rolled tape on July 5, 1954" },
      { dir: "A", row: 8, col: 0, answer: "GLADYS", clue: "Elvis's beloved mother, who died while he was in basic training" },
      { dir: "A", row: 2, col: 4, answer: "KEISKER", clue: "Marion ___, the Sun office manager who remembered the truck driver" },
      { dir: "D", row: 1, col: 9, answer: "LEATHER", clue: "The black suit Elvis wore for the 1968 comeback special" },
      { dir: "A", row: 0, col: 3, answer: "SUSPICIOUS", clue: "___ Minds, his 18th and final American number-one single" },
      { dir: "A", row: 3, col: 5, answer: "ALOHA", clue: "___ from Hawaii, the 1973 satellite concert seen around the world" },
      { dir: "A", row: 9, col: 0, answer: "BINDER", clue: "Steve ___, who directed the '68 Comeback Special against the Christmas-show plan" }
    ]
  },
  {
    id: "elvis-presley-quiz",
    code: "AV3",
    setId: "elvis-presley",
    type: "quiz",
    category: "Classic Music",
    era: "1950s",
    title: "Elvis Presley Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Sun Studio to the satellite. Beat all three for your free PDF!",
    badgeSeries: "Graceland Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did Elvis make his first record in 1953?",
        options: ["He won a talent contest", "He paid about four dollars to cut an acetate", "Sam Phillips scouted him at a fair"],
        answer: 1,
        fact: "Elvis walked into Sam Phillips's Memphis Recording Service and paid to record two songs, reportedly as a gift for his mother. Marion Keisker noted his name."
      },
      {
        q: "What happened during the break on July 5, 1954?",
        options: ["Elvis quit the session", "He fooled around with \"That's All Right\" at double speed", "The tape machine broke"],
        answer: 1,
        fact: "After hours of ballads went nowhere, Elvis launched into Arthur Crudup's blues song fast, Scotty Moore and Bill Black fell in, and Phillips rolled tape."
      },
      {
        q: "Who opened for Elvis in Lubbock in 1955?",
        options: ["Roy Orbison", "Buddy Holly", "Jerry Lee Lewis"],
        answer: 1,
        fact: "Buddy Holly opened for Elvis three times that year and shifted from country to rock and roll. He later said without Elvis, none of them would have made it."
      },
      {
        q: "What did RCA pay for Elvis's Sun contract in 1955?",
        options: ["$3,500", "$35,000 plus $5,000 to Elvis", "$1 million"],
        answer: 1,
        fact: "The November 21, 1955 deal was unprecedented for so new a singer. \"Heartbreak Hotel\" followed in January 1956 and topped the chart for seven weeks."
      },
      {
        q: "How did CBS film Elvis on his third Ed Sullivan appearance?",
        options: ["In color only", "From the waist up", "Behind a curtain"],
        answer: 1,
        fact: "Sullivan had called Elvis unfit, then booked him for a record $50,000. The first show drew about 60 million viewers; by the third, CBS censored the hips."
      },
      {
        q: "What was Elvis's final American number-one single?",
        options: ["Heartbreak Hotel", "Suspicious Minds", "Hound Dog"],
        answer: 1,
        fact: "\"Suspicious Minds\" topped the Hot 100 in November 1969 \u2014 his 18th U.S. number one, thirteen years after \"Heartbreak Hotel.\""
      }
    ]
  },
  {
    id: "kenny-loggins-wordfind",
    code: "AU1",
    setId: "kenny-loggins",
    type: "wordfind",
    category: "Classic Music",
    era: "1980s",
    title: "Kenny Loggins Word Find",
    blurb: "The soundtrack king is hiding in the grid \u2014 hunt down 10 names from Sittin' In to the Danger Zone.",
    badgeSeries: "Danger Zone Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["CADDYSHACK", "NIGHTWATCH", "POOHCORNER", "FOOTLOOSE", "CELEBRATE", "SITTININ", "MESSINA", "EVERETT", "AVALON", "GRAMMY"],
    factDrops: [
      "\"Footloose\" spent three weeks at number one in 1984 \u2014 Kenny Loggins' only chart-topping single, and an Oscar nominee.",
      "Loggins sings on both our Footloose and Top Gun sets \u2014 one voice welding two Classic Movies shelves together."
    ]
  },
  {
    id: "kenny-loggins-crossword",
    code: "AU2",
    setId: "kenny-loggins",
    type: "crossword",
    category: "Classic Music",
    era: "1980s",
    title: "Kenny Loggins Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from the accidental duo to the carrier deck\u2014100% fresh words, different from the word find!",
    badgeSeries: "Danger Zone Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Loggins won two Grammys \u2014 Song of the Year as co-writer of \"What a Fool Believes\" and Best Male Pop Vocal for \"This Is It.\"",
    entries: [
      { dir: "D", row: 2, col: 10, answer: "MANCHESTER", clue: "Melissa ___, who co-wrote \"Whenever I Call You Friend\"" },
      { dir: "A", row: 11, col: 3, answer: "PITCHFORD", clue: "Dean ___, who co-wrote the Footloose title song with Loggins" },
      { dir: "A", row: 3, col: 3, answer: "COLUMBIA", clue: "The label that signed Loggins solo and paired him with Jim Messina" },
      { dir: "D", row: 4, col: 11, answer: "MCDONALD", clue: "Michael ___, co-writer of \"What a Fool Believes\" and \"This Is It\"" },
      { dir: "D", row: 1, col: 9, answer: "WHITLOCK", clue: "Tom ___, who co-wrote \"Danger Zone\" with Giorgio Moroder" },
      { dir: "D", row: 0, col: 4, answer: "MORODER", clue: "Giorgio ___, the Top Gun soundtrack maestro behind \"Danger Zone\"" },
      { dir: "A", row: 6, col: 2, answer: "MURRAY", clue: "Anne ___, whose \"Danny's Song\" cover reached number seven" },
      { dir: "A", row: 8, col: 6, answer: "NICKS", clue: "Stevie ___, Loggins' duet partner on \"Whenever I Call You Friend\"" },
      { dir: "A", row: 3, col: 1, answer: "POCO", clue: "Jim Messina's country-rock band before the duo" },
      { dir: "D", row: 1, col: 7, answer: "EMMY", clue: "Loggins won a Daytime one in 1993 for \"This Island Earth\"" }
    ]
  },
  {
    id: "kenny-loggins-quiz",
    code: "AU3",
    setId: "kenny-loggins",
    type: "quiz",
    category: "Classic Music",
    era: "1980s",
    title: "Kenny Loggins Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the accidental duo to the Danger Zone. Beat all three for your free PDF!",
    badgeSeries: "Danger Zone Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did Loggins and Messina become a duo?",
        options: ["They met at a talent show", "Messina was hired to produce Loggins' solo album", "A label executive forced them together"],
        answer: 1,
        fact: "Columbia paired solo signee Loggins with producer Jim Messina in 1971; their voices blended so well the debut became a duo album, Sittin' In."
      },
      {
        q: "Who sang \"Whenever I Call You Friend\" with Loggins?",
        options: ["Melissa Manchester", "Stevie Nicks", "Anne Murray"],
        answer: 1,
        fact: "The 1978 duet with Stevie Nicks reached number five; Loggins credits Nicks with kickstarting his solo career. Manchester co-wrote it."
      },
      {
        q: "Which Grammy did Loggins win for a song another band made famous?",
        options: ["Record of the Year", "Song of the Year for \"What a Fool Believes\"", "Album of the Year"],
        answer: 1,
        fact: "Loggins co-wrote \"What a Fool Believes\" with Michael McDonald and recorded it first; the Doobie Brothers' version hit number one and won Song of the Year."
      },
      {
        q: "What is Loggins' only number-one single?",
        options: ["Danger Zone", "I'm Alright", "Footloose"],
        answer: 2,
        fact: "\"Footloose\" spent three weeks at number one in 1984 and was Oscar-nominated. \"Danger Zone\" peaked at number two; \"I'm Alright\" at number seven."
      },
      {
        q: "What injury did Loggins work through on the Footloose title song?",
        options: ["A sprained ankle", "Several broken ribs", "Laryngitis"],
        answer: 1,
        fact: "He walked off a darkened stage in Provo, Utah, broke several ribs, and kept writing with Dean Pitchford, who was running a 103-degree fever."
      },
      {
        q: "Which film brought \"Danger Zone\" back to theaters in 2022?",
        options: ["Top Gun: Maverick", "Footloose (remake)", "Caddyshack II"],
        answer: 0,
        fact: "Top Gun: Maverick opened with \"Danger Zone\" over the carrier deck, thirty-six years after the original \u2014 a new generation met the soundtrack king."
      }
    ]
  },
  {
    id: "footloose-wordfind",
    code: "AT1",
    setId: "footloose",
    type: "wordfind",
    category: "Classic Movies",
    era: "1980s",
    title: "Footloose Word Find",
    blurb: "Bomont is hiding in the grid \u2014 hunt down 10 names from the Chicago kid to the town that banned dancing.",
    badgeSeries: "Bomont Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["MCCORMACK", "CHICAGO", "TRACTOR", "WILLARD", "BOMONT", "ARIEL", "RUSTY", "CHUCK", "ETHEL", "DANCE"],
    factDrops: [
      "Footloose opened February 17, 1984, and grossed about $80 million in North America \u2014 the seventh-highest-grossing film of the year.",
      "Kenny Loggins co-wrote and sang the title song, his only number-one single \u2014 his own set is coming to our Classic Music \u00b7 1980s shelf."
    ]
  },
  {
    id: "footloose-crossword",
    code: "AT2",
    setId: "footloose",
    type: "crossword",
    category: "Classic Movies",
    era: "1980s",
    title: "Footloose Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Elmore City to the Diamond soundtrack\u2014100% fresh words, different from the word find!",
    badgeSeries: "Bomont Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "The soundtrack album spent ten weeks at number one, deposing Michael Jackson's Thriller, and was certified Diamond in December 2024.",
    entries: [
      { dir: "A", row: 1, col: 1, answer: "PITCHFORD", clue: "Dean ___, who wrote the screenplay and the lyrics to nine original songs" },
      { dir: "D", row: 0, col: 2, answer: "WILLIAMS", clue: "Deniece ___, who re-cut \"Let's Hear It for the Boy\" in about twenty minutes" },
      { dir: "A", row: 3, col: 2, answer: "LOGGINS", clue: "Kenny ___, who co-wrote and sang the title song with broken ribs" },
      { dir: "A", row: 7, col: 2, answer: "STEINMAN", clue: "Jim ___, who co-wrote \"Holding Out for a Hero\" with Pitchford" },
      { dir: "D", row: 1, col: 8, answer: "ROSS", clue: "Herbert ___, the director who began as a Broadway dancer" },
      { dir: "A", row: 5, col: 0, answer: "UTAH", clue: "Bomont was assembled from Payson, Lehi, American Fork, and Provo in this state" },
      { dir: "D", row: 6, col: 8, answer: "BACON", clue: "Kevin ___, who gambled on the screen test over a Stephen King lead" },
      { dir: "D", row: 6, col: 5, answer: "SINGER", clue: "Lori ___, who played Ariel Moore" },
      { dir: "A", row: 10, col: 0, answer: "ELMORE", clue: "___ City, Oklahoma, which banned dancing from 1898 to 1980" },
      { dir: "D", row: 7, col: 0, answer: "TYLER", clue: "Bonnie ___, who sang \"Holding Out for a Hero\"" }
    ]
  },
  {
    id: "footloose-quiz",
    code: "AT3",
    setId: "footloose",
    type: "quiz",
    category: "Classic Movies",
    era: "1980s",
    title: "Footloose Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a real dance ban to a Diamond album. Beat all three for your free PDF!",
    badgeSeries: "Bomont Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What real town inspired Bomont?",
        options: ["Elmore City, Oklahoma", "Payson, Utah", "Bomont, Georgia"],
        answer: 0,
        fact: "Elmore City banned public dancing from its founding in 1898 until fourteen students won their prom in 1980. Dean Pitchford visited, interviewed students and parents, and wrote his first screenplay."
      },
      {
        q: "What did Kevin Bacon turn down to screen-test for Footloose?",
        options: ["The lead in Christine", "The lead in Risky Business", "A Broadway musical"],
        answer: 0,
        fact: "Bacon was offered the lead in Stephen King's Christine at the same moment. He gambled on the Footloose test, and director Herbert Ross persuaded the producers after seeing him in Diner."
      },
      {
        q: "How many doubles did Bacon have for the warehouse dance?",
        options: ["None \u2014 he did it all", "Two", "Four"],
        answer: 2,
        fact: "A stunt double, dance double Peter Tramm, and two gymnasts. About ten percent of Bacon's performance involved doubles."
      },
      {
        q: "What album did the Footloose soundtrack depose at number one?",
        options: ["Thriller", "Purple Rain", "Born in the U.S.A."],
        answer: 0,
        fact: "The album reached number one on April 21, 1984, replacing Michael Jackson's Thriller, and stayed ten consecutive weeks."
      },
      {
        q: "Which two songs from the film were Oscar-nominated?",
        options: ["Footloose and Let's Hear It for the Boy", "Holding Out for a Hero and Almost Paradise", "I'm Free and Dancing in the Sheets"],
        answer: 0,
        fact: "Kenny Loggins' title song and Deniece Williams' \"Let's Hear It for the Boy\" both topped the Hot 100 and both earned Best Original Song nominations."
      },
      {
        q: "When was the soundtrack certified Diamond?",
        options: ["1985", "1998", "December 2024"],
        answer: 2,
        fact: "Forty years after release, the RIAA certified the album Diamond for ten million U.S. units \u2014 the record outran the movie."
      }
    ]
  },
  {
    id: "ghostbusters-wordfind",
    code: "AS1",
    setId: "ghostbusters",
    type: "wordfind",
    category: "Classic Movies",
    era: "1980s",
    title: "Ghostbusters Word Find",
    blurb: "The firehouse is hiding in the grid \u2014 hunt down 10 names from the Sedgewick Hotel to the rooftop temple.",
    badgeSeries: "Proton Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["ZEDDEMORE", "SPENGLER", "VENKMAN", "STANTZ", "SLIMER", "GOZER", "ZUUL", "JANINE", "DANA", "LOUIS"],
    factDrops: [
      "Ghostbusters opened June 8, 1984, spent seven consecutive weeks at number one, and became the highest-grossing comedy of all time to that point.",
      "Huey Lewis was asked to write the theme but was busy with Back to the Future \u2014 find Huey Lewis & The News on our Classic Music \u00b7 1980s shelf."
    ]
  },
  {
    id: "ghostbusters-crossword",
    code: "AS2",
    setId: "ghostbusters",
    type: "crossword",
    category: "Classic Movies",
    era: "1980s",
    title: "Ghostbusters Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from John Belushi to the number-one theme\u2014100% fresh words, different from the word find!",
    badgeSeries: "Proton Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Ray Parker Jr. wrote the theme in a matter of days as an advertising jingle for the Ghostbusters' business \u2014 it spent three weeks at number one.",
    entries: [
      { dir: "D", row: 2, col: 4, answer: "BERNSTEIN", clue: "Elmer ___, who scored the film like a drama, ondes Martenot and all" },
      { dir: "D", row: 4, col: 5, answer: "ATHERTON", clue: "William ___, who played EPA inspector Walter Peck" },
      { dir: "A", row: 9, col: 2, answer: "REITMAN", clue: "Ivan ___, the director who pitched ghost janitors in New York" },
      { dir: "A", row: 6, col: 0, answer: "BELUSHI", clue: "John ___, for whom Aykroyd originally wrote Venkman" },
      { dir: "D", row: 3, col: 9, answer: "MORANIS", clue: "Rick ___, who played neighbor Louis Tully" },
      { dir: "A", row: 4, col: 5, answer: "AYKROYD", clue: "Dan ___, co-writer and Ray Stantz, from a family of spiritualists" },
      { dir: "A", row: 4, col: 1, answer: "MURRAY", clue: "Bill ___, who stepped into Peter Venkman's shoes" },
      { dir: "A", row: 8, col: 0, answer: "WEAVER", clue: "Sigourney ___, who played cellist Dana Barrett" },
      { dir: "D", row: 2, col: 11, answer: "HUDSON", clue: "Ernie ___, who played Winston Zeddemore, the fourth Ghostbuster" },
      { dir: "D", row: 2, col: 8, answer: "PARKER", clue: "Ray ___ Jr., who wrote and sang the number-one theme" }
    ]
  },
  {
    id: "ghostbusters-quiz",
    code: "AS3",
    setId: "ghostbusters",
    type: "quiz",
    category: "Classic Movies",
    era: "1980s",
    title: "Ghostbusters Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a guessed budget to the Huey Lewis lawsuit. Beat all three for your free PDF!",
    badgeSeries: "Proton Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did Ivan Reitman pitch the film to Columbia?",
        options: ["A horror film with jokes", "Ghost janitors in New York", "Saturday Night Live meets The Exorcist"],
        answer: 1,
        fact: "One sentence sold it. Columbia chief Frank Price agreed to roughly $30 million \u2014 a figure Reitman pulled from the air \u2014 if the film opened in June 1984."
      },
      {
        q: "Who was originally meant to play Peter Venkman?",
        options: ["John Belushi", "Chevy Chase", "Eddie Murphy"],
        answer: 0,
        fact: "Aykroyd wrote it for Belushi, who died in March 1982 while Aykroyd was writing his lines. Slimer was conceived as a Belushi-like party animal in his honor."
      },
      {
        q: "Why was Boss Film Studios founded?",
        options: ["To make the sequel cheaper", "Every effects house was booked, so Edlund built one", "Columbia wanted its own effects division"],
        answer: 1,
        fact: "Richard Edlund used part of the budget to create an effects company from scratch. The work earned an Oscar nomination for Best Visual Effects."
      },
      {
        q: "How long did Ray Parker Jr.'s theme spend at number one?",
        options: ["One week", "Three weeks", "Seven weeks"],
        answer: 1,
        fact: "Written in days as an advertising jingle, it topped the Hot 100 for three weeks from August 11, 1984, and earned an Oscar nomination."
      },
      {
        q: "Why didn't Huey Lewis write the theme?",
        options: ["He disliked the script", "He was committed to Back to the Future", "Columbia could not afford him"],
        answer: 1,
        fact: "Lewis was busy with the film that gave him \"The Power of Love.\" His \"I Want a New Drug\" was the temp track, and Parker's theme led to a lawsuit settled out of court in 1985."
      },
      {
        q: "What was the Ecto-1 before it was the Ecto-1?",
        options: ["A 1959 Cadillac ambulance conversion", "A New York taxi", "A converted fire truck"],
        answer: 0,
        fact: "A 1959 Cadillac Miller-Meteor hearse-ambulance hybrid, with a siren built from a leopard's snarl played backward."
      }
    ]
  },
  {
    id: "top-gun-wordfind",
    code: "AR1",
    setId: "top-gun",
    type: "wordfind",
    category: "Classic Movies",
    era: "1980s",
    title: "Top Gun Word Find",
    blurb: "Miramar is hiding in the grid \u2014 hunt down 10 call signs and names from the carrier deck to the classroom.",
    badgeSeries: "Miramar Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["MAVERICK", "CHARLIE", "CARRIER", "MIRAMAR", "ICEMAN", "TOMCAT", "SLIDER", "COUGAR", "GOOSE", "VIPER"],
    factDrops: [
      "Top Gun opened May 16, 1986, and became the highest-grossing film of the year \u2014 about $360 million worldwide on a budget of roughly $15 million.",
      "Kenny Loggins sings two songs in the film, \"Danger Zone\" and \"Playing with the Boys\" \u2014 his own set is coming to our Classic Music \u00b7 1980s shelf."
    ]
  },
  {
    id: "top-gun-crossword",
    code: "AR2",
    setId: "top-gun",
    type: "crossword",
    category: "Classic Movies",
    era: "1980s",
    title: "Top Gun Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a magazine article to the Oscar-winning love theme\u2014100% fresh words, different from the word find!",
    badgeSeries: "Miramar Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "The soundtrack album spent five weeks at number one and reached nine-times Platinum \u2014 one of the best-selling film albums ever made.",
    entries: [
      { dir: "D", row: 1, col: 4, answer: "FALTERMEYER", clue: "Harold ___, composer of the synth Top Gun Anthem" },
      { dir: "A", row: 7, col: 4, answer: "MCGILLIS", clue: "Kelly ___, who played instructor Charlie Blackwood" },
      { dir: "D", row: 2, col: 7, answer: "SKERRITT", clue: "Tom ___, who played Viper, the school's commanding officer" },
      { dir: "A", row: 2, col: 1, answer: "EDWARDS", clue: "Anthony ___, who played Goose, Maverick's radar intercept officer" },
      { dir: "D", row: 1, col: 11, answer: "LOGGINS", clue: "Kenny ___, who sang Danger Zone and Playing with the Boys" },
      { dir: "A", row: 5, col: 0, answer: "KILMER", clue: "Val ___, who played Iceman, Maverick's rival" },
      { dir: "A", row: 11, col: 2, answer: "MORODER", clue: "Giorgio ___, co-writer of Danger Zone and Take My Breath Away" },
      { dir: "D", row: 1, col: 1, answer: "BERLIN", clue: "Band that performed the Oscar-winning Take My Breath Away" },
      { dir: "D", row: 3, col: 9, answer: "SCHOLL", clue: "Art ___, the camera pilot killed filming aerial footage" },
      { dir: "A", row: 9, col: 0, answer: "YONAY", clue: "Ehud ___, whose magazine article Top Guns inspired the film" }
    ]
  },
  {
    id: "top-gun-quiz",
    code: "AR3",
    setId: "top-gun",
    type: "quiz",
    category: "Classic Movies",
    era: "1980s",
    title: "Top Gun Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a Saab commercial to the Oscar. Beat all three for your free PDF!",
    badgeSeries: "Miramar Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What inspired the film?",
        options: ["A magazine article about the Navy's fighter school", "A Tom Clancy novel", "A true story about one pilot"],
        answer: 0,
        fact: "Ehud Yonay's 1983 California magazine article \"Top Guns\" profiled the Fighter Weapons School at Miramar. Producers Simpson and Bruckheimer read it and saw a movie."
      },
      {
        q: "Why was director Tony Scott hired?",
        options: ["He had directed a Navy documentary", "A car commercial in which a Saab raced a fighter jet", "He was Ridley Scott's brother"],
        answer: 1,
        fact: "Scott's Swedish Saab commercial \u2014 a car racing a Viggen jet \u2014 convinced Simpson and Bruckheimer he could shoot machines like faces."
      },
      {
        q: "Who sang \"Danger Zone\"?",
        options: ["Bryan Adams", "Kenny Loggins", "Huey Lewis"],
        answer: 1,
        fact: "Loggins, already the voice of Caddyshack and Footloose, sang two songs on the album \u2014 \"Danger Zone\" and \"Playing with the Boys.\""
      },
      {
        q: "Which song from the film won the Academy Award?",
        options: ["Danger Zone", "Playing with the Boys", "Take My Breath Away"],
        answer: 2,
        fact: "Berlin's \"Take My Breath Away,\" written by Giorgio Moroder and Tom Whitlock, reached number one and won the Oscar and Golden Globe."
      },
      {
        q: "What did Tony Scott do when a carrier captain changed course and ruined his sunset light?",
        options: ["Waited until the next day", "Wrote a $25,000 check to turn the ship back", "Shot the scene at sunrise instead"],
        answer: 1,
        fact: "Told turning the carrier would cost $25,000, Scott wrote a personal check and got five more minutes of backlight."
      },
      {
        q: "How long after the original did Top Gun: Maverick arrive?",
        options: ["16 years", "26 years", "36 years"],
        answer: 2,
        fact: "Maverick opened in 2022, thirty-six years later, dedicated to Tony Scott \u2014 and grossed about $1.5 billion, the biggest film of Cruise's career."
      }
    ]
  },
  {
    id: "back-to-the-future-wordfind",
    code: "AQ1",
    setId: "back-to-the-future",
    type: "wordfind",
    category: "Classic Movies",
    era: "1980s",
    title: "Back to the Future Word Find",
    blurb: "Hill Valley is hiding in the grid — hunt down 10 names from the DeLorean to the clock tower.",
    badgeSeries: "Hill Valley Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["CLOCKTOWER", "SKATEBOARD", "DELOREAN", "LORRAINE", "EINSTEIN", "PLUTONIUM", "MCFLY", "TANNEN", "GEORGE", "BROWN"],
    factDrops: [
      "Back to the Future opened July 3, 1985, and became the highest-grossing film of the year — about $381 million worldwide on a $19 million budget.",
      "Huey Lewis and the News wrote two songs for the film, and Lewis cameos as the judge who rejects Marty's band: find their set on our Classic Music · 1980s shelf."
    ]
  },
  {
    id: "back-to-the-future-crossword",
    code: "AQ2",
    setId: "back-to-the-future",
    type: "crossword",
    category: "Classic Movies",
    era: "1980s",
    title: "Back to the Future Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Eric Stoltz to Chuck Berry—100% fresh words, different from the word find!",
    badgeSeries: "Hill Valley Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Huey Lewis first declined to write for the film, then submitted the next song he wrote — \"The Power of Love,\" the band's first number one.",
    entries: [
      { dir: "D", row: 0, col: 6, answer: "STOLTZ", clue: "Eric ___, the first Marty, replaced after five weeks" },
      { dir: "A", row: 1, col: 2, answer: "LIGHTNING", clue: "What strikes the clock tower at 10:04 p.m. in 1955" },
      { dir: "D", row: 1, col: 4, answer: "GALE", clue: "Bob ___, co-writer who found the idea in his father's yearbook" },
      { dir: "D", row: 2, col: 11, answer: "BERRY", clue: "Chuck ___, who hears his future song by telephone in 1955" },
      { dir: "D", row: 3, col: 8, answer: "PINHEADS", clue: "Marty's band, rejected as just too darn loud" },
      { dir: "D", row: 3, col: 2, answer: "FLUX", clue: "The ___ capacitor, which makes time travel possible" },
      { dir: "A", row: 4, col: 0, answer: "SILVESTRI", clue: "Alan ___, whose fanfare gave a teen comedy an epic's brass" },
      { dir: "A", row: 8, col: 4, answer: "LIBYANS", clue: "The terrorists Doc swindled out of plutonium" },
      { dir: "D", row: 8, col: 2, answer: "HUEY", clue: "___ Lewis, who wrote two songs and played the audition judge" },
      { dir: "A", row: 10, col: 1, answer: "ZEMECKIS", clue: "Robert ___, director who recast his lead mid-production" }
    ]
  },
  {
    id: "back-to-the-future-quiz",
    code: "AQ3",
    setId: "back-to-the-future",
    type: "quiz",
    category: "Classic Movies",
    era: "1980s",
    title: "Back to the Future Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Eric Stoltz to the number-one song. Beat all three for your free PDF!",
    badgeSeries: "Hill Valley Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Who filmed for about five weeks as Marty before Michael J. Fox replaced him?",
        options: ["Eric Stoltz", "C. Thomas Howell", "Johnny Depp"],
        answer: 0,
        fact: "Fox was first choice but tied to Family Ties. After five weeks Zemeckis recast, reshot Stoltz's scenes, and Fox worked the sitcom by day and the film by night."
      },
      {
        q: "How fast must the DeLorean go to travel through time?",
        options: ["85 mph", "88 mph", "100 mph"],
        answer: 1,
        fact: "88 was chosen to stick in the memory and look right on a speedometer — the production built a custom one, since American speedometers then capped at 85."
      },
      {
        q: "What was the time machine in early drafts?",
        options: ["A refrigerator", "A phone booth", "A train"],
        answer: 0,
        fact: "The fridge was dropped partly for fear children would climb into refrigerators. The stainless DeLorean, a commercial flop, became the most famous car in movies."
      },
      {
        q: "Which Huey Lewis song from the film reached number one?",
        options: ["Back in Time", "The Power of Love", "Hip to Be Square"],
        answer: 1,
        fact: "\"The Power of Love\" — written without mentioning the plot — became the band's first Hot 100 number one and earned an Oscar nomination. \"Back in Time\" plays over the end credits."
      },
      {
        q: "Who plays the judge who rejects Marty's band at the audition?",
        options: ["Alan Silvestri", "Bob Gale", "Huey Lewis"],
        answer: 2,
        fact: "Lewis himself, with a megaphone, tells the Pinheads they are just too darn loud — for playing his own song."
      },
      {
        q: "What song does Marty perform at the 1955 school dance?",
        options: ["Earth Angel", "Johnny B. Goode", "Night Train"],
        answer: 1,
        fact: "Marty plays Chuck Berry's future hit three years early, while Marvin Berry phones his cousin Chuck to hear that new sound."
      }
    ]
  },
  {
    id: "star-wars-wordfind",
    code: "AP1",
    setId: "star-wars",
    type: "wordfind",
    category: "Classic Movies",
    era: "1970s",
    title: "Star Wars Word Find",
    blurb: "Tatooine is hiding in the grid — hunt down 10 names from the desert planet to the Death Star.",
    badgeSeries: "Tatooine Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["SKYWALKER", "LIGHTSABER", "MILLENNIUM", "CHEWBACCA", "TATOOINE", "FALCON", "KENOBI", "VADER", "LEIA", "JEDI"],
    factDrops: [
      "Star Wars opened on May 25, 1977, in just 32 theaters — and turns fifty in May 2027, with the restored original cut returning to theaters that February.",
      "John Williams's soundtrack album peaked at number two and became the best-selling symphonic album of all time."
    ]
  },
  {
    id: "star-wars-crossword",
    code: "AP2",
    setId: "star-wars",
    type: "crossword",
    category: "Classic Movies",
    era: "1970s",
    title: "Star Wars Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Elstree to the disco charts—100% fresh words, different from the word find!",
    badgeSeries: "Tatooine Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Smokey and the Bandit opened six days before Star Wars in May 1977 and finished the year second only to it — find that film beside this one on our Classic Movies · 1970s shelf.",
    entries: [
      { dir: "D", row: 2, col: 1, answer: "WILLIAMS", clue: "John ___, whose London Symphony score won the Oscar" },
      { dir: "D", row: 1, col: 6, answer: "TUNISIA", clue: "Desert country that stood in for Tatooine in 1976" },
      { dir: "D", row: 3, col: 11, answer: "DYKSTRA", clue: "John ___, whose motion-control camera made the space battles" },
      { dir: "D", row: 4, col: 3, answer: "KURTZ", clue: "Gary ___, the producer who organized the production" },
      { dir: "D", row: 4, col: 10, answer: "ELSTREE", clue: "London studio whose nine stages held the Death Star and cantina" },
      { dir: "A", row: 5, col: 2, answer: "LUCAS", clue: "George ___, writer-director who traded salary for sequel rights" },
      { dir: "D", row: 5, col: 0, answer: "MECO", clue: "Producer whose disco Star Wars theme hit number one in 1977" },
      { dir: "A", row: 6, col: 4, answer: "GUINNESS", clue: "Alec ___, Oscar-nominated as Obi-Wan Kenobi" },
      { dir: "A", row: 7, col: 0, answer: "CANTINA", clue: "Mos Eisley bar where Han Solo met Greedo" },
      { dir: "A", row: 7, col: 7, answer: "BURTT", clue: "Ben ___, sound designer who built the lightsaber hum from junk" }
    ]
  },
  {
    id: "star-wars-quiz",
    code: "AP3",
    setId: "star-wars",
    type: "quiz",
    category: "Classic Movies",
    era: "1970s",
    title: "Star Wars Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from 32 theaters to the disco charts. Beat all three for your free PDF!",
    badgeSeries: "Tatooine Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How many theaters opened Star Wars on May 25, 1977?",
        options: ["32", "320", "1,000"],
        answer: 0,
        fact: "Fox could book only 32 theaters at first. Lines around the block forced a rapid expansion, and by late summer it played in more than a thousand."
      },
      {
        q: "Who provided Darth Vader's voice?",
        options: ["David Prowse", "James Earl Jones", "Alec Guinness"],
        answer: 1,
        fact: "Prowse wore the armor; Jones recorded the voice afterward — uncredited on the original release at his own request."
      },
      {
        q: "Which orchestra played John Williams's score?",
        options: ["The Boston Pops", "The London Symphony Orchestra", "The New York Philharmonic"],
        answer: 1,
        fact: "Williams conducted the London Symphony over eight sessions in March 1977. The album peaked at number two and became the best-selling symphonic album ever."
      },
      {
        q: "What beat Williams's own theme on the singles chart in 1977?",
        options: ["A disco version by Meco", "A country version", "The cantina band's live recording"],
        answer: 0,
        fact: "Williams's main title reached number ten, but Meco's disco medley \"Star Wars Theme/Cantina Band\" hit number one for two weeks and sold two million copies."
      },
      {
        q: "Why did Lucas found Industrial Light & Magic?",
        options: ["Fox's effects department had been shut down", "He wanted a toy company", "The studio demanded it"],
        answer: 0,
        fact: "With no in-house effects department at Fox, Lucas built ILM in a Van Nuys warehouse in 1975; John Dykstra's motion-control camera made the space battles possible."
      },
      {
        q: "What returns to theaters on February 19, 2027?",
        options: ["A remake", "The restored original 1977 cut", "The Special Edition in 3D"],
        answer: 1,
        fact: "For the fiftieth anniversary, Lucasfilm is re-releasing a newly restored version of the original theatrical film — not the revised Special Edition on modern discs."
      }
    ]
  },
  {
    id: "fleetwood-mac-wordfind",
    code: "AO1",
    setId: "fleetwood-mac",
    type: "wordfind",
    category: "Classic Music",
    era: "1970s",
    title: "Fleetwood Mac Word Find",
    blurb: "Sausalito is hiding in the grid — hunt down 10 names from the blues years to Rumours.",
    badgeSeries: "Rumours Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["BUCKINGHAM", "CHRISTINE", "FLEETWOOD", "RHIANNON", "RUMOURS", "LINDSEY", "STEVIE", "DREAMS", "MCVIE", "TUSK"],
    factDrops: [
      "Rumours was released on February 4, 1977, and turns fifty in February 2027 — it still moves about a million units a year in the United States.",
      "Buckingham and Nicks joined Fleetwood Mac on New Year's Eve 1974, after Mick Fleetwood heard their song \"Frozen Love\" at Sound City studios."
    ]
  },
  {
    id: "fleetwood-mac-crossword",
    code: "AO2",
    setId: "fleetwood-mac",
    type: "crossword",
    category: "Classic Music",
    era: "1970s",
    title: "Fleetwood Mac Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Albatross to Silver Springs—100% fresh words, different from the word find!",
    badgeSeries: "Rumours Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "\"Go Your Own Way\" rides the Forrest Gump soundtrack — when that film joins our Classic Movies · 1990s shelf, the crossover runs both ways.",
    entries: [
      { dir: "D", row: 0, col: 1, answer: "GRAMMY", clue: "Rumours won Album of the Year at these awards in 1978" },
      { dir: "A", row: 0, col: 5, answer: "SPRINGS", clue: "Silver ___, the Nicks song cut from Rumours and exiled to a B-side" },
      { dir: "D", row: 0, col: 6, answer: "PERFECT", clue: "Christine McVie's maiden name" },
      { dir: "D", row: 1, col: 4, answer: "SAUSALITO", clue: "California town whose Record Plant studio hosted the Rumours sessions" },
      { dir: "A", row: 2, col: 1, answer: "ALBATROSS", clue: "Peter Green instrumental that topped the British chart in 1969" },
      { dir: "D", row: 2, col: 8, answer: "SONGBIRD", clue: "Christine McVie's piano benediction closing side one of Rumours" },
      { dir: "D", row: 4, col: 11, answer: "OLSEN", clue: "Keith ___, the Sound City engineer who played Mick Fleetwood \"Frozen Love\"" },
      { dir: "D", row: 7, col: 0, answer: "WELCH", clue: "Bob ___, the guitarist whose departure opened the door for Buckingham" },
      { dir: "A", row: 8, col: 7, answer: "GREEN", clue: "Peter ___, the founding guitarist who named the band" },
      { dir: "A", row: 9, col: 0, answer: "LONDON", clue: "City where Fleetwood Mac formed as a blues band in 1967" }
    ]
  },
  {
    id: "fleetwood-mac-quiz",
    code: "AO3",
    setId: "fleetwood-mac",
    type: "quiz",
    category: "Classic Music",
    era: "1970s",
    title: "Fleetwood Mac Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from London blues to Sausalito. Beat all three for your free PDF!",
    badgeSeries: "Rumours Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did Fleetwood Mac get its name?",
        options: ["From a London street", "From Mick Fleetwood's and John McVie's surnames", "From a racehorse"],
        answer: 1,
        fact: "Peter Green combined drummer Mick Fleetwood's surname with bassist John McVie's, shortened to Mac — and the rhythm section became the band's two constants."
      },
      {
        q: "What condition did Lindsey Buckingham set for joining in 1974?",
        options: ["A solo album first", "Stevie Nicks had to join too", "The band had to move to London"],
        answer: 1,
        fact: "Mick Fleetwood heard \"Frozen Love\" at Sound City and offered Buckingham the guitarist job; Buckingham agreed only if his partner Stevie Nicks came with him. They joined on New Year's Eve 1974."
      },
      {
        q: "Which Rumours song was the band's only American number-one single?",
        options: ["\"Go Your Own Way\"", "\"Don't Stop\"", "\"Dreams\""],
        answer: 2,
        fact: "Stevie Nicks wrote \"Dreams\" as her answer to Buckingham's \"Go Your Own Way\"; hers topped the chart, his reached number ten."
      },
      {
        q: "Who suggested the title Rumours?",
        options: ["Stevie Nicks", "John McVie", "The record label"],
        answer: 1,
        fact: "Bassist John McVie proposed it for all the gossip swirling around the band as both couples in the group broke up during the sessions."
      },
      {
        q: "What was unusual about Tusk (1979), the follow-up to Rumours?",
        options: ["It was recorded in one day", "It was a double album costing over a million dollars", "It had no singles"],
        answer: 1,
        fact: "Buckingham pushed for a sprawling, experimental double album, partly recorded at home; it was then the most expensive rock album ever made."
      },
      {
        q: "Why did \"Dreams\" return to the American Top 20 in 2020?",
        options: ["A movie soundtrack", "A viral skateboard-and-cranberry-juice video", "A reunion tour"],
        answer: 1,
        fact: "Nathan Apodaca's skateboard video lip-syncing \"Dreams\" went massively viral, sending the 43-year-old song back up the chart."
      }
    ]
  },
  {
    id: "buddy-holly-wordfind",
    code: "AN1",
    setId: "buddy-holly",
    type: "wordfind",
    category: "Classic Music",
    era: "1950s",
    title: "Buddy Holly Word Find",
    blurb: "Lubbock is hiding in the grid — hunt down 10 names from the Crickets to Clear Lake.",
    badgeSeries: "Clear Lake Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["MARIAELENA", "SULLIVAN", "CRICKETS", "JENNINGS", "ALLISON", "MAULDIN", "LUBBOCK", "HOLLEY", "VALENS", "BOPPER"],
    factDrops: [
      "Buddy Holly's national recording career lasted barely eighteen months — and the Beatles named themselves partly after his band, the Crickets.",
      "Holly recorded under two names at once: the Crickets on Brunswick, and Buddy Holly on Coral."
    ]
  },
  {
    id: "buddy-holly-crossword",
    code: "AN2",
    setId: "buddy-holly",
    type: "crossword",
    category: "Classic Music",
    era: "1950s",
    title: "Buddy Holly Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Clovis to American Pie—100% fresh words, different from the word find!",
    badgeSeries: "Clear Lake Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "In La Bamba (1987), Marshall Crenshaw plays Buddy Holly at the Surf Ballroom and sings Holly's \"Crying, Waiting, Hoping\" on the soundtrack — find that film on our Classic Movies · 1980s shelf.",
    entries: [
      { dir: "A", row: 6, col: 1, answer: "MCLEAN", clue: "Don ___, whose \"American Pie\" named the day the music died" },
      { dir: "D", row: 3, col: 6, answer: "BRUNSWICK", clue: "Label that released \"That'll Be the Day\" under the Crickets' name" },
      { dir: "A", row: 8, col: 6, answer: "WAYNE", clue: "John ___, whose Searchers line gave \"That'll Be the Day\" its title" },
      { dir: "D", row: 6, col: 2, answer: "CLOVIS", clue: "New Mexico town where Norman Petty's studio stood" },
      { dir: "A", row: 4, col: 4, answer: "SURF", clue: "The ___ Ballroom in Clear Lake, site of the last show" },
      { dir: "D", row: 1, col: 4, answer: "GLASSES", clue: "Heavy black frames that became Holly's trademark" },
      { dir: "D", row: 7, col: 10, answer: "PETTY", clue: "Norman ___, the Clovis producer who charged by the song" },
      { dir: "A", row: 2, col: 0, answer: "CORAL", clue: "Label that released Holly's solo singles, including \"Peggy Sue\"" },
      { dir: "A", row: 11, col: 0, answer: "BUSEY", clue: "Gary ___, Oscar-nominated for playing Holly in 1978" },
      { dir: "D", row: 1, col: 1, answer: "COIN", clue: "The toss that gave Ritchie Valens the last plane seat" }
    ]
  },
  {
    id: "buddy-holly-quiz",
    code: "AN3",
    setId: "buddy-holly",
    type: "quiz",
    category: "Classic Music",
    era: "1950s",
    title: "Buddy Holly Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Lubbock to Clear Lake. Beat all three for your free PDF!",
    badgeSeries: "Clear Lake Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What was Buddy Holly's birth name?",
        options: ["Charles Hardin Holley", "Buddy Holley Jr.", "Charles Buddy Holly"],
        answer: 0,
        fact: "Born Charles Hardin Holley in Lubbock, Texas, on September 7, 1936, he lost the final \"e\" on his first record contract and kept it lost."
      },
      {
        q: "Why was \"That'll Be the Day\" released under the Crickets' name?",
        options: ["Holly was shy about solo billing", "His Decca contract barred re-recording it under his own name", "Brunswick lost his solo contract"],
        answer: 1,
        fact: "Decca had dropped Holly after the Nashville sessions and held rights to the songs he cut there — so the Clovis remake came out as the Crickets on Brunswick and topped the American and British charts."
      },
      {
        q: "Where did the Crickets make their classic recordings?",
        options: ["Sun Studio, Memphis", "Norman Petty's studio in Clovis, New Mexico", "Abbey Road, London"],
        answer: 1,
        fact: "Petty charged by the song, not the hour, so Holly could experiment with overdubbing and double-tracking — the studio became an instrument."
      },
      {
        q: "Who was \"Peggy Sue\" named for?",
        options: ["Holly's wife", "Drummer Jerry Allison's girlfriend", "A Lubbock waitress"],
        answer: 1,
        fact: "First called \"Cindy Lou,\" the song was renamed for Peggy Sue Gerron, Allison's girlfriend; it reached number three with \"Everyday\" on the flip side."
      },
      {
        q: "Who gave up his plane seat to the Big Bopper?",
        options: ["Tommy Allsup", "Waylon Jennings", "Carl Bunch"],
        answer: 1,
        fact: "Jennings, Holly's bass player on the Winter Dance Party tour, gave his seat to the flu-stricken J.P. Richardson; Ritchie Valens won the last seat from Tommy Allsup on a coin toss."
      },
      {
        q: "Which song named February 3, 1959 \"the day the music died\"?",
        options: ["\"American Pie\" by Don McLean", "\"That'll Be the Day\"", "\"La Bamba\" by Los Lobos"],
        answer: 0,
        fact: "McLean, a 13-year-old paperboy when Holly died, built his 1971 epic around that morning; it spent four weeks at number one and the album was dedicated to Holly."
      }
    ]
  },
  {
    id: "la-bamba-wordfind",
    code: "AM1",
    setId: "la-bamba",
    type: "wordfind",
    category: "Classic Movies",
    era: "1980s",
    title: "La Bamba Word Find",
    blurb: "Pacoima is hiding in the grid — hunt down 10 names from the Valenzuela family to Los Lobos.",
    badgeSeries: "Pacoima Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["VALENZUELA", "PHILLIPS", "MORALES", "PACOIMA", "VALENS", "CONNIE", "DONNA", "ROSIE", "LOBOS", "BOB"],
    factDrops: [
      "Ritchie Valens's whole recording career lasted about eight months, from May 1958 to February 3, 1959.",
      "Los Lobos' cover of \"La Bamba\" spent three weeks at number one in 1987 — Valens's original had peaked at number 22."
    ]
  },
  {
    id: "la-bamba-crossword",
    code: "AM2",
    setId: "la-bamba",
    type: "crossword",
    category: "Classic Movies",
    era: "1980s",
    title: "La Bamba Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Valdez to the Surf Ballroom—100% fresh words, different from the word find!",
    badgeSeries: "Pacoima Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Marshall Crenshaw plays Buddy Holly in the film and sings Holly's \"Crying, Waiting, Hoping\" on the soundtrack — the crossover is cast, not just mentioned.",
    entries: [
      { dir: "A", row: 10, col: 4, answer: "HACKFORD", clue: "Producer Taylor ___, who first discussed a Valens film in 1973" },
      { dir: "D", row: 4, col: 5, answer: "CRENSHAW", clue: "Marshall ___, who plays Buddy Holly in the film" },
      { dir: "D", row: 4, col: 9, answer: "HIDALGO", clue: "David ___, the Los Lobos voice behind Lou Diamond Phillips" },
      { dir: "A", row: 7, col: 3, answer: "SANTANA", clue: "Carlos ___, who co-composed the score with Miles Goodman" },
      { dir: "A", row: 6, col: 1, answer: "VALDEZ", clue: "Writer-director Luis ___, founder of El Teatro Campesino" },
      { dir: "D", row: 4, col: 3, answer: "ALLSUP", clue: "Tommy ___, who lost the plane seat to Valens on a coin toss" },
      { dir: "D", row: 5, col: 10, answer: "SETZER", clue: "Brian ___, who plays Eddie Cochran and sings \"Summertime Blues\"" },
      { dir: "D", row: 5, col: 7, answer: "KEANE", clue: "Bob ___, the Del-Fi Records owner who shortened Valenzuela to Valens" },
      { dir: "D", row: 4, col: 8, answer: "COIN", clue: "The toss that decided the last seat on the plane" },
      { dir: "A", row: 2, col: 0, answer: "SURF", clue: "The ___ Ballroom in Clear Lake, Iowa, site of the last show" }
    ]
  },
  {
    id: "la-bamba-quiz",
    code: "AM3",
    setId: "la-bamba",
    type: "quiz",
    category: "Classic Movies",
    era: "1980s",
    title: "La Bamba Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Pacoima to number one. Beat all three for your free PDF!",
    badgeSeries: "Pacoima Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Who played Ritchie Valens?",
        options: ["Esai Morales", "Lou Diamond Phillips", "Joe Pantoliano"],
        answer: 1,
        fact: "Phillips, a Dallas acting teacher found in a Texas talent search, first read for Bob — then was asked to read for Ritchie. Morales, who had read for Ritchie, played Bob; Pantoliano played Bob Keane."
      },
      {
        q: "Who actually sang Valens's songs in the film?",
        options: ["Lou Diamond Phillips", "David Hidalgo of Los Lobos", "Carlos Santana"],
        answer: 1,
        fact: "Phillips learned the guitar parts and stage moves, but Hidalgo provided the singing voice, and Los Lobos re-recorded Valens's songs for the soundtrack."
      },
      {
        q: "What was Ritchie Valens's birth name?",
        options: ["Richard Steven Valenzuela", "Ricardo Valens", "Robert Valenzuela"],
        answer: 0,
        fact: "Born Richard Steven Valenzuela in Pacoima on May 13, 1941, he was renamed by Del-Fi owner Bob Keane when he signed in May 1958."
      },
      {
        q: "Which song was the flip side of \"Donna\"?",
        options: ["Come On, Let's Go", "La Bamba", "We Belong Together"],
        answer: 1,
        fact: "\"Donna,\" written for Donna Ludwig, reached number two; its flip side, the Spanish-language folk song \"La Bamba,\" peaked at number 22 in Valens's lifetime."
      },
      {
        q: "What did the Los Lobos soundtrack achieve?",
        options: ["Two weeks at number one, double Platinum in the U.S.", "It charted only in California", "Gold, twenty years later"],
        answer: 0,
        fact: "The album topped the Billboard 200 for two weeks in September 1987 and was certified double Platinum; the title single spent three weeks at number one."
      },
      {
        q: "Who else died in the February 3, 1959 plane crash?",
        options: ["Buddy Holly and the Big Bopper", "Eddie Cochran and Gene Vincent", "Sam Cooke and Otis Redding"],
        answer: 0,
        fact: "Buddy Holly and J.P. \"The Big Bopper\" Richardson died with Valens and pilot Roger Peterson after the Surf Ballroom show in Clear Lake, Iowa — the day the music died."
      }
    ]
  },
  {
    id: "dirty-dancing-wordfind",
    code: "AL1",
    setId: "dirty-dancing",
    type: "wordfind",
    category: "Classic Movies",
    era: "1980s",
    title: "Dirty Dancing Word Find",
    blurb: "Kellerman's is hiding in the grid — hunt down 10 names from the Catskills to the watermelon.",
    badgeSeries: "Kellerman's Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["WATERMELON", "KELLERMAN", "CATSKILLS", "HOUSEMAN", "FRANCES", "SWAYZE", "ORBACH", "JOHNNY", "PENNY", "BABY"],
    factDrops: [
      "Dirty Dancing's soundtrack spent 18 weeks at number one and was certified 14-times Platinum in the United States.",
      "Kellerman's was filmed in two states: Mountain Lake Lodge in Virginia and a former boys' camp on Lake Lure, North Carolina."
    ]
  },
  {
    id: "dirty-dancing-crossword",
    code: "AL2",
    setId: "dirty-dancing",
    type: "crossword",
    category: "Classic Movies",
    era: "1980s",
    title: "Dirty Dancing Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Bergstein to the Ronettes—100% fresh words, different from the word find!",
    badgeSeries: "Kellerman's Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Bill Medley and Jennifer Warnes sang the finale duet, \"(I've Had) The Time of My Life\" — it won the Academy Award, the Golden Globe, and a Grammy.",
    entries: [
      { dir: "D", row: 0, col: 8, answer: "BERGSTEIN", clue: "Screenwriter Eleanor ___, who based Baby on her own Catskills summers" },
      { dir: "A", row: 1, col: 4, answer: "MEDLEY", clue: "Bill ___, who sang the finale duet with Jennifer Warnes" },
      { dir: "D", row: 3, col: 4, answer: "VESTRON", clue: "The home-video company whose film arm, ___ Pictures, made the movie" },
      { dir: "D", row: 3, col: 11, answer: "IENNER", clue: "Music supervisor Jimmy ___, who assembled the soundtrack" },
      { dir: "A", row: 4, col: 1, answer: "RONETTES", clue: "The girl group whose \"Be My Baby\" opens the film" },
      { dir: "D", row: 4, col: 2, answer: "ORTEGA", clue: "Choreographer Kenny ___" },
      { dir: "D", row: 6, col: 3, answer: "CARMEN", clue: "Eric ___, who sang \"Hungry Eyes\"" },
      { dir: "A", row: 7, col: 3, answer: "ARDOLINO", clue: "Director Emile ___, in his feature debut" },
      { dir: "A", row: 8, col: 2, answer: "GROSSINGER", clue: "The real Catskills resort where Bergstein's family summered" },
      { dir: "A", row: 11, col: 0, answer: "WARNES", clue: "Jennifer ___, Medley's duet partner on the Oscar-winning song" }
    ]
  },
  {
    id: "dirty-dancing-quiz",
    code: "AL3",
    setId: "dirty-dancing",
    type: "quiz",
    category: "Classic Movies",
    era: "1980s",
    title: "Dirty Dancing Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Grossinger's to 14-times Platinum. Beat all three for your free PDF!",
    badgeSeries: "Kellerman's Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "In what summer is the film set?",
        options: ["1963", "1969", "1975"],
        answer: 0,
        fact: "The story unfolds at Kellerman's, a Catskills resort, in the summer of 1963 — the last summer before everything changed, as Baby's narration frames it."
      },
      {
        q: "Who wrote the screenplay, from her own childhood summers?",
        options: ["Linda Gottlieb", "Eleanor Bergstein", "Jennifer Grey"],
        answer: 1,
        fact: "Bergstein's family summered at Grossinger's in the Catskills, and she had been a young competitive dancer. Gottlieb produced the film."
      },
      {
        q: "Who played Dr. Jake Houseman, Baby's father?",
        options: ["Jack Weston", "Jerry Orbach", "Max Cantor"],
        answer: 1,
        fact: "Orbach, a Broadway legend later famous as Detective Lennie Briscoe, played the principled doctor. Weston played Max Kellerman; Cantor played Robbie Gould."
      },
      {
        q: "Who sang \"Hungry Eyes\"?",
        options: ["Patrick Swayze", "Bill Medley", "Eric Carmen"],
        answer: 2,
        fact: "Carmen, the former Raspberries frontman, sang \"Hungry Eyes\" into the Top 5. Swayze sang \"She's Like the Wind\"; Medley duetted with Jennifer Warnes on the finale."
      },
      {
        q: "What did the soundtrack album achieve?",
        options: ["18 weeks at number one, 14-times Platinum in the U.S.", "One week at number one, Gold in the U.S.", "It never charted until the stage musical"],
        answer: 0,
        fact: "The album spent 18 weeks atop the Billboard 200, was certified 14-times Platinum by the RIAA, and sold more than 32 million copies worldwide."
      },
      {
        q: "Where was Kellerman's actually filmed?",
        options: ["Grossinger's in the Catskills", "Virginia and North Carolina", "A Hollywood backlot"],
        answer: 1,
        fact: "Mountain Lake Lodge near Pembroke, Virginia, played the resort and lake; a former boys' camp on Lake Lure, North Carolina, supplied the staff cabins and final dance."
      }
    ]
  },
  {
    id: "smokey-and-the-bandit-wordfind",
    code: "AK1",
    setId: "smokey-and-the-bandit",
    type: "wordfind",
    category: "Classic Movies",
    era: "1970s",
    title: "Smokey and the Bandit Word Find",
    blurb: "The whole beer run is hiding in the grid — hunt down 10 names from Texarkana to Atlanta.",
    badgeSeries: "East Bound Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["TEXARKANA", "REYNOLDS", "GLEASON", "TRANSAM", "SNOWMAN", "JUSTICE", "ATLANTA", "BANDIT", "CARRIE", "COORS"],
    factDrops: [
      "Smokey and the Bandit was the second-highest-grossing domestic film of 1977 — only Star Wars earned more.",
      "Jerry Reed did double duty: he played the Snowman and co-wrote and sang the theme, \"East Bound and Down.\""
    ]
  },
  {
    id: "smokey-and-the-bandit-crossword",
    code: "AK2",
    setId: "smokey-and-the-bandit",
    type: "crossword",
    category: "Classic Movies",
    era: "1970s",
    title: "Smokey and the Bandit Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Needham to Kramden—100% fresh words, different from the word find!",
    badgeSeries: "East Bound Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Jackie Gleason's Buford T. Justice was Ralph Kramden in a sheriff's hat — and Gleason had been a movie star too, Oscar-nominated as Minnesota Fats in The Hustler (1961).",
    entries: [
      { dir: "A", row: 5, col: 2, answer: "FELLER", clue: "Dick ___, who co-wrote \"East Bound and Down\" with Jerry Reed" },
      { dir: "D", row: 2, col: 6, answer: "BIGENOS", clue: "Pat McCormick's wealthy bettor, ___ ___ (two words)" },
      { dir: "D", row: 4, col: 3, answer: "NEEDHAM", clue: "Stuntman-turned-director Hal ___, making his directing debut" },
      { dir: "A", row: 6, col: 2, answer: "LEGEND", clue: "Jerry Reed's opening-credits song, \"The ___\"" },
      { dir: "A", row: 8, col: 4, answer: "JUSTIS", clue: "Bill ___, who composed and arranged the score (and made \"Raunchy\")" },
      { dir: "A", row: 7, col: 0, answer: "FRED", clue: "The Snowman's basset hound" },
      { dir: "A", row: 10, col: 0, answer: "KRAMDEN", clue: "Ralph ___, Jackie Gleason's Honeymooners bus driver" },
      { dir: "D", row: 1, col: 5, answer: "HUSTLER", clue: "The ___ (1961), Gleason's Oscar-nominated turn as Minnesota Fats" },
      { dir: "D", row: 0, col: 7, answer: "HUBBARD", clue: "Jerry Reed's birth surname, his songwriting credit" },
      { dir: "D", row: 5, col: 8, answer: "JUNIOR", clue: "Buford T. Justice's son, played by Mike Henry" }
    ]
  },
  {
    id: "smokey-and-the-bandit-quiz",
    code: "AK3",
    setId: "smokey-and-the-bandit",
    type: "quiz",
    category: "Classic Movies",
    era: "1970s",
    title: "Smokey and the Bandit Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a stuntman's debut to second in America. Beat all three for your free PDF!",
    badgeSeries: "East Bound Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What was the Bandit's cargo, and how long did he have?",
        options: ["400 cases of Coors in 28 hours", "200 cases of Coors in 48 hours", "400 cases of Coors in 72 hours"],
        answer: 0,
        fact: "Big Enos and Little Enos bet the Bandit he couldn't haul 400 cases of Coors from Texarkana to Atlanta in 28 hours — Coors wasn't legally sold east of Texas then."
      },
      {
        q: "Who directed the film, in his directing debut?",
        options: ["Hal Needham", "Burt Reynolds", "Robert L. Levy"],
        answer: 0,
        fact: "Legendary stuntman Hal Needham directed his first film from a story he cooked up with Levy; Reynolds, his friend and roommate, agreed to star."
      },
      {
        q: "Who played Sheriff Buford T. Justice?",
        options: ["Jerry Reed", "Jackie Gleason", "Pat McCormick"],
        answer: 1,
        fact: "Gleason — Ralph Kramden of The Honeymooners twenty years earlier — stole the picture as the blustering Texas sheriff. Reed played the Snowman; McCormick played Big Enos."
      },
      {
        q: "Who co-wrote and sang \"East Bound and Down\"?",
        options: ["Bill Justis", "Dick Feller alone", "Jerry Reed"],
        answer: 2,
        fact: "Reed co-wrote it with Dick Feller (credited under Reed's birth name, Jerry Hubbard) and sang it — while also playing the Snowman. Justis composed the score."
      },
      {
        q: "What car did the Bandit drive?",
        options: ["A black-and-gold Pontiac Trans Am", "A red Ford Mustang", "A silver Chevrolet Camaro"],
        answer: 0,
        fact: "The 1977 black-and-gold Special Edition Trans Am became a star itself; Trans Am sales climbed from about 47,000 in 1976 to over 117,000 by 1979."
      },
      {
        q: "How did the film finish at the 1977 box office?",
        options: ["First, ahead of Star Wars", "Second, behind only Star Wars", "Tenth, a sleeper hit"],
        answer: 1,
        fact: "Made for about $4.3 million, it grossed roughly $127 million in North America — the year's number two domestic film, behind only Star Wars."
      }
    ]
  },
  {
    id: "home-improvement-wordfind",
    code: "AJ1",
    setId: "home-improvement",
    type: "wordfind",
    category: "Classic TV",
    era: "1990s",
    title: "Home Improvement Word Find",
    blurb: "The Taylor house is hiding in the grid — hunt down 10 familiar names, from Richardson to Wilson.",
    badgeSeries: "Tool Time Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["RICHARDSON", "HINDMAN", "BORLAND", "BINFORD", "DETROIT", "TAYLOR", "WILSON", "RANDY", "MARK", "JILL"],
    factDrops: [
      "Home Improvement peaked at number two in America in 1993–94 — the same year Tim Allen had the number-one book and a hit movie!",
      "Wilson's full face was never shown in eight seasons — only the top of his head over the fence."
    ]
  },
  {
    id: "home-improvement-crossword",
    code: "AJ2",
    setId: "home-improvement",
    type: "crossword",
    category: "Classic TV",
    era: "1990s",
    title: "Home Improvement Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Finestra to the fence—100% fresh words, different from the word find!",
    badgeSeries: "Tool Time Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Dan Foliart composed the theme, \"Iron John's Rock,\" sampling power-tool sounds and Tim Allen's signature grunt.",
    entries: [
      { dir: "D", row: 1, col: 6, answer: "WILLIAMS", clue: "Co-creator Matt ___" },
      { dir: "D", row: 4, col: 4, answer: "FINESTRA", clue: "Co-creator Carmen ___" },
      { dir: "A", row: 4, col: 4, answer: "FOLIART", clue: "Theme composer Dan ___" },
      { dir: "D", row: 4, col: 10, answer: "TOOLTIME", clue: "Tim's Binford-sponsored show-within-the-show" },
      { dir: "A", row: 5, col: 2, answer: "HEIDI", clue: "Tool Time assistant ___ Keppert, played by Debbe Dunning" },
      { dir: "D", row: 3, col: 7, answer: "LISA", clue: "First Tool Time assistant, played by Pamela Anderson" },
      { dir: "A", row: 6, col: 1, answer: "GRUNT", clue: "Tim's signature sound" },
      { dir: "D", row: 7, col: 7, answer: "FENCE", clue: "Wilson was always hidden behind the backyard ___" },
      { dir: "A", row: 11, col: 3, answer: "HAMMER", clue: "Tool Tim should probably not be trusted with" },
      { dir: "D", row: 5, col: 9, answer: "KEPPERT", clue: "Heidi's surname" }
    ]
  },
  {
    id: "home-improvement-quiz",
    code: "AJ3",
    setId: "home-improvement",
    type: "quiz",
    category: "Classic TV",
    era: "1990s",
    title: "Home Improvement Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from stand-up act to number two in America. Beat all three for your free PDF!",
    badgeSeries: "Tool Time Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Who played Tim Taylor?",
        options: ["Richard Karn", "Tim Allen", "Earl Hindman"],
        answer: 1,
        fact: "The series was built around Allen's stand-up act. Karn played co-host Al Borland and Hindman played Wilson."
      },
      {
        q: "What company sponsored Tool Time?",
        options: ["Binford Tools", "Acme Hardware", "Taylor Tool Co."],
        answer: 0,
        fact: "The fictional Binford Tool Company sponsored Tim's show — and supplied the tools he overpowered."
      },
      {
        q: "Who played Jill Taylor?",
        options: ["Debbe Dunning", "Pamela Anderson", "Patricia Richardson"],
        answer: 2,
        fact: "Richardson replaced Frances Fisher as Jill just days before the pilot taped. Anderson and Dunning played Tool Time assistants Lisa and Heidi."
      },
      {
        q: "What was the show's best Nielsen season ranking?",
        options: ["Number two", "Number sixteen", "Number forty-one"],
        answer: 0,
        fact: "It peaked at number two in the household ratings in 1993–94; some tables rank that season first by total viewers."
      },
      {
        q: "Which son did Jonathan Taylor Thomas play?",
        options: ["Brad", "Randy", "Mark"],
        answer: 1,
        fact: "Thomas played middle son Randy. Zachery Ty Bryan played Brad and Taran Noah Smith played Mark."
      },
      {
        q: "How long did the series run?",
        options: ["6 seasons, 148 episodes", "10 seasons, 236 episodes", "8 seasons, 204 episodes"],
        answer: 2,
        fact: "ABC, September 17, 1991 to May 25, 1999 — ending still in the Top 10, with the Taylors moving their whole house."
      }
    ]
  },
  {
    id: "full-house-wordfind",
    code: "AI1",
    setId: "full-house",
    type: "wordfind",
    category: "Classic TV",
    era: "1990s",
    title: "Full House Word Find",
    blurb: "The Tanner house is hiding in the grid — hunt down 10 familiar names, from Katsopolis to Kimmy.",
    badgeSeries: "Tanner Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["KATSOPOLIS", "GLADSTONE", "STEPHANIE", "MICHELLE", "CAMERON", "SWEETIN", "STAMOS", "TANNER", "KIMMY", "BECKY"],
    factDrops: [
      "Full House finished 71st in its first season — then climbed all the way to number eight in America!",
      "Michelle was played by twins Mary-Kate and Ashley Olsen, alternating in the role."
    ]
  },
  {
    id: "full-house-crossword",
    code: "AI2",
    setId: "full-house",
    type: "crossword",
    category: "Classic TV",
    era: "1990s",
    title: "Full House Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Comet to Mr. Woodchuck—100% fresh words, different from the word find!",
    badgeSeries: "Tanner Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Jesse Frederick performed the theme song, \"Everywhere You Look,\" co-written with Bennett Salvay and creator Jeff Franklin.",
    entries: [
      { dir: "D", row: 1, col: 4, answer: "WOODCHUCK", clue: "Mr. ___, Joey's ventriloquist dummy" },
      { dir: "D", row: 1, col: 10, answer: "DUDE", clue: "\"You got it, ___!\" — Michelle" },
      { dir: "D", row: 2, col: 8, answer: "FRANKLIN", clue: "Creator Jeff ___" },
      { dir: "A", row: 3, col: 8, answer: "RUDE", clue: "\"How ___!\" — Stephanie" },
      { dir: "A", row: 5, col: 2, answer: "COCHRAN", clue: "Jesse's surname in season one, before Katsopolis" },
      { dir: "D", row: 5, col: 2, answer: "COMET", clue: "The Tanner family dog" },
      { dir: "A", row: 7, col: 7, answer: "ELVIS", clue: "Jesse's musical idol, the King" },
      { dir: "D", row: 7, col: 11, answer: "STEVE", clue: "D.J.'s boyfriend ___ Hale" },
      { dir: "A", row: 8, col: 1, answer: "MERCY", clue: "\"Have ___!\" — Jesse" },
      { dir: "A", row: 11, col: 7, answer: "RIPPERS", clue: "Jesse and the ___, his band" }
    ]
  },
  {
    id: "full-house-quiz",
    code: "AI3",
    setId: "full-house",
    type: "quiz",
    category: "Classic TV",
    era: "1990s",
    title: "Full House Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from 71st place to the TGIF flagship. Beat all three for your free PDF!",
    badgeSeries: "Tanner Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Who created Full House?",
        options: ["Jeff Franklin", "Gary David Goldberg", "David Crane and Marta Kauffman"],
        answer: 0,
        fact: "Jeff Franklin created the series for ABC; it premiered September 22, 1987."
      },
      {
        q: "Who played Danny Tanner?",
        options: ["John Stamos", "Bob Saget", "Dave Coulier"],
        answer: 1,
        fact: "Saget was the producers' first choice for widowed dad Danny. Stamos played Jesse and Coulier played Joey. Saget died in 2022 at 65."
      },
      {
        q: "Who played Michelle Tanner?",
        options: ["Jodie Sweetin", "Candace Cameron", "Mary-Kate and Ashley Olsen"],
        answer: 2,
        fact: "The Olsen twins alternated as Michelle. Cameron played D.J. and Sweetin played Stephanie."
      },
      {
        q: "What was the show's best Nielsen season ranking?",
        options: ["Number one", "Number eight", "Number twenty-four"],
        answer: 1,
        fact: "After finishing 71st in season one, it climbed as ABC's TGIF flagship to number eight in 1991–92."
      },
      {
        q: "What morning show did Danny co-host with Becky?",
        options: ["Wake Up, San Francisco", "Good Morning, Tanner House", "The Gab"],
        answer: 0,
        fact: "Danny and Rebecca Donaldson, played by Lori Loughlin, co-hosted Wake Up, San Francisco; Becky later married Jesse."
      },
      {
        q: "How long did the original series run?",
        options: ["8 seasons, 192 episodes", "6 seasons, 148 episodes", "10 seasons, 236 episodes"],
        answer: 0,
        fact: "ABC, September 22, 1987 to May 23, 1995. The sequel Fuller House ran five seasons on Netflix from 2016 to 2020."
      }
    ]
  },
  {
    id: "fresh-prince-wordfind",
    code: "AH1",
    setId: "fresh-prince",
    type: "wordfind",
    category: "Classic TV",
    era: "1990s",
    title: "The Fresh Prince of Bel-Air Word Find",
    blurb: "The mansion is hiding in the grid — hunt down 10 familiar names, from Ribeiro to Geoffrey.",
    badgeSeries: "Bel-Air Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["RIBEIRO", "PARSONS", "CARLTON", "HILARY", "ASHLEY", "GEOFFREY", "PHILIP", "VIVIAN", "JAZZ", "BANKS"],
    factDrops: [
      "The show never cracked the Nielsen Top 10 — it peaked at number sixteen, then outlived almost everything above it!",
      "James Avery's Uncle Phil became one of television's most beloved father figures."
    ]
  },
  {
    id: "fresh-prince-crossword",
    code: "AH2",
    setId: "fresh-prince",
    type: "crossword",
    category: "Classic TV",
    era: "1990s",
    title: "The Fresh Prince of Bel-Air Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from the Borowitzes to the butler—100% fresh words, different from the word find!",
    badgeSeries: "Bel-Air Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Will Smith performed the opening theme, \"Yo Home to Bel-Air,\" telling the whole story before the first scene.",
    entries: [
      { dir: "D", row: 3, col: 6, answer: "ACADEMY", clue: "Bel-Air ___, Will and Carlton's prep school" },
      { dir: "A", row: 5, col: 5, answer: "DANCE", clue: "Carlton's famous move, to Tom Jones" },
      { dir: "D", row: 5, col: 10, answer: "TAXI", clue: "The cab in the opening theme's story" },
      { dir: "D", row: 5, col: 11, answer: "BOROWITZ", clue: "Creators Andy and Susan ___" },
      { dir: "A", row: 6, col: 4, answer: "JUDGE", clue: "Uncle Phil's later job on the bench" },
      { dir: "A", row: 7, col: 4, answer: "FRESH", clue: "Smith's rap name: The ___ Prince" },
      { dir: "A", row: 8, col: 6, answer: "MANSION", clue: "The Banks family home in Bel-Air" },
      { dir: "D", row: 8, col: 8, answer: "NICKY", clue: "The youngest Banks child, born in season three" },
      { dir: "A", row: 9, col: 1, answer: "QUINCY", clue: "Executive producer ___ Jones, who championed Smith" },
      { dir: "A", row: 11, col: 9, answer: "BUTLER", clue: "Geoffrey's job in the Banks household" }
    ]
  },
  {
    id: "fresh-prince-quiz",
    code: "AH3",
    setId: "fresh-prince",
    type: "quiz",
    category: "Classic TV",
    era: "1990s",
    title: "The Fresh Prince of Bel-Air Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from West Philadelphia to the mansion. Beat all three for your free PDF!",
    badgeSeries: "Bel-Air Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Who created The Fresh Prince of Bel-Air?",
        options: ["Andy and Susan Borowitz", "David Crane and Marta Kauffman", "Larry David and Jerry Seinfeld"],
        answer: 0,
        fact: "Andy and Susan Borowitz created the series from a format by Benny Medina and Jeff Pollack, with Quincy Jones executive-producing."
      },
      {
        q: "Who played Uncle Phil?",
        options: ["Alfonso Ribeiro", "James Avery", "Joseph Marcell"],
        answer: 1,
        fact: "James Avery's Philip Banks — lawyer, later judge — was the show's anchor and one of TV's beloved father figures. He died in 2013."
      },
      {
        q: "How many actresses played Aunt Vivian?",
        options: ["One", "Two", "Three"],
        answer: 1,
        fact: "Janet Hubert played Vivian for seasons one through three; Daphne Maxwell Reid took over for seasons four through six."
      },
      {
        q: "What was the show's best Nielsen season ranking?",
        options: ["Number one", "Number five", "Number sixteen"],
        answer: 2,
        fact: "It never cracked the Top 10, peaking at number sixteen in 1992–93 — then became a generational landmark in reruns and streaming."
      },
      {
        q: "Who played Carlton Banks?",
        options: ["Alfonso Ribeiro", "DJ Jazzy Jeff", "Ross Bagley"],
        answer: 0,
        fact: "Ribeiro's preppy Carlton — and his dance to Tom Jones — became a pop-culture signature. DJ Jazzy Jeff played Jazz; Bagley played young Nicky."
      },
      {
        q: "How long did the original series run?",
        options: ["6 seasons, 148 episodes", "10 seasons, 236 episodes", "4 seasons, 97 episodes"],
        answer: 0,
        fact: "NBC, September 10, 1990 to May 20, 1996. A dramatic reimagining, Bel-Air, ran four seasons on Peacock from 2022 to 2025."
      }
    ]
  },
  {
    id: "frasier-wordfind",
    code: "AG1",
    setId: "frasier",
    type: "wordfind",
    category: "Classic TV",
    era: "1990s",
    title: "Frasier Word Find",
    blurb: "Seattle is listening — hunt down 10 familiar names, from Grammer to Mahoney.",
    badgeSeries: "KACL Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["GRAMMER", "MAHONEY", "SEATTLE", "LEEVES", "GILPIN", "DAPHNE", "MARTIN", "DOYLE", "NILES", "MOON"],
    factDrops: [
      "Frasier won 37 Primetime Emmys — a record for a scripted series at the time!",
      "Martin's dog Eddie was played by a Jack Russell named Moose, later succeeded by his son Enzo."
    ]
  },
  {
    id: "frasier-crossword",
    code: "AG2",
    setId: "frasier",
    type: "crossword",
    category: "Classic TV",
    era: "1990s",
    title: "Frasier Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Bulldog to the recliner—100% fresh words, different from the word find!",
    badgeSeries: "KACL Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Kelsey Grammer himself sang the closing theme, \"Tossed Salads and Scrambled Eggs.\"",
    entries: [
      { dir: "D", row: 0, col: 5, answer: "NERVOSA", clue: "Cafe ___, the brothers' coffeehouse" },
      { dir: "A", row: 1, col: 4, answer: "BEBE", clue: "Frasier's formidable agent, ___ Glazer" },
      { dir: "A", row: 4, col: 0, answer: "BULLDOG", clue: "KACL shock jock Bob \"___\" Briscoe" },
      { dir: "D", row: 4, col: 8, answer: "OPERA", clue: "A Crane brothers' night out, often" },
      { dir: "D", row: 5, col: 13, answer: "RECLINER", clue: "Martin's beloved duct-taped chair" },
      { dir: "A", row: 6, col: 4, answer: "CALLER", clue: "Who Frasier is listening to on KACL" },
      { dir: "D", row: 7, col: 10, answer: "LILITH", clue: "Frasier's ex-wife, played by Bebe Neuwirth" },
      { dir: "A", row: 8, col: 7, answer: "MARIS", clue: "Niles's unseen first wife" },
      { dir: "A", row: 10, col: 7, answer: "EDDIE", clue: "Martin's Jack Russell terrier" },
      { dir: "A", row: 12, col: 9, answer: "SHERRY", clue: "A Crane brothers' favorite pour" }
    ]
  },
  {
    id: "frasier-quiz",
    code: "AG3",
    setId: "frasier",
    type: "quiz",
    category: "Classic TV",
    era: "1990s",
    title: "Frasier Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Boston to Seattle and 37 Emmys. Beat all three for your free PDF!",
    badgeSeries: "KACL Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Frasier Crane first became a regular on which sitcom?",
        options: ["Cheers", "Wings", "Taxi"],
        answer: 0,
        fact: "Kelsey Grammer joined Cheers in 1984; when it ended in 1993, Frasier moved home to Seattle and into his own series that fall."
      },
      {
        q: "Who created Frasier?",
        options: ["David Crane and Marta Kauffman", "David Angell, Peter Casey, and David Lee", "Larry David and Jerry Seinfeld"],
        answer: 1,
        fact: "Angell, Casey, and Lee were Cheers writer-producers who had also created Wings."
      },
      {
        q: "What is Frasier's job in Seattle?",
        options: ["Radio call-in psychiatrist at KACL", "Newspaper columnist", "University dean"],
        answer: 0,
        fact: "With producer Roz Doyle screening the calls, Dr. Frasier Crane dispensed advice on KACL — when he wasn't feuding with his brother Niles."
      },
      {
        q: "Who sang the closing theme, \"Tossed Salads and Scrambled Eggs\"?",
        options: ["Mel Torme", "Kelsey Grammer", "David Hyde Pierce"],
        answer: 1,
        fact: "Composer Bruce Miller first imagined Mel Torme; the producers tried Grammer, and his croon made the song his own."
      },
      {
        q: "How many Primetime Emmys did Frasier win?",
        options: ["12", "37", "5"],
        answer: 1,
        fact: "Thirty-seven, including Outstanding Comedy Series five straight years — a scripted-series record at the time."
      },
      {
        q: "How long did the original Frasier run?",
        options: ["11 seasons, 264 episodes", "6 seasons, 144 episodes", "9 seasons, 180 episodes"],
        answer: 0,
        fact: "NBC, September 16, 1993 to May 13, 2004, peaking at number three in the Nielsen ratings in 1998–99."
      }
    ]
  },
  {
    id: "friends-wordfind",
    code: "AF1",
    setId: "friends",
    type: "wordfind",
    category: "Classic TV",
    era: "1990s",
    title: "Friends Word Find",
    blurb: "The orange couch is hiding in the grid — hunt down 10 familiar names, from Tribbiani to Buffay.",
    badgeSeries: "Central Perk Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["TRIBBIANI", "SCHWIMMER", "ANISTON", "KUDROW", "BUFFAY", "RACHEL", "MONICA", "PHOEBE", "JOEY", "ROSS"],
    factDrops: [
      "All ten seasons of Friends finished in the Nielsen Top 10, and season eight reached number one!",
      "Central Perk's Gunther was played by a real barista who knew how to work the espresso machine."
    ]
  },
  {
    id: "friends-crossword",
    code: "AF2",
    setId: "friends",
    type: "crossword",
    category: "Classic TV",
    era: "1990s",
    title: "Friends Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Gunther to the fountain—100% fresh words, different from the word find!",
    badgeSeries: "Central Perk Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "A radio DJ looped the short Friends theme into a full song — and the Rembrandts had to record a complete version.",
    entries: [
      { dir: "D", row: 0, col: 2, answer: "GUNTHER", clue: "Central Perk manager who pined for Rachel" },
      { dir: "D", row: 1, col: 7, answer: "CENTRAL", clue: "___ Perk, the coffeehouse downstairs" },
      { dir: "D", row: 2, col: 10, answer: "PIVOT", clue: "Ross's stairwell couch-moving command" },
      { dir: "D", row: 3, col: 1, answer: "PERK", clue: "Central ___, where the couch always waited" },
      { dir: "D", row: 3, col: 8, answer: "FOUNTAIN", clue: "Opening-credits splash spot, really in Burbank" },
      { dir: "D", row: 3, col: 12, answer: "LOBSTER", clue: "Phoebe's word for a mate for life" },
      { dir: "A", row: 5, col: 0, answer: "BREAK", clue: "Ross and Rachel were on one, allegedly" },
      { dir: "A", row: 6, col: 2, answer: "REMBRANDTS", clue: "Band that performed the theme song" },
      { dir: "A", row: 8, col: 7, answer: "JANICE", clue: "Chandler's on-again girlfriend with the famous laugh" },
      { dir: "A", row: 10, col: 3, answer: "PHALANGE", clue: "Regina ___, Phoebe's alter ego surname" }
    ]
  },
  {
    id: "friends-quiz",
    code: "AF3",
    setId: "friends",
    type: "quiz",
    category: "Classic TV",
    era: "1990s",
    title: "Friends Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the wedding dress to the 52-million-viewer finale. Beat all three for your free PDF!",
    badgeSeries: "Central Perk Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Who created Friends?",
        options: ["David Crane and Marta Kauffman", "Larry David and Jerry Seinfeld", "Gary David Goldberg"],
        answer: 0,
        fact: "Crane and Kauffman, with executive producer Kevin S. Bright, built the show around the years when friends are your family."
      },
      {
        q: "What is the coffeehouse where the gang claims the orange couch?",
        options: ["Central Perk", "Monk's Cafe", "Cafe Nervosa"],
        answer: 0,
        fact: "Central Perk sat downstairs from the apartments — both sets built in Burbank, fountain included."
      },
      {
        q: "Who performed the theme song, \"I'll Be There for You\"?",
        options: ["The Rembrandts", "R.E.M.", "The Bangles"],
        answer: 0,
        fact: "A radio DJ looped the short TV version into a full track, and the Rembrandts recorded a complete version that became a chart hit."
      },
      {
        q: "How did Friends do in the Nielsen ratings?",
        options: ["Top 10 in all ten seasons, number one in season eight", "Cancelled after two seasons", "Never cracked the Top 30"],
        answer: 0,
        fact: "Every season finished in the Top 10, and 2001–02 reached number one — the same season that won the comedy-series Emmy."
      },
      {
        q: "How many people watched the May 6, 2004 finale?",
        options: ["About 12 million", "About 52.5 million", "About 200 million"],
        answer: 1,
        fact: "About 52.5 million American viewers — the most-watched entertainment telecast since the Seinfeld finale."
      },
      {
        q: "In what year did all six friends reunite on the original sets?",
        options: ["2014", "2021", "1999"],
        answer: 1,
        fact: "The unscripted 2021 reunion brought all six back to Central Perk and the apartments for one last gathering."
      }
    ]
  },
  {
    id: "seinfeld-wordfind",
    code: "AE1",
    setId: "seinfeld",
    type: "wordfind",
    category: "Classic TV",
    era: "1990s",
    title: "Seinfeld Word Find",
    blurb: "A booth at Monk's is hiding in the grid — hunt down 10 familiar names, from Costanza to Vandelay.",
    badgeSeries: "Monk's Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["COSTANZA", "VANDELAY", "FESTIVUS", "SEINFELD", "KRAMER", "ELAINE", "GEORGE", "NEWMAN", "JERRY", "BENES"],
    factDrops: [
      "Seinfeld led the Nielsen ratings in seasons six and nine, and quit while it was number one!",
      "Elaine was not in the pilot, and Kramer was called Kessler — the booth took a season to fill."
    ]
  },
  {
    id: "seinfeld-crossword",
    code: "AE2",
    setId: "seinfeld",
    type: "crossword",
    category: "Classic TV",
    era: "1990s",
    title: "Seinfeld Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from shrinkage to sponge-worthy—100% fresh words, different from the word find!",
    badgeSeries: "Monk's Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "\"The Contest\" built a whole episode around a bet it never named — and won Larry David a writing Emmy.",
    entries: [
      { dir: "D", row: 0, col: 3, answer: "SERENITY", clue: "Frank Costanza's blood-pressure mantra word" },
      { dir: "A", row: 1, col: 2, answer: "PEZ", clue: "Candy dispenser that ruins a piano recital" },
      { dir: "D", row: 1, col: 8, answer: "CHRONICLES", clue: "The Seinfeld ___, the pilot's original title" },
      { dir: "A", row: 3, col: 2, answer: "KESSLER", clue: "Kramer's name in the pilot" },
      { dir: "D", row: 3, col: 5, answer: "SHRINKAGE", clue: "Cold-water excuse George offers" },
      { dir: "D", row: 4, col: 1, answer: "MULVA", clue: "Name Jerry cannot remember, rhymes with a body part" },
      { dir: "A", row: 4, col: 7, answer: "WOLFF", clue: "Jonathan ___, slap-bass theme composer" },
      { dir: "A", row: 5, col: 0, answer: "JUNIORMINT", clue: "Candy that lands in a patient's incision" },
      { dir: "A", row: 9, col: 0, answer: "YADAYADA", clue: "Elaine's verbal shortcut, doubled" },
      { dir: "A", row: 11, col: 0, answer: "SPONGEWORTHY", clue: "Elaine's standard for a worthy boyfriend" }
    ]
  },
  {
    id: "seinfeld-quiz",
    code: "AE3",
    setId: "seinfeld",
    type: "quiz",
    category: "Classic TV",
    era: "1990s",
    title: "Seinfeld Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the rejected pilot to the 76-million-viewer finale. Beat all three for your free PDF!",
    badgeSeries: "Monk's Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Who created Seinfeld with Jerry Seinfeld?",
        options: [
          "Larry David",
          "Gary David Goldberg",
          "Reinhold Weege"
        ],
        answer: 0,
        fact: "Larry David ran the writers' room for seven seasons, left, and returned to write the 1998 finale. George Costanza was modeled largely on him."
      },
      {
        q: "Which of the four friends was not in the 1989 pilot?",
        options: [
          "George",
          "Elaine",
          "Kramer"
        ],
        answer: 1,
        fact: "The pilot, The Seinfeld Chronicles, had Jerry, George, and Kramer — called Kessler. Julia Louis-Dreyfus joined as Elaine Benes for the first season proper."
      },
      {
        q: "What real Manhattan diner supplied Monk's Cafe's exterior?",
        options: [
          "Tom's Restaurant",
          "Reggie's",
          "The Royal"
        ],
        answer: 0,
        fact: "Tom's Restaurant at Broadway and West 112th Street was the exterior; the booth itself was a Los Angeles soundstage."
      },
      {
        q: "How did Seinfeld do in the Nielsen ratings?",
        options: [
          "It was cancelled after one season",
          "It led the ratings in seasons six and nine",
          "It never cracked the Top 30"
        ],
        answer: 1,
        fact: "A slow climb: no Top 30 until season four, then first or second every year from 1994 to 1998, quitting at number one."
      },
      {
        q: "What December 23 holiday did Frank Costanza invent?",
        options: [
          "Festivus",
          "Frankmas",
          "Grievance Day"
        ],
        answer: 0,
        fact: "Festivus — an unadorned aluminum pole, the Airing of Grievances, and the Feats of Strength — came from writer Dan O'Keefe's father's real holiday."
      },
      {
        q: "How many people watched the May 14, 1998 finale?",
        options: [
          "About 12 million",
          "About 76 million",
          "About 200 million"
        ],
        answer: 1,
        fact: "About 76.3 million viewers — one of the largest finale audiences in sitcom history, behind only a handful like M*A*S*H and Cheers."
      }
    ]
  },
  {
    id: "alf-wordfind",
    code: "AD1",
    setId: "alf",
    type: "wordfind",
    category: "Classic TV",
    era: "1980s",
    title: "ALF Word Find",
    blurb: "A houseguest from Melmac is hiding in the grid — hunt down 10 familiar names, from Shumway to Ochmonek.",
    badgeSeries: "Melmac Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["SHUMWAY", "MELMAC", "TANNER", "WILLIE", "GORDON", "OCHMONEK", "LUCKY", "BRIAN", "LYNN", "KATE"],
    factDrops: [
      "ALF reached tenth place in the Nielsen ratings in its second season, and the alien became a merchandising phenomenon!",
      "Three puppeteers played ALF in a typical scene — Paul Fusco, Lisa Buckley, and Bob Fappiano on radio-controlled facial movements."
    ]
  },
  {
    id: "alf-crossword",
    code: "AD2",
    setId: "alf",
    type: "crossword",
    category: "Classic TV",
    era: "1980s",
    title: "ALF Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from trap doors to the cliffhanger—100% fresh words, different from the word find!",
    badgeSeries: "Melmac Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "The Tanner living room was built on a platform four feet high, honeycombed with trap doors so ALF could pop up anywhere.",
    entries: [
      { dir: "D", row: 0, col: 9, answer: "GARAGE", clue: "Where the spacecraft crash-landed" },
      { dir: "A", row: 1, col: 4, answer: "RHONDA", clue: "ALF's girlfriend in the animated prequel" },
      { dir: "D", row: 1, col: 6, answer: "ORBIT", clue: "___ Guard, Gordon's Melmac service" },
      { dir: "D", row: 2, col: 3, answer: "FUSCO", clue: "Paul ___, co-creator, voice, and puppeteer" },
      { dir: "D", row: 2, col: 4, answer: "AMBASSADOR", clue: "Title ALF earns at the end of Project: ALF" },
      { dir: "D", row: 3, col: 5, answer: "PUPPETEER", clue: "Lisa Buckley's job under the set" },
      { dir: "A", row: 5, col: 3, answer: "CAPTURED", clue: "What the Alien Task Force finally did in the finale" },
      { dir: "A", row: 7, col: 0, answer: "CLAUSEN", clue: "Alf ___, theme composer" },
      { dir: "A", row: 8, col: 0, answer: "ANIMATED", clue: "ALF: The ___ Series, the Saturday-morning prequel" },
      { dir: "A", row: 9, col: 4, answer: "DELUXE", clue: "___ Edition, the restored 2023 DVD set" }
    ]
  },
  {
    id: "alf-quiz",
    code: "AD3",
    setId: "alf",
    type: "quiz",
    category: "Classic TV",
    era: "1980s",
    title: "ALF Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the crash landing to the cliffhanger. Beat all three for your free PDF!",
    badgeSeries: "Melmac Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What is ALF's real name, and where is he from?",
        options: [
          "Gordon Shumway, of the planet Melmac",
          "Willie Tanner, of Ohio",
          "Neal Ochmonek, of Mars"
        ],
        answer: 0,
        fact: "Willie Tanner nicknamed him ALF, for Alien Life Form, in the pilot. Gordon was in Melmac's Orbit Guard when his home planet was destroyed."
      },
      {
        q: "How was ALF performed in a typical scene?",
        options: [
          "By an actor in a costume, alone",
          "By three puppeteers working from beneath and off the set",
          "By early computer animation"
        ],
        answer: 1,
        fact: "Paul Fusco worked the mouth and right arm and voiced him live, Lisa Buckley ran the left arm, and Bob Fappiano controlled facial movements by radio. The set sat four feet up, full of trap doors."
      },
      {
        q: "Why did the family cat Lucky live in fear?",
        options: [
          "ALF was allergic to cats",
          "On Melmac, cats were a delicacy",
          "Lucky owed ALF money"
        ],
        answer: 1,
        fact: "When Lucky died in season four, ALF adopted kittens to eat, fell for one, and let the Tanners keep it — proof the houseguest had become family."
      },
      {
        q: "How high did ALF climb in the Nielsen ratings?",
        options: [
          "First place, five seasons running",
          "Tenth place in its second season",
          "It never cracked the Top 50"
        ],
        answer: 1,
        fact: "After a 28th-place first season, ALF reached tenth in 1987–88 with an 18.8 rating, spawning two Saturday-morning cartoons and a merchandising wave."
      },
      {
        q: "How did the series end in March 1990?",
        options: [
          "ALF flew home to Melmac",
          "On a cliffhanger, captured by the Alien Task Force",
          "ALF married Rhonda on Earth"
        ],
        answer: 1,
        fact: "'Consider Me Gone' was written as a season cliffhanger. NBC had verbally promised a fifth season, then withdrew, leaving ALF surrounded."
      },
      {
        q: "When did fans finally get the ending?",
        options: [
          "The following fall",
          "In the 1996 TV movie Project: ALF",
          "Never — it is still unresolved"
        ],
        answer: 1,
        fact: "ABC aired Project: ALF on February 17, 1996, picking up in military custody and ending with ALF named ambassador to Earth."
      }
    ]
  },
  {
    id: "different-world-wordfind",
    code: "AC1",
    setId: "different-world",
    type: "wordfind",
    category: "Classic TV",
    era: "1980s",
    title: "A Different World Word Find",
    blurb: "Class is in session at Hillman — hunt down 10 familiar names, from Hardison to Bonet.",
    badgeSeries: "Hillman Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["HARDISON", "WHITLEY", "FREDDIE", "JALEESA", "HILLMAN", "GILBERT", "DENISE", "DWAYNE", "SUMMER", "BONET"],
    factDrops: [
      "A Different World finished second in the Nielsen ratings in its first season, then stayed in the Top 4 for four straight seasons!",
      "Debbie Allen, a Howard University alumna, took over as producer-director in season two and directed 83 of the 144 episodes."
    ]
  },
  {
    id: "different-world-crossword",
    code: "AC2",
    setId: "different-world",
    type: "crossword",
    category: "Classic TV",
    era: "1980s",
    title: "A Different World Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Atlanta research trips to the Netflix sequel—100% fresh words, different from the word find!",
    badgeSeries: "Hillman Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Three singers carried the theme across six seasons: Phoebe Snow, then Aretha Franklin, then Boyz II Men.",
    entries: [
      { dir: "D", row: 0, col: 7, answer: "ATLANTA", clue: "City whose colleges the writers visited each spring" },
      { dir: "D", row: 0, col: 8, answer: "SNOW", clue: "Phoebe ___, season-one theme singer" },
      { dir: "A", row: 2, col: 4, answer: "TAYLOR", clue: "Colonel Bradford ___, ROTC commander" },
      { dir: "A", row: 3, col: 0, answer: "VIRGINIA", clue: "Hillman College's home state" },
      { dir: "A", row: 4, col: 3, answer: "ALLEN", clue: "Debbie ___, producer-director from season two" },
      { dir: "D", row: 4, col: 3, answer: "ARETHA", clue: "___ Franklin, theme singer for seasons two to five" },
      { dir: "D", row: 5, col: 4, answer: "HBCU", clue: "Hillman's kind of college, for short" },
      { dir: "D", row: 5, col: 6, answer: "PRIDE", clue: "Felicia ___, creator of the Netflix sequel" },
      { dir: "A", row: 6, col: 2, answer: "DEBORAH", clue: "Whitley and Dwayne's daughter in the 2026 sequel" },
      { dir: "A", row: 9, col: 2, answer: "GAINES", clue: "Mr. ___, proprietor of the Pit cafeteria" }
    ]
  },
  {
    id: "different-world-quiz",
    code: "AC3",
    setId: "different-world",
    type: "quiz",
    category: "Classic TV",
    era: "1980s",
    title: "A Different World Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Hillman's first semester to its Netflix return. Beat all three for your free PDF!",
    badgeSeries: "Hillman Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where is A Different World set?",
        options: [
          "Hillman College, a fictional historically Black college in Virginia",
          "A Brooklyn high school",
          "A Chicago advertising office"
        ],
        answer: 0,
        fact: "The series premiered September 24, 1987, as a spin-off of The Cosby Show, following Denise Huxtable to her parents' alma mater. It was the first sitcom to immerse America in student life at a historically Black college."
      },
      {
        q: "How did the first season rank in the Nielsen ratings?",
        options: [
          "47th place",
          "Second in America, at a 25.0 rating",
          "It was cancelled after six episodes"
        ],
        answer: 1,
        fact: "Scheduled Thursdays between The Cosby Show and Cheers, it finished second in 1987–88 and stayed in the Top 4 for four straight seasons."
      },
      {
        q: "Who reinvented the show in season two?",
        options: [
          "Debbie Allen, a Howard University alumna who became producer-director",
          "A new network president",
          "The original cast, by voting on scripts"
        ],
        answer: 0,
        fact: "Allen reshaped the writing staff and cast, sent writers to Atlanta each spring to visit Morehouse and Spelman, and directed 83 of the 144 episodes."
      },
      {
        q: "Who sang the opening theme across the six seasons?",
        options: [
          "Only the cast, a cappella",
          "Phoebe Snow, then Aretha Franklin, then Boyz II Men",
          "A different singer every episode"
        ],
        answer: 1,
        fact: "Snow sang season one, Franklin seasons two through five, and Boyz II Men with Terrence Forsythe season six. Cast member Dawnn Lewis co-wrote the song."
      },
      {
        q: "What happened at Whitley's wedding in May 1992?",
        options: [
          "She married Byron Douglas as planned",
          "Dwayne interrupted the ceremony and Whitley chose him at the altar",
          "The wedding was called off by Colonel Taylor"
        ],
        answer: 1,
        fact: "The two-part fifth-season finale 'Save the Best for Last' paid off five seasons of Whitley and Dwayne; season six followed them as newlyweds."
      },
      {
        q: "How did Hillman return in 2026?",
        options: [
          "A Netflix sequel following Whitley and Dwayne's daughter Deborah, renewed for season two",
          "A theatrical movie",
          "It never returned"
        ],
        answer: 0,
        fact: "Created by Felicia Pride with Debbie Allen returning as executive producer and director, the sequel premiered September 24, 2026 — exactly 39 years after the original — and was renewed that October."
      }
    ]
  },
  {
    id: "night-court-wordfind",
    code: "AB1",
    setId: "night-court",
    type: "wordfind",
    category: "Classic TV",
    era: "1980s",
    title: "Night Court Word Find",
    blurb: "Court is in session after dark — hunt down 10 familiar names, from Manhattan to Halop.",
    badgeSeries: "Night Shift Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["MANHATTAN", "CHRISTINE", "ANDERSON", "FIELDING", "SULLIVAN", "ROBINSON", "WARFIELD", "SHANNON", "DIAMOND", "HALOP"],
    factDrops: [
      "Night Court finished its first season 47th in the ratings — then joined NBC's Thursday lineup and climbed to seventh in America two seasons running!",
      "John Larroquette won four straight Emmys for playing Dan Fielding, from 1985 to 1988 — then withdrew his name from the ballot."
    ]
  },
  {
    id: "night-court-crossword",
    code: "AB2",
    setId: "night-court",
    type: "crossword",
    category: "Classic TV",
    era: "1980s",
    title: "Night Court Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from that bass line to the revival—100% fresh words, different from the word find!",
    badgeSeries: "Night Shift Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Jack Elliott composed the bass-heavy Night Court theme, with Ernie Watts on saxophone, over night shots of New York landmarks.",
    entries: [
      { dir: "A", row: 0, col: 0, answer: "WEEGE", clue: "Reinhold ___, creator of the series" },
      { dir: "D", row: 0, col: 0, answer: "WATTS", clue: "Ernie ___, saxophonist on the theme" },
      { dir: "D", row: 0, col: 3, answer: "GAVEL", clue: "The judge's hammer" },
      { dir: "D", row: 2, col: 5, answer: "BAILIFF", clue: "Bull and Roz's job in the courtroom" },
      { dir: "A", row: 4, col: 2, answer: "ELLIOTT", clue: "Jack ___, composer of the theme" },
      { dir: "D", row: 4, col: 2, answer: "EMMY", clue: "Award John Larroquette won four straight years" },
      { dir: "D", row: 4, col: 8, answer: "TORME", clue: "Mel ___, Judge Stone's musical idol" },
      { dir: "D", row: 4, col: 11, answer: "RAUCH", clue: "Melissa ___, Judge Abby Stone in the revival" },
      { dir: "A", row: 6, col: 2, answer: "MAGIC", clue: "Harry's bench-side hobby, tricks included" },
      { dir: "A", row: 8, col: 7, answer: "BENCH", clue: "Where the judge sits" }
    ]
  },
  {
    id: "night-court-quiz",
    code: "AB3",
    setId: "night-court",
    type: "quiz",
    category: "Classic TV",
    era: "1980s",
    title: "Night Court Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the first docket to the revival. Beat all three for your free PDF!",
    badgeSeries: "Night Shift Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where and when did the series take place?",
        options: [
          "A Manhattan arraignment court working the night shift",
          "A small-town courthouse on weekends",
          "A federal court in Washington, D.C."
        ],
        answer: 0,
        fact: "Judge Harry T. Stone presided over Manhattan Criminal Court's overnight arraignment session, where the defendants were as eccentric as the staff. Creator Reinhold Weege had previously written for Barney Miller."
      },
      {
        q: "How did the show climb in the ratings?",
        options: [
          "It was number one from the pilot",
          "From 47th place to seventh in America two seasons running, after joining NBC's Thursday lineup",
          "It never cracked the Top 40"
        ],
        answer: 1,
        fact: "After a 47th-place first season, the move to Thursdays alongside The Cosby Show, Family Ties, and Cheers lifted Night Court to 20th, then 11th, then seventh in both 1986–87 and 1987–88."
      },
      {
        q: "What Emmy streak did John Larroquette achieve as Dan Fielding?",
        options: [
          "Four consecutive wins, 1985 to 1988 — then he withdrew his name",
          "One win in the final season",
          "He was never nominated"
        ],
        answer: 0,
        fact: "Larroquette won Outstanding Supporting Actor in a Comedy Series four straight years and then asked not to be considered in 1989. The series won seven Emmys from 31 nominations."
      },
      {
        q: "Who composed the bass-heavy theme, and who played saxophone on it?",
        options: [
          "Jack Elliott, with Ernie Watts on saxophone",
          "Mel Tormé, with Harry Anderson on saxophone",
          "John Williams, with a full orchestra"
        ],
        answer: 0,
        fact: "Elliott's jazz-influenced theme played over night footage of New York landmarks like the Brooklyn Bridge and the county courthouse — no lyrics needed."
      },
      {
        q: "What sorrow struck the second bailiff seat twice?",
        options: [
          "Both actresses quit over pay",
          "Selma Diamond and then Florence Halop both died of lung cancer during the run",
          "The role was written out after season one"
        ],
        answer: 1,
        fact: "Diamond played Selma Hacker for two seasons and died in 1985; Halop replaced her as Florence Kleiner and died in 1986. Marsha Warfield then played Roz Russell from season four to the end."
      },
      {
        q: "How did the story continue three decades later?",
        options: [
          "A movie sequel in 2005",
          "An NBC revival with Melissa Rauch as Harry's daughter Abby and Larroquette back as Dan, running 2023 to 2025",
          "It never returned in any form"
        ],
        answer: 1,
        fact: "The revival premiered January 17, 2023, with Abby Stone taking her late father's bench and Dan Fielding returning as public defender. It ran three seasons before cancellation in May 2025."
      }
    ]
  },
  {
    id: "family-ties-wordfind",
    code: "AA1",
    setId: "family-ties",
    type: "wordfind",
    category: "Classic TV",
    era: "1980s",
    title: "Family Ties Word Find",
    blurb: "Pull up a Columbus kitchen chair and hunt down 10 familiar names, from Columbus to Elyse.",
    badgeSeries: "Keaton Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["COLUMBUS", "JENNIFER", "MALLORY", "BATEMAN", "YOTHERS", "BONSALL", "KEATON", "STEVEN", "ANDREW", "ELYSE"],
    factDrops: [
      "Family Ties finished its first season 56th in the ratings — then moved behind The Cosby Show on Thursdays and finished second in America two seasons running!",
      "Michael J. Fox won three straight Emmys for playing Alex P. Keaton, in 1986, 1987, and 1988."
    ]
  },
  {
    id: "family-ties-crossword",
    code: "AA2",
    setId: "family-ties",
    type: "crossword",
    category: "Classic TV",
    era: "1980s",
    title: "Family Ties Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Princeton dreams to a good dog named Ubu—100% fresh words, different from the word find!",
    badgeSeries: "Keaton Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "For about three and a half months in 1985, Michael J. Fox filmed Family Ties by day and Back to the Future at night, sleeping only a few hours between.",
    entries: [
      { dir: "D", row: 0, col: 0, answer: "EMMY", clue: "Award Michael J. Fox won three straight years for Alex" },
      { dir: "D", row: 0, col: 4, answer: "WILLIAMS", clue: "Deniece ___, who sang the theme with Johnny Mathis" },
      { dir: "A", row: 1, col: 0, answer: "MATHIS", clue: "Johnny ___, the theme's male singer" },
      { dir: "D", row: 2, col: 6, answer: "UBU", clue: "Gary David Goldberg's dog: 'Sit, ___, sit. Good dog.'" },
      { dir: "D", row: 2, col: 8, answer: "PRINCETON", clue: "University that rejected Alex, to his devastation" },
      { dir: "A", row: 3, col: 2, answer: "GOLDBERG", clue: "Gary David ___, creator of the series" },
      { dir: "A", row: 5, col: 0, answer: "POLLAN", clue: "Tracy ___, Ellen on screen and Fox's wife off screen" },
      { dir: "A", row: 7, col: 0, answer: "HANKS", clue: "Tom ___, who played Uncle Ned in early episodes" },
      { dir: "A", row: 7, col: 7, answer: "REAGAN", clue: "President whose era Alex admired" },
      { dir: "A", row: 9, col: 4, answer: "WITHOUTUS", clue: "Theme song title, in two words" }
    ]
  },
  {
    id: "family-ties-quiz",
    code: "AA3",
    setId: "family-ties",
    type: "quiz",
    category: "Classic TV",
    era: "1980s",
    title: "Family Ties Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from Columbus to the New York goodbye. Beat all three for your free PDF!",
    badgeSeries: "Keaton Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What was the show's central generational flip?",
        options: [
          "Conservative parents raising liberal children",
          "Ex-hippie liberal parents raising a young Republican son",
          "Grandparents raising their grandchildren"
        ],
        answer: 1,
        fact: "Steven and Elyse Keaton were former 1960s hippies; their son Alex P. Keaton was an earnest young Republican who idolized business success. Creator Gary David Goldberg played both sides with affection."
      },
      {
        q: "How did the series do in the ratings at its peak?",
        options: [
          "It was cancelled after one season",
          "Second in America two seasons running, behind only The Cosby Show",
          "It never cracked the Top 30"
        ],
        answer: 1,
        fact: "After finishing 56th and 42nd in its first two seasons, the show moved to Thursdays behind Cosby and finished second in 1985–86 (30.0) and 1986–87 (32.7)."
      },
      {
        q: "Who sang the theme, 'Without Us,' for most of the run?",
        options: [
          "Johnny Mathis and Deniece Williams",
          "Michael J. Fox and Justine Bateman",
          "Dennis Tufano and Mindy Sterling, all seven seasons"
        ],
        answer: 0,
        fact: "Jeff Barry and Tom Scott wrote the theme. Tufano and Sterling sang the first ten episodes; Mathis and Williams took over from episode eleven and sang it for the rest of the series."
      },
      {
        q: "What punishing schedule did Michael J. Fox keep in early 1985?",
        options: [
          "Two sitcoms at once",
          "Family Ties by day and Back to the Future at night",
          "A Broadway play between tapings"
        ],
        answer: 1,
        fact: "Cast as Marty McFly after filming had begun, Fox shot the sitcom by day and the movie at night for about three and a half months, sleeping only a few hours between."
      },
      {
        q: "Who played Alex's girlfriend Ellen — and what happened off screen?",
        options: [
          "Courteney Cox, who became his sister-in-law",
          "Tracy Pollan, who married Fox in 1988",
          "Geena Davis, who directed the finale"
        ],
        answer: 1,
        fact: "Pollan played Ellen Reed in the 1985–86 season, fell in love with Fox on the set, and married him in 1988. Courteney Cox played a later girlfriend, Lauren."
      },
      {
        q: "How did the series end in 1989?",
        options: [
          "The Keatons moved to California",
          "Alex took a job in New York and left the Columbus house",
          "Steven and Elyse retired to a commune"
        ],
        answer: 1,
        fact: "In the hour-long finale on May 14, 1989, Alex accepted a job with a New York bank. The cast reportedly started taping late because everyone kept crying through their makeup."
      }
    ]
  },
  {
    id: "golden-girls-wordfind",
    code: "Z1",
    setId: "golden-girls",
    type: "wordfind",
    category: "Classic TV",
    era: "1980s",
    title: "The Golden Girls Word Find",
    blurb: "Pull up a kitchen chair and hunt down 10 familiar names, from Devereaux to the lanai.",
    badgeSeries: "Cheesecake Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["DEVEREAUX", "PETRILLO", "ZBORNAK", "BLANCHE", "DOROTHY", "NYLUND", "SOPHIA", "MIAMI", "LANAI", "ROSE"],
    factDrops: [
      "Estelle Getty played Dorothy's eighty-year-old mother Sophia — yet Getty was about a year younger than Bea Arthur, her on-screen daughter!",
      "The Golden Girls ranked in the Nielsen Top 10 for six of its seven seasons, anchoring NBC's Saturday night."
    ]
  },
  {
    id: "golden-girls-crossword",
    code: "Z2",
    setId: "golden-girls",
    type: "crossword",
    category: "Classic TV",
    era: "1980s",
    title: "The Golden Girls Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Shady Pines to St. Olaf—100% fresh words, different from the word find!",
    badgeSeries: "Cheesecake Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "All four Golden Girls won Emmy Awards — Betty White, Rue McClanahan, and Bea Arthur for lead actress in consecutive years, and Estelle Getty for supporting actress.",
    entries: [
      { dir: "D", row: 0, col: 1, answer: "EMMY", clue: "Award all four stars won for the show" },
      { dir: "A", row: 1, col: 1, answer: "MILES", clue: "Rose's steady boyfriend, ___ Webber" },
      { dir: "D", row: 1, col: 5, answer: "SICILY", clue: "Island where Sophia was born" },
      { dir: "D", row: 2, col: 7, answer: "HARRIS", clue: "Susan ___, creator of the series" },
      { dir: "D", row: 2, col: 10, answer: "CHEESECAKE", clue: "Late-night kitchen-table dessert" },
      { dir: "D", row: 5, col: 3, answer: "PALACE", clue: "The Golden ___, sequel where the girls ran a hotel" },
      { dir: "A", row: 6, col: 1, answer: "SHADYPINES", clue: "Retirement home Sophia left after it burned down" },
      { dir: "D", row: 6, col: 1, answer: "STOLAF", clue: "Rose's Minnesota hometown, in two words" },
      { dir: "A", row: 9, col: 1, answer: "LUCAS", clue: "Blanche's uncle, whom Dorothy married in the finale" },
      { dir: "A", row: 9, col: 8, answer: "STAN", clue: "Dorothy's ex-husband, forever arriving in a toupee" }
    ]
  },
  {
    id: "golden-girls-quiz",
    code: "Z3",
    setId: "golden-girls",
    type: "quiz",
    category: "Classic TV",
    era: "1980s",
    title: "The Golden Girls Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the lanai to the last cheesecake. Beat all three for your free PDF!",
    badgeSeries: "Cheesecake Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did the four women end up sharing Blanche's Miami house?",
        options: [
          "They were sisters who inherited it",
          "Dorothy and Rose answered Blanche's room-for-rent ad, then Sophia moved in after Shady Pines burned down",
          "They met on a cruise and bought it together"
        ],
        answer: 1,
        fact: "Blanche owned the house. Dorothy and Rose answered her grocery-store bulletin-board ad a year before the series began, and Dorothy's mother Sophia joined them in the pilot after the Shady Pines retirement home burned down."
      },
      {
        q: "What was unusual about Estelle Getty playing Dorothy's mother?",
        options: [
          "She was about a year younger than Bea Arthur, who played her daughter",
          "She had never acted before",
          "She was actually Bea Arthur's mother"
        ],
        answer: 0,
        fact: "Getty, born in July 1923, was about a year younger than Arthur, born in May 1922. Heavy aging makeup, thick glasses, and a white wig turned the 62-year-old Getty into eighty-year-old Sophia."
      },
      {
        q: "Who wrote and first recorded the theme, 'Thank You for Being a Friend'?",
        options: [
          "Cynthia Fee, for the show in 1985",
          "Andrew Gold, on his 1978 album",
          "Bette Midler, as a single"
        ],
        answer: 1,
        fact: "Andrew Gold wrote and recorded the song for his 1978 album All This and Heaven Too, reaching No. 25 on the Billboard Hot 100. Cynthia Fee recorded the cover version that opened every episode."
      },
      {
        q: "What happened to Coco, the live-in cook in the pilot?",
        options: [
          "He got his own spin-off",
          "He married Blanche",
          "He vanished after one episode once Sophia moved in permanently"
        ],
        answer: 2,
        fact: "Charles Levin played Coco in the pilot. When Sophia became a permanent resident instead of an occasional visitor, there was no room left for a fifth housemate, and Coco was never seen again."
      },
      {
        q: "How did the series do in the ratings?",
        options: [
          "It was cancelled after one season",
          "Top 10 for six of its seven seasons, peaking at fourth place",
          "It never cracked the Top 30"
        ],
        answer: 1,
        fact: "The Golden Girls ranked seventh in season one, fifth in season two with its highest rating of 24.5, and fourth in 1987–88 — six straight seasons in the Nielsen Top 10 anchoring NBC's Saturday night."
      },
      {
        q: "Why did the show end in 1992, and how?",
        options: [
          "NBC cancelled it; the house was sold in the finale",
          "Bea Arthur chose to leave; Dorothy married Blanche's uncle Lucas",
          "The cast retired together to Shady Pines"
        ],
        answer: 1,
        fact: "Arthur decided seven seasons was enough. In the hour-long finale on May 9, 1992, Dorothy married Lucas Hollingsworth, played by Leslie Nielsen, while Sophia stayed in Miami. About 27.2 million viewers watched."
      }
    ]
  },
  {
    id: "cheers-wordfind",
    code: "Y1",
    setId: "cheers",
    type: "wordfind",
    category: "Classic TV",
    era: "1980s",
    title: "Cheers Word Find",
    blurb: "Pull up a stool and hunt down 10 familiar names, from Chambers to Norm.",
    badgeSeries: "Beacon Hill Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["CHAMBERS", "REBECCA", "FRASIER", "MALONE", "LILITH", "CARLA", "WOODY", "CLIFF", "COACH", "NORM"],
    factDrops: [
      "Cheers finished its first season 74th in the ratings — near last place. NBC renewed it anyway, and it reached number one in 1990–91!",
      "The bar exterior is Boston's real Bull & Finch Pub on Beacon Hill. Its owner let the producers use it for a fee reported as one dollar!"
    ]
  },
  {
    id: "cheers-crossword",
    code: "Y2",
    setId: "cheers",
    type: "crossword",
    category: "Classic TV",
    era: "1980s",
    title: "Cheers Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Beacon Hill to Seattle—100% fresh words, different from the word find!",
    badgeSeries: "Beacon Hill Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Cheers earned 117 Emmy nominations and won 28 awards, including Outstanding Comedy Series four times — after nearly being cancelled in last place.",
    entries: [
      { dir: "D", row: 0, col: 4, answer: "BURROWS", clue: "James ___, co-creator who directed most episodes" },
      { dir: "D", row: 1, col: 1, answer: "BASEBALL", clue: "Sam Malone's former profession, on the pitcher's mound" },
      { dir: "A", row: 2, col: 0, answer: "WAITRESS", clue: "Diane's and Carla's job at the bar" },
      { dir: "D", row: 3, col: 8, answer: "PORTNOY", clue: "Gary ___, who wrote and sang the theme" },
      { dir: "A", row: 4, col: 0, answer: "BEACON", clue: "___ Hill, the Boston neighborhood of the real pub" },
      { dir: "A", row: 4, col: 7, answer: "BOSTON", clue: "City where everybody knows your name" },
      { dir: "D", row: 5, col: 6, answer: "MAILMAN", clue: "Cliff Clavin's job with the Postal Service" },
      { dir: "A", row: 6, col: 4, answer: "SEATTLE", clue: "City Frasier moved to for his spin-off" },
      { dir: "A", row: 9, col: 5, answer: "EMMY", clue: "Award the show won 28 times" },
      { dir: "A", row: 11, col: 4, answer: "FINCH", clue: "Bull & ___ Pub, the real bar in the opening credits" }
    ]
  },
  {
    id: "cheers-quiz",
    code: "Y3",
    setId: "cheers",
    type: "quiz",
    category: "Classic TV",
    era: "1980s",
    title: "Cheers Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from last place to last call. Beat all three for your free PDF!",
    badgeSeries: "Beacon Hill Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did Cheers finish in the ratings in its first season?",
        options: [
          "Number one",
          "74th, near last place",
          "Just outside the Top 10"
        ],
        answer: 1,
        fact: "The 1982–83 season finished 74th, and one fall week Cheers ranked last among measured shows. Critics loved it, NBC renewed it, and by 1990–91 it was the number-one show in America."
      },
      {
        q: "What real Boston pub appears in the opening credits?",
        options: [
          "The Bull & Finch Pub",
          "The Regal Beagle",
          "Arnold's Drive-In"
        ],
        answer: 0,
        fact: "The Bull & Finch, in the basement of the Hampshire House at 84 Beacon Street on Beacon Hill, lent its exterior for a fee reported as one dollar. The interior was a Hollywood soundstage set. In 2002 the pub officially became Cheers Beacon Hill."
      },
      {
        q: "Who wrote and sang the Cheers theme, 'Where Everybody Knows Your Name'?",
        options: [
          "Joe Raposo",
          "Gary Portnoy, with Judy Hart-Angelo",
          "Sonny Curtis"
        ],
        answer: 1,
        fact: "Gary Portnoy and Judy Hart-Angelo wrote the theme after several rejected attempts, and Portnoy recorded the vocal himself on August 13, 1982. It earned an Emmy nomination and topped theme-song lists for decades."
      },
      {
        q: "Why did Coach leave the show, and who took his place behind the bar?",
        options: [
          "Coach retired; Frasier became bartender",
          "Nicholas Colasanto died in 1985; Woody Harrelson joined as Woody Boyd",
          "Coach moved away; Rebecca took over the bar"
        ],
        answer: 1,
        fact: "Nicholas Colasanto, who played Coach Ernie Pantusso, died in February 1985. Woody Harrelson joined in season four as Woody Boyd, the naive Indiana bartender Coach had recommended."
      },
      {
        q: "What happened when Shelley Long left after season five?",
        options: [
          "The show was cancelled",
          "Diane was recast with a new actress",
          "Kirstie Alley arrived as manager Rebecca Howe, and the show later hit number one"
        ],
        answer: 2,
        fact: "Long left in 1987. Rather than recast Diane, the producers changed the chemistry: Kirstie Alley's ambitious Rebecca Howe resisted Sam, and Cheers reached number one in 1990–91."
      },
      {
        q: "Which regular got his own eleven-season spin-off when Cheers ended?",
        options: [
          "Norm Peterson",
          "Dr. Frasier Crane, who moved to Seattle",
          "Cliff Clavin"
        ],
        answer: 1,
        fact: "Kelsey Grammer's Frasier Crane, introduced in 1984 as a temporary annoyance, moved to Seattle for Frasier in 1993. It ran another eleven seasons, and Grammer played the role for twenty years in all."
      }
    ]
  },
  {
    id: "threes-company-wordfind",
    code: "X1",
    setId: "threes-company",
    type: "wordfind",
    category: "Classic TV",
    era: "1970s",
    title: "Three's Company Word Find",
    blurb: "Knock on Apartment 201's door and hunt down 10 familiar names, from Chrissy to Furley.",
    badgeSeries: "Regal Beagle Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["CHRISSY", "TRIPPER", "RITTER", "SOMERS", "FURLEY", "JANET", "ROPER", "LARRY", "CINDY", "TERRI"],
    factDrops: [
      "It took three pilots to get Three's Company on the air — the third one, taped in January 1977, finally convinced ABC!",
      "The six-episode spring tryout in 1977 finished 11th in the ratings for the entire season. ABC renewed it in a hurry!"
    ]
  },
  {
    id: "threes-company-crossword",
    code: "X2",
    setId: "threes-company",
    type: "crossword",
    category: "Classic TV",
    era: "1970s",
    title: "Three's Company Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from a British flat to Jack's Bistro—100% fresh words, different from the word find!",
    badgeSeries: "Regal Beagle Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Joe Raposo, beloved for his Sesame Street music, composed the Three's Company theme. The cast tried singing it themselves first — it did not go well.",
    entries: [
      { dir: "D", row: 0, col: 7, answer: "SANTAMONICA", clue: "Beachside California city where Apartment 201 sits" },
      { dir: "A", row: 1, col: 0, answer: "REGALBEAGLE", clue: "Neighborhood pub where misunderstandings went public" },
      { dir: "A", row: 1, col: 10, answer: "EMMY", clue: "Award John Ritter won in 1984 for playing Jack" },
      { dir: "D", row: 3, col: 8, answer: "BRITISH", clue: "Man About the House, the original series, was ___" },
      { dir: "A", row: 4, col: 6, answer: "FARCE", clue: "Comedy style built on doors and misunderstandings" },
      { dir: "D", row: 5, col: 11, answer: "RAPOSO", clue: "Joe ___, Sesame Street composer of the theme" },
      { dir: "A", row: 6, col: 4, answer: "PILOT", clue: "It took three of these to get the show on ABC" },
      { dir: "A", row: 8, col: 6, answer: "BISTRO", clue: "Jack's ___ , the French restaurant he finally owns" },
      { dir: "A", row: 9, col: 7, answer: "CHEF", clue: "Jack's profession, from student to restaurant owner" },
      { dir: "A", row: 10, col: 6, answer: "LANDLORD", clue: "Mr. Roper, then Mr. Furley, held this job" }
    ]
  },
  {
    id: "threes-company-quiz",
    code: "X3",
    setId: "threes-company",
    type: "quiz",
    category: "Classic TV",
    era: "1970s",
    title: "Three's Company Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from three pilots to a wedding goodbye. Beat all three for your free PDF!",
    badgeSeries: "Regal Beagle Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Three's Company was adapted from which British sitcom?",
        options: [
          "Man About the House",
          "Till Death Us Do Part",
          "Steptoe and Son"
        ],
        answer: 0,
        fact: "Brian Cooke and Johnnie Mortimer's Man About the House had a young chef sharing a London flat with two women. Don Nicholl, Michael Ross, and Bernie West moved it to Santa Monica and rebuilt it as farce."
      },
      {
        q: "Where do Janet and Chrissy find Jack in the first episode?",
        options: [
          "Hiding in the closet",
          "Asleep in their bathtub after a party",
          "Locked out on the balcony"
        ],
        answer: 1,
        fact: "Culinary student Jack Tripper crashed their roommate Eleanor's going-away party and was discovered the next morning in the bathtub — just as the apartment needed a third roommate to help with rent."
      },
      {
        q: "Who composed the Three's Company theme music?",
        options: [
          "Frank De Vol",
          "Sonny Curtis",
          "Joe Raposo"
        ],
        answer: 2,
        fact: "Joe Raposo, famous for Sesame Street and The Electric Company, composed the theme with lyrics by producer Don Nicholl. The cast tried singing it themselves first; session singers Ray Charles and Julia Rinker recorded the famous version."
      },
      {
        q: "Who replaced the Ropers as the roommates' landlord in 1979?",
        options: [
          "Ralph Furley, played by Don Knotts",
          "Larry Dallas, played by Richard Kline",
          "Frank Angelino, played by Jordan Charney"
        ],
        answer: 0,
        fact: "Norman Fell and Audra Lindley left for their own spin-off, The Ropers. Don Knotts arrived as flamboyant building manager Ralph Furley, whose brother Bart now owned the building — so the roommates' fib had to continue."
      },
      {
        q: "Why did Suzanne Somers leave the show in 1981?",
        options: [
          "She moved to a spin-off of her own",
          "A contract dispute after she asked for pay matching her co-star's",
          "The writers ran out of Chrissy stories"
        ],
        answer: 1,
        fact: "Earning about $30,000 an episode on a huge hit, Somers asked for a raise to match John Ritter's reported salary plus a profit share; the exact figures were disputed. ABC offered a small increase, Chrissy was reduced to brief phone calls from Fresno in season five, and her contract was not renewed."
      },
      {
        q: "How does the series end in the 1984 finale?",
        options: [
          "Jack and Janet get married",
          "The building is sold and everyone is evicted",
          "Janet marries, Terri moves to Hawaii, and Jack moves in with his girlfriend Vicky"
        ],
        answer: 2,
        fact: "In 'Friends and Lovers' on September 18, 1984, Janet married Phillip Dawson, Terri left for Hawaii, and Jack moved above his bistro with Vicky — leading into the spin-off Three's a Crowd. Ritter won his Emmy that same year."
      }
    ]
  },
  {
    id: "brady-bunch-wordfind",
    code: "W1",
    setId: "brady-bunch",
    type: "wordfind",
    category: "Classic TV",
    era: "1970s",
    title: "The Brady Bunch Word Find",
    blurb: "Step into the nine-box grid and hunt down 10 familiar names, from Lookinland to Reed.",
    badgeSeries: "Bunch Grid Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["LOOKINLAND", "MCCORMICK", "HENDERSON", "WILLIAMS", "KNIGHT", "MARCIA", "PLUMB", "OLSEN", "DAVIS", "REED"],
    factDrops: [
      "The Brady house exterior was a real home in Studio City — the famous staircase and kitchen were Paramount soundstage sets!",
      "The Brady Bunch never cracked the Nielsen Top 30, peaking at 31st in 1971–72. Reruns made it immortal!"
    ]
  },
  {
    id: "brady-bunch-crossword",
    code: "W2",
    setId: "brady-bunch",
    type: "crossword",
    category: "Classic TV",
    era: "1970s",
    title: "The Brady Bunch Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Sherwood Schwartz to syndication—100% fresh words, different from the word find!",
    badgeSeries: "Bunch Grid Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "The series entered syndication in September 1975, and after-school reruns made the Bradys far more famous than prime time ever had.",
    entries: [
      { dir: "D", row: 0, col: 10, answer: "PARAMOUNT", clue: "Studio whose Stage 5 held the Brady interiors" },
      { dir: "D", row: 0, col: 12, answer: "STAIRCASE", clue: "Open ___ in the Brady living room, recreated by HGTV" },
      { dir: "D", row: 1, col: 3, answer: "BLENDED", clue: "Kind of family Mike and Carol formed, new to 1969 TV" },
      { dir: "A", row: 1, col: 6, answer: "SCHWARTZ", clue: "Sherwood ___, creator of the Bradys and Gilligan's Island" },
      { dir: "A", row: 3, col: 7, answer: "HAWAII", clue: "Where a cursed tiki idol awaited the boys in 1972" },
      { dir: "D", row: 3, col: 8, answer: "ARCHITECT", clue: "Mike Brady's profession — he designed the house" },
      { dir: "A", row: 7, col: 0, answer: "SYNDICATION", clue: "Rerun afterlife that made the Bradys famous after 1975" },
      { dir: "D", row: 7, col: 6, answer: "ALICE", clue: "Housekeeper Nelson, played by Ann B. Davis" },
      { dir: "A", row: 9, col: 4, answer: "OLIVER", clue: "Young cousin added late in season five" },
      { dir: "A", row: 11, col: 8, answer: "TIGER", clue: "The Brady family dog" }
    ]
  },
  {
    id: "brady-bunch-quiz",
    code: "W3",
    setId: "brady-bunch",
    type: "quiz",
    category: "Classic TV",
    era: "1970s",
    title: "The Brady Bunch Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a newspaper statistic to a renovated house. Beat all three for your free PDF!",
    badgeSeries: "Bunch Grid Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Creator Sherwood Schwartz had already created which other Retro Dial favorite?",
        options: [
          "Gilligan's Island",
          "Bewitched",
          "The Beverly Hillbillies"
        ],
        answer: 0,
        fact: "Schwartz created Gilligan's Island before reading a Los Angeles Times statistic in 1966 — about 30 percent of marriages included children from a previous marriage — and building The Brady Bunch around a blended family."
      },
      {
        q: "What did Schwartz originally want Carol Brady to be?",
        options: [
          "A widow",
          "A divorcée",
          "Never married"
        ],
        answer: 1,
        fact: "Schwartz wanted Carol divorced; ABC objected and preferred a widow. The compromise was silence — the series never reveals what happened to Carol's first husband."
      },
      {
        q: "Who composed the music for the Brady Bunch theme?",
        options: [
          "Sonny Curtis",
          "Frank De Vol",
          "Vic Mizzy"
        ],
        answer: 1,
        fact: "Schwartz wrote the lyrics and Frank De Vol composed the music. Session singers performed the theme in season one; the six Brady kids sang it themselves from season two onward."
      },
      {
        q: "In 'The Subject Was Noses,' what hits Marcia in the face?",
        options: [
          "A football",
          "A tiki idol",
          "A wedding cake"
        ],
        answer: 0,
        fact: "Marcia breaks a date with kind Charlie to go out with Doug Simpson, takes a football to the nose from her brothers, and Doug promptly breaks their date. The episode aired February 9, 1973."
      },
      {
        q: "Why was Cousin Oliver added late in season five?",
        options: [
          "To replace Greg",
          "To win back younger viewers as the Brady kids grew up",
          "Because Alice left"
        ],
        answer: 1,
        fact: "Schwartz hoped a young child, played by Robbie Rist, would refresh the show for younger audiences. It did not save the series — ABC cancelled it in 1974 after five seasons and 117 episodes."
      },
      {
        q: "What did HGTV do with the Brady house in 2019?",
        options: [
          "Demolished it",
          "Turned it into a hotel",
          "Recreated the TV set interiors inside the real exterior house, with all six Brady kids helping"
        ],
        answer: 2,
        fact: "HGTV bought the Studio City house used for exterior shots, then A Very Brady Renovation reunited all six actors who played the Brady kids to rebuild the Paramount set interiors — staircase, kitchen, and Jack-and-Jill bathroom — inside it."
      }
    ]
  },
  {
    id: "mary-tyler-moore-wordfind",
    code: "V1",
    setId: "mary-tyler-moore",
    type: "wordfind",
    category: "Classic TV",
    era: "1970s",
    title: "The Mary Tyler Moore Show Word Find",
    blurb: "Head to the WJM newsroom and hunt down 10 familiar names, from Morgenstern to Grant.",
    badgeSeries: "WJM Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["MORGENSTERN", "LINDSTROM", "SLAUGHTER", "GEORGETTE", "RICHARDS", "PHYLLIS", "BAXTER", "NIVENS", "GRANT", "RHODA"],
    factDrops: [
      "Mary Richards was originally going to be a divorcée — CBS feared viewers would think Mary Tyler Moore had divorced Rob Petrie!",
      "Minneapolis put up a bronze statue of Mary's hat toss in 2002, near the corner where the opening was filmed, and Moore came to dedicate it!"
    ]
  },
  {
    id: "mary-tyler-moore-crossword",
    code: "V2",
    setId: "mary-tyler-moore",
    type: "crossword",
    category: "Classic TV",
    era: "1970s",
    title: "The Mary Tyler Moore Show Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from the hat toss to Chuckles the Clown—100% fresh words, different from the word find!",
    badgeSeries: "WJM Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "The MTM Enterprises kitten was named Mimsie. She would not meow on cue, so the crew used reversed footage with a dubbed meow.",
    entries: [
      { dir: "A", row: 0, col: 0, answer: "HATTOSS", clue: "Opening-credits move that became a Minneapolis statue" },
      { dir: "D", row: 0, col: 3, answer: "TINKER", clue: "Grant ___, Moore's husband and MTM co-founder" },
      { dir: "A", row: 2, col: 1, answer: "MINNEAPOLIS", clue: "City Mary moves to for her new life" },
      { dir: "D", row: 2, col: 11, answer: "SPUNK", clue: "Quality Lou claims to hate in the pilot" },
      { dir: "D", row: 4, col: 9, answer: "BROOKS", clue: "James L. ___, co-creator of the series" },
      { dir: "A", row: 5, col: 2, answer: "PRODUCER", clue: "Mary's job at WJM: associate ___" },
      { dir: "D", row: 5, col: 7, answer: "CURTIS", clue: "Sonny ___, who wrote and performed the theme" },
      { dir: "A", row: 7, col: 3, answer: "NEWSROOM", clue: "WJM workplace that became Mary's second family" },
      { dir: "A", row: 9, col: 6, answer: "MIMSIE", clue: "Kitten in the MTM Enterprises logo" },
      { dir: "A", row: 10, col: 0, answer: "CHUCKLES", clue: "WJM clown whose funeral Mary could not survive straight-faced" }
    ]
  },
  {
    id: "mary-tyler-moore-quiz",
    code: "V3",
    setId: "mary-tyler-moore",
    type: "quiz",
    category: "Classic TV",
    era: "1970s",
    title: "The Mary Tyler Moore Show Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a network fight to a group hug. Beat all three for your free PDF!",
    badgeSeries: "WJM Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What was Mary Richards originally going to be?",
        options: [
          "A recently divorced 30-year-old",
          "A married mother of three",
          "A former child star"
        ],
        answer: 0,
        fact: "James L. Brooks and Allan Burns envisioned Mary as a divorcée starting over. CBS objected — executives feared viewers would think Mary Tyler Moore had divorced Rob Petrie — so Mary arrived in Minneapolis after a broken engagement instead, still single and supporting herself."
      },
      {
        q: "What job does Lou Grant give Mary in the pilot?",
        options: [
          "Weather girl",
          "Associate producer of the Six O'Clock News",
          "Station manager"
        ],
        answer: 1,
        fact: "Mary applied for a secretarial job at WJM-TV, the lowest-rated station in Minneapolis, and Lou hired her as associate producer — right after telling her she had spunk and that he hated spunk."
      },
      {
        q: "Who wrote and performed the theme, 'Love Is All Around'?",
        options: [
          "Sonny Curtis",
          "James L. Brooks",
          "Mary Tyler Moore"
        ],
        answer: 0,
        fact: "Sonny Curtis wrote and performed the opening theme, played over Mary arriving in Minneapolis and tossing her hat into the air at Seventh Street and Nicollet Mall."
      },
      {
        q: "What happens to Mary in 'Chuckles Bites the Dust'?",
        options: [
          "She is promoted to producer",
          "She cannot stop laughing at Chuckles the Clown's funeral",
          "She quits WJM"
        ],
        answer: 1,
        fact: "After scolding the newsroom for joking about Chuckles' absurd parade death, Mary falls apart laughing at the funeral. David Lloyd's script, aired October 25, 1975, won the Emmy for Outstanding Writing in a Comedy Series."
      },
      {
        q: "How many Primetime Emmy Awards did the series win?",
        options: [
          "15",
          "29",
          "42"
        ],
        answer: 1,
        fact: "The show won 29 Emmys from 67 nominations, including Outstanding Comedy Series in 1975, 1976, and 1977 — a series record until Frasier won its 30th in 2002."
      },
      {
        q: "How does the series end on March 19, 1977?",
        options: [
          "Mary marries Lou",
          "Everyone is fired except Ted, and the staff shares a group hug",
          "WJM becomes the top-rated station in town"
        ],
        answer: 1,
        fact: "The creators ended the show by choice after seven seasons. In 'The Last Show,' WJM's new owners fire everyone but Ted Baxter; the staff hugs, shuffles to Mary's desk for tissues, and Mary turns out the newsroom lights. The finale turns fifty on March 19, 2027."
      }
    ]
  },
  {
    id: "mash-wordfind",
    code: "U1",
    setId: "mash",
    type: "wordfind",
    category: "Classic TV",
    era: "1970s",
    title: "M*A*S*H Word Find",
    blurb: "Report to the 4077th and hunt down 10 familiar names, from Winchester to Radar.",
    badgeSeries: "4077th Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["WINCHESTER", "HOULIHAN", "HAWKEYE", "TRAPPER", "KLINGER", "MULCAHY", "POTTER", "BURNS", "BLAKE", "RADAR"],
    factDrops: [
      "M*A*S*H ranked 46th in its first season and was nearly cancelled — then CBS moved it to Saturday night and it spent a decade near the top!",
      "The outdoor 4077th stood near Malibu, California. A real brush fire destroyed most of the set during filming of the finale and was written into the story!"
    ]
  },
  {
    id: "mash-crossword",
    code: "U2",
    setId: "mash",
    type: "crossword",
    category: "Classic TV",
    era: "1970s",
    title: "M*A*S*H Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Gelbart to the signpost—100% fresh words, different from the word find!",
    badgeSeries: "4077th Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Larry Gelbart and Gene Reynolds fought CBS over the laugh track and won one key concession: no canned laughter in the operating room.",
    entries: [
      { dir: "A", row: 0, col: 4, answer: "SIGNPOST", clue: "Camp landmark pointing toward home, in every direction" },
      { dir: "D", row: 0, col: 4, answer: "SWAMP", clue: "Tent shared by Hawkeye and his fellow surgeons" },
      { dir: "D", row: 1, col: 6, answer: "GELBART", clue: "Larry ___, who developed the television series" },
      { dir: "A", row: 2, col: 0, answer: "KOREA", clue: "Country where the 4077th is stationed" },
      { dir: "D", row: 2, col: 2, answer: "REYNOLDS", clue: "Gene ___, producer and director of the pilot" },
      { dir: "D", row: 2, col: 5, answer: "MANDEL", clue: "Johnny ___, composer of the theme music" },
      { dir: "A", row: 3, col: 4, answer: "MALIBU", clue: "California ranch country where the outdoor camp stood" },
      { dir: "A", row: 6, col: 0, answer: "CHOPPER", clue: "Aircraft that brought the wounded to the 4077th" },
      { dir: "D", row: 6, col: 1, answer: "HOOKER", clue: "Richard ___, pen name of the novelist" },
      { dir: "A", row: 7, col: 4, answer: "ALTMAN", clue: "Robert ___, director of the 1970 film" }
    ]
  },
  {
    id: "mash-quiz",
    code: "U3",
    setId: "mash",
    type: "quiz",
    category: "Classic TV",
    era: "1970s",
    title: "M*A*S*H Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a surgeon's novel to a record-setting farewell. Beat all three for your free PDF!",
    badgeSeries: "4077th Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Who wrote the novel behind M*A*S*H?",
        options: [
          "Dr. H. Richard Hornberger, as Richard Hooker",
          "Larry Gelbart, under his own name",
          "Robert Altman, after directing the film"
        ],
        answer: 0,
        fact: "Hornberger had served as a surgeon with a Mobile Army Surgical Hospital in Korea. Writing with W. C. Heinz as Richard Hooker, he published the novel in 1968; Altman's film followed in 1970 and the CBS series in 1972."
      },
      {
        q: "What was the unit at the center of the series?",
        options: [
          "The 8063rd",
          "The 4077th Mobile Army Surgical Hospital",
          "The 121st Evacuation Hospital"
        ],
        answer: 1,
        fact: "The fictional 4077th was stationed in Korea during the Korean War. Its exteriors were filmed near Malibu, California, on ground now part of Malibu Creek State Park."
      },
      {
        q: "What compromise did the producers win in the laugh-track fight?",
        options: [
          "Laughter only during commercials",
          "A live audience in the operating room",
          "No canned laughter in operating-room scenes"
        ],
        answer: 2,
        fact: "Larry Gelbart and Gene Reynolds wanted no laugh track at all. CBS insisted, but agreed to keep it out of the operating room; British broadcasts omitted the track entirely."
      },
      {
        q: "Why did the cast of 'Abyssinia, Henry' not know the ending?",
        options: [
          "The final page was withheld until filming",
          "The episode was improvised",
          "Henry's fate was decided by viewers"
        ],
        answer: 0,
        fact: "The scripts distributed to the cast omitted the last page. Only Alan Alda was told in advance that Radar would announce Henry Blake's plane had been shot down."
      },
      {
        q: "Who created the theme, 'Suicide Is Painless'?",
        options: [
          "Johnny Mandel and Mike Altman",
          "Larry Gelbart and Gene Reynolds",
          "Alan Alda and Wayne Rogers"
        ],
        answer: 0,
        fact: "Johnny Mandel wrote the music and Mike Altman — director Robert Altman's teenage son — wrote the lyrics for the 1970 film. The television series used an instrumental version."
      },
      {
        q: "How many people watched the finale on February 28, 1983?",
        options: [
          "About 52 million",
          "About 84 million",
          "About 106 million on average"
        ],
        answer: 2,
        fact: "'Goodbye, Farewell and Amen' drew a Nielsen average audience of about 106 million and a 77 share. It is still the most-watched single episode of a scripted series in U.S. history."
      }
    ]
  },
  {
    id: "happy-days-wordfind",
    code: "T1",
    setId: "happy-days",
    type: "wordfind",
    category: "Classic TV",
    era: "1970s",
    title: "Happy Days Word Find",
    blurb: "Head to Arnold's and hunt down 10 Milwaukee names, from Cunningham to Fonzarelli.",
    badgeSeries: "Arnold's Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["CUNNINGHAM", "FONZARELLI", "MILWAUKEE", "ARNOLDS", "RICHIE", "JOANIE", "POTSIE", "RALPH", "MARION", "HOWARD"],
    factDrops: [
      "Happy Days began as an unsold 1971 pilot that aired in 1972 on Love, American Style — ABC only wanted it after American Graffiti made the '50s hot again!",
      "ABC made Fonzie wear a windbreaker in season one, fearing the leather jacket looked like a hoodlum's. The jacket ended up in the Smithsonian!"
    ]
  },
  {
    id: "happy-days-crossword",
    code: "T2",
    setId: "happy-days",
    type: "crossword",
    category: "Classic TV",
    era: "1970s",
    title: "Happy Days Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Garry Marshall to the jukebox Fonzie fixed with one fist—100% fresh words, different from the word find!",
    badgeSeries: "Arnold's Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "On September 20, 1977, Fonzie water-skied over a shark in his leather jacket. The phrase 'jumping the shark' came in 1985 — and the show ran six more seasons after the leap!",
    entries: [
      { dir: "D", row: 0, col: 10, answer: "JUKEBOX", clue: "Arnold's machine Fonzie could start with one fist" },
      { dir: "D", row: 1, col: 2, answer: "JEFFERSON", clue: "___ High, Richie's Milwaukee school" },
      { dir: "D", row: 1, col: 8, answer: "CHACHI", clue: "Fonzie's cousin, Joanie's eventual husband" },
      { dir: "A", row: 1, col: 8, answer: "CHUCK", clue: "Older Cunningham brother who vanished without explanation" },
      { dir: "D", row: 4, col: 5, answer: "LEATHER", clue: "Material of Fonzie's famous jacket, now in the Smithsonian" },
      { dir: "D", row: 4, col: 9, answer: "PINKY", clue: "___ Tuscadero, Fonzie's demolition-derby rival and flame" },
      { dir: "A", row: 5, col: 1, answer: "DELVECCHIO", clue: "Al ___, who took over Arnold's in season four" },
      { dir: "A", row: 6, col: 0, answer: "MARSHALL", clue: "Garry ___, creator of the series" },
      { dir: "A", row: 8, col: 1, answer: "MORK", clue: "Alien visitor played by Robin Williams in 1978" },
      { dir: "A", row: 9, col: 0, answer: "WINKLER", clue: "Henry ___, who played Fonzie" }
    ]
  },
  {
    id: "happy-days-quiz",
    code: "T3",
    setId: "happy-days",
    type: "quiz",
    category: "Classic TV",
    era: "1970s",
    title: "Happy Days Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from an unsold pilot to a shark on water skis. Beat all three for your free PDF!",
    badgeSeries: "Arnold's Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where did Happy Days first appear on television?",
        options: [
          "As a segment of Love, American Style in 1972",
          "As a spin-off of All in the Family",
          "As a Saturday-morning cartoon"
        ],
        answer: 0,
        fact: "Garry Marshall's pilot went unsold in 1971 and aired February 25, 1972, as 'Love and the Television Set' on Love, American Style. After Ron Howard starred in American Graffiti (1973), ABC ordered the series, which premiered January 15, 1974."
      },
      {
        q: "What is Fonzie's full name?",
        options: [
          "Arthur Herbert Fonzarelli",
          "Frankie Fonzerelli",
          "It was never revealed"
        ],
        answer: 0,
        fact: "Arthur Herbert Fonzarelli started as a minor character in a windbreaker — ABC feared the leather jacket made him look like a hoodlum. By season three Henry Winkler shared top billing, and in 1980 the Smithsonian took one of the jackets for its permanent collection."
      },
      {
        q: "When did Happy Days reach number one in the Nielsen ratings?",
        options: [
          "Its first season, 1974",
          "1976–77, ending All in the Family's five-year reign",
          "It never reached number one"
        ],
        answer: 1,
        fact: "After a gentle start and a ratings slide, Marshall retooled the show with a live studio audience and Fonzie at the center. It climbed to 11th in 1975–76, then number one in 1976–77 with a 31.5 rating, finishing second and third the next two seasons."
      },
      {
        q: "What happened on September 20, 1977?",
        options: [
          "Fonzie water-skied over a shark in his leather jacket",
          "The series was cancelled",
          "Richie married Lori Beth"
        ],
        answer: 0,
        fact: "In 'Hollywood: Part 3,' Fonzie jumped a confined shark on water skis — a stunt built on Henry Winkler's teenage summers as a water-skiing instructor. Some 30 million watched, the phrase 'jumping the shark' arrived in 1985, and the show ran six more seasons. The leap turns fifty in 2027."
      },
      {
        q: "Who ran Arnold's Drive-In first, and who took over?",
        options: [
          "Al Delvecchio, then Arnold Takahashi",
          "Arnold Takahashi, then Al Delvecchio",
          "Howard Cunningham, then Fonzie"
        ],
        answer: 1,
        fact: "Pat Morita's Arnold Takahashi presided first. When Arnold married and moved on, Al Molinaro's Al Delvecchio took over in season four — and when Molinaro left for Joanie Loves Chachi, Morita returned as Arnold."
      },
      {
        q: "What song opened the show in its first two seasons?",
        options: [
          "'Rock Around the Clock' by Bill Haley and His Comets",
          "The Pratt & McClain 'Happy Days' theme",
          "A song sung by Potsie"
        ],
        answer: 0,
        fact: "Seasons one and two opened with a re-recorded 'Rock Around the Clock,' which sent the original 1954 record back up the charts. From season three, Norman Gimbel and Charles Fox's 'Happy Days,' performed by Pratt & McClain, took over — and hit number five as a single in 1976."
      }
    ]
  },
  {
    id: "addams-family-wordfind",
    code: "S1",
    setId: "addams-family",
    type: "wordfind",
    category: "Classic TV",
    era: "1960s",
    title: "The Addams Family Word Find",
    blurb: "Snap twice and hunt down 10 residents of 0001 Cemetery Lane, from Wednesday to Kitty the lion.",
    badgeSeries: "Cemetery Lane Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["WEDNESDAY", "GRANDMAMA", "COUSINITT", "MORTICIA", "PUGSLEY", "FESTER", "GOMEZ", "LURCH", "THING", "KITTY"],
    factDrops: [
      "Charles Addams drew the family for The New Yorker from 1938 without names — he only named them when television came calling!",
      "Thing, the hand in the box, usually belonged to Ted Cassidy — the same actor who played Lurch!"
    ]
  },
  {
    id: "addams-family-crossword",
    code: "S2",
    setId: "addams-family",
    type: "crossword",
    category: "Classic TV",
    era: "1960s",
    title: "The Addams Family Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Cleopatra the plant to the rival Munsters—100% fresh words, different from the word find!",
    badgeSeries: "Cemetery Lane Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Composer Vic Mizzy improvised the famous finger snaps while presenting his theme for approval — ABC had wanted cheap library music instead!",
    entries: [
      { dir: "D", row: 0, col: 0, answer: "CHARLES", clue: "___ Addams, the New Yorker cartoonist who created the family" },
      { dir: "D", row: 0, col: 8, answer: "LORING", clue: "Lisa ___, who played Wednesday" },
      { dir: "A", row: 1, col: 0, answer: "HARPSICHORD", clue: "Instrument Lurch played in the mansion" },
      { dir: "D", row: 1, col: 6, answer: "CLEOPATRA", clue: "Morticia's man-eating plant" },
      { dir: "A", row: 3, col: 3, answer: "OPHELIA", clue: "Morticia's blonde sister, also played by Carolyn Jones" },
      { dir: "D", row: 4, col: 2, answer: "FILMWAYS", clue: "Production company behind the series (and The Beverly Hillbillies)" },
      { dir: "D", row: 6, col: 9, answer: "ASTIN", clue: "John ___, who played Gomez" },
      { dir: "A", row: 7, col: 2, answer: "MUNSTERS", clue: "Rival monster family on CBS that slightly outdrew the Addamses" },
      { dir: "A", row: 9, col: 5, answer: "CASSIDY", clue: "Ted ___, who played Lurch — and usually Thing" },
      { dir: "A", row: 11, col: 2, answer: "SILLA", clue: "Felix ___, inside Cousin Itt's hair" }
    ]
  },
  {
    id: "addams-family-quiz",
    code: "S3",
    setId: "addams-family",
    type: "quiz",
    category: "Classic TV",
    era: "1960s",
    title: "The Addams Family Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from unnamed cartoons to improvised finger snaps. Beat all three for your free PDF!",
    badgeSeries: "Cemetery Lane Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Where did Charles Addams's family first appear?",
        options: [
          "In The New Yorker cartoons, starting in 1938",
          "In a 1950s comic book",
          "On a radio show"
        ],
        answer: 0,
        fact: "Addams drew the clan for The New Yorker for over two decades without naming them. He supplied the names — Gomez, Morticia, Wednesday, and the rest — when the TV series was developed."
      },
      {
        q: "What is the family's address?",
        options: [
          "1313 Mockingbird Lane",
          "0001 Cemetery Lane",
          "1164 Morning Glory Circle"
        ],
        answer: 1,
        fact: "The Addamses live at 0001 Cemetery Lane in a gloomy Second Empire mansion. Mockingbird Lane belonged to the rival Munsters; Morning Glory Circle was Bewitched's street."
      },
      {
        q: "Who composed and sang the finger-snapping theme?",
        options: [
          "Vic Mizzy",
          "Henry Mancini",
          "The Wellingtons"
        ],
        answer: 0,
        fact: "ABC wanted cheap library music, but producer David Levy insisted on Vic Mizzy — who improvised the finger snaps while presenting the theme, sang it himself, and let Ted Cassidy add 'neat, sweet, petite' in his Lurch voice."
      },
      {
        q: "Whose hand usually played Thing?",
        options: [
          "Jackie Coogan's",
          "John Astin's",
          "Ted Cassidy's — Lurch himself"
        ],
        answer: 2,
        fact: "Thing popped out of wooden boxes all over the mansion to fetch mail and light cigars, and the hand usually belonged to Ted Cassidy, the towering butler Lurch."
      },
      {
        q: "How did the original series do in the ratings?",
        options: [
          "Number 1 both seasons",
          "23rd in season one, out of the top 30 in season two, then cancelled",
          "It ran eight seasons like Bewitched"
        ],
        answer: 1,
        fact: "The Addams Family finished its first season 23rd with a 23.9 rating, slipped out of the top thirty in its second, and ABC cancelled it after 64 episodes — all in black-and-white. The Munsters slightly outdrew it both years."
      },
      {
        q: "Which later hit put Wednesday at the center of pop culture again?",
        options: [
          "Netflix's Wednesday (2022), starring Jenna Ortega",
          "A 1970s Saturday-morning cartoon only",
          "Nothing — the family vanished after 1966"
        ],
        answer: 0,
        fact: "After the 1991 and 1993 feature films and animated versions, Netflix's Wednesday (2022) made Lisa Loring's little girl a phenomenon all over again — sixty years after two cancelled seasons."
      }
    ]
  },
  {
    id: "gilligans-island-wordfind",
    code: "R1",
    setId: "gilligans-island",
    type: "wordfind",
    category: "Classic TV",
    era: "1960s",
    title: "Gilligan's Island Word Find",
    blurb: "Track down 10 castaway names and words from the Minnow to the lagoon—unlocking real backstage secrets along the way.",
    badgeSeries: "Minnow Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["PROFESSOR", "GILLIGAN", "SKIPPER", "MARYANN", "COCONUT", "GINGER", "HOWELL", "MINNOW", "LAGOON", "LOVEY"],
    factDrops: [
      "The S.S. Minnow was named, with an extra 'n,' for FCC chairman Newton Minow—who had called television a vast wasteland!",
      "The first season's 36 episodes were filmed in black and white and later colorized; seasons two and three were filmed in color!"
    ]
  },
  {
    id: "gilligans-island-crossword",
    code: "R2",
    setId: "gilligans-island",
    type: "crossword",
    category: "Classic TV",
    era: "1960s",
    title: "Gilligan's Island Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Newton Minow to the Mosquitoes—100% fresh words, different from the word find!",
    badgeSeries: "Minnow Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "The island was really at CBS Studio Center in Studio City, Los Angeles, complete with a purpose-built lagoon that was drained and used as a parking lot between seasons!",
    entries: [
      { dir: "D", row: 0, col: 0, answer: "MINOW", clue: "Newton ___, FCC chairman the boat was named for" },
      { dir: "D", row: 0, col: 1, answer: "SUMMERS", clue: "Mary Ann's surname" },
      { dir: "A", row: 0, col: 1, answer: "SCHWARTZ", clue: "Sherwood ___, creator of the series" },
      { dir: "D", row: 2, col: 5, answer: "GUNSMOKE", clue: "Western restored by CBS that took Gilligan's time slot" },
      { dir: "D", row: 2, col: 9, answer: "DENVER", clue: "Bob ___, who played Gilligan" },
      { dir: "A", row: 3, col: 1, answer: "MOSQUITOES", clue: "Rock band that landed on the island in 1965" },
      { dir: "A", row: 4, col: 0, answer: "WELLINGTONS", clue: "Group that sang the first-season theme" },
      { dir: "D", row: 4, col: 6, answer: "GRUMBY", clue: "Jonas ___, the Skipper's full name" },
      { dir: "D", row: 4, col: 10, answer: "SCHAFER", clue: "Natalie ___, who played Lovey Howell" },
      { dir: "A", row: 9, col: 0, answer: "HINKLEY", clue: "Roy ___, the Professor's full name" }
    ]
  },
  {
    id: "gilligans-island-quiz",
    code: "R3",
    setId: "gilligans-island",
    type: "quiz",
    category: "Classic TV",
    era: "1960s",
    title: "Gilligan's Island Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from 'and the rest' to the Western that sank the show. Beat all three for your free PDF!",
    badgeSeries: "Minnow Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How long was the Minnow's tour supposed to last?",
        options: [
          "Three hours",
          "Three days",
          "A week in Hawaii"
        ],
        answer: 0,
        fact: "Five passengers set sail on a three-hour tour from Honolulu aboard the charter boat S.S. Minnow—and a storm left all seven castaways on an uncharted island."
      },
      {
        q: "Who created Gilligan's Island?",
        options: [
          "Sherwood Schwartz",
          "Paul Henning",
          "Carl Reiner"
        ],
        answer: 0,
        fact: "Schwartz traced the idea to a college speech exercise about being stranded on a desert island, and called his seven castaways a social microcosm. He later created The Brady Bunch."
      },
      {
        q: "In the first-season theme song, how were the Professor and Mary Ann billed?",
        options: [
          "By their full names",
          "As 'and the rest'",
          "They were not mentioned at all"
        ],
        answer: 1,
        fact: "Tina Louise's contract protected her billing position, so Russell Johnson and Dawn Wells were squeezed into the lyric as 'and the rest.' Bob Denver pushed back, and from season two the song named 'the Professor and Mary Ann.'"
      },
      {
        q: "What are the Skipper's and the Professor's full names?",
        options: [
          "Jonas Grumby and Roy Hinkley",
          "Thurston Howell and Willy Gilligan",
          "They were never given names"
        ],
        answer: 0,
        fact: "Captain Jonas Grumby and Professor Roy Hinkley were named mainly in radio reports. Mary Ann's surname was Summers, Ginger's was Grant, and Lovey Howell's first name was Eunice."
      },
      {
        q: "Why was the show cancelled after three seasons?",
        options: [
          "The cast quit",
          "CBS restored Gunsmoke and gave it Gilligan's time slot",
          "The lagoon dried up"
        ],
        answer: 1,
        fact: "CBS had assured Sherwood Schwartz of a fourth season, and some cast members bought houses. Then the network un-cancelled Gunsmoke under pressure from chief William S. Paley, his wife Babe, affiliates, and fans—and moved the Western into Gilligan's Monday slot."
      },
      {
        q: "How did the original series end on April 17, 1967?",
        options: [
          "The castaways were rescued",
          "It did not end—it ran eight seasons",
          "Still stranded, with no farewell, in 'Gilligan, the Goddess'"
        ],
        answer: 2,
        fact: "Nobody knew it was the finale, because a fourth season was expected. The castaways finally got rescued in the 1978 TV movie Rescue from Gilligan's Island—then got wrecked on the same island again."
      }
    ]
  },
  {
    id: "bewitched-wordfind",
    code: "Q1",
    setId: "bewitched",
    type: "wordfind",
    category: "Classic TV",
    era: "1960s",
    title: "Bewitched Word Find",
    blurb: "Track down 10 Morning Glory Circle names from Samantha's twitch to Gladys Kravitz—unlocking real backstage secrets along the way.",
    badgeSeries: "Morning Glory Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["SAMANTHA", "DARRIN", "ENDORA", "TABITHA", "SERENA", "KRAVITZ", "LARRY", "CLARA", "ARTHUR", "BROOM"],
    factDrops: [
      "Bewitched finished its very first season ranked number 2 in America, with a 31.0 Nielsen rating—behind only Bonanza!",
      "Hanna-Barbera drew the animated opening credits, and in 1965 cartoon Samantha and Darrin moved in next door to The Flintstones!"
    ]
  },
  {
    id: "bewitched-crossword",
    code: "Q2",
    setId: "bewitched",
    type: "crossword",
    category: "Classic TV",
    era: "1960s",
    title: "Bewitched Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Pandora Spocks to the Salem statue—100% fresh words, different from the word find!",
    badgeSeries: "Morning Glory Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "The show won three Emmy Awards from 22 nominations—and two of them, for Alice Pearce and Marion Lorne, were won posthumously!",
    entries: [
      { dir: "A", row: 0, col: 1, answer: "BOMBAY", clue: "Dr. ___, the witch doctor who made house calls" },
      { dir: "D", row: 0, col: 3, answer: "MOOREHEAD", clue: "Agnes ___, who played Endora" },
      { dir: "D", row: 0, col: 10, answer: "SARGENT", clue: "Dick ___, the second Darrin" },
      { dir: "A", row: 2, col: 2, answer: "MONTGOMERY", clue: "Elizabeth ___, Samantha herself" },
      { dir: "A", row: 4, col: 0, answer: "SALEM", clue: "Massachusetts town with a Samantha statue" },
      { dir: "A", row: 5, col: 5, answer: "MCMANN", clue: "___ and Tate, Darrin's advertising agency" },
      { dir: "D", row: 5, col: 5, answer: "MAURICE", clue: "Samantha's theatrical father" },
      { dir: "D", row: 5, col: 8, answer: "ASHER", clue: "William ___, director, producer, and Montgomery's husband" },
      { dir: "A", row: 8, col: 0, answer: "PANDORA", clue: "___ Spocks, Serena's joke screen credit" },
      { dir: "A", row: 10, col: 1, answer: "TWITCH", clue: "Samantha's famous nose ___" }
    ]
  },
  {
    id: "bewitched-quiz",
    code: "Q3",
    setId: "bewitched",
    type: "quiz",
    category: "Classic TV",
    era: "1960s",
    title: "Bewitched Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from two Darrins to a bronze statue in Salem. Beat all three for your free PDF!",
    badgeSeries: "Morning Glory Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "When did Darrin learn Samantha was a witch?",
        options: [
          "On their first date",
          "After the wedding, on their honeymoon",
          "He knew all along"
        ],
        answer: 1,
        fact: "In the September 17, 1964 pilot, Samantha tells Darrin her secret only after they are married—and he makes her promise to live an ordinary mortal life, no witchcraft."
      },
      {
        q: "How did Bewitched rank in its first season?",
        options: [
          "Number 2 in America, behind only Bonanza",
          "It barely cracked the top 30",
          "It was cancelled, then revived"
        ],
        answer: 0,
        fact: "The debut season finished number 2 with a 31.0 Nielsen rating, stayed top 10 for three seasons, and ranked 11th for seasons four and five."
      },
      {
        q: "Why were there two Darrins?",
        options: [
          "Dick York quit to make movies",
          "A back injury forced Dick York to leave after five seasons",
          "The network wanted a younger husband"
        ],
        answer: 1,
        fact: "York had injured his back filming They Came to Cordura in 1959, worked in chronic pain, and collapsed on set in January 1969. Dick Sargent played Darrin for the final three seasons, with no explanation on screen."
      },
      {
        q: "Who played Samantha's cousin Serena?",
        options: [
          "Agnes Moorehead",
          "Elizabeth Montgomery, sometimes credited as Pandora Spocks",
          "Erin Murphy"
        ],
        answer: 1,
        fact: "Montgomery played both Samantha and her dark-haired cousin Serena, and in many later appearances the credits listed her as 'Pandora Spocks'—her own pun on Pandora's box."
      },
      {
        q: "What was the Stephenses' home address?",
        options: [
          "1164 Morning Glory Circle",
          "1313 Mockingbird Lane",
          "704 Hauser Street"
        ],
        answer: 0,
        fact: "The house at 1164 Morning Glory Circle sat in Westport, Connecticut, or Patterson, New York, depending on the episode—the show never quite settled it."
      },
      {
        q: "Which famous animation studio made the opening credits?",
        options: [
          "Hanna-Barbera",
          "Walt Disney Studios",
          "Warner Bros. Cartoons"
        ],
        answer: 0,
        fact: "Hanna-Barbera produced the animated opening and closing credits—and in 1965, cartoon Samantha and Darrin visited The Flintstones, voiced by Montgomery and Dick York."
      }
    ]
  },
  {
    id: "dick-van-dyke-wordfind",
    code: "P1",
    setId: "dick-van-dyke",
    type: "wordfind",
    category: "Classic TV",
    era: "1960s",
    title: "The Dick Van Dyke Show Word Find",
    blurb: "Track down 10 New Rochelle names and words from the ottoman to the walnuts—unlocking real backstage secrets along the way.",
    badgeSeries: "Ottoman Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["PETRIE", "LAURA", "RITCHIE", "BUDDY", "SALLY", "BRADY", "OTTOMAN", "WALNUT", "CAPRI", "HELPER"],
    factDrops: [
      "The show finished its first season ranked 80th in the Nielsen ratings—and climbed to number 3 by 1963–64!",
      "Viewers used to make bets on the opening credits: would Rob trip over the ottoman this week, or sidestep it?"
    ]
  },
  {
    id: "dick-van-dyke-crossword",
    code: "P2",
    setId: "dick-van-dyke",
    type: "crossword",
    category: "Classic TV",
    era: "1960s",
    title: "The Dick Van Dyke Show Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Carl Reiner's failed pilot to the planet Twilo—100% fresh words, different from the word find!",
    badgeSeries: "Ottoman Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "The production company was Calvada—its name stitched together from Carl Reiner, Sheldon Leonard, Van Dyke, and Danny Thomas!",
    entries: [
      { dir: "A", row: 5, col: 1, answer: "AMSTERDAM", clue: "Morey ___, who played Buddy Sorrell" },
      { dir: "D", row: 0, col: 7, answer: "CALVADA", clue: "Production company named for Carl, Leonard, Van Dyke and Danny" },
      { dir: "D", row: 4, col: 5, answer: "LEONARD", clue: "Sheldon ___, the producer who recast Rob Petrie" },
      { dir: "A", row: 9, col: 0, answer: "REINER", clue: "Carl ___, creator of the series and the voice of Alan Brady" },
      { dir: "A", row: 2, col: 3, answer: "DESILU", clue: "Studio where the series was filmed before a live audience" },
      { dir: "A", row: 10, col: 5, answer: "DEACON", clue: "Richard ___, who played producer Mel Cooley" },
      { dir: "D", row: 1, col: 1, answer: "CAESAR", clue: "Sid ___, whose Your Show of Shows inspired the series" },
      { dir: "D", row: 6, col: 10, answer: "HAGEN", clue: "Earle ___, composer of the swinging theme song" },
      { dir: "D", row: 7, col: 2, answer: "TWILO", clue: "Planet Kolak came from in the walnut episode" },
      { dir: "A", row: 11, col: 0, answer: "MOORE", clue: "Mary Tyler ___, who played Laura Petrie" }
    ]
  },
  {
    id: "dick-van-dyke-quiz",
    code: "P3",
    setId: "dick-van-dyke",
    type: "quiz",
    category: "Classic TV",
    era: "1960s",
    title: "The Dick Van Dyke Show Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a failed pilot to a mountain of walnuts. Beat all three for your free PDF!",
    badgeSeries: "Ottoman Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "Who played Rob Petrie in the original 1960 pilot, Head of the Family?",
        options: [
          "Creator Carl Reiner",
          "Johnny Carson",
          "Danny Thomas"
        ],
        answer: 0,
        fact: "Reiner wrote the show from his own life as a Sid Caesar writer and starred in the pilot. Producer Sheldon Leonard loved the scripts but recast the lead with Dick Van Dyke."
      },
      {
        q: "What was Rob Petrie's job?",
        options: [
          "Head writer of The Alan Brady Show",
          "A New Rochelle dentist",
          "A television repairman"
        ],
        answer: 0,
        fact: "Rob led the writing team of Buddy Sorrell and Sally Rogers, under producer Mel Cooley and the unseen star Alan Brady, played by Carl Reiner."
      },
      {
        q: "How did the show rank in its first season—and its third?",
        options: [
          "Number 1 both seasons",
          "80th, then number 3",
          "It was cancelled, then revived"
        ],
        answer: 1,
        fact: "CBS nearly cancelled it after a first season ranked 80th at 16.1. Sponsor pressure and a Wednesday move saved it; by 1963–64 it was number 3 at 33.3."
      },
      {
        q: "In 'It May Look Like a Walnut,' what do the walnuts steal?",
        options: [
          "Thumbs and imaginations",
          "Television antennas",
          "Rob's typewriter"
        ],
        answer: 0,
        fact: "Kolak of the planet Twilo—played by Danny Thomas—uses walnuts to steal thumbs and imaginations in Rob's dream. TV Guide ranked it among the greatest episodes ever."
      },
      {
        q: "What did Mary Tyler Moore insist Laura Petrie wear around the house?",
        options: [
          "Dresses and pearls",
          "Capri pants and flats",
          "An evening gown"
        ],
        answer: 1,
        fact: "Moore argued real housewives wore pants at home, won the fight, and Laura's capri-pants look became a fashion benchmark."
      },
      {
        q: "Why did the series end after five seasons in 1966?",
        options: [
          "CBS cancelled it in a ratings slump",
          "The cast and producers had agreed on five years from the start",
          "The studio burned down"
        ],
        answer: 1,
        fact: "It quit while it was ahead: still ranked number 16, with 15 Emmy Awards, after 158 black-and-white episodes. Nobody cancelled the Petries—they simply finished."
      }
    ]
  },
  {
    id: "beverly-hillbillies-wordfind",
    code: "O1",
    setId: "beverly-hillbillies",
    type: "wordfind",
    category: "Classic TV",
    era: "1960s",
    title: "The Beverly Hillbillies Word Find",
    blurb: "Track down 10 Clampett names and words from the cement pond to the vittles—unlocking real backstage secrets along the way.",
    badgeSeries: "Cement Pond Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["CLAMPETT", "GRANNY", "JETHRO", "ELLY", "DRYSDALE", "JANE", "OZARK", "VITTLES", "CRITTER", "POND"],
    factDrops: [
      "The Beverly Hillbillies was the number-one show in America in both of its first two seasons, peaking at a 39.1 Nielsen rating in 1963–64!",
      "Creator Paul Henning wrote the theme song himself—and Flatt and Scruggs took 'The Ballad of Jed Clampett' to number one on the country chart!"
    ]
  },
  {
    id: "beverly-hillbillies-crossword",
    code: "O2",
    setId: "beverly-hillbillies",
    type: "crossword",
    category: "Classic TV",
    era: "1960s",
    title: "The Beverly Hillbillies Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Cousin Pearl to the giant jackrabbit—100% fresh words, different from the word find!",
    badgeSeries: "Cement Pond Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "On January 8, 1964, 'The Giant Jackrabbit'—Granny mistaking a kangaroo for an oversized rabbit—drew about 65 percent of all televisions in use, one of the most-watched half-hours in TV history!",
    entries: [
      { dir: "A", row: 5, col: 1, answer: "BENADERET", clue: "Bea ___, who played Cousin Pearl in season one" },
      { dir: "D", row: 0, col: 4, answer: "FILMWAYS", clue: "Production company behind the series" },
      { dir: "A", row: 3, col: 4, answer: "MARGARET", clue: "Mrs. ___ Drysdale, the horrified next-door neighbor" },
      { dir: "D", row: 1, col: 2, answer: "BAILEY", clue: "Raymond ___, who played banker Milburn Drysdale" },
      { dir: "D", row: 0, col: 11, answer: "FLATT", clue: "Lester ___, half of the theme-song bluegrass duo" },
      { dir: "A", row: 7, col: 4, answer: "SIMON", clue: "Al ___, executive producer who asked Henning to develop the show" },
      { dir: "D", row: 0, col: 7, answer: "KANGAROO", clue: "Animal Granny mistook for a giant jackrabbit" },
      { dir: "A", row: 2, col: 0, answer: "PEARL", clue: "Jethro's mother and Jed's cousin" },
      { dir: "D", row: 7, col: 6, answer: "MOSES", clue: "Granny's surname: Daisy May ___" },
      { dir: "A", row: 10, col: 3, answer: "EBSEN", clue: "Buddy ___, who played Jed Clampett" }
    ]
  },
  {
    id: "beverly-hillbillies-quiz",
    code: "O3",
    setId: "beverly-hillbillies",
    type: "quiz",
    category: "Classic TV",
    era: "1960s",
    title: "The Beverly Hillbillies Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a country chart-topper to the giant jackrabbit. Beat all three for your free PDF!",
    badgeSeries: "Cement Pond Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did the Clampetts get rich?",
        options: [
          "Jed struck oil on his Ozark land",
          "Granny inherited a Beverly Hills mansion",
          "Jethro won a television game show"
        ],
        answer: 0,
        fact: "Jed Clampett discovered oil on his land in the Ozarks, sold to the oil company, and loaded the family truck for Beverly Hills in the September 26, 1962 premiere."
      },
      {
        q: "Who wrote 'The Ballad of Jed Clampett,' the show's theme song?",
        options: [
          "Earl Scruggs",
          "Creator Paul Henning",
          "Buddy Ebsen"
        ],
        answer: 1,
        fact: "Henning wrote words and music himself. Flatt and Scruggs performed it, and their single spent three weeks at number one on the Billboard country chart in early 1963."
      },
      {
        q: "How did the show rank in the Nielsen ratings in its first two seasons?",
        options: [
          "It barely cracked the top 30",
          "It was number one both seasons",
          "It was cancelled, then brought back"
        ],
        answer: 1,
        fact: "Critics sneered, but America tuned in: number one in 1962–63 at 36.0 and again in 1963–64 at 39.1, with a top-20 finish in eight of nine seasons."
      },
      {
        q: "What education was Jethro Bodine so proud of?",
        options: [
          "A college degree in business",
          "His sixth-grade education",
          "Graduating top of his class"
        ],
        answer: 1,
        fact: "Max Baer Jr.'s Jethro never let a sixth-grade education slow down his career plans, from brain surgeon to double-naught spy."
      },
      {
        q: "In 'The Giant Jackrabbit' (January 8, 1964), what had Granny actually seen?",
        options: [
          "A kangaroo",
          "A neighbor's Great Dane",
          "Elly May's pet chimpanzee"
        ],
        answer: 0,
        fact: "Granny's kangaroo sighting drew about 23 million households—some 65 percent of televisions in use—one of the most-watched half-hours in television history."
      },
      {
        q: "Before creating the Hillbillies, Paul Henning spent a decade writing for which comedy team?",
        options: [
          "Abbott and Costello",
          "George Burns and Gracie Allen",
          "Laurel and Hardy"
        ],
        answer: 1,
        fact: "Henning wrote for Burns and Allen on radio and then television, and Bea Benaderet—Blanche Morton on their show—played Cousin Pearl in the Hillbillies' first season."
      }
    ]
  },
  {
    id: "donna-reed-wordfind",
    code: "N1",
    setId: "donna-reed",
    type: "wordfind",
    category: "Classic TV",
    era: "1950s",
    title: "The Donna Reed Show Word Find",
    blurb: "Track down 10 Hilldale names from Donna and Alex Stone to the Kelseys next door—unlocking real backstage secrets along the way.",
    badgeSeries: "Hilldale Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["DONNA", "ALEX", "MARY", "JEFF", "TRISHA", "STONE", "HILLDALE", "MIDGE", "SMITTY", "KELSEY"],
    factDrops: [
      "In March 1962 both Stone teenagers hit the Billboard Hot 100 in the same week: Shelley Fabares with 'Johnny Angel' and Paul Petersen with 'She Can't Find Her Keys'!",
      "Donna Reed was her own show's uncredited producer and director—she studied lighting and cinematography until she had mastered both!"
    ]
  },
  {
    id: "donna-reed-crossword",
    code: "N2",
    setId: "donna-reed",
    type: "crossword",
    category: "Classic TV",
    era: "1950s",
    title: "The Donna Reed Show Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Denison, Iowa to Colonel Hogan's neighbor—100% fresh words, different from the word find!",
    badgeSeries: "Hilldale Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "The Donna Reed Show was the first television family sitcom to place the mother at the center of the story—and Donna Reed ran it behind the camera too, as uncredited producer and director!",
    entries: [
      { dir: "D", row: 0, col: 7, answer: "SCREENGEMS", clue: "Columbia Pictures TV arm that co-produced the series (2 words)" },
      { dir: "A", row: 6, col: 1, answer: "MULLENGER", clue: "Donna Reed's birth surname" },
      { dir: "D", row: 2, col: 9, answer: "PETERSEN", clue: "Surname of the real-life brother and sister who played Jeff and Trisha" },
      { dir: "A", row: 0, col: 1, answer: "FABARES", clue: "Shelley ___, who played Mary Stone" },
      { dir: "A", row: 9, col: 3, answer: "DENISON", clue: "Iowa hometown where Donna Reed was born and raised on a farm" },
      { dir: "A", row: 4, col: 6, answer: "KEATON", clue: "Buster ___, hospital janitor in the 1958 Christmas episode" },
      { dir: "D", row: 6, col: 4, answer: "LORENE", clue: "Reed's Oscar-winning role in From Here to Eternity" },
      { dir: "A", row: 11, col: 0, answer: "CRANE", clue: "Bob ___, who played neighbor Dr. Dave Kelsey" },
      { dir: "D", row: 0, col: 11, answer: "TODON", clue: "Production company named for Tony Owen plus Donna Reed" },
      { dir: "A", row: 2, col: 3, answer: "OSCAR", clue: "Award Reed won for From Here to Eternity" }
    ]
  },
  {
    id: "donna-reed-quiz",
    code: "N3",
    setId: "donna-reed",
    type: "quiz",
    category: "Classic TV",
    era: "1950s",
    title: "The Donna Reed Show Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a number-one record to the neighbor who became Colonel Hogan. Beat all three for your free PDF!",
    badgeSeries: "Hilldale Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What made The Donna Reed Show a first in television when it premiered in 1958?",
        options: [
          "It was the first family sitcom filmed in color",
          "It was the first family sitcom to place the mother at the center of the story",
          "It was the first sitcom set in a small town"
        ],
        answer: 1,
        fact: "Family sitcoms were built around fathers. Donna Stone—assertive, funny, and active in Hilldale—changed that for eight seasons and 275 episodes."
      },
      {
        q: "What was Dr. Alex Stone's job in Hilldale?",
        options: [
          "A pediatrician",
          "A dentist",
          "A high-school principal"
        ],
        answer: 0,
        fact: "Carl Betz played pediatrician Alex Stone, whose house calls and young patients often set the week's story in motion."
      },
      {
        q: "Which Stone teenager took 'Johnny Angel' to number one in 1962?",
        options: [
          "Paul Petersen, who played Jeff",
          "Shelley Fabares, who played Mary",
          "Patty Petersen, who played Trisha"
        ],
        answer: 1,
        fact: "Fabares' 'Johnny Angel' topped the Billboard Hot 100 in April 1962 and earned a gold record—entering the chart the same week as Petersen's 'She Can't Find Her Keys.'"
      },
      {
        q: "Trisha Stone, adopted by the Stones in 1963, was played by Patty Petersen. Who was she in real life?",
        options: [
          "Donna Reed's daughter",
          "Shelley Fabares' sister",
          "Paul Petersen's real-life younger sister"
        ],
        answer: 2,
        fact: "When Mary left for college, Jeff gained a new sister on screen—and Paul Petersen's actual sister Patty played her."
      },
      {
        q: "The show's production company, Todon, got its name from what?",
        options: [
          "Tony Owen plus Donna Reed",
          "A town in Iowa",
          "The sponsor's initials"
        ],
        answer: 0,
        fact: "Reed and her husband, producer Tony Owen, formed Todon Productions—and Reed herself worked uncredited as producer and director."
      },
      {
        q: "Neighbor Dr. Dave Kelsey, played by Bob Crane, left Hilldale in 1964. What role made Crane famous next?",
        options: [
          "Sheriff Andy Taylor",
          "Colonel Robert Hogan on Hogan's Heroes",
          "Rob Petrie on The Dick Van Dyke Show"
        ],
        answer: 1,
        fact: "Reed spotted radio personality Crane on The Dick Van Dyke Show and hired him; a year after leaving Hilldale he was Colonel Hogan."
      }
    ]
  },
  {
    id: "danny-thomas-wordfind",
    code: "M1",
    setId: "danny-thomas",
    type: "wordfind",
    category: "Classic TV",
    era: "1950s",
    title: "The Danny Thomas Show Word Find",
    blurb: "Track down 10 names from Danny and Kathy Williams to Toledo and Memphis—unlocking real backstage secrets along the way.",
    badgeSeries: "Copa Club Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["DANNY", "KATHY", "RUSTY", "TERRY", "LINDA", "MARGARET", "WILLIAMS", "COPA", "TOLEDO", "MEMPHIS"],
    factDrops: [
      "Mayberry was born inside this show: in 1960 Danny Williams got arrested by Sheriff Andy Taylor, and The Andy Griffith Show spun off that fall!",
      "Danny Thomas's vow to St. Jude Thaddeus—'show me my way in life and I will build you a shrine'—became St. Jude Children's Research Hospital in Memphis!"
    ]
  },
  {
    id: "danny-thomas-crossword",
    code: "M2",
    setId: "danny-thomas",
    type: "crossword",
    category: "Classic TV",
    era: "1950s",
    title: "The Danny Thomas Show Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Mayberry to St. Jude Thaddeus—100% fresh words, different from the word find!",
    badgeSeries: "Copa Club Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "When Jean Hagen left in 1956, Margaret Williams died off-screen—the first character death in a television sitcom. The show ran eight more seasons!",
    entries: [
      { dir: "D", row: 2, col: 0, answer: "CARTWRIGHT", clue: "Angela ___, who played Linda" },
      { dir: "A", row: 5, col: 0, answer: "THADDEUS", clue: "St. Jude ___, patron saint of hopeless causes" },
      { dir: "D", row: 2, col: 3, answer: "RANDOLPH", clue: "Amanda ___, the second Louise" },
      { dir: "A", row: 2, col: 0, answer: "CONRIED", clue: "Hans ___, who played Uncle Tonoose" },
      { dir: "D", row: 1, col: 5, answer: "BEAVERS", clue: "Louise ___, the original maid Louise" },
      { dir: "A", row: 7, col: 5, answer: "SHERIFF", clue: "Andy Taylor's job in Mayberry" },
      { dir: "D", row: 1, col: 9, answer: "MARJORIE", clue: "___ Lord, who played Kathy" },
      { dir: "D", row: 4, col: 11, answer: "GRIFFITH", clue: "Andy ___, arrested Danny in Mayberry" },
      { dir: "A", row: 10, col: 6, answer: "WALNUT", clue: "'It May Look Like a ___,' Danny's Dick Van Dyke cameo" },
      { dir: "A", row: 1, col: 7, answer: "HAMER", clue: "Rusty ___, who played Rusty Williams" }
    ]
  },
  {
    id: "danny-thomas-quiz",
    code: "M3",
    setId: "danny-thomas",
    type: "quiz",
    category: "Classic TV",
    era: "1950s",
    title: "The Danny Thomas Show Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a Mayberry arrest to a seven-dollar vow. Beat all three for your free PDF!",
    badgeSeries: "Copa Club Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What was the show's original title for its first three seasons?",
        options: [
          "Make Room for Daddy",
          "Father Knows Best",
          "The Danny Williams Show"
        ],
        answer: 0,
        fact: "It premiered on ABC in 1953 as Make Room for Daddy and became The Danny Thomas Show from season four."
      },
      {
        q: "How was Margaret Williams's absence explained when Jean Hagen left in 1956?",
        options: [
          "She moved to Paris",
          "She had died suddenly off-screen",
          "She was recast with a new actress"
        ],
        answer: 1,
        fact: "Divorce was unthinkable for 1956 TV, so Margaret became the first character to die on a sitcom—and the show ran eight more seasons."
      },
      {
        q: "What was Danny Williams's job on the show?",
        options: [
          "A traveling salesman",
          "A nightclub entertainer at the Copa Club",
          "A radio announcer"
        ],
        answer: 1,
        fact: "The Copa Club was modeled on New York's Copacabana, and the premise mirrored Thomas's own touring life."
      },
      {
        q: "In the 1960 episode that launched Mayberry, why did Sheriff Andy Taylor arrest Danny?",
        options: [
          "Running a stop sign",
          "Singing too loud",
          "Parking on the courthouse lawn"
        ],
        answer: 0,
        fact: "'Danny Meets Andy Griffith' aired February 15, 1960—The Andy Griffith Show debuted that October."
      },
      {
        q: "Danny Thomas's vow to St. Jude Thaddeus became what?",
        options: [
          "A statue in Toledo",
          "St. Jude Children's Research Hospital in Memphis",
          "A scholarship fund"
        ],
        answer: 1,
        fact: "Opened February 4, 1962, on his belief that 'no child should die in the dawn of life'—families never receive a bill."
      },
      {
        q: "Which hit shows did Thomas produce with Sheldon Leonard?",
        options: [
          "I Love Lucy and The Honeymooners",
          "The Andy Griffith Show and The Dick Van Dyke Show",
          "Leave It to Beaver and Father Knows Best"
        ],
        answer: 1,
        fact: "T&L Productions also made Gomer Pyle, That Girl—starring daughter Marlo—and The Mod Squad."
      }
    ]
  },
  {
    id: "burns-allen-wordfind",
    code: "L1",
    setId: "burns-and-allen",
    type: "wordfind",
    category: "Classic TV",
    era: "1950s",
    title: "Burns and Allen Word Find",
    blurb: "Track down 10 names from George and Gracie to the Mortons next door—unlocking real vaudeville-to-TV secrets along the way.",
    badgeSeries: "Goodnight Gracie Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["GEORGE", "GRACIE", "BURNS", "ALLEN", "VAUDEVILLE", "RADIO", "CIGAR", "MORTON", "BLANCHE", "RONNIE"],
    factDrops: [
      "The act started backwards: George was the comedian and Gracie played straight—until Burns noticed audiences laughing harder at Gracie's lines and flipped the roles!",
      "In 1940 Gracie ran for President on the Surprise Party ticket, kangaroo mascot and all, on a cross-country whistle-stop train tour!"
    ]
  },
  {
    id: "burns-allen-crossword",
    code: "L2",
    setId: "burns-and-allen",
    type: "crossword",
    category: "Classic TV",
    era: "1950s",
    title: "Burns and Allen Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from Nathan Birnbaum to the four Harry Mortons—100% fresh words, different from the word find!",
    badgeSeries: "Goodnight Gracie Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "George Burns was TV's first great fourth-wall breaker—he even watched the plot unfold on a television set in his den and commented on scenes he wasn't in!",
    entries: [
      { dir: "D", row: 3, col: 9, answer: "MANSFIELD", clue: "New York theatre where the first TV episodes aired live" },
      { dir: "A", row: 8, col: 3, answer: "CARNATION", clue: "Evaporated milk sponsor of the TV series" },
      { dir: "D", row: 2, col: 5, answer: "BENADERET", clue: "Bea ___, who played Blanche Morton" },
      { dir: "A", row: 3, col: 1, answer: "VONZELL", clue: "Announcer Harry ___ who played himself" },
      { dir: "D", row: 1, col: 7, answer: "COLUMBIA", clue: "CBS ___ Square, the show's Hollywood home" },
      { dir: "A", row: 5, col: 0, answer: "BIRNBAUM", clue: "Nathan ___, George Burns's birth name" },
      { dir: "D", row: 0, col: 3, answer: "HENNING", clue: "Writer Paul ___, later creator of The Beverly Hillbillies" },
      { dir: "A", row: 10, col: 2, answer: "CANTOR", clue: "Eddie ___, whose radio show gave Gracie her break" },
      { dir: "D", row: 3, col: 11, answer: "KEATING", clue: "Larry ___, the fourth and final Harry Morton" },
      { dir: "D", row: 5, col: 0, answer: "BENNY", clue: "Jack ___, the Burns' famous friend and fellow vaudevillian" }
    ]
  },
  {
    id: "burns-allen-quiz",
    code: "L3",
    setId: "burns-and-allen",
    type: "quiz",
    category: "Classic TV",
    era: "1950s",
    title: "Burns and Allen Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a missing brother to a presidential run. Beat all three for your free PDF!",
    badgeSeries: "Goodnight Gracie Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How did the Burns and Allen act originally work in vaudeville?",
        options: [
          "George was the comedian and Gracie played straight",
          "Gracie sang and George tap-danced",
          "They were a dramatic acting team"
        ],
        answer: 0,
        fact: "Burns flipped the act after noticing audiences laughed harder at Gracie's straight lines than his punchlines—and created comedy history."
      },
      {
        q: "When George closed each show with 'Say goodnight, Gracie,' what did Gracie reply?",
        options: [
          "'Goodnight, Gracie'",
          "Simply 'Goodnight'",
          "'Goodnight, George'"
        ],
        answer: 1,
        fact: "The famous exchange is often misremembered—Gracie never said 'Goodnight, Gracie.' She just said 'Goodnight.'"
      },
      {
        q: "Gracie ran for President in 1940 on which party ticket?",
        options: [
          "The Surprise Party, with a kangaroo mascot",
          "The Birthday Party, with a cake mascot",
          "The Tea Party, with a teapot mascot"
        ],
        answer: 0,
        fact: "Slogan: 'It's in the bag.' The gag grew into a book, a whistle-stop train tour, and reportedly thousands of real write-in votes."
      },
      {
        q: "What did George do in his den in later episodes?",
        options: [
          "Practiced his violin",
          "Watched the show's plot on a television set",
          "Wrote letters to the sponsor"
        ],
        answer: 1,
        fact: "Burns broke the fourth wall like nobody else on early TV, commenting on scenes he wasn't even in."
      },
      {
        q: "How many actors played neighbor Harry Morton during the TV run?",
        options: [
          "One",
          "Two",
          "Four"
        ],
        answer: 2,
        fact: "Hal March, John Brown, Fred Clark, and Larry Keating—whom George introduced mid-scene when Clark left for Broadway."
      },
      {
        q: "Why did the series end in 1958?",
        options: [
          "CBS cancelled it for low ratings",
          "Gracie retired, worn down by the grind and heart trouble",
          "George wanted to make movies"
        ],
        answer: 1,
        fact: "George tried continuing without her; the solo show lasted one season. He later won an Oscar at 80 and lived to 100."
      }
    ]
  },
  {
    id: "honeymooners-wordfind",
    code: "K1",
    setId: "honeymooners",
    type: "wordfind",
    category: "Classic TV",
    era: "1950s",
    title: "The Honeymooners Word Find",
    blurb: "Track down 10 Chauncey Street names from the Kramdens to the Raccoon Lodge—unlocking real Classic 39 secrets along the way.",
    badgeSeries: "Chauncey Street Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["RALPH", "ALICE", "KRAMDEN", "NORTON", "TRIXIE", "BROOKLYN", "GLEASON", "CARNEY", "RACCOON", "CHAUNCEY"],
    factDrops: [
      "The Honeymooners ran just one season—39 episodes in 1955–56—because Jackie Gleason believed the quality couldn't be sustained and refused to cheapen it!",
      "Audrey Meadows won the role of Alice by sending Gleason photos of herself in a frumpy housedress with no makeup—he picked the woman in the photo without recognizing her!"
    ]
  },
  {
    id: "honeymooners-crossword",
    code: "K2",
    setId: "honeymooners",
    type: "crossword",
    category: "Classic TV",
    era: "1950s",
    title: "The Honeymooners Behind-the-Scenes Crossword",
    blurb: "Ten intersecting clues from DuMont's Electronicam to the Flintstones connection—100% fresh words, different from the word find!",
    badgeSeries: "Chauncey Street Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "All 39 episodes were filmed at Manhattan's Adelphi Theatre before an audience of about 1,000, using DuMont's Electronicam system that captured live TV directly on film!",
    entries: [
      { dir: "A", row: 9, col: 0, answer: "ELECTRONICAM", clue: "DuMont camera system that filmed the live show directly on film" },
      { dir: "D", row: 1, col: 7, answer: "FLINTSTONES", clue: "Cartoon family modeled on the Kramdens and Nortons" },
      { dir: "D", row: 3, col: 10, answer: "CAVALCADE", clue: "'___ of Stars': DuMont variety show where the sketches began" },
      { dir: "A", row: 11, col: 7, answer: "SEWER", clue: "Ed Norton's workplace, the 'subterranean' beat" },
      { dir: "D", row: 4, col: 3, answer: "CHAUNCEY", clue: "328 ___ Street, the Kramdens' Brooklyn address" },
      { dir: "A", row: 7, col: 2, answer: "DUMONT", clue: "Network where Gleason hosted Cavalcade of Stars" },
      { dir: "A", row: 4, col: 1, answer: "RACCOON", clue: "The ___ Lodge, Ralph and Ed's fraternal order" },
      { dir: "D", row: 0, col: 5, answer: "KELTON", clue: "Pert ___, the original Alice in the DuMont sketches" },
      { dir: "D", row: 5, col: 0, answer: "CARNEY", clue: "Art ___, who played Ed Norton" },
      { dir: "A", row: 0, col: 1, answer: "BUICK", clue: "Sponsor behind Gleason's reported $11 million contract" }
    ]
  },
  {
    id: "honeymooners-quiz",
    code: "K3",
    setId: "honeymooners",
    type: "quiz",
    category: "Classic TV",
    era: "1950s",
    title: "The Honeymooners Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a frumpy audition photo to the lost-episodes vault. Beat all three for your free PDF!",
    badgeSeries: "Chauncey Street Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "How many episodes make up the famous 'Classic 39'?",
        options: [
          "39 episodes in a single season",
          "78 episodes over two seasons",
          "117 episodes over three seasons"
        ],
        answer: 0,
        fact: "Gleason's contract called for 78 episodes with an option for more, but he stopped after one season of 39 rather than let the quality slip."
      },
      {
        q: "How did Audrey Meadows win the role of Alice after Gleason rejected her as too pretty?",
        options: [
          "She dyed her hair and wore a wig to a second audition",
          "She sent him photos of herself in a frumpy housedress with no makeup",
          "Her sister Jayne talked Gleason into it"
        ],
        answer: 1,
        fact: "Gleason picked the woman in the photo as Alice without recognizing her. When he found out it was Meadows, he hired her on the spot."
      },
      {
        q: "Why did Gleason end the sitcom after just one season?",
        options: [
          "CBS cancelled it for low ratings",
          "He believed the material's excellence couldn't be maintained",
          "Art Carney left for Broadway"
        ],
        answer: 1,
        fact: "Ratings had slid from No. 2 to No. 19 against Perry Como, writers felt confined by the half-hour format, and Gleason refused to cheapen the show."
      },
      {
        q: "Which cast member was the only one paid residuals for Classic 39 reruns?",
        options: [
          "Jackie Gleason",
          "Art Carney",
          "Audrey Meadows"
        ],
        answer: 2,
        fact: "Meadows' brother Edward, a lawyer, insisted on a rebroadcast clause in her contract—eventually earning her millions from syndication."
      },
      {
        q: "Where did the 'Lost Episodes' turn up in 1985?",
        options: [
          "In Jackie Gleason's private vault of kinescopes",
          "In a DuMont warehouse in New Jersey",
          "In Art Carney's attic"
        ],
        answer: 0,
        fact: "Gleason had preserved kinescopes of the variety-show sketches for decades. Their 1985 release brought back dozens of routines thought lost, including Pert Kelton's original Alice."
      },
      {
        q: "Which cartoon family was modeled on the Kramdens and Nortons?",
        options: [
          "The Jetsons",
          "The Flintstones",
          "The Simpsons"
        ],
        answer: 1,
        fact: "Fred and Barney echo Ralph and Ed, with Wilma and Betty echoing Alice and Trixie. Gleason considered suing, then decided he didn't want to take Fred Flintstone off the air."
      }
    ]
  },
  {
    id: "beaver-wordfind",
    code: "J1",
    setId: "leave-it-to-beaver",
    type: "wordfind",
    category: "Classic TV",
    era: "1950s",
    title: "Leave It to Beaver Word Find",
    blurb: "Track down 10 Mayfield names from the Cleaver household to Eddie Haskell—unlocking real behind-the-scenes secrets along the way.",
    badgeSeries: "Mayfield Collector Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["BEAVER", "WALLY", "WARD", "JUNE", "CLEAVER", "MAYFIELD", "EDDIE", "LUMPY", "LARRY", "PEARLS"],
    factDrops: [
      "CBS dropped Leave It to Beaver after its first season in 1958—but ABC picked it up for five more, and reruns turned the Cleavers into America's permanent TV family!",
      "June Cleaver's famous pearls weren't a fashion statement: Barbara Billingsley wore them to cover a hollow in her neck that studio lighting turned into a shadow!"
    ]
  },
  {
    id: "beaver-crossword",
    code: "J2",
    setId: "leave-it-to-beaver",
    type: "crossword",
    category: "Classic TV",
    era: "1950s",
    title: "Leave It to Beaver Behind-the-Scenes Crossword",
    blurb: "Ten intersecting Mayfield clues from Captain Jack the alligator to the Family Scrapbook finale—100% fresh words, different from the word find!",
    badgeSeries: "Mayfield Collector Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "The intended premiere episode hid a baby alligator in a toilet tank—and CBS censors made the show the first in America to display one!",
    entries: [
      { dir: "A", row: 5, col: 0, answer: "BILLINGSLEY", clue: "Barbara ___, who played June Cleaver" },
      { dir: "D", row: 0, col: 4, answer: "CAPTAINJACK", clue: "Baby alligator the boys hid in the toilet tank (2 words)" },
      { dir: "A", row: 3, col: 2, answer: "RUTHERFORD", clue: "Last name of Lumpy and his blustery father Fred" },
      { dir: "D", row: 0, col: 7, answer: "PEARLS", clue: "June Cleaver's famous necklace" },
      { dir: "A", row: 1, col: 3, answer: "MATHERS", clue: "Jerry ___, who played Beaver in all 234 episodes" },
      { dir: "D", row: 0, col: 0, answer: "SCRAPBOOK", clue: "'Family ___': the 1963 series finale" },
      { dir: "A", row: 9, col: 4, answer: "CONNELLY", clue: "Co-creator Joe ___ whose sons inspired Wally and Beaver" },
      { dir: "D", row: 5, col: 8, answer: "LANDERS", clue: "Miss Alice ___, Beaver's beloved teacher" },
      { dir: "D", row: 1, col: 11, answer: "JUDY", clue: "___ Hensler, Beaver's classroom nemesis" },
      { dir: "A", row: 11, col: 6, answer: "MOSHER", clue: "Co-creator Bob ___ who built Mayfield with Joe Connelly" }
    ]
  },
  {
    id: "beaver-quiz",
    code: "J3",
    setId: "leave-it-to-beaver",
    type: "quiz",
    category: "Classic TV",
    era: "1950s",
    title: "Leave It to Beaver Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from a toilet-tank alligator to Eddie Haskell's real-life badge. Beat all three for your free PDF!",
    badgeSeries: "Mayfield Collector Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "In 'Captain Jack,' where did Wally and Beaver hide their baby alligator?",
        options: [
          "In the bathroom toilet tank",
          "Under Beaver's bed",
          "In the garage tool chest"
        ],
        answer: 0,
        fact: "CBS censors fought the scene for a week before allowing the tank—but not the bowl—on screen, delaying the intended premiere episode."
      },
      {
        q: "Why did Barbara Billingsley wear June Cleaver's famous pearl necklace?",
        options: [
          "The sponsor required it in her contract",
          "It covered a hollow in her neck that studio lighting shadowed",
          "It was a family heirloom she refused to take off"
        ],
        answer: 1,
        fact: "The pearls were Billingsley's own idea. In later seasons she added high heels, too—so June could stay eye-level with her fast-growing TV sons."
      },
      {
        q: "What happened to the show after CBS dropped it following its first season?",
        options: [
          "It ended after 39 episodes",
          "ABC picked it up and ran it for five more seasons",
          "It moved to Saturday morning cartoons"
        ],
        answer: 1,
        fact: "The Cleavers ran six seasons and 234 episodes in all—yet never broke into the Nielsen top 30. Reruns made them immortal."
      },
      {
        q: "How did eight-year-old Jerry Mathers win the role of Beaver?",
        options: [
          "He won a national talent contest",
          "He told casting directors he'd rather be at his Cub Scout meeting",
          "He was the producers' nephew"
        ],
        answer: 1,
        fact: "Mathers arrived in his Cub Scout uniform, honestly said he'd rather be at his den meeting, and the producers loved his candor."
      },
      {
        q: "What did Ken Osmond, who played Eddie Haskell, do after acting work dried up?",
        options: [
          "Became a Los Angeles police motorcycle officer",
          "Opened a chain of diners",
          "Became a professional wrestler"
        ],
        answer: 0,
        fact: "Osmond joined the LAPD in 1970. In 1980 he was shot three times in a foot pursuit—his vest stopped two bullets and his belt buckle deflected the third."
      },
      {
        q: "Who directed the series finale, 'Family Scrapbook'?",
        options: [
          "Alfred Hitchcock",
          "Tony Dow, who played Wally",
          "Hugh Beaumont, who played Ward Cleaver"
        ],
        answer: 2,
        fact: "Beaumont directed more than twenty episodes, including the 1963 finale—one of the first true series finales, built around the family reminiscing over a scrapbook."
      }
    ]
  },
  {
    id: "all-in-the-family-wordfind",
    code: "H1",
    setId: "all-in-the-family",
    type: "wordfind",
    category: "Classic TV",
    era: "1970s",
    title: "All in the Family Word Find",
    blurb: "Track down 10 iconic Bunker household names, creators, and Queens landmarks—unlocking real CBS censorship secrets along the way.",
    badgeSeries: "704 Hauser Street Series",
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["ARCHIE", "EDITH", "GLORIA", "MEATHEAD", "BUNKER", "QUEENS", "STIVIC", "MAUDE", "LEAR", "STEPHANIE"],
    factDrops: [
      "Anticipating nationwide outrage on January 12, 1971, CBS hired extra switchboard operators and aired an on-screen disclaimer—only for callers to praise the show!",
      "Norman Lear refused artificial laugh tracks and taped every episode twice in one night before two live studio audiences, rewriting flat jokes between shows."
    ]
  },
  {
    id: "all-in-the-family-crossword",
    code: "H2",
    setId: "all-in-the-family",
    type: "crossword",
    category: "Classic TV",
    era: "1970s",
    title: "All in the Family Backstage Crossword",
    blurb: "Ten intersecting clues from cast surnames to pilot history—100% fresh words, different from the word find!",
    badgeSeries: "704 Hauser Street Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Every word in this crossword comes straight from your All in the Family Archive—from co-creator Bud Yorkin to Edith's Cousin Liz!",
    entries: [
      { dir: "A", row: 1, col: 1, answer: "STAPLETON", clue: "Jean ___, Emmy-winning actress who played Edith" },
      { dir: "D", row: 1, col: 1, answer: "STRUTHERS", clue: "Sally ___, who played 'Daddy's little girl' Gloria" },
      { dir: "D", row: 0, col: 8, answer: "YORKIN", clue: "Co-creator Bud ___ who developed the show with Norman Lear" },
      { dir: "A", row: 3, col: 1, answer: "REINER", clue: "Rob ___, who won the role of Mike at age 23" },
      { dir: "A", row: 5, col: 5, answer: "OCONNOR", clue: "Carroll ___, who grounded Archie in real Queens conviction" },
      { dir: "A", row: 7, col: 0, answer: "HEFNER", clue: "Barney ___, Archie's easygoing next-door neighbor and lodge buddy" },
      { dir: "D", row: 4, col: 10, answer: "LORENZO", clue: "Next-door neighbors Irene & Frank ___" },
      { dir: "A", row: 9, col: 1, answer: "STIFLE", clue: "Archie's signature command to Edith: '___ yourself!'" },
      { dir: "A", row: 10, col: 7, answer: "PILOT", clue: "1968 or 1969 test episode ABC passed on before CBS picked up the show" },
      { dir: "D", row: 9, col: 5, answer: "LIZ", clue: "Edith's late Cousin ___ in the Emmy-winning 1977 episode" }
    ]
  },
  {
    id: "all-in-the-family-quiz",
    code: "H3",
    setId: "all-in-the-family",
    type: "quiz",
    category: "Classic TV",
    era: "1970s",
    title: "All in the Family Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the 1971 disclaimer to Edith's pink slipper. Beat all three for your free PDF!",
    badgeSeries: "704 Hauser Street Series",
    badgeCard: "Card #03 of 03",
    badgeTier: "gold",
    questions: [
      {
        q: "What everyday household sound did All in the Family famously become the first American network TV show to air?",
        options: [
          "A vacuum cleaner running",
          "A flushing toilet",
          "A microwave beeping"
        ],
        answer: 1,
        fact: "CBS Standards and Practices fought over the off-screen toilet flush during Mike and Gloria's wedding episode—making TV history when it aired."
      },
      {
        q: "Why did CBS hire dozens of extra switchboard operators for the January 12, 1971 premiere?",
        options: [
          "To run a live viewer trivia contest",
          "Executives braced for nationwide viewer outrage—though phones lit up with overwhelming support",
          "To take orders for the theme song record"
        ],
        answer: 1,
        fact: "CBS even aired an unprecedented on-screen disclaimer before Episode 1, yet audiences embraced the show and made it No. 1 for five straight years."
      },
      {
        q: "How did Norman Lear tape each episode without using artificial canned laugh tracks?",
        options: [
          "He taped every episode twice in one night before two live studio audiences, rewriting flat jokes in between",
          "He hired professional comedians to sit in the front row",
          "He recorded audience laughter at Broadway plays"
        ],
        answer: 0,
        fact: "Lear warmed up the crowd personally, then gathered writers and cast onstage between the two tapings to sharpen lines before the second audience arrived."
      },
      {
        q: "Which two future Hollywood movie stars were considered for Mike 'Meathead' Stivic before 23-year-old Rob Reiner won the role?",
        options: [
          "Al Pacino and Robert De Niro",
          "Harrison Ford and Richard Dreyfuss",
          "Jack Nicholson and Dustin Hoffman"
        ],
        answer: 1,
        fact: "Lear initially thought Reiner was too young in 1968, but after seeing him on Headmaster in 1970, Reiner re-auditioned and won the part in minutes."
      },
      {
        q: "Which Season 8 storyline won a writing Emmy and was adopted by the NYPD as a training film?",
        options: [
          "Sammy's Visit",
          "Edith's 50th Birthday",
          "The Draft Dodger"
        ],
        answer: 1,
        fact: "Consulted with Gail Abarbanel of the Santa Monica Rape Treatment Center, the episode saw Edith fight off an attacker by slamming a hot cake pan into his face."
      },
      {
        q: "In Archie Bunker's Place ('Archie Alone'), what item did Archie find under their bed that finally made him break down over Edith's death?",
        options: [
          "Her handwritten recipe book",
          "Her pink slipper",
          "Her wedding photograph"
        ],
        answer: 1,
        fact: "After Jean Stapleton stepped away following nine seasons, Archie suppressed his grief until finding Edith's pink slipper—becoming one of TV's most powerful scenes."
      }
    ]
  },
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
    badgeCard: "Card #01 of 04",
    badgeTier: "gold",
    words: ["HUEY", "SPORTS", "FORE", "CLOVER", "LINNDRUM", "EXODISCO", "GIBSON", "COLLA", "HAYES", "HOPPER"],
    factDrops: [
      "Fearing corporate chaos during a 1983 merger, Huey hid the master tapes for Sports under his bed—letting engineer Bob Clearmountain mix only one tape at a time!",
      "While re-cutting 'I Want a New Drug' on a LinnDrum machine, Huey bumped the tempo by just 2 beats per minute (105 to 107 BPM) to lock in the smash groove!"
    ]
  },
  {
    id: "huey-crossword",
    code: "G2",
    setId: "huey-lewis",
    type: "crossword",
    category: "Classic Music",
    era: "1980s",
    title: "Huey Lewis & The News Crossword",
    blurb: "Ten intersecting clues from Chrysalis Records to Cleveland's Agora Ballroom—100% fresh words, different from the word find!",
    badgeSeries: "Jukebox 45 RPM Gold",
    badgeCard: "Card #02 of 04",
    badgeTier: "gold",
    fact: "Every word in this crossword comes straight from the Huey Lewis Anthology—from super-producer Mutt Lange to 49ers legend Ronnie Lott!",
    entries: [
      { dir: "A", row: 1, col: 2, answer: "CHRYSALIS", clue: "Record label that panicked 24 hours before sleeves went to press" },
      { dir: "D", row: 0, col: 7, answer: "MARIN", clue: "California county where Monday night jams at Uncle Charlie's began" },
      { dir: "A", row: 4, col: 4, answer: "PRINCE", clue: "Superstar whose solo line Huey sang last-minute on 'We Are the World'" },
      { dir: "D", row: 4, col: 4, answer: "POWER", clue: "'The ___ of Love': first Billboard Hot 100 No. 1 hit" },
      { dir: "A", row: 6, col: 4, answer: "WEATHER", clue: "2020 final studio album mixed on Huey's last 3 days of hearing" },
      { dir: "D", row: 6, col: 6, answer: "AGORA", clue: "Cleveland's legendary ___ Ballroom that inspired 'The Heart of Rock & Roll'" },
      { dir: "A", row: 8, col: 2, answer: "MARIO", clue: "Bassist ___ Cipollina, who played 16 years with The News" },
      { dir: "D", row: 8, col: 2, answer: "MUTT", clue: "Producer '___' Lange who wrote 'Do You Believe in Love'" },
      { dir: "A", row: 10, col: 5, answer: "MADDEN", clue: "NFL broadcaster John ___ who called out the 49ers on CBS" },
      { dir: "A", row: 11, col: 0, answer: "LOTT", clue: "49ers legend Ronnie ___ who sang backup on 'Hip to Be Square'" }
    ]
  },
  {
    id: "huey-quiz",
    code: "G3",
    setId: "huey-lewis",
    type: "quiz",
    category: "Classic Music",
    era: "1980s",
    title: "The Heart of Rock & Roll Trivia Quiz",
    blurb: "Six true stories from hiding Sports tapes under a bed to Back to the Future and the 49ers choir. Beat all three for your free PDF!",
    badgeSeries: "Jukebox 45 RPM Gold",
    badgeCard: "Card #03 of 04",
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
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["LUCY", "RICKY", "FRED", "ETHEL", "DESILU", "MERTZ", "PEPITO", "TROPICANA", "WESTPORT", "RICARDO"],
    factDrops: [
      "In the lost 1951 pilot, Fred and Ethel didn't exist—the plot starred Pepito the Spanish Clown, whose widow kept the only 16mm print under her bed for nearly 40 years!",
      "Lucille Ball and Desi Arnaz took a pay cut across the first 39 episodes so they could film on 35mm movie stock and keep 100% ownership of the negatives—inventing modern reruns!"
    ]
  },
  {
    id: "lucy-crossword",
    code: "F2",
    setId: "lucy-desilu",
    type: "crossword",
    category: "Classic TV",
    era: "1950s",
    title: "I Love Lucy & Desilu Crossword",
    blurb: "Eleven intersecting clues from RKO Studios to the chocolate factory—100% different words from the word find!",
    badgeSeries: "Desilu Studio Classics",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "In 1957, Desilu bought the exact RKO Studios lot that had fired Lucille Ball when she was a $50-a-week contract player in the 1930s!",
    entries: [
      { dir: "A", row: 1, col: 2, answer: "STARTREK", clue: "1966 sci-fi series Lucille Ball greenlit over her board's advice (2 words)" },
      { dir: "D", row: 1, col: 4, answer: "ARNAZ", clue: "Desi ___, who traded a pay cut for 35mm film ownership" },
      { dir: "D", row: 1, col: 7, answer: "RKO", clue: "Studio bought by Desilu in 1957 that once fired young Lucille Ball" },
      { dir: "A", row: 3, col: 6, answer: "GORDON", clue: "Gale ___, first choice for Fred and co-star on The Lucy Show" },
      { dir: "D", row: 1, col: 11, answer: "VANCE", clue: "Vivian ___, Broadway star who played Ethel Mertz" },
      { dir: "A", row: 4, col: 1, answer: "CUBA", clue: "Homeland of bandleader Desi Arnaz" },
      { dir: "D", row: 4, col: 1, answer: "CANDY", clue: "Type of conveyor-belt factory in 'Job Switching'" },
      { dir: "A", row: 7, col: 1, answer: "DEDE", clue: "Lucille Ball's mother ___ whose laugh is heard in the audience" },
      { dir: "A", row: 5, col: 7, answer: "GRAPE", clue: "Fruit in the Italian vat where Lucy nearly drowned" },
      { dir: "D", row: 5, col: 9, answer: "APPLE", clue: "___ pectin: what actually filled the Vitameatavegamin bottle" },
      { dir: "A", row: 8, col: 6, answer: "BALL", clue: "First woman to run a major Hollywood studio: Lucille ___" }
    ]
  },
  {
    id: "lucy-quiz",
    code: "F3",
    setId: "lucy-desilu",
    type: "quiz",
    category: "Classic TV",
    era: "1950s",
    title: "I Love Lucy & Desilu Trivia Quiz",
    blurb: "Six true behind-the-scenes questions from the Ricardos' apartment to Lucille Ball running Desilu Studios. Finish all three for your free PDF!",
    badgeSeries: "Desilu Studio Classics",
    badgeCard: "Card #03 of 03",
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
    badgeCard: "Card #01 of 03",
    badgeTier: "gold",
    words: ["ANDY", "BARNEY", "AUNTBEE", "OPIE", "FLOYD", "GOMER", "GOOBER", "OTIS", "MAYBERRY", "MOUNTAIRY"],
    factDrops: [
      "The whistling theme song 'The Fishin' Hole' was written in 15 minutes by Earle Hagen—who whistled the track himself while his son snapped his fingers!",
      "In the opening credits, six-year-old Ron Howard couldn't throw the pebble far enough to splash, so a prop man hid behind a bush and tossed a rock on cue!"
    ]
  },
  {
    id: "mayberry-crossword",
    code: "E2",
    setId: "mayberry",
    type: "crossword",
    category: "Classic TV",
    era: "1960s",
    title: "Mayberry Behind-the-Scenes Crossword",
    blurb: "Ten intersecting Mayberry clues from Snappy Lunch to Ford squad cars—100% different words from the word find!",
    badgeSeries: "Mayberry Collector Series",
    badgeCard: "Card #02 of 03",
    badgeTier: "gold",
    fact: "Ford delivered brand-new patrol cars free every season—and prop masters moved the same JL-327 license plate onto each one!",
    entries: [
      { dir: "A", row: 1, col: 1, answer: "PICKLES", clue: "Aunt Bee's kerosene-tasting fair entry secretly swapped by Andy & Barney" },
      { dir: "D", row: 1, col: 1, answer: "PILOT", clue: "Mount ___: fictional town named after real Pilot Mountain, NC" },
      { dir: "D", row: 0, col: 3, answer: "MCNEAR", clue: "Howard ___, beloved actor who played Floyd after his stroke" },
      { dir: "D", row: 1, col: 7, answer: "SNAPPY", clue: "___ Lunch: real Mount Airy hot dog spot mentioned in Season 1" },
      { dir: "A", row: 6, col: 5, answer: "TAYLOR", clue: "Last name of Mayberry's wise sheriff" },
      { dir: "D", row: 6, col: 10, answer: "RFD", clue: "Mayberry ___: 1968–1971 continuation starring Ken Berry" },
      { dir: "A", row: 8, col: 7, answer: "FORD", clue: "Automaker that supplied free Mayberry squad cars every fall" },
      { dir: "D", row: 8, col: 7, answer: "FIFE", clue: "Last name of Don Knotts's single-bullet deputy" },
      { dir: "A", row: 11, col: 4, answer: "HELEN", clue: "Schoolteacher Miss Crump's first name" },
      { dir: "D", row: 7, col: 4, answer: "LUNCH", clue: "Snappy ___: opened in 1923 at 125 N. Main St." }
    ]
  },
  {
    id: "mayberry-quiz",
    code: "E3",
    setId: "mayberry",
    type: "quiz",
    category: "Classic TV",
    era: "1960s",
    title: "The Ultimate Mayberry Trivia Quiz",
    blurb: "Six behind-the-scenes questions straight from Mayberry history. Clear all three to unlock your free PDF gift!",
    badgeSeries: "Mayberry Collector Series",
    badgeCard: "Card #03 of 03",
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
    id: "vinyl-hitmakers-quiz",
    code: "B2",
    type: "quiz",
    category: "Classic Music",
    era: "1965–1985",
    title: "Vinyl Vault: Hitmakers & B-Sides",
    blurb: "Four rapid-fire questions on studio magic, 45 RPM records, and legendary riffs.",
    badgeSeries: "Jukebox 45 RPM Gold",
    badgeCard: "Card #04 of 04",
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
    badgeCard: "Card #01 of 01",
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
    badgeCard: "Card #01 of 02",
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
    badgeCard: "Card #04 of 04",
    fact: "Postmarked in February 1959, Palm Canyon Drive was already a legendary 1950s desert playground lined with neon storefronts, palm trees, and mid-century Hollywood hideaways."
  },
  {
    id: "diner-1958",
    era: "1950s",
    title: "1958 · Route 66 Neon Diner",
    image: "images/diner-1958.jpg",
    fallbackTheme: "diner",
    badgeSeries: "Route 66 Chrome",
    badgeCard: "Card #01 of 04",
    fact: "Hand-bent glass neon tubes filled with neon and argon lit up thousands of Route 66 diners and roadside motels throughout the 1950s."
  },
  {
    id: "drivein-1974",
    era: "1970s",
    title: "1974 · Twilight Drive-In Screen",
    image: "images/drivein-1974.jpg",
    fallbackTheme: "drivein",
    badgeSeries: "Route 66 Chrome",
    badgeCard: "Card #02 of 04",
    fact: "Intermission reels with dancing hot dogs and glowing marquee clocks were engineered specifically to pull families toward the snack bar before feature two."
  },
  {
    id: "jukebox-1983",
    era: "1980s",
    title: "1983 · Late-Night Vinyl & Arcade Shop",
    image: "images/arcade-1983.jpg",
    fallbackTheme: "jukebox",
    badgeSeries: "Route 66 Chrome",
    badgeCard: "Card #03 of 04",
    fact: "Classic 1950s–80s jukeboxes used mechanical selector pins and rotating title drums—allowing listeners to browse hundreds of 45 RPM records at a glance."
  },
  {
    id: "record-store-1976",
    era: "1970s",
    title: "1976 · Saturday at the Record Store",
    image: "images/record-store-1976.jpg",
    fallbackTheme: "jukebox",
    badgeSeries: "Seventies Gold",
    badgeCard: "Card #01 of 04",
    fact: "In the 1970s, a new LP cost about $5 to $7, and listening stations with big padded headphones let you preview an album before you spent your allowance on it."
  },
  {
    id: "kitchen-1974",
    era: "1970s",
    title: "1974 · Harvest Gold Kitchen",
    image: "images/kitchen-1974.jpg",
    fallbackTheme: "diner",
    badgeSeries: "Seventies Gold",
    badgeCard: "Card #02 of 04",
    fact: "Harvest gold and avocado green ruled 1970s kitchens, and the wall-mounted rotary phone with its long curly cord was the family's social network."
  },
  {
    id: "roller-rink-1978",
    era: "1970s",
    title: "1978 · Friday Night Roller Rink",
    image: "images/roller-rink-1978.jpg",
    fallbackTheme: "drivein",
    badgeSeries: "Seventies Gold",
    badgeCard: "Card #03 of 04",
    fact: "At the height of the roller disco craze, the DJ would call couples-only and reverse-direction skates, and the mirror ball did the rest."
  },
  {
    id: "soda-fountain-1955",
    era: "1950s",
    title: "1955 · Soda Fountain Malt Shop",
    image: "images/soda-fountain-1955.jpg",
    fallbackTheme: "diner",
    badgeSeries: "Fifties Favorites",
    badgeCard: "Card #01 of 03",
    fact: "A malt shop milkshake cost about a quarter in the 1950s, and soda jerks mixed them by hand on spindle machines behind the counter."
  },
  {
    id: "drivein-theater-1957",
    era: "1950s",
    title: "1957 · Drive-In Movie Night",
    image: "images/drivein-theater-1957.jpg",
    fallbackTheme: "drivein",
    badgeSeries: "Fifties Favorites",
    badgeCard: "Card #02 of 03",
    fact: "At the drive-in, you hung a metal speaker on your car window, and the snack bar countdown reel told you exactly how long you had to get popcorn."
  },
  {
    id: "main-street-1954",
    era: "1950s",
    title: "1954 · Saturday on Main Street",
    image: "images/main-street-1954.jpg",
    fallbackTheme: "diner",
    badgeSeries: "Fifties Favorites",
    badgeCard: "Card #03 of 03",
    fact: "Saturday on Main Street meant the five-and-dime, the barber shop, and window shopping with the whole town out in their best clothes."
  },
  {
    id: "sock-hop-1962",
    era: "1960s",
    title: "1962 · School Sock Hop",
    image: "images/sock-hop-1962.jpg",
    fallbackTheme: "jukebox",
    badgeSeries: "Sixties Classics",
    badgeCard: "Card #01 of 05",
    fact: "Sock hops got their name because dancers took their shoes off to protect the gym floor, sliding around in their socks to the record player."
  },
  {
    id: "bowling-1964",
    era: "1960s",
    title: "1964 · League Night Bowling",
    image: "images/bowling-1964.jpg",
    fallbackTheme: "diner",
    badgeSeries: "Sixties Classics",
    badgeCard: "Card #02 of 05",
    fact: "Before automatic scoring, bowlers kept score by hand on paper sheets while an overhead projector beamed the numbers onto a screen."
  },
  {
    id: "living-room-1966",
    era: "1960s",
    title: "1966 · Family TV Night",
    image: "images/living-room-1966.jpg",
    fallbackTheme: "diner",
    badgeSeries: "Sixties Classics",
    badgeCard: "Card #03 of 05",
    fact: "Color TV was still a luxury in the mid-1960s, and somebody always had to get up and adjust the rabbit ears for a clear picture."
  },
  {
    id: "backyard-bbq-1968",
    era: "1960s",
    title: "1968 · Backyard Barbecue",
    image: "images/backyard-bbq-1968.jpg",
    fallbackTheme: "diner",
    badgeSeries: "Sixties Classics",
    badgeCard: "Card #04 of 05",
    fact: "The charcoal grill, the picnic table, and the lawn sprinkler were the holy trinity of a 1960s suburban summer evening."
  },
  {
    id: "motel-pool-1969",
    era: "1960s",
    title: "1969 · Road Trip Motel Pool",
    image: "images/motel-pool-1969.jpg",
    fallbackTheme: "drivein",
    badgeSeries: "Sixties Classics",
    badgeCard: "Card #05 of 05",
    fact: "Family road trips meant a station wagon, a paper map, and a motel with a pool and a neon sign you could see from the highway."
  },
  {
    id: "county-fair-1977",
    era: "1970s",
    title: "1977 · County Fair Midway",
    image: "images/county-fair-1977.jpg",
    fallbackTheme: "drivein",
    badgeSeries: "Seventies Gold",
    badgeCard: "Card #04 of 04",
    fact: "The county fair midway ran on tickets, ring toss, and cotton candy, and the Ferris wheel lights could be seen from the parking field."
  },
  {
    id: "arcade-1984",
    era: "1980s",
    title: "1984 · Token Arcade",
    image: "images/arcade-1984.jpg",
    fallbackTheme: "jukebox",
    badgeSeries: "Eighties Neon",
    badgeCard: "Card #01 of 04",
    fact: "Arcade tokens were gold to a 1980s kid, and a high score with your initials on the screen was neighborhood fame."
  },
  {
    id: "block-party-1985",
    era: "1980s",
    title: "1985 · Boombox Block Party",
    image: "images/block-party-1985.jpg",
    fallbackTheme: "jukebox",
    badgeSeries: "Eighties Neon",
    badgeCard: "Card #02 of 04",
    fact: "A boombox with fresh D batteries was the sound system of the 1980s, and breakdancing on cardboard drew a crowd on any block."
  },
  {
    id: "mall-food-court-1986",
    era: "1980s",
    title: "1986 · Mall Food Court",
    image: "images/mall-food-court-1986.jpg",
    fallbackTheme: "diner",
    badgeSeries: "Eighties Neon",
    badgeCard: "Card #03 of 04",
    fact: "The mall was the 1980s hangout, and the food court fountain was the meeting spot everyone could find."
  },
  {
    id: "video-store-1987",
    era: "1980s",
    title: "1987 · Friday Night Video Rental",
    image: "images/video-store-1987.jpg",
    fallbackTheme: "jukebox",
    badgeSeries: "Eighties Neon",
    badgeCard: "Card #04 of 04",
    fact: "Friday night meant browsing the video store aisles, hoping the new release was not already rented, and remembering to rewind."
  },
  {
    id: "saturday-cartoons-1993",
    era: "1990s",
    title: "1993 · Saturday Morning Cartoons",
    image: "images/saturday-cartoons-1993.jpg",
    fallbackTheme: "diner",
    badgeSeries: "Nineties Rewind",
    badgeCard: "Card #01 of 05",
    fact: "Saturday morning cartoons started early, cereal bowl in hand, and you had to be in front of the TV because there was no pausing."
  },
  {
    id: "cd-store-1994",
    era: "1990s",
    title: "1994 · CD Store Listening Station",
    image: "images/cd-store-1994.jpg",
    fallbackTheme: "jukebox",
    badgeSeries: "Nineties Rewind",
    badgeCard: "Card #02 of 05",
    fact: "In the 1990s you previewed a CD at the listening station with the big store headphones before spending fifteen dollars on it."
  },
  {
    id: "pizza-party-1995",
    era: "1990s",
    title: "1995 · Pizza Arcade Birthday",
    image: "images/pizza-party-1995.jpg",
    fallbackTheme: "diner",
    badgeSeries: "Nineties Rewind",
    badgeCard: "Card #03 of 05",
    fact: "A 1990s birthday meant pizza, soda pitchers, a cup of tokens, and trading prize tickets for something plastic and perfect."
  },
  {
    id: "computer-room-1996",
    era: "1990s",
    title: "1996 · Dial-Up Computer Room",
    image: "images/computer-room-1996.jpg",
    fallbackTheme: "jukebox",
    badgeSeries: "Nineties Rewind",
    badgeCard: "Card #04 of 05",
    fact: "Getting online in the 1990s meant the modem screech, tying up the phone line, and hoping nobody picked up the kitchen phone."
  },
  {
    id: "computer-lab-1998",
    era: "1990s",
    title: "1998 · School Computer Lab",
    image: "images/computer-lab-1998.jpg",
    fallbackTheme: "jukebox",
    badgeSeries: "Nineties Rewind",
    badgeCard: "Card #05 of 05",
    fact: "School computer lab meant beige monitors, floppy disks with your name on the label, and typing games that taught by racing."
  }
];

// 5. ADD NEW BACKSTAGE STORY VAULT ARTICLES HERE
const STORY_ARTICLES = [
  {
    id: "story-michael-jackson",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "Every Song a Single.",
    teaser: "A Gary childhood, a Scarecrow, one glove \u2014 and the album that outsold everything, told plainly.",
    relatedGameId: "michael-jackson-quiz",
    body: [
      "Michael Joseph Jackson was born in Gary, Indiana, in 1958, the eighth of ten children in a two-bedroom house. His father Joseph rehearsed the boys relentlessly, and by 1970 the Jackson 5 had done something no group had done before: their first four Motown singles all reached number one. Michael was eleven when the run began. Solo hits followed while he was still a teenager, and when the group left Motown for Epic he began writing more of the material himself.",
      "In 1978 he played the Scarecrow in The Wiz, whose music was supervised by Quincy Jones. Jackson asked Jones to recommend producers for his next solo album; Jones offered to do it himself. Off the Wall (1979) produced two number-one singles and made Jackson the first solo artist to place four singles from one album in the American top ten. It won only one Grammy, and Jackson took that as a snub. The next album, he said, would be impossible to ignore \u2014 every song strong enough to be a single.",
      "Thriller, released November 29, 1982, was that album. It became the first to generate seven top-ten singles, spent 37 non-consecutive weeks at number one in America, and was the best-selling album in the United States in both 1983 and 1984. On the Motown 25 special in 1983 he debuted the moonwalk in a single rhinestone glove before an estimated 47 million viewers, and the Thriller short film, directed by John Landis with Vincent Price speaking, changed what a music video could be. Sales are commonly estimated around 70 million copies worldwide. In February 1984 the album won eight Grammys in one night. That spring, the Footloose soundtrack briefly knocked it off the top of the chart \u2014 Footloose holds its own set on our Classic Movies shelf.",
      "Bad (1987) became the first album to produce five number-one singles, and Dangerous and later records kept him a global draw. From 1993 onward, allegations of child sexual abuse shadowed his life: he denied them, settled a civil suit in 1994 without admitting guilt, and in 2005 a jury acquitted him on all counts. He died in 2009 at 50, rehearsing a comeback. Later claims, including the 2019 documentary Leaving Neverland, remain disputed by his estate. Our compendium gives the music its chapters and those facts a plain one of their own. That is why our badge set is the Thriller Series.",
      "Beat all three Michael Jackson games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Michael Jackson Compendium: Gary, Quincy Jones, Thriller, Bad, and a plain note on the rest."
    ]
  },
  {
    id: "story-garth-brooks",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "A Million People in Central Park.",
    teaser: "A Yukon bouncer, nine diamond albums, a fictional rocker \u2014 and the night Manhattan sang country.",
    relatedGameId: "garth-brooks-quiz",
    body: [
      "Troyal Garth Brooks was born in Tulsa, Oklahoma, in 1962 and raised in Yukon, west of Oklahoma City, the youngest of six children. His mother Colleen had recorded for Capitol in the 1950s, and the family held weekly talent nights where every child had to perform. At Oklahoma State he threw the javelin, studied advertising, worked nights as a bouncer, and sang in clubs. A first trip to Nashville failed; the second stuck, and with producer Allen Reynolds he made a 1989 debut that closed with The Dance.",
      "Then the scale changed. No Fences (1990) carried Friends in Low Places and spent 23 weeks atop the country chart, eventually certified for more than 17 million U.S. units. Ropin' the Wind (1991) became the first album to debut at number one on both the Billboard 200 and the country chart. For eleven weeks in 1992 he held the top three country album spots at once. Alongside Shania Twain, who holds her own set on our Classic Music shelf, he made country the best-selling genre in America.",
      "On August 7, 1997, he played a free concert in Central Park and an estimated 980,000 people came \u2014 the largest crowd in the park's history \u2014 with Billy Joel and Don McLean as guests and 14.6 million watching on HBO. Double Live sold a million copies in a week. He is the only artist with nine diamond albums, though the honest footnote is that the RIAA counts each disc of a multi-disc set as a unit.",
      "In 1999 he became Chris Gaines, a fictional rock singer invented for a film never made; the album stumbled, though Lost in You became his only top-ten pop single. He stepped away in 2000 to raise his daughters, married Trisha Yearwood, and returned to record-breaking tours and the Country Music Hall of Fame. That is why our badge set is the Low Places Series.",
      "Beat all three Garth Brooks games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Garth Brooks Compendium: Yukon, No Fences, Central Park, and Chris Gaines in full."
    ]
  },
  {
    id: "story-tlc",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "Crazy, Sexy, Cool \u2014 and Broke at the Top.",
    teaser: "Three Atlanta voices, a diamond album, a bankruptcy filing, and a chair left empty on purpose.",
    relatedGameId: "tlc-quiz",
    body: [
      "TLC came together in Atlanta around 1990, when producer Ian Burke and teenager Crystal Jones imagined a tomboyish girl group answering Bell Biv DeVoe. Tionne Watkins answered the call, and so did Lisa Lopes, newly arrived from Philadelphia with a small keyboard and about $750. Singer Perri \u201cPebbles\u201d Reid took them on, Rozonda Thomas replaced Jones, and the letters settled: T-Boz, Left Eye, and Chilli. Signed to L.A. Reid and Babyface's LaFace label, they debuted in 1992 in baggy clothes with condoms pinned on as a safe-sex message, and the hits started immediately.",
      "The second album made them superstars. CrazySexyCool (1994) \u2014 Left Eye the Crazy, Chilli the Sexy, T-Boz the Cool \u2014 traded cartoon energy for smooth, grown-up R&B. Creep held number one for four weeks; Waterfalls, a warning about drugs and unsafe sex wrapped in silk, spent seven weeks on top and won MTV's Video of the Year. The album became the first by a girl group certified diamond in America. And then, in 1995, at the very height of it, TLC filed for bankruptcy, saying their contracts left them a fraction of what the sales suggested.",
      "The fight to fix their affairs, plus T-Boz's sickle cell anemia, silenced the group for over four years. Fans wrote letters; the letters named the comeback. FanMail (1999) debuted at number one, No Scrubs put a new word in the language, Unpretty topped the chart too, and the tally reached nine top-ten hits, four number ones, five Grammys, and more than 60 million records \u2014 the best-selling American girl group since the Supremes, who hold their own set on our Classic Music shelf.",
      "On April 25, 2002, Lisa \u201cLeft Eye\u201d Lopes was killed in a car accident in Honduras. She was 30. T-Boz and Chilli finished the album in progress with her recorded verses and made a decision they have kept ever since: no replacement, ever. TLC continues as a duo, with Left Eye's place in the formation left open. That is why our badge set is the Waterfalls Series.",
      "Beat all three TLC games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page TLC Compendium: Atlanta, CrazySexyCool, FanMail, and the trio in full."
    ]
  },
  {
    id: "story-shania-twain",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "The Girl Who Raised Her Family First.",
    teaser: "A Timmins club singer, a rock producer's phone call, forty million albums \u2014 and a voice she had to win back.",
    relatedGameId: "shania-twain-quiz",
    body: [
      "Shania Twain was born Eilleen Regina Edwards in Windsor, Ontario, in 1965 and raised in Timmins, a mining town in the northern Ontario bush, by her mother Sharon and her stepfather Jerry Twain, an Ojibwe man whose surname she kept. Money was scarce and home could be turbulent, so the gifted child went to work: singing in local clubs by about age eight, sometimes in the small hours, helping supplement the family income. Her stage name, chosen years later, is commonly explained as an Ojibwe phrase meaning \u201cI'm on my way.\u201d",
      "The way was not straight. At 21 she moved to Toronto to sing and write, and in November 1987 her mother and stepfather were killed in a car crash. She came home and raised her younger sister and two brothers, supporting them by singing in a revue at the Deerhurst Resort in Huntsville. Only when her siblings were grown did she chase Nashville, signing with Mercury in the early 1990s. Her 1993 debut sold quietly \u2014 but it reached Robert John \u201cMutt\u201d Lange, the producer behind AC/DC and Def Leppard, who wanted to try country music. They wrote together, fell in love, and married that December.",
      "The partnership rewired the genre. The Woman in Me (1995) paired her writing with Lange's rock-sized production, won the Grammy for Best Country Album, and sold more than 18 million copies. Come On Over (1997) went further: twelve singles, country mixes and pop mixes for different markets, You're Still the One at number two on the Hot 100, and worldwide sales commonly reported around 40 million copies \u2014 the best-selling country album ever and the best-selling studio album by a female solo artist. Up! made her the only female artist with three consecutive diamond albums in America.",
      "Then Lyme disease damaged the nerves of her vocal cords, her marriage ended, and the Queen of Country Pop fell silent for years, unsure she would sing again. She rebuilt her voice and returned with a Las Vegas residency at the Colosseum at Caesars Palace in 2012 \u2014 the room C\u00e9line Dion, her fellow Canadian superstar, made famous, and C\u00e9line holds her own set on our Classic Music shelf \u2014 then the number-one album Now in 2017. That is why our badge set is the Come On Over Series.",
      "Beat all three Shania Twain games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Shania Twain Compendium: Timmins, Mutt Lange, forty million copies, and the comeback in full."
    ]
  },
  {
    id: "story-mariah-carey",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "The Tape in the Car.",
    teaser: "A backup singer, a cassette, a record chief who turned his car around \u2014 and a Christmas song that waited twenty-five years.",
    relatedGameId: "mariah-carey-quiz",
    body: [
      "In December 1988, a nineteen-year-old backup singer from Long Island went to a music-industry party on the arm of her boss, freestyle star Brenda K. Starr, and handed her demo tape to Tommy Mottola, the head of Columbia Records. Mottola played the cassette in his car on the ride home, told the driver to turn around, and arrived back at the party to find she had already left. It took him about two weeks to track her down. A rival label showed interest, a bidding war flickered, and Mariah Carey signed to Columbia.",
      "She had been preparing for that room her whole life. Born in Huntington, Long Island, in 1969 to an Afro-Venezuelan engineer father and an Irish-American opera-singer mother, she grew up moving often, money tight, mimicking her mother's vocal exercises as a toddler and singing on demo sessions in Long Island studios while still in high school, co-writing with Ben Margulies. After graduation came Manhattan: a one-bedroom shared with four other young women, waitressing, coat-checking, 500 hours of beauty school as a fallback, and the backup gig with Starr that changed everything.",
      "Columbia spent more than a million dollars launching her in 1990, and the launch worked beyond anyone's arithmetic. Vision of Love reached number one that August; so did her next four singles, making her the only artist ever to begin a career with five consecutive American number ones. Music Box became her best-selling album, Daydream fused pop and hip-hop on the Fantasy remix and held number one for sixteen weeks with One Sweet Day, and Billboard named her Artist of the Decade for the 1990s. In the summer of 1994 she and Walter Afanasieff wrote a Christmas song and recorded it in August, decorations up in the studio; twenty-five years later All I Want for Christmas Is You finally reached number one, her nineteenth, the most by any solo artist.",
      "The personal story turned in 1997, when she separated from Mottola, by then her husband as well as her label chief, and released Butterfly \u2014 breathier, freer, fully R&B, and the album she calls her magnum opus. That is why our badge set is the Butterfly Series. Whitney Houston, the rival the industry invented for her, became her duet partner on the Oscar-winning When You Believe in 1998, and holds her own set on our Classic Music shelf.",
      "Beat all three Mariah Carey games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Mariah Carey Compendium: the demo tape, five in a row, the Christmas song, and the butterfly in full."
    ]
  },
  {
    id: "story-ben-hur",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "The Flip They Kept.",
    teaser: "A studio betting its life, an eighteen-acre arena, and an accident that became cinema history.",
    relatedGameId: "ben-hur-quiz",
    body: [
      "By the mid-1950s, Metro-Goldwyn-Mayer was dying. Television had broken the studio system, profits had collapsed, and the grandest lot in Hollywood needed a miracle. Producer Sam Zimbalist offered one: a new version of Lew Wallace's 1880 novel Ben-Hur: A Tale of the Christ, shot in Rome at a cost of about $15.2 million \u2014 the largest budget in film history to that point. It was a bet-the-company picture, and everybody on the lot knew it.",
      "At Cinecitta Studios, Italian craftsmen built Jerusalem and Antioch across the back lot: at least 300 sets, 100,000 costumes, some 10,000 extras, 2,500 horses. Charlton Heston, fresh from parting the Red Sea as Moses, played Judah, betrayed by his boyhood friend Messala, played by Stephen Boyd, condemned to row in the galleys, and returned to settle the account in the arena. Director William Wyler, a master of intimate drama, kept the camera on faces inside the spectacle. Zimbalist never saw it finished; he died of a heart attack in Rome in November 1958, and the Best Picture Oscar would come to him posthumously.",
      "The chariot race is still the summit. The arena covered eighteen acres, the largest single set ever built, and nine four-horse teams raced before thousands of extras under stunt coordinator Yakima Canutt and his son Joe. The most famous moment was an accident: Joe, doubling Heston, was flipped over the tongue between the galloping horses and clawed his way back aboard, and Wyler kept the take. Miklos Rozsa, whose score was then the longest ever written for a film, largely withholds music during the race, letting hooves and wheels and crowd noise carry nine unbearable minutes.",
      "Ben-Hur premiered in New York on November 18, 1959, as a roadshow attraction with overture and intermission. It was the highest-grossing film of the year, it rescued MGM, and it won eleven of its twelve Oscar nominations \u2014 a record that stood alone until Titanic tied it in 1997. Titanic holds its own set on our Classic Movies shelf. That is why our badge set is the Chariot Series.",
      "Beat all three Ben-Hur games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Ben-Hur Compendium: the arena, the flip, and the eleven Oscars in full."
    ]
  },
  {
    id: "story-lady-and-the-tramp",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "The Scene Walt Wanted to Cut.",
    teaser: "A puppy in a hatbox, the widest cartoon ever made, Peggy Lee four times over, and one plate of spaghetti.",
    relatedGameId: "lady-and-the-tramp-quiz",
    body: [
      "Everybody knows the image: two dogs at a checkered tablecloth behind Tony's restaurant, a meatball pushed gallantly across the plate, one strand of spaghetti shared until the accidental kiss. What fewer people know is that Walt Disney wanted the scene gone. Dogs eating pasta, he thought, could never look graceful, and the sequence was dropped at the storyboard stage. Animator Frank Thomas found the discarded reel, decided the replacement business gave the audience nothing, and animated the whole scene himself without layouts. Walt saw it finished \u2014 and kept the most famous romantic moment in animation history.",
      "The film began as two half-stories. In 1937 story artist Joe Grant drew Lady from his own springer spaniel, pushed aside when the family's baby arrived; Walt found her too sweet and the story short on action. The engine arrived with Ward Greene's magazine tale of Happy Dan, the cynical dog, whose stray became Tramp. Greene novelized the film in 1953, two years before release, at Walt's insistence. It was Disney's first animated feature built on an original story rather than a fairy tale or a book, told from eighteen inches off the floor, where the humans are only ever Jim Dear and Darling.",
      "Then Walt widened it. Midway through production he ordered the film into CinemaScope, the first animated feature shot in the widescreen process, and the budget climbed to $4 million across two million drawings. When it turned out many theaters could not project CinemaScope, the studio recomposed the entire film a second time for the standard screen. Peggy Lee co-wrote the songs with Sonny Burke and voiced four characters herself \u2014 Darling, Peg, and both Siamese cats \u2014 for $3,500.",
      "The film opened June 22, 1955, weeks before Disneyland, and outgrossed every Disney animated feature since Snow White. Its long life even made legal history: when videocassettes arrived in 1987, Lee argued her 1952 contract reserved transcription rights, sued, and won $2.3 million, upheld on appeal. In 2023 the Library of Congress entered the film in the National Film Registry. That is why our badge set is the Bella Notte Series.",
      "Beat all three Lady and the Tramp games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Lady and the Tramp Compendium: the hatbox, the wide screen, Peggy Lee, and the spaghetti in full."
    ]
  },
  {
    id: "story-rear-window",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "Thirty-One Windows, One Chair.",
    teaser: "A broken leg, a built-indoors courtyard, Grace Kelly's entrance, and the thriller Hitchcock locked away.",
    relatedGameId: "rear-window-quiz",
    body: [
      "L. B. Jefferies makes his living going places, and when Rear Window opens he cannot go anywhere: a wheelchair, a cast to the hip, a Greenwich Village apartment in a heat wave. Hitchcock tells us how he got there without a word \u2014 a smashed camera, a framed photograph of a racing car flipping toward the lens. Jeff stood too close to the action once. Now all he can do is watch, and the courtyard across from his rear window becomes his whole world: Miss Torso the dancer, Miss Lonelyhearts dining alone, a songwriter stuck on his melody, newlyweds behind a blind, and a traveling salesman named Lars Thorwald whose bedridden wife suddenly is not there anymore.",
      "The courtyard never existed. Hitchcock sent photographers to New York, then rebuilt Greenwich Village on a Paramount soundstage: 31 apartments, 98 feet wide and 185 feet long, the stage floor torn out so the yard could be dug into the basement and Jeff's second floor could sit at street level. A thousand arc lights once set off the sprinklers. Hitchcock directed the neighbors by short-wave radio to earpieces, from inside Jeff's room \u2014 the same room the camera almost never leaves. Cornell Woolrich's 1942 story It Had to Be Murder gave him the watcher and the suspicion; screenwriter John Michael Hayes invented Lisa and Stella, the girlfriend and the nurse who turn watching into a love story.",
      "Lisa's entrance may be the greatest in the movies: a shadow over the sleeping Jeff, a face descending into the lens, a slow-motion kiss, then Grace Kelly moving through the dark apartment turning on lamps and introducing herself a name at a time \u2014 Lisa, Carol, Fremont \u2014 until Edith Head's eleven-hundred-dollar black-and-white dress is fully lit. Kelly had turned down On the Waterfront to make this film. Thelma Ritter's Stella says what we are thinking, then gets hooked on the mystery herself. And drifting across the yard with the radios and the piano comes Nat King Cole singing Mona Lisa, the sound of a 1954 summer \u2014 Cole holds his own set on our Classic Music shelf.",
      "Rear Window opened in August 1954, earned four Oscar nominations, and made many times its million-dollar budget. Then Hitchcock's ownership deal kicked in and he withdrew it, one of the forbidden five films almost nobody could see for nearly twenty years, until Universal bought the rights from his estate and brought it back in 1983. It entered the National Film Registry in 1997. That is why our badge set is the Courtyard Series.",
      "Beat all three Rear Window games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Rear Window Compendium: the courtyard, the dress, the flashbulbs, and the forbidden years in full."
    ]
  },
  {
    id: "story-some-like-it-hot",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "Nobody's Perfect.",
    teaser: "A stood-up lunch, two green faces, a San Diego hotel playing Miami, and Marilyn at her funniest.",
    relatedGameId: "some-like-it-hot-quiz",
    body: [
      "Billy Wilder wanted Frank Sinatra. The role was Jerry, a Chicago bass player who, having witnessed a mob massacre, escapes town disguised as Daphne in an all-girl band. Sinatra never showed up for their lunch meeting, and Wilder did not forgive being stood up. Jerry Lewis was offered the part and refused to dress as a woman on screen \u2014 later calling it the biggest regret of his career. So Daphne went to Jack Lemmon, Josephine to Tony Curtis, and Frank Sinatra holds his own set on our Classic Music shelf, the ghost at the feast.",
      "The story came from a 1935 French film, Fanfare of Love, by way of its 1951 German remake; Wilder and I. A. L. Diamond added Prohibition, gangsters, and Florida. Wilder first pictured Mitzi Gaynor as Sugar Kane, the band's singer and ukulele player. Then Marilyn Monroe wanted the part, and the production reorganized around her \u2014 including a deal paying her 10 percent of the gross above $4 million. Color tests were shot to honor her contract, but the makeup hiding Curtis's and Lemmon's stubble photographed sickly green. Wilder showed Monroe the tests, she agreed to black and white, and the film gained its period glow. Orry-Kelly's costumes won its only Oscar; Barbette, a celebrated female impersonator, coached the men's walk until Lemmon's cheerful clumsiness drove him to quit.",
      "Miami was San Diego: the Seminole Ritz is the Hotel del Coronado, where the company lodged in the autumn of 1958. The shoot was famously hard. Monroe was chronically late, struggled with lines, was dependent on pills, and was pregnant with a child she would lose. Curtis and Lemmon reportedly bet on her memory. And yet Sugar Kane is luminous \u2014 funny, vulnerable, and smarter than both men pursuing her. Monroe won the Golden Globe; Lemmon won the Globe and the BAFTA and took the film's Best Actor Oscar nomination.",
      "The censors refused the film their seal over its cross-dressing and its final shrug of acceptance. United Artists released it anyway in March 1959; it grossed some $25 million in North America on a $2.9 million budget, entered the National Film Registry in 1989, and in 2000 the American Film Institute named it the greatest American comedy of all time. That is why our badge set is the Seminole Ritz Series.",
      "Beat all three Some Like It Hot games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Some Like It Hot Compendium: the French farce, the green faces, the Del, and Marilyn in full."
    ]
  },
  {
    id: "story-little-richard",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "The Dishwasher Who Shouted.",
    teaser: "A Macon church kid, a cleaned-up club song, and a ring thrown into Sydney Harbour.",
    relatedGameId: "little-richard-quiz",
    body: [
      "Richard Wayne Penniman was born in Macon, Georgia, on December 5, 1932, the third of twelve children, and raised in churches where the music would not sit still — Baptist, Pentecostal, Seventh-day Adventist. He wanted to be a singing evangelist. At fourteen, selling refreshments at the Macon City Auditorium, he befriended Sister Rosetta Tharpe, who let him open her show: his first paid performance. Medicine shows and revues taught him showmanship and gave him his name, Little Richard. Early records for RCA Victor and Peacock went nowhere, and after his father was shot and killed outside his club in 1952, Richard washed dishes at the Macon bus station to help the family, singing in clubs at night.",
      "Singer Lloyd Price urged him to send a demo to Specialty Records. In September 1955 producer Bumps Blackwell took him to Cosimo Matassa's J&M Studio in New Orleans with a crack rhythm-and-blues band — and the session was tame and going nowhere, until a break, when Richard sat at the piano and tore into a ribald club number: Tutti Frutti. Blackwell knew it was a hit and knew the lyrics could never be broadcast, so songwriter Dorothy LaBostrie was drafted to clean them up during the session. Richard sang the original facing the wall; she returned with innocent verses about Daisy and Sue. Cut on September 14, 1955, the record sold 200,000 copies in about ten days and reached number 17 pop. Pat Boone's polite cover reached number 12, so Richard answered with speed: Long Tall Sally hit number six and beat Boone's cover, and Rip It Up, Lucille, Jenny, Jenny, Keep A-Knockin', and Good Golly, Miss Molly followed in a two-year torrent. Elvis Presley, Buddy Holly, and Jerry Lee Lewis all covered his songs — Elvis and Buddy hold their own sets on this shelf.",
      "At the very peak, touring Australia in October 1957 with Gene Vincent and Eddie Cochran, he announced he was quitting rock and roll for God — later telling of a vision of fire in the sky and a ring thrown into Sydney Harbour. Exhaustion, tax trouble, and a royalty of half a cent a record were pressing too. He studied at Oakwood College in Alabama, was ordained a minister, and recorded gospel for five years while Specialty released his vault sides without him.",
      "In 1962 he returned to European stages, and the opening act in Hamburg and Britain was an unknown group called the Beatles; a year later it was the Rolling Stones. Paul McCartney's whoops are a direct tribute. A young Jimi Hendrix played guitar in his band. He swung between rock and religion for the rest of his life, entered the Rock and Roll Hall of Fame in its first class in 1986 alongside Elvis, Chuck Berry, and Buddy Holly, and died on May 9, 2020, aged 87. I am the architect of rock and roll, he liked to say. That is why our badge set is the Tutti Frutti Series.",
      "Beat all three Little Richard games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete 9-page Little Richard Compendium: Macon, New Orleans, Sydney Harbour, and Hamburg in full."
    ]
  },
  {
    id: "story-nat-king-cole",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "The House That Nat Built.",
    teaser: "A minister's son, a trio with no drummer, and a television show no sponsor would touch.",
    relatedGameId: "nat-king-cole-quiz",
    body: [
      "Nathaniel Adams Coles was born in Montgomery, Alabama, on March 17, 1919, and raised from age four in Chicago's Bronzeville, where his father pastored a Baptist church and his mother played the organ he learned on. At night the boy slipped out to stand outside clubs, listening to Louis Armstrong and Earl Hines through the walls. He left high school to play in his brother Eddie's band, toured with a musical revue, and when it folded in Long Beach in 1937, he stayed on the West Coast. In Los Angeles he was crowned King — after the nursery rhyme, and for what he could do at a piano.",
      "The King Cole Trio had no drummer: Cole, guitarist Oscar Moore, and bassist Wesley Prince, later Johnny Miller, voicing piano and guitar like one instrument over a walking bass. It became the model for small jazz groups, and audiences kept asking the pianist to sing. In 1943 the trio signed to Capitol Records, founded the year before by Johnny Mercer, and their first session produced Straighten Up and Fly Right, built from one of his father's sermons about a buzzard and a monkey who talks too much. It sold half a million copies. Cole became Capitol's top-selling artist of the 1940s, and when the label raised its round Hollywood tower, the trade called it the house that Nat built.",
      "The voice took over. The Christmas Song in 1946, Nature Boy in 1948, Mona Lisa at number one in 1950, Unforgettable in 1951 with Nelson Riddle arranging — Riddle would soon build Frank Sinatra's Capitol sound too, and Sinatra holds his own set on our Classic Music shelf. On November 5, 1956, The Nat King Cole Show debuted on NBC, the first nationally broadcast television variety show hosted by a Black American, with Ella Fitzgerald, Tony Bennett, and Peggy Lee among the guests. No national sponsor would sign, fearing boycotts. NBC carried it, Cole put back part of his salary, and after thirteen months he ended it himself. Madison Avenue, he said, was afraid of the dark.",
      "He kept recording — Ramblin' Rose, Those Lazy-Hazy-Crazy Days of Summer, the album L-O-V-E — until lung cancer, diagnosed in December 1964, took him on February 15, 1965, aged 45. Twenty-six years later his daughter Natalie sang Unforgettable as a duet with his 1951 vocal, and won Album, Record, and Song of the Year. Every December The Christmas Song climbs the charts again; in 2022 it reached the Hot 100 top ten, 62 years after first charting. That is why our badge set is the Unforgettable Series.",
      "Beat all three Nat King Cole games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete 9-page Nat King Cole Compendium: Montgomery, the trio, the tower, and the television show in full."
    ]
  },
  {
    id: "story-goldfinger",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "Three Million, Then a Hundred.",
    teaser: "A dubbed villain, a car built by committee, and a singer who nearly fainted on the last note.",
    relatedGameId: "goldfinger-quiz",
    body: [
      "By 1964 James Bond had made two films and real money, so producers Albert Broccoli and Harry Saltzman bet bigger: Goldfinger cost about $3 million, as much as Dr. No and From Russia With Love combined. Director Guy Hamilton, who had turned down Dr. No, loosened the formula with humor and gadgets, and screenwriter Richard Maibaum repaired Ian Fleming's plot \u2014 instead of stealing the gold from Fort Knox, which would have taken days to haul away, Auric Goldfinger would irradiate it with a dirty bomb and make his own gold priceless. Sean Connery arrived ten days into shooting, fresh from Hitchcock's Marnie, and the third Bond film became the template every later one measured itself against.",
      "The casting was inspired and improbable. German actor Gert Frobe, hired after the producers saw him play a murderer in a 1958 thriller, spoke little English; he delivered his lines phonetically and actor Michael Collins redubbed nearly all of them, in a match still praised as one of cinema's most successful dubs. Honor Blackman came from The Avengers to play pilot Pussy Galore, a name American censors tried to ban and Broccoli defended. Harold Sakata, an Olympic silver-medalist weightlifter turned wrestler, played the silent Oddjob and burned his hands filming his death scene. And Shirley Eaton, found dead covered in gold paint after a few minutes of screen time, landed on the cover of Life magazine.",
      "Then there is the car. Fleming's Bond drove an Aston Martin DB Mark III; production designer Ken Adam chose the brand-new DB5, Aston Martin reluctantly loaned two, and effects man John Stears spent about six weeks adding machine guns, revolving number plates, a smoke screen, an oil slick, tire shredders, and a passenger ejector seat. The script had asked only for the smoke screen \u2014 Hamilton suggested the plates because of his parking tickets, his stepson suggested the ejector seat from television. Corgi's gold die-cast DB5 became the biggest-selling toy of 1964, and the real car became the most famous in the world.",
      "Goldfinger also began the great Bond title-song tradition. John Barry composed the song, Anthony Newley and Leslie Bricusse wrote the lyric without seeing the film, and Shirley Bassey recorded it holding the final note until she nearly fainted. The single was her only American top-ten hit, Barry's soundtrack album reached number one in America \u2014 the first Bond soundtrack to top the chart, displacing the Beatles' A Hard Day's Night, which holds its own set on our Classic Movies shelf \u2014 and Bassey sang two more Bond themes, more than any other singer. The film recouped its budget in about two weeks, became the first Bond picture past $100 million, and won the series' first Oscar. That is why our badge set is the Fort Knox Series.",
      "Beat all three Goldfinger games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Goldfinger Compendium: the dubbed villain, the DB5, the golden girl, and Shirley Bassey in full."
    ]
  },
  {
    id: "story-west-side-story",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "The Director They Fired Won the Oscar.",
    teaser: "A Romeo and Juliet that took eight years, streets filmed before the wrecking ball, and voices nobody credited.",
    relatedGameId: "west-side-story-quiz",
    body: [
      "Jerome Robbins pitched it in 1949: Romeo and Juliet as a Catholic boy and a Jewish girl on Manhattan's Lower East Side. Arthur Laurents drafted East Side Story, the team shelved it, and years later Leonard Bernstein and Laurents revived it with a new address \u2014 the Upper West Side, where the feuding families became two teenage gangs, the Jets and the Sharks. A 25-year-old Stephen Sondheim wrote the lyrics, his Broadway debut. The show opened at the Winter Garden on September 26, 1957, opening with a danced prologue instead of a song and ending in tragedy instead of a finale. Broadway respected it. The film would conquer the world.",
      "Producer Walter Mirisch paired Robbins, who had never directed a film, with veteran Robert Wise: Robbins would stage the musical numbers, Wise the dramatic scenes. Robbins shot take after take; after 45 days the picture was 24 days behind schedule and over budget, and he was dismissed. Wise finished the film \u2014 then insisted Robbins keep co-directing credit. At the Academy Awards both men won Best Director, the first shared directing Oscar in history. Wise went on to direct The Sound of Music four years later; it holds its own set on our Classic Movies shelf.",
      "The opening was shot on real Manhattan streets \u2014 West 68th Street and an East 110th Street playground \u2014 in a neighborhood already slated for demolition to build Lincoln Center. The wrecking crews waited for the dancers. Natalie Wood played Maria and Richard Beymer Tony, but the singing belonged to ghost voices: Marni Nixon sang Maria, Jimmy Bryant sang Tony, Betty Wand partly sang Anita, and Tucker Smith sang Riff. Only George Chakiris, Bernardo, did all his own singing \u2014 after playing Riff, leader of the rival Jets, in London. An honest word on casting: Wood and Chakiris were not Puerto Rican, actors playing Puerto Ricans were darkened with makeup, and Rita Moreno, the only principal of Puerto Rican heritage, was darkened too \u2014 something she has criticized for decades, even as her Anita made her the first Latina actress to win an Oscar.",
      "The film premiered October 18, 1961, earned some $44 million on about $6.75 million, and won 10 of its 11 Academy Award nominations, including Best Picture \u2014 still the most Oscars ever won by a musical. The soundtrack album was the best-performing album in America in both 1962 and 1963, topping Billboard's separate mono and stereo charts; because those charts were split, week counts differ, but the run remains the longest at number one in chart history. The Library of Congress added the film to the National Film Registry in 1997, and Spielberg filmed the story again in 2021, with Moreno returning. That is why our badge set is the Jets & Sharks Series.",
      "Beat all three West Side Story games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page West Side Story Compendium: East Side Story, the two directors, the vanishing streets, and the ghost voices in full."
    ]
  },
  {
    id: "story-american-graffiti",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "One Night, Then the Sixties.",
    teaser: "Four friends, 42 records, a carpenter named Harrison Ford, and four lines of text that broke hearts.",
    relatedGameId: "american-graffiti-quiz",
    body: [
      "George Lucas grew up cruising Modesto, California, and nearly died doing it: a street-racing crash just after his high school graduation in 1962 put him in hospital and turned him toward film school. His first feature, THX 1138, was cold and futuristic and emptied theaters. His wife Marcia and his friend Francis Ford Coppola urged him to make something warm. So Lucas went home on paper, to the last night of summer 1962, and split himself four ways: Terry the Toad, the eager kid; John Milner, the drag-racing champion; Curt Henderson, the intellectual leaving for college; and Steve Bolander, the class president who cannot decide whether to go. One night, four versions of the same boy, all of them cruising.",
      "Lucas insisted the film was a musical, though nobody sings or dances. The music carries it: 42 original rock and roll records from 1955 to 1962, chosen from his own collection of 45s and written into the script scene by scene, at a cost of about a tenth of the entire budget. Every car radio in town is tuned to Wolfman Jack, the howling disc jockey of Lucas's teenage years, who plays himself. Buddy Holly sings That'll Be the Day and Maybe Baby; Chuck Berry, the Beach Boys, Bill Haley, and Fats Domino fill out the night. Elvis Presley is the famous absence \u2014 his songs cost too much. Buddy Holly holds his own set on our Classic Music shelf.",
      "The budget was roughly $770,000, and it shows in the best way. The cast was mostly unknown: Ron Howard as Steve, Richard Dreyfuss as Curt, Paul Le Mat as Milner, Charles Martin Smith as Toad, Cindy Williams, Candy Clark, twelve-year-old Mackenzie Phillips, and Suzanne Somers as the blonde in the white Thunderbird. Harrison Ford, who had drifted into carpentry, played the rival racer Bob Falfa \u2014 his first significant role, four years before Han Solo. Filming began in San Rafael, which revoked permission after the second day, so Petaluma stood in for Modesto across about 28 chilly nights, with some 300 vintage cars rented from local owners who drag raced between takes.",
      "At dawn, Falfa's Chevy burns on Paradise Road, Steve decides to stay, and Curt boards a plane east, looking down at a white Thunderbird below. Then four lines of text fold the night into the decade: John Milner killed by a drunk driver in December 1964; Terry Fields missing in action near An Loc in December 1965; Steve Bolander an insurance agent in Modesto; Curt Henderson a writer living in Canada. The film earned over $55 million in its first run, won five Academy Award nominations including Best Picture, and bankrolled Lucasfilm \u2014 without it, there is no Star Wars. ABC revived its shelved Happy Days pilot in its image, with Ron Howard as Richie Cunningham; Happy Days holds its own set on our Classic TV shelf. That is why our badge set is the Modesto Series.",
      "Beat all three American Graffiti games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page American Graffiti Compendium: Modesto, the 42 records, the 28 nights, and the epilogue in full."
    ]
  },
  {
    id: "story-rocky",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "Three Days, One Million Dollars.",
    teaser: "A liquor salesman lasted fifteen rounds with Ali, and a broke actor refused to sell the script it inspired.",
    relatedGameId: "rocky-quiz",
    body: [
      "On March 24, 1975, Muhammad Ali defended his title against Chuck Wepner, a liquor salesman from Bayonne, New Jersey, who was supposed to be a formality. Wepner knocked Ali down in the ninth round and lasted into the fifteenth. Watching that night was Sylvester Stallone, a 28-year-old actor with a few small roles and almost no money. He went home and wrote a screenplay in about three days: Rocky Balboa, a 30-year-old Philadelphia club fighter and debt collector who talks to his pet turtles, courts a shy pet-shop clerk named Adrian, and is handed a Bicentennial title shot against the undefeated Apollo Creed. Rocky's goal is not the belt. It is to go the distance \u2014 to still be standing at the final bell.",
      "Producers Robert Chartoff and Irwin Winkler wanted the script, and United Artists wanted it too, with a proven star. The offers for the screenplay alone reached six figures. Stallone refused them all: he would sell Rocky only if he played Rocky. The studio finally agreed, and hedged \u2014 a budget of roughly one million dollars, a 28-day schedule, and director John G. Avildsen, who knew how to shoot fast. Only about five days were filmed in Philadelphia itself; the rest was Southern California. Poverty kept becoming production design: the first date moved to an empty ice rink because extras were unaffordable, the corner crew's sweaters came back pink from the laundry and stayed pink, and the dog Butkus was Stallone's own, bought back after he had once sold him for grocery money.",
      "Two inventions carried the film. Cameraman Garrett Brown's brand-new Steadicam let the camera run beside Rocky through the Italian Market and up the 72 steps of the Philadelphia Museum of Art without bouncing, and the training montage it made possible became a template every sports film since has borrowed. And composer Bill Conti, working with about $25,000 for the whole score, built Gonna Fly Now with lyricists Carol Connors and Ayn Robbins \u2014 barely thirty words over a brass fanfare. It was Oscar-nominated, then reached number one on the Billboard Hot 100 in July 1977, with four versions charting that year.",
      "Rocky loses the fight, on a split decision, and calls Adrian's name over the crowd instead of mourning the belt. Audiences understood: the victory was lasting. The film became the highest-grossing release of 1976, some $225 million worldwide, and won three Academy Awards \u2014 Best Picture, Best Director, and Best Film Editing \u2014 over Network, All the President's Men, Bound for Glory, and Taxi Driver. Five sequels and the Creed films followed, a bronze Rocky statue now stands at the museum steps, and the Library of Congress put the film in the National Film Registry in 2006. That is why our badge set is the Philadelphia Series.",
      "Beat all three Rocky games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Rocky Compendium: Wepner, the refusal, the 28 days, and Best Picture in full."
    ]
  },
  {
    id: "story-queen",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "Fourteen Plays in One Weekend.",
    teaser: "A refugee from Zanzibar, a guitar built from a fireplace, and a six-minute single the label begged to cut.",
    relatedGameId: "queen-quiz",
    body: [
      "Freddie Mercury was born Farrokh Bulsara on September 5, 1946, in Stone Town, Zanzibar, to Parsi parents from western India. He spent much of his childhood at boarding schools in India, came home to Zanzibar, and in 1964 fled with his family to Feltham, Middlesex, escaping the violence of the Zanzibar Revolution. In London he studied graphic art and design at Ealing Art College, sold second-hand clothes at Kensington Market, and sang in bands that went nowhere. His market-stall partner was a drummer named Roger Taylor, who played with guitarist Brian May in a band called Smile. May's guitar, the Red Special, was homemade \u2014 built with his father from an old fireplace mantel. When Smile's singer left in 1970, Freddie joined, talked them into renaming the group Queen over their reservations, changed his own surname to Mercury, and drew the band's crest from the four members' zodiac signs. Bassist John Deacon completed the line-up in 1971, and it never changed.",
      "Killer Queen made them stars in 1974, and for A Night at the Opera in 1975 Freddie brought in a song he had been assembling for years: a ballad, an opera, and a hard-rock finale in under six minutes, no chorus, the choir built from some 180 vocal overdubs by three men. EMI wanted a shorter single. Instead a copy reached Capital Radio DJ Kenny Everett, a friend of the band, with instructions not to play it. Everett played it fourteen times over one weekend. Listeners besieged record shops for a single that did not exist, EMI surrendered, and Bohemian Rhapsody was released unedited on October 31, 1975. It spent nine weeks at number one in Britain, through Christmas, until ABBA's Mamma Mia displaced it \u2014 ABBA hold their own set on our Classic Music shelf. The four-hour, \u00a34,500 video shot at Elstree is credited with launching the music-video era.",
      "Queen were four songwriters, not a star and a backing band: Brian's We Will Rock You, Freddie's We Are the Champions and Crazy Little Thing Called Love, Roger's Radio Ga Ga, and quiet John Deacon's Another One Bites the Dust, an American number one. Their 1981 Greatest Hits became the best-selling album in British chart history. But by 1985 they looked finished \u2014 a flop solo album, American radio gone cold, the press writing obituaries. Then came Live Aid, July 13, 1985, Wembley Stadium, 72,000 people. Queen rehearsed a twenty-minute set to the second and played it like a band with nothing to lose: Bohemian Rhapsody, Radio Ga Ga with the whole stadium clapping overhead, Hammer to Fall, Crazy Little Thing, We Will Rock You, We Are the Champions. It is routinely ranked among the greatest live performances in rock history, and it relaunched them overnight.",
      "Freddie's last Queen concert was at Knebworth in August 1986. Diagnosed with AIDS in 1987, he kept it private and kept recording, racing the clock through The Miracle and Innuendo. On November 23, 1991, he publicly confirmed his diagnosis; he died the next day at home in Kensington, aged 45. Bohemian Rhapsody returned to number one that Christmas \u2014 the only recording ever to be Britain's Christmas number one twice \u2014 and the 1992 tribute concert at Wembley founded the Mercury Phoenix Trust. The 2018 film of his life became the highest-grossing musical biopic ever made. That is why our badge set is the Bohemian Series: a refugee, a fireplace guitar, fourteen plays in one weekend, and twenty minutes that conquered Wembley.",
      "Beat all three Queen games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Queen Compendium: Zanzibar, Smile, the opera, Live Aid, and the farewell in full."
    ]
  },
  {
    id: "story-abba",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "The Song Contest That Conquered the World.",
    teaser: "Two couples from Stockholm, a conductor dressed as Napoleon, and one week at number one in America.",
    relatedGameId: "abba-quiz",
    body: [
      "ABBA were two couples before they were a group. Björn Ulvaeus and Benny Andersson met in 1966, stars of rival Swedish bands, and began writing together. In 1969 both found their partners around Melodifestivalen, Sweden's Eurovision selection: Benny met Anni-Frid Lyngstad backstage, Björn met Agnetha Fältskog filming a television special. Björn and Agnetha married in 1971, with Benny at the organ. When the four began recording together in 1972, manager Stig Anderson of Polar Music shortened their billing to the initials \u2014 Agnetha, Björn, Benny, Anni-Frid \u2014 a palindrome a Swedish canned-fish company kindly agreed to share.",
      "Their first try at the contest, \"Ring Ring\" in 1973, finished third at home. For 1974 they wrote a glam-rock stomper; Stig found its title in a book of quotations and turned Napoleon's most famous defeat into a love song about surrender. On April 6, 1974, in Brighton, England, ABBA sang \"Waterloo\" in satin and silver platform boots while the conductor led the orchestra dressed as Napoleon. Sweden won with 24 points, the single topped the British chart and reached number six in America, and in 2005 viewers voted it the best song in Eurovision's first fifty years.",
      "The follow-ups stalled, and for a year they looked like a footnote \u2014 until Australia's Countdown kept playing their promo clips and the country surrendered completely. \"Fernando\" held number one there for fourteen weeks. Then came Arrival and \"Dancing Queen\": six weeks at number one in Britain, chart-topper in more than fifteen countries, and on April 9, 1977, number one in America for exactly one week \u2014 their only US chart-topper. Britain gave them nine number-one singles and ten number-one albums. At their peak they were among Sweden's biggest exports.",
      "Benny and Frida married in October 1978; within months Björn and Agnetha announced their separation. The group kept working through Voulez-Vous and a world tour, and in 1980 Agnetha sang \"The Winner Takes It All,\" Björn's lyric about their own marriage's end, to another British number one. Benny and Frida divorced in 1981, The Visitors closed the original run, and after a final performance in December 1982 there was never even a breakup announcement. The revival, when it came, was bigger than the career: ABBA Gold spent 1,000 weeks on the British chart, the Mamma Mia! musical opened on April 6, 1999 \u2014 twenty-five years to the day after Brighton \u2014 and the 2008 film conquered the world again. In 2021 they released Voyage, their first album in forty years, and since 2022 digital ABBAtars have performed nightly in London. That is why our badge set is the Dancing Queen Series.",
      "Beat all three ABBA games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page ABBA Compendium: Stockholm, Brighton, Australia, and the Voyage in full."
    ]
  },
  {
    id: "story-eagles",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "The Backing Band That Outsold America.",
    teaser: "Four hired hands behind Linda Ronstadt, a compilation nobody wanted, and a hotel you can never leave.",
    relatedGameId: "eagles-quiz",
    body: [
      "None of the founding Eagles was from California. Glenn Frey came from Detroit, Don Henley from Texas, Bernie Leadon from Minneapolis by way of the Flying Burrito Brothers, and Randy Meisner from Nebraska by way of Ricky Nelson's band. In 1971 all four were recruited into Linda Ronstadt's touring band in Los Angeles. They played live behind her exactly once, at Disneyland, and all four appear on her self-titled 1972 album. The chemistry was obvious to everyone, including Ronstadt. Frey and Henley formed their own band, talked Leadon and Meisner into it, and signed to David Geffen's brand-new Asylum Records.",
      "The debut, recorded in England with Glyn Johns, gave them Take It Easy \u2014 Jackson Browne's unfinished song, completed by Frey with a corner in Winslow, Arizona \u2014 plus Witchy Woman and Peaceful Easy Feeling. Then came Desperado, an outlaw concept album that peaked at number 41 and forged the Henley-Frey partnership. Don Felder joined mid-album in 1974, Best of My Love became their first number one, and One of These Nights made them superstars in 1975. Leadon, the country conscience, quit that December; Joe Walsh replaced him and sharpened the sound.",
      "In February 1976, while the band labored over its next record, Asylum issued Their Greatest Hits (1971-1975). The band was lukewarm. It spent five weeks at number one, became the first album ever certified Platinum, and never stopped: in January 2026 it became the first album in American history certified Quadruple Diamond, over 40 million units at home \u2014 the best-selling album in the country's history. That December came Hotel California, built from Felder's Mexican Reggae demo, Henley's lyric of a beautiful trap, and a guitar duel every kid since has tried to copy. It won Record of the Year and stands third on the all-time American list, behind Thriller and their own Greatest Hits. It lost Album of the Year to Fleetwood Mac's Rumours, their shelf-mates here.",
      "Success curdled into The Long Run, an eighteen-month argument with a number one inside it, and by the Long Night at Wrong Beach in 1980 Frey and Felder were threatening each other onstage. The band stopped. Henley said a reunion would come when hell froze over \u2014 and in 1994 it did, topping the charts again. All seven Eagles played together once, at their 1998 Hall of Fame induction. Glenn Frey, the spark plug who started it all, died on January 18, 2016, at 67; in 2017 his son Deacon and Vince Gill joined Henley to sing Glenn's songs. That is why our badge set is the Hotel California Series.",
      "Beat all three Eagles games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Eagles Compendium: Ronstadt's band, the outlaw flop, the compilation, and the hotel in full."
    ]
  },
  {
    id: "story-aretha-franklin",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "One Day in Muscle Shoals.",
    teaser: "Six years a flop at Columbia, one day in Alabama, and the greatest voice of the century was suddenly undeniable.",
    relatedGameId: "aretha-franklin-quiz",
    body: [
      "Aretha Louise Franklin was born on March 25, 1942, in Memphis and raised in Detroit, where her father, the Reverend C. L. Franklin, pastored New Bethel Baptist Church and became one of the most famous preachers in America. Her mother Barbara was a gospel singer and pianist; she died before Aretha turned ten. Aretha sang solos in her father's church, taught herself piano, made her first album at fourteen, and toured the gospel circuit with Mahalia Jackson and James Cleveland passing through the family home. At eighteen, following Sam Cooke's road from gospel to pop, she signed with Columbia Records in New York, championed by John Hammond, the scout who had signed Billie Holiday.",
      "Columbia then spent six years proving it did not know what it had. The label dressed her in standards, show tunes, and polite jazz, kept her away from the piano, and watched album after album sell quietly. Only one single cracked the pop Top 40. A Chicago disc jockey, Pervis Spann, introduced her at the Regal Theater as the Queen of Soul, but on paper she was a magnificent flop: when her contract expired in November 1966, she owed Columbia money. Atlantic producer Jerry Wexler had wanted her for years and had a simple theory of the mistake. He signed her, sat her at the piano, and told her to sing the way she had in church.",
      "In January 1967 Wexler took her to FAME Studios in Muscle Shoals, Alabama, to record with its famous rhythm section. The first song cut, I Never Loved a Man (The Way I Love You), sold a million copies and topped the R&B chart. The session collapsed after one day in an argument, and the album was finished in New York, but the sound was found: Aretha's piano driving the band, her sisters Carolyn and Erma in the backing voices, gospel phrasing at the center of pop. The second single was Otis Redding's Respect, reworked at the piano with her sisters until a man's plea became a woman's demand \u2014 two weeks at number one, eight atop the R&B chart, and an anthem for 1967. Lady Soul followed with Chain of Fools and A Natural Woman, written overnight by Carole King and Gerry Goffin after Wexler asked for the title on a Broadway sidewalk. Among the backing singers was Cissy Houston, whose daughter Whitney holds her own set on our Classic Music shelf.",
      "She won the Grammy for Best Female R&B Vocal Performance the first eight times it was given, and 18 Grammys in all. Her best-selling album was a return home: Amazing Grace, recorded live over two nights in a Los Angeles church in 1972. When the Atlantic run cooled she reinvented herself \u2014 stealing The Blues Brothers with Think in 1980, signing with Clive Davis at Arista, and returning to number one in 1987 with George Michael, the same year she became the first woman inducted into the Rock and Roll Hall of Fame. She sang at President Obama's inauguration in a hat that ended up in the Smithsonian, and at 73 she dropped her fur coat at the Kennedy Center and sang A Natural Woman for Carole King until the President wept. Aretha Franklin died in Detroit on August 16, 2018, at 76. That is why our badge set is the Queen of Soul Series.",
      "Beat all three Aretha Franklin games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Aretha Franklin Compendium: Detroit, Columbia, Muscle Shoals, and the crown in full."
    ]
  },
  {
    id: "story-the-bodyguard",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "Seventeen Years, Sixty-Seven No's.",
    teaser: "A script written for Steve McQueen, a singer who had to be talked into acting, and a minute of unaccompanied voice.",
    relatedGameId: "the-bodyguard-quiz",
    body: [
      "Lawrence Kasdan was a Detroit advertising copywriter who wrote screenplays on the side. By 1975 he had finished one about a former Secret Service agent hired to protect a famous singer from a stalker, inspired in part by Kurosawa's Yojimbo, and he pictured Steve McQueen and Diana Ross. It got him an agent. Then it was reportedly rejected 67 times. Warner Bros. bought it in 1977, pairings came and went — McQueen out, Ryan O'Neal in, Ross gone by 1979 after disputes over the script — and McQueen died in 1980. Kasdan stopped waiting and became Kasdan: The Empire Strikes Back, Raiders of the Lost Ark, Body Heat, The Big Chill. On The Big Chill he met a young actor named Kevin Costner, and in 1985, on a break from shooting Kasdan's western Silverado, Costner read the old script and fell for it.",
      "By the time Costner could make it, he was one of the biggest stars in the world, fresh off directing the Oscar-winning Dances with Wolves. He produced The Bodyguard with Kasdan and Jim Wilson, based Frank Farmer openly on McQueen — down to the haircut — and set his sights on one Rachel Marron. Whitney Houston's name had been attached since the mid-1980s; Costner contacted her in 1989, and she hesitated. Her acting experience was a few sitcom cameos; she wanted smaller roles first. Costner assured her he would help her through it, and production waited for her world tour. Director Mick Jackson shot the film from November 1991 to March 1992 for about $25 million, with Costner training alongside real bodyguards and protection specialist Gavin de Becker, Gary Kemp and Bill Cobbs around the stars, and a Beverly Hills mansion that had once belonged to William Randolph Hearst.",
      "Then the showpiece fell through. The closing number was supposed to be Jimmy Ruffin's What Becomes of the Brokenhearted, until the production learned it was earmarked for another film. Costner suggested Dolly Parton's I Will Always Love You — written in 1973 as a farewell to Porter Wagoner, known to him from Linda Ronstadt's cover. Parton called producer David Foster to make sure her closing verse, cut from Ronstadt's version, was restored. And Costner insisted Houston open it completely unaccompanied, nearly a minute of voice with no band beneath it, over Foster's and Clive Davis's fears that radio would never touch it. She sang it live in the scene. The single spent 14 weeks at number one and became the best-selling single by a female artist in history. Whitney holds her own set on our Classic Music shelf; this film is the other half of the crossover.",
      "Critics shrugged — seven Razzie nominations, though no wins — and audiences did not care. The film grossed $411 million worldwide, second in 1992 only to Aladdin, and launched Houston's film career. The soundtrack, out a week before the film with six Houston performances up front, spent 20 weeks at number one, sold a million copies in a single week — a first in the SoundScan era — won the Grammy for Album of the Year, and passed 45 million copies: the best-selling soundtrack album of all time, ahead of Saturday Night Fever and Titanic. Ironically its biggest song could not win the Oscar, being older than the film; the nominations went to I Have Nothing and Run to You. That is why our badge set is the Rachel Marron Series: seventeen years, sixty-seven no's, and one perfect match.",
      "Beat all three Bodyguard games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete 9-page Bodyguard Compendium: the seventeen-year script, the reluctant superstar, the song, and the record in full."
    ]
  },
  {
    id: "story-whitney-houston",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "Seven in a Row, Then the Anthem.",
    teaser: "A Newark choir loft, a nightclub audition, and a country goodbye sung with no band at all.",
    relatedGameId: "whitney-houston-quiz",
    body: [
      "Whitney Elizabeth Houston was born on August 9, 1963, in Newark, New Jersey, into gospel royalty. Her mother, Cissy Houston, founded the Sweet Inspirations, the session group that sang behind Aretha Franklin and Elvis Presley; her cousins were Dionne and Dee Dee Warwick; Aretha was close enough to be called Aunt Ree. Whitney sang solos as a child at New Hope Baptist Church in Newark, worked professionally while still in her teens, and in 1981 became one of the first Black women on the cover of Seventeen magazine. In 1983, Arista A&R man Gerry Griffith persuaded label chief Clive Davis to hear the nineteen-year-old at the Sweetwaters nightclub in New York. Davis offered a contract that night. She signed on April 10, 1983 \u2014 and then Davis waited two full years, assembling the right songs and producers rather than rushing a debut.",
      "The patience produced the biggest debut in history. Whitney Houston, released February 14, 1985, took 55 weeks to reach number one, spent 14 non-consecutive weeks there, and sold more than 25 million copies \u2014 still the best-selling debut album by a solo artist. Three of its singles reached number one, a first for a woman. Then Whitney, in June 1987, became the first album by a female artist ever to debut at number one, in America and Britain the same week, and its first four singles all topped the chart. Seven consecutive number-one singles: a record taken from the Beatles and the Bee Gees, and one no artist has matched since. On January 27, 1991, ten days after the Gulf War began, she sang the national anthem before Super Bowl XXV in Tampa, slowed down and gospel-inflected, in a performance still called the gold standard.",
      "The peak came with a movie. In The Bodyguard (1992) Whitney played singer Rachel Marron opposite Kevin Costner, and the showpiece song arrived by accident: the planned Jimmy Ruffin cover turned out to be earmarked for another film, so Costner suggested Dolly Parton's I Will Always Love You \u2014 written in 1973, the same day as Jolene, as a farewell to her mentor Porter Wagoner. Costner insisted Whitney open it completely unaccompanied, nearly a minute of voice with no band beneath it, over the fears of producer David Foster and Clive Davis that radio would never touch it. Parton herself called Foster to make sure her closing verse, cut from the Linda Ronstadt cover they were using as a blueprint, was restored. The single spent 14 weeks at number one and became the best-selling single by a female artist in history. The soundtrack sold more than 45 million copies \u2014 the best-selling soundtrack album of all time, ahead of Saturday Night Fever and Titanic \u2014 and won the Grammy for Album of the Year. That film holds its own set on our Classic Movies shelf; this set is the other half of the crossover, and it is why Whitney files in the 1990s.",
      "Waiting to Exhale, The Preacher's Wife \u2014 the best-selling gospel album ever \u2014 and My Love Is Your Love carried her through the decade, and her first two albums plus The Bodyguard made her the first Black artist with three RIAA Diamond albums. She won six Grammy Awards and sold more than 220 million records. Whitney Houston died on February 11, 2012, at age 48; she entered the Rock and Roll Hall of Fame in 2020. Singers from Mariah Carey to Beyonc\u00e9 have named her the blueprint. That is why our badge set is the Voice Series: a choir loft, a nightclub, seven in a row, an anthem, and a goodbye the world still hears in her voice first.",
      "Beat all three Whitney Houston games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Whitney Houston Compendium: Newark, Sweetwaters, the anthem, and the Bodyguard peak in full."
    ]
  },
  {
    id: "story-toy-story",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "The Cowboy Who Learned to Share.",
    teaser: "A tin toy, a Black Friday shutdown, and two weeks to save the film that invented an industry.",
    relatedGameId: "toy-story-quiz",
    body: [
      "It began with five minutes and a baby. In 1988, John Lasseter — fired from Disney years earlier for pushing computer animation too hard — made Tin Toy at a small company called Pixar, which mostly sold computers and made commercials. A wind-up toy, delighted to be played with, meets the drooling giant who owns him, and the short won the Academy Award. It proved a computer could make an audience care, and that a toy's-eye view of a child's room was a world. When Disney signed Pixar to make features, the first would grow from that short: a buddy picture about an old favorite toy and a flashy newcomer, lost and trying to get home to their kid. Woody began as a ventriloquist's dummy before becoming a pull-string cowboy; Buzz passed through names like Lunar Larry before borrowing Buzz Aldrin's. The budget was about $30 million, and nobody had ever rendered a feature film on computers before.",
      "Then the patron nearly killed it. Disney chief Jeffrey Katzenberg wanted edge — adult, cynical bite — and Pixar, young and eager, complied reel by reel until Woody curdled into a bully who terrorized Slinky Dog and deliberately knocked Buzz out the window. Tom Hanks, recording the dialogue, reportedly called this Woody a real jerk. On November 19, 1993, the reels screened for Disney executives, the room went cold, and production was halted. Pixar still calls it Black Friday. Lasseter begged for a chance to fix the film and got roughly two weeks. The rewrite kept Woody's jealousy and changed its source: not cruelty, but fear of losing Andy's love. Buzz became a sincere innocent who truly believes he is a space ranger. Almost everything beloved about the film was born in that emergency fortnight.",
      "The craft matched the heart. Some 300 computers, each named for an animal, ground for hours on single frames. Animators nailed planks to their shoes to learn how plastic army men walk, and made every toy move like its material — porcelain Bo Peep, hollow Rex, ceramic Hamm. Hanks and Tim Allen recorded separately yet play like a classic double act, surrounded by Don Rickles, Jim Varney, Wallace Shawn, John Ratzenberger, and Annie Potts. Randy Newman wrote three songs that play over the action — no toy ever stops to sing — and You've Got a Friend in Me became the friendship anthem of a generation.",
      "Toy Story opened November 22, 1995, earned more than $360 million worldwide on that $30 million budget, and finished among the year's top films. It became the first animated film nominated for the Best Original Screenplay Oscar, Newman was nominated twice, and Lasseter received a Special Achievement Oscar for the techniques that made the first computer-animated feature possible. Pixar went public a week after opening; Disney bought the studio outright a decade later. The sequels became landmarks, but the miracle is the first one — a film nearly cancelled for being mean, saved by deciding its hero was not cruel, just afraid. That is why our badge set is the Andy's Room Series: a tin toy, a Black Friday, and a cowboy who learned there is room on the bed for two.",
      "Beat all three Toy Story games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete 9-page Toy Story Compendium: the tin toy, Black Friday, the voices, and Randy Newman in full."
    ]
  },
  {
    id: "story-forrest-gump",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "The Run They Paid For Themselves.",
    teaser: "A feather on a wire, a prop bench, a box of sand — and the sequence Paramount would not fund.",
    relatedGameId: "forrest-gump-quiz",
    body: [
      "Winston Groom's 1986 novel drifted its hero through forty years of American history, and Hollywood passed on it for years before producer Wendy Finerman's persistence and Eric Roth's screenplay found their director. Roth added the frame the novel never had: Forrest on a bench in Savannah in 1981, telling his life to strangers, a feather drifting down at the beginning and away at the end. Tom Hanks read the script and signed on within ninety minutes. Robert Zemeckis insisted on the heavy Southern accent of the book, and Hanks modeled his voice on Michael Conner Humphreys, the Mississippi boy playing young Forrest — the star copying the child. It took three days of unusable footage to learn the role.",
      "The film's magic is machinery you never see. The feather was a real feather on a wire against blue screen, composited in, its landing finished digitally. The bench was a fiberglass prop carried into Chippewa Square; one now sits in the Savannah History Museum. The box of chocolates was packed with sand. Forrest shakes hands with three real presidents inside archival footage, plays championship ping-pong against a ball added later, and Gary Sinise — blue-screen socks, a false-bottomed wheelchair by magician Ricky Jay, legs erased frame by frame — became Lieutenant Dan so convincingly that Disabled American Veterans honored him within weeks of release. Greenbow, Alabama, is fictional: downtown was Varnville, South Carolina, and Vietnam was the sea islands off Beaufort.",
      "Then the money ran out. Paramount would not fund the sequence Zemeckis considered essential — Forrest, left by Jenny, simply running across America for three years — and considered pulling the plug entirely. Zemeckis and Hanks split the cost out of their own pockets for a larger share of the gross, and a small crew filmed the run out of order from Maine to Monument Valley, tracking beard length shot by shot; in some wide shots the runner is Hanks's brother Jim. Both men had deferred salary for percentages, and when the film earned more than $678 million on a $55 million budget, each received a reported $40 million. The run they bought became the passage everyone remembers.",
      "And it is a jukebox. The soundtrack indexes American music decade by decade — Elvis Presley's Hound Dog, Aretha Franklin's Respect, the Beach Boys' Sloop John B, Simon & Garfunkel's Mrs. Robinson, the Supremes' Stoned Love, Fleetwood Mac's Go Your Own Way carrying Forrest through the seventies. That band holds its own set on our Classic Music shelf; this film is the doorway. The double album sat at number two for seven weeks, displaced by The Lion King — the only film that out-grossed this one worldwide in 1994 — and sold more than twelve million copies. Six Oscars followed, including Best Picture and Hanks's second straight Best Actor. That is why our badge set is the Greenbow Series: a feather, a bench, and a run its makers paid for themselves.",
      "Beat all three Forrest Gump games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete 9-page Forrest Gump Compendium: the novel, the invisible effects, the run, Lieutenant Dan, and the soundtrack in full."
    ]
  },
  {
    id: "story-jurassic-park",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "Six Minutes That Changed Movies.",
    teaser: "A stop-motion master, two young computer artists, a hurricane, and the dinosaurs that were barely there.",
    relatedGameId: "jurassic-park-quiz",
    body: [
      "Michael Crichton's novel was not even published when Hollywood came calling in 1990. Four studios wanted it, each with a director attached — Tim Burton, Joe Dante, Richard Donner, Steven Spielberg. Crichton chose Spielberg, and Universal paid $1.5 million for the rights plus $500,000 for Crichton to adapt his own book. David Koepp reworked the script, warming John Hammond into a misguided grandfather and keeping the wonder ahead of the horror. Sam Neill, Laura Dern, and Jeff Goldblum were cast for credibility, not stardom, and Richard Attenborough came out of acting retirement to play Hammond. For the first Brachiosaurus reveal, they all stared at an X taped on a pole. Their wonder is acting. It still works.",
      "The dinosaurs were supposed to be made the old way. Stan Winston's studio built life-sized animatronics for close-ups — a Triceratops, a spitting Dilophosaurus, raptors part puppet and part performer, and a forty-foot Tyrannosaurus worked by hydraulics. For full-body shots, Phil Tippett, the stop-motion master of The Empire Strikes Back, would use go-motion. Then two young ILM artists, Steve Williams and Mark Dippé, went beyond their brief and built a computer-generated T. rex that walked, then chased a herd. Spielberg watched the test and scrapped go-motion on the spot. Tippett joked that he was extinct — and stayed on as dinosaur supervisor, teaching the digital animals how to move. His line went to Ian Malcolm.",
      "Filming began on Kauai, Hawaii, in August 1992, and ran fast until September 11, when Hurricane Iniki — the most destructive storm in Hawaii's recorded history — hit the island on the last scheduled day. Cast and crew sheltered in a hotel ballroom; sets were destroyed, Samuel L. Jackson's death scene was scrapped, and real storm footage ended up in the film. In California, the animatronic T. rex performed beautifully until the rain machines soaked its foam skin and it began to shudder; the crew dried it with towels and moved the set around it. Sound designer Gary Rydstrom voiced the extinct from the living — elephant, alligator, tiger, and lion in the T. rex roar — and Spielberg invested in DTS digital sound so theaters could hear it. John Williams wrote the hymn of a theme while Spielberg filmed Schindler's List in Poland. Sixteen years earlier Williams had launched Star Wars; that film holds its own set on our Classic Movies shelf.",
      "Here is the secret the whole film rests on: there are only about fifteen minutes of dinosaurs in it. Nine minutes of puppets, six minutes of computer imagery, fifty-two CGI shots. The audience waits, and waiting makes the wonder and the terror enormous. Jurassic Park opened June 11, 1993, grossed over $914 million in its original run — passing Spielberg's own E.T. as the highest-grossing film of all time until Titanic — won all three of its Oscars, and entered the National Film Registry in 2018. That is why our badge set is the Isla Nublar Series: six minutes of computer dinosaurs, and movies were never the same again.",
      "Beat all three Jurassic Park games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete 9-page Jurassic Park Compendium: the bidding war, the extinct craftsman, the hurricane, and the billion-dollar gate in full."
    ]
  },
  {
    id: "story-elton-john",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "Seven Crowns in a Row.",
    teaser: "A Pinner pub pianist answered a magazine advertisement, borrowed a name, and ruled the seventies from a piano stool.",
    relatedGameId: "elton-john-quiz",
    body: [
      "Reginald Kenneth Dwight was born on March 25, 1947, in Pinner, Middlesex, played piano by ear as a small child, and was working weekend nights in a local pub while still in his teens. In 1962 he formed the blues band Bluesology, backing American soul singers on British tours. Then, in June 1967, he answered a Liberty Records advertisement in the New Musical Express — “Liberty Wants Talent.” So did a seventeen-year-old Lincolnshire farm boy named Bernie Taupin. A&R man Ray Williams noticed their dovetailing talents, handed Dwight an envelope of Taupin's lyrics, and launched one of the most successful songwriting partnerships in history. They have rarely written in the same room since: Taupin writes the words alone, Elton sets them at the piano, often in under an hour. The name came from two Bluesology bandmates — saxophonist Elton Dean and singer Long John Baldry — and in 1972 he made it legal: Elton Hercules John, the middle name after a sitcom horse.",
      "One morning in 1969, in his mother's Northwood Hills flat, Taupin scribbled a lyric at the breakfast table on a tea-stained sheet of exercise paper, and Elton had the melody in about twenty minutes. “Your Song” opened his 1970 album, and that August, at the Troubadour in Los Angeles — introduced by Neil Diamond, kicking away the piano stool — the shy Englishman with the Buddy Holly glasses became an American sensation overnight. In January 1972 the band decamped to a château studio outside Paris, and Honky Château began a run nobody had ever managed: seven consecutive number-one albums in America, from Honky Château through Goodbye Yellow Brick Road to Rock of the Westies, thirty-nine weeks at the summit between 1972 and 1975. Captain Fantastic entered the chart at number one, something no album had ever done; Rock of the Westies did it again five months later. Three number-one albums in a single year.",
      "The spectacle matched the songs — oversized glasses, platform boots, feathered costumes, handstands on the piano. “Rocket Man,” “Crocodile Rock,” “Daniel,” “Bennie and the Jets,” a first British number one duetting with Kiki Dee in 1976. The long middle brought addiction and uneven records, then recovery: clean and sober since 1990, he founded the Elton John AIDS Foundation in 1992 after losing Ryan White and Freddie Mercury within a year. Then Tim Rice brought him to Disney's Pride Lands. Rice insisted on choosing his Lion King partner, and Elton wrote five songs with him, three Oscar-nominated the same year, “Can You Feel the Love Tonight” the winner. The film holds its own set on our Classic Movies shelf; this is the other half of that crossover.",
      "In 1997 he rewrote “Candle in the Wind” for his friend Diana, Princess of Wales, sang it at her funeral in Westminster Abbey — the only time he ever performed that version live — and watched the charity single sell some 33 million copies, the best-selling physical single since charts began, every penny of royalties to her charities. He was knighted the following year. In 2021 “Cold Heart,” a duet with Dua Lipa built from his own old records, made him the first solo artist with British Top 10 singles in six consecutive decades. And the Farewell Yellow Brick Road tour — 330 shows from Allentown in 2018 to Stockholm in July 2023, $939 million, then the highest-grossing tour in history — ended with an Emmy for its Dodger Stadium special, completing the EGOT. That is why our badge set is the Rocket Man Series: Reg Dwight answered an advertisement, and burned brighter than anyone for fifty years.",
      "Beat all three Elton John games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete 9-page Elton John Compendium: Pinner, the advertisement, the seven crowns, the lion, the rose, and the long goodbye in full."
    ]
  },
  {
    id: "story-the-lion-king",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "The B-Team Took the Throne.",
    teaser: "Disney bet on Pocahontas, handed the lions to the second team, and watched them make the biggest hand-drawn film ever.",
    relatedGameId: "the-lion-king-quiz",
    body: [
      "In the early 1990s Disney had two animated features in production, and everyone at the studio knew which one mattered. Pocahontas was the prestige picture — human characters, historical romance, a possible Best Picture nomination. Most of the top animators chose it. The other film, about talking lions, with no fairy tale behind it, went to the so-called B-team: directors Roger Allers and Rob Minkoff, producer Don Hahn, and a crew of younger artists. The idea had begun in 1988 as, essentially, Bambi in Africa. Early titles included King of the Kalahari and King of the Jungle — dropped once someone noted that lions do not live in jungles. As Scar became Mufasa's brother, the writers saw Hamlet on the savanna; screenwriter Irene Mecchi called the pitch Bamblet.",
      "Being underestimated turned out to be freedom. The team opened the film with a near-wordless sunrise ceremony, let the villain's song be a rally in a graveyard, and killed the father on screen, staying with the cub's grief. James Earl Jones gave Mufasa warmth as well as authority; Jeremy Irons made Scar silky rather than snarling. Nathan Lane and Ernie Sabella auditioned for hyenas, were found funnier together, and were recast as Timon and Pumbaa. The wildebeest stampede, two and a half minutes on screen, took the computer-animation team more than two years and brand-new herd software. Disney was so confident in the opening that it released Circle of Life itself as the teaser trailer.",
      "The music was its own gamble. Lyricist Tim Rice, fresh from Aladdin, insisted on choosing his partner; Alan Menken was unavailable, ABBA's Benny Andersson could not do it, so Rice suggested Elton John — and Disney said yes. John and Rice wrote five songs, Hans Zimmer composed the score with African choral elements arranged by Lebo M, and at the Academy Awards three of the five Best Original Song nominees came from this one film. Can You Feel the Love Tonight won; Zimmer won Best Original Score. The soundtrack spent nine weeks at number one, was America's best-selling album of 1994, and became the only animated-film soundtrack certified Diamond. Elton John holds his own set on our Classic Music shelf; this is the film that started his second career.",
      "On a budget of about $45 million, The Lion King earned $763 million in its initial run — the highest-grossing film of 1994 and, then, the second-biggest film of all time behind Jurassic Park. Re-releases pushed it to roughly $980 million, still the highest-grossing hand-drawn animated film in history, with more than 55 million home-video copies sold. Then Julie Taymor's 1997 Broadway version, all masks and giant puppets, won six Tony Awards and went on to gross more than eleven billion dollars worldwide — the highest-grossing stage musical ever, bigger than any single movie. James Earl Jones died in September 2024 at 93. That is why our badge set is the Pride Rock Series: the B-team took the throne, and they have not given it back.",
      "Beat all three Lion King games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete 9-page Lion King Compendium: the B-team, the songs, the stampede, and Broadway in full."
    ]
  },
  {
    id: "story-celine-dion",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "He Mortgaged the House.",
    teaser: "A piano-bar kid from Charlemagne, a manager's gamble, and the voice that carried a sinking ship to number one.",
    relatedGameId: "celine-dion-quiz",
    body: [
      "Céline Marie Claudette Dion was born on March 30, 1968, in Charlemagne, Québec, the youngest of fourteen children. Her parents ran a small piano bar, and Céline was singing there as a small child. At twelve she co-wrote a song with her mother and one of her brothers, recorded a demo, and the family sent the tape to René Angélil, a Montréal manager who had guided the career of their idol, Ginette Reno. Angélil heard something extraordinary. He signed the girl and mortgaged his own house to finance her first album, released in 1981. It is still the most famous bet in Canadian music — and the beginning of a partnership that would last thirty-five years.",
      "Through the eighties Céline became a star in French, and in 1988 she won the Eurovision Song Contest singing for Switzerland. Then she learned English and crossed over: Unison in 1990, a duet with Peabo Bryson on “Beauty and the Beast” that won the Oscar, and “The Power of Love” at number one. In December 1994 she married Angélil in Montréal's Notre-Dame Basilica. A year later her French album D'eux, written with Jean-Jacques Goldman, became the best-selling French-language album in history. Falling Into You followed in 1996 — the biggest-selling album of that year worldwide, more than 30 million copies, and the Grammy for Album of the Year.",
      "Then came the ship. James Horner and Will Jennings turned the Titanic love theme into “My Heart Will Go On,” and Céline sang it over the closing credits. It became the best-selling single of 1998, won the Academy Award, and carried her album Let's Talk About Love — with Barbra Streisand, Luciano Pavarotti, and the Bee Gees among the guests — past 30 million copies. Titanic holds its own set on our Classic Movies shelf; this is the other half of that crossover. By the end of the nineties she had sold well over a hundred million records in two languages.",
      "In 2003 she gambled again, this time on Las Vegas. A New Day... opened in the Colosseum at Caesars Palace, a 4,000-seat theatre built for her show, and ran for years; a second residency followed. Across sixteen years she played 1,141 shows to more than 4.5 million fans and made the artist residency the center of modern Vegas. René Angélil died in January 2016. In December 2022 Céline told the world she had been diagnosed with stiff-person syndrome, a rare neurological disorder, and cancelled her tour to focus on her health. Then, in July 2024, she stood on the Eiffel Tower in the rain and closed the Paris Olympics opening ceremony singing Édith Piaf — her first live performance since the diagnosis. That is why our badge set is the Heart Will Go On Series: the title turned out to be a promise.",
      "Beat all three Céline Dion games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete 9-page Céline Dion Compendium: Charlemagne, the mortgage, Eurovision, the ship, and the Colosseum in full."
    ]
  },
  {
    id: "story-titanic",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "Fifteen Weekends at Number One.",
    teaser: "A director who dived to the wreck, a ship built to sink in Mexico, and the hit every expert said would flop.",
    relatedGameId: "titanic-quiz",
    body: [
      "James Cameron began at the bottom of the Atlantic. In 1995 he made twelve dives to the real Titanic wreck, some 12,500 feet down, filming from submersibles based on the Russian research vessel Akademik Mstislav Keldysh. That footage opens the film. Behind the romance sits a real disaster: on her maiden voyage from Southampton to New York, RMS Titanic struck an iceberg late on April 14, 1912, and sank in the early hours of April 15. About 1,500 of the roughly 2,200 people aboard died. Cameron's pitch to the studio was a love story inside that history — Jack Dawson, a penniless artist who won his ticket in a poker game, and Rose DeWitt Bukater, a wealthy young woman trapped in an engagement. Jack and Rose are invented; the ship around them, from Captain Smith to Molly Brown, is researched down to the china.",
      "Kate Winslet campaigned for Rose, sending Cameron notes from England until he brought her to Hollywood; Leonardo DiCaprio turned down Boogie Nights to play Jack. No studio could hold Cameron's ship, so Fox built one at Rosarito Beach in Mexico: a 17-million-gallon tank holding a 775-foot replica, about ninety percent of the real ship, finished in detail on one side only — Southampton was shot in mirror image and flipped. The budget climbed to about $200 million, the most expensive film ever made at the time. Paramount came in with $65 million for domestic rights, Cameron gave up his director's fee and his share of the initial profits, and the release slipped from summer to December 1997. The trade press wrote the obituaries in advance.",
      "Then audiences simply refused to leave. Titanic stayed at number one in North America for fifteen consecutive weekends, a record no film has matched, and in March 1998 became the first movie ever to gross a billion dollars worldwide. The original release earned about $1.84 billion and held the all-time record for twelve years, until Cameron's own Avatar passed it. Re-releases have since pushed the total past $2.26 billion.",
      "Composer James Horner shaped his love theme into a song with lyricist Will Jennings, and Céline Dion sang “My Heart Will Go On” over the closing credits. It became the best-selling single of 1998, the soundtrack spent sixteen weeks at number one, and at the Academy Awards the film won eleven Oscars from fourteen nominations, tying Ben-Hur's record. Winslet and Gloria Stuart were both nominated for playing Rose; DiCaprio was not nominated at all. That is why our badge set is the Heart of Ocean Series: a fictional necklace, thrown back into a real sea, for everyone who was actually lost.",
      "Beat all three Titanic games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete 9-page Titanic Compendium: the wreck, the ship they built to sink, the fifteen weekends, and the song in full."
    ]
  },
  {
    id: "story-bon-jovi",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "The Kids Picked the Songs.",
    teaser: "A studio janitor, thirty basement demos, and a pizza-parlor focus group that chose two number-one singles.",
    relatedGameId: "bon-jovi-quiz",
    body: [
      "John Francis Bongiovi Jr. grew up in Sayreville, New Jersey, playing in local bands, one of them with keyboard player David Bryan. His cousin Tony Bongiovi co-owned the Power Station, a celebrated New York studio, and Jon swept floors there and recorded demos after hours. One demo, \u201cRunaway,\u201d became a local radio hit and won him a Mercury Records deal in 1983 \u2014 before he had a band. He assembled one in Sayreville: Bryan, guitarist Richie Sambora, bassist Alec John Such, and drummer Tico Torres. \u201cRunaway\u201d reached number 39 in 1984.",
      "Two respectable albums followed, and Jon knew the songs were not strong enough. A phone number from Kiss's Paul Stanley connected him and Richie with professional songwriter Desmond Child. The three wrote some thirty songs, many in the basement of Sambora's parents' house. Then the band did something almost unheard of: they played the demos for local New Jersey and New York teenagers and let the kids help choose the album's songs and running order. The pizza-parlor focus group picked the winners.",
      "Recorded in Vancouver with producer Bruce Fairbairn, Slippery When Wet arrived in August 1986 and spent eight weeks atop the Billboard 200. \u201cYou Give Love a Bad Name\u201d and \u201cLivin' on a Prayer\u201d both reached number one; \u201cWanted Dead or Alive\u201d reached the Top Ten. The album has sold more than 28 million copies. New Jersey (1988) followed with five Top Ten singles, a record for a hard-rock album, and a tour of more than 230 shows that nearly broke the band apart.",
      "They rebuilt themselves in the nineties while their peers faded, wrote a second anthem, \u201cIt's My Life,\u201d for a new century in 2000, and entered the Rock and Roll Hall of Fame in 2018. In April 2013 Richie Sambora left after thirty years; Phil X stepped in and the band carried on, releasing their sixteenth studio album, Forever, in 2024. More than 130 million records sold. That is why our badge set is the Prayer Series: they are still holding on to what they've got.",
      "Beat all three Bon Jovi games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Bon Jovi Compendium: Sayreville, the basement, the Prayer, and the departure in full."
    ]
  },
  {
    id: "story-prince",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "He Asked for More Rain.",
    teaser: "A Minneapolis teenager, a purple summer, a symbol instead of a name \u2014 and a Super Bowl in a downpour.",
    relatedGameId: "prince-quiz",
    body: [
      "Prince Rogers Nelson was born in Minneapolis in 1958, named for his father John's stage name, Prince Rogers. His mother sang jazz; his father played piano. The son taught himself piano, guitar, and drums, and after graduating from Central High School in 1976 he recorded a demo with producer Chris Moon. Manager Owen Husney shopped it to the major labels, and in 1977 Warner Bros. signed the nineteen-year-old on terms almost unheard of for a newcomer: creative control, including producing himself. His debut, For You (1978), credited him with playing all 27 instruments listed. One musician building entire records alone became the method of a lifetime \u2014 and the Minneapolis sound, funk and rock and synthesizers in one pair of hands, was born.",
      "By 1982 the double album 1999 had sold millions, and \u201cLittle Red Corvette\u201d was, with Michael Jackson's \u201cBillie Jean,\u201d one of the first videos by a Black artist in heavy rotation on MTV. His band, the Revolution \u2014 Wendy Melvoin, Lisa Coleman, Matt Fink, Brown Mark, and Bobby Z. \u2014 was deliberately mixed across race and gender. Then came the summer of 1984: Purple Rain the film topped the box office, Purple Rain the album spent 24 consecutive weeks at number one, and \u201cWhen Doves Cry,\u201d recorded with no bass line, was the biggest single of the year. No singer had held the number-one film, album, and single in America at once. Prince won the Academy Award for the film's song score, and Minneapolis was, improbably, the capital of pop.",
      "He followed it with Sign o' the Times (1987), widely considered his masterpiece, and opened Paisley Park in Chanhassen that same year \u2014 studios, a soundstage, and eventually his home, with a Vault inside for the songs he recorded faster than any label could release. His overflow supplied other stars: \u201cManic Monday\u201d for the Bangles, \u201cI Feel for You\u201d for Chaka Khan, \u201cNothing Compares 2 U\u201d for Sin\u00e9ad O'Connor. But Warner Bros. owned his masters and controlled his release pace, and in 1993 he changed his name to an unpronounceable symbol, appeared with \u201cslave\u201d on his cheek, and left the label in 1996 with a triple album called Emancipation. He resumed his name in 2000 and won his masters back in 2014.",
      "On February 4, 2007, Prince headlined the Super Bowl halftime show in Miami Gardens in a downpour, on a slick stage shaped like his symbol, closing with \u201cPurple Rain\u201d as the sky opened. Producer Don Mischer recalled warning him about the rain and Prince asking whether it could rain harder. It is widely considered the greatest halftime show ever. Prince died at Paisley Park on April 21, 2016, at 57, from an accidental overdose of fentanyl in counterfeit pain pills. He left 39 studio albums, more than 100 million records sold, seven Grammy Awards, and a Vault that still yields new albums. That is why our badge set is the Paisley Series: he built his own house, and the music never left it.",
      "Beat all three Prince games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Prince Compendium: Minneapolis, the purple summer, the symbol, and the rain in full."
    ]
  },
  {
    id: "story-madonna",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "She Kept the Five Million.",
    teaser: "A Michigan dancer, a wedding cake, a cancelled Pepsi deal \u2014 and the best-selling female artist of all time.",
    relatedGameId: "madonna-quiz",
    body: [
      "Madonna Louise Ciccone was born in Bay City, Michigan, in 1958 and raised near Detroit. Her mother died when she was five. She traded piano lessons for ballet, won a dance scholarship, and in 1978 left college for New York City to become a dancer. She worked as a hatcheck girl and an elevator operator, studied modern dance, and played in small bands \u2014 then started carrying her demo tape around the nightclubs, persuading DJs to play it. One of them, Mark Kamins at Danceteria, got her a meeting with Sire Records president Seymour Stein. Her debut album arrived in 1983, and when she disliked the producer's mixes, she brought in a club DJ to redo them. That fight set the pattern: Madonna would run her own records.",
      "In September 1984 she opened the first MTV Video Music Awards singing \u201cLike a Virgin\u201d atop a giant wedding cake. The song spent six weeks at number one, and the album became the first by a woman to sell more than five million copies in America. Critics called her a novelty; True Blue (1986), which she co-wrote and co-produced in full, topped the charts in 28 countries and sold more than 25 million copies. By the end of the decade she stood alongside Michael Jackson and Prince as one of the three defining solo stars of the era \u2014 the only one who had to fight the word \u201cnovelty\u201d to get there.",
      "The boldest collision came in 1989. Pepsi paid a reported five million dollars to premiere \u201cLike a Prayer\u201d in a television commercial and sponsor her tour. The wholesome ad aired in about forty countries; then the actual video reached MTV, with burning crosses, stigmata, and a saint who comes to life in a church. The Vatican condemned it, religious groups called for a boycott, and Pepsi cancelled the campaign. Madonna refused to change the video and kept the five-million-dollar fee. MTV kept the clip in heavy rotation, and the song spent three weeks at number one. A year later \u201cVogue,\u201d built as a five-thousand-dollar B-side with remixer Shep Pettibone, carried the pose-striking dance of New York's Black and Latino ballroom scene to number one around the world.",
      "Guinness World Records recognizes Madonna as the best-selling female recording artist of all time, with an estimated 300 to 400 million records sold; only the Beatles, Elvis, and Michael Jackson have conclusively sold more. She founded her own label, won a Golden Globe for Evita, made the Grammy-winning Ray of Light at forty, and entered the Rock and Roll Hall of Fame in 2008. In 2023, after a serious infection put her in intensive care, she recovered to play the Celebration Tour and closed it before an estimated 1.6 million people on Copacabana Beach. That is why our badge set is the Material Series: she was never just the material girl. She owned the material.",
      "Beat all three Madonna games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Madonna Compendium: Michigan, the clubs, the cake, the boycott, and the record books in full."
    ]
  },
  {
    id: "story-simon-and-garfunkel",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "The Remix They Never Asked For.",
    teaser: "A flop debut, a producer's secret overdub, and half a million people on the Great Lawn.",
    relatedGameId: "simon-and-garfunkel-quiz",
    body: [
      "Paul Simon and Art Garfunkel grew up a few blocks apart in Kew Gardens Hills, Queens, and became friends in 1953 in a sixth-grade school play. They learned to harmonize copying the Everly Brothers, and as teenagers recording as Tom & Jerry they had a Top 50 hit, \u201cHey Schoolgirl,\u201d in 1957. Then the follow-ups failed, they split for college, and the most famous partnership in folk-rock ceased to exist \u2014 the first of several endings.",
      "Reunited in the Greenwich Village folk scene, they signed to Columbia Records and released Wednesday Morning, 3 A.M. in 1964. It flopped. Simon moved to England; Garfunkel went back to his studies. But \u201cThe Sound of Silence\u201d began catching on with radio listeners back home, and producer Tom Wilson, without asking the singers, overdubbed an electric rhythm section onto the acoustic recording. The remix reached number one in January 1966. Simon came home to a hit he had not made, and the duo made four more albums in four years.",
      "In 1967 Mike Nichols licensed their records as Benjamin Braddock's inner voice in The Graduate \u2014 a new idea when film scores were orchestral \u2014 and Simon finished an unfinished song, \u201cMrs. Roosevelt,\u201d as \u201cMrs. Robinson.\u201d It became the first rock song to win the Grammy for Record of the Year. The Graduate holds its own set on our Classic Movies shelf, the other half of this crossover. Then came Bookends, \u201cAmerica,\u201d \u201cThe Boxer,\u201d and in January 1970 Bridge Over Troubled Water: Album of the Year, one of the best-selling albums ever, and their last. That summer they played their final concerts at Forest Hills in Queens and split at the absolute peak.",
      "Eleven years later, on September 19, 1981, they played a free concert on Central Park's Great Lawn to benefit the park. An estimated 400,000 to more than 500,000 people came \u2014 one of the largest concert audiences in history. Five studio albums, three number-one singles, more than 100 million records, and a harmony two schoolboys worked out in Queens. That is why our badge set is the Central Park Series.",
      "Beat all three Simon & Garfunkel games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Simon & Garfunkel Compendium: Queens, the remix, The Graduate, and the Bridge in full."
    ]
  },
  {
    id: "story-the-graduate",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "One Word: Plastics.",
    teaser: "A three-million-dollar film, an unknown leading man, and a folk duo's records as its inner voice \u2014 the highest-grossing film of 1967.",
    relatedGameId: "the-graduate-quiz",
    body: [
      "Charles Webb wrote The Graduate shortly after graduating from Williams College, and producer Lawrence Turman spent years trying to get the short 1963 novel made. Major studios were wary of the story \u2014 a new graduate drifting into a secret affair with a family friend, then falling for her daughter \u2014 so it was financed independently for roughly three million dollars. Director Mike Nichols, making only his second feature, cast Dustin Hoffman, a thirty-year-old off-Broadway actor with almost no screen credits, as twenty-one-year-old Benjamin Braddock, after concluding that Robert Redford could not convincingly play a young man crippled by insecurity.",
      "For Mrs. Robinson, Nichols first approached Doris Day, who was horrified by the subject and feared for her clean-cut image. Anne Bancroft, only about six or seven years older than Hoffman, played her instead \u2014 not as a cartoon villain but as a bored, unhappy woman armored in cool cynicism. Katharine Ross played Elaine, the daughter Benjamin genuinely falls for. At the graduation party, family friend Mr. McGuire offers Benjamin one word for his future: \u201cplastics.\u201d It became shorthand for a generation's suspicion that the adult world was synthetic, and it names our Plastics Series badge set.",
      "Nichols spent the shoot listening to Simon & Garfunkel and licensed their records as Benjamin's inner voice \u2014 a new idea in 1967. Paul Simon finished an unfinished song, originally \u201cMrs. Roosevelt,\u201d as \u201cMrs. Robinson\u201d; only fragments are heard in the film. The soundtrack album reached number one in April 1968, the single spent three weeks at number one, and it became the first rock song to win the Grammy for Record of the Year. Simon & Garfunkel hold their own set on our Classic Music shelf, the other half of this crossover.",
      "The Graduate grossed about $104.9 million in the United States and Canada, the highest-grossing film of 1967 in North America, and earned seven Academy Award nominations, with Nichols winning Best Director. Its final shot \u2014 Benjamin and Elaine on the back of a bus, elation draining into uncertainty \u2014 was not scripted that way; Nichols kept the camera rolling and the smiles faded on their own. The rebellion worked. Now what?",
      "Beat all three Graduate games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Graduate Compendium: the novel, the casting gamble, and the soundtrack in full."
    ]
  },
  {
    id: "story-the-beach-boys",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "Only One of Them Surfed.",
    teaser: "A Hawthorne bedroom, an album made to beat the Beatles \u2014 and the harmonies that outlived all three brothers.",
    relatedGameId: "the-beach-boys-quiz",
    body: [
      "The Beach Boys sold America a surfing life most of them never lived. Of the founding five \u2014 brothers Brian, Dennis, and Carl Wilson, their cousin Mike Love, and friend Al Jardine \u2014 only Dennis, the drummer, was a real surfer. It was Dennis who suggested the subject in 1961, and Brian and Love who turned it into \u201cSurfin'.\u201d They had started as the Pendletones, after the plaid shirts surfers wore; their first label renamed them the Beach Boys without asking, and the name stuck. What was real was the harmony: three brothers who had sung together in their Hawthorne bedroom, steeped in the Four Freshmen, with Brian's falsetto floating over the top.",
      "By 1964 \u201cI Get Around\u201d had given them their first American number one, but the pace of writing, producing, and touring broke Brian, who suffered a breakdown that December and quit the road to concentrate on records. Then he heard the Beatles' Rubber Soul \u2014 an album with no filler \u2014 and resolved to beat it. With lyricist Tony Asher and the Wrecking Crew, he built Pet Sounds in early 1966: French horns, harpsichords, bicycle bells, and \u201cGod Only Knows,\u201d sung by Carl. America shrugged and it peaked at number ten; Paul McCartney called that song the greatest ever written and said Pet Sounds inspired Sgt. Pepper. The Beatles set sits on this same shelf, the other side of the rivalry.",
      "Flush with \u201cGood Vibrations\u201d \u2014 assembled from modular sections over seven months, electro-theremin wailing, the most expensive single yet made \u2014 Brian tried to scale the method to a whole album. Smile, written with Van Dyke Parks, collapsed in 1967 under band resistance, a Capitol lawsuit, and his deteriorating health, and became the most famous unfinished album in rock. He finished it as a solo work in 2004, and the original tapes, issued as The Smile Sessions in 2011, won a Grammy of their own. The shelved record was honored in two centuries.",
      "The losses came one by one. Dennis drowned at Marina del Rey in 1983, aged thirty-nine. Carl, the group's anchor and the voice of \u201cGod Only Knows,\u201d died of lung cancer in 1998, aged fifty-one. In between, improbably, \u201cKokomo\u201d took them to number one in 1988, twenty-two years after \u201cGood Vibrations\u201d \u2014 and John Stamos brought them into the Tanner living room on Full House, which holds its own set on our Classic TV shelf. Brian, the last of the brothers, died on June 11, 2025, aged eighty-two. The harmonies outlived them all.",
      "Beat all three Beach Boys games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Beach Boys Compendium: Hawthorne, Pet Sounds, Smile, and Kokomo in full."
    ]
  },
  {
    id: "story-the-rolling-stones",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "The Anti-Beatles Who Needed the Beatles.",
    teaser: "A station platform, a teenage manager, and a borrowed song — how the dangerous ones outlasted everyone.",
    relatedGameId: "the-rolling-stones-quiz",
    body: [
      "Everybody knows the poster version: the Beatles were the lovable ones, the Rolling Stones the dangerous ones. What the poster leaves out is how much the dangerous ones owed the lovable ones. In 1963, when the Stones were a scruffy London blues band with one minor hit, John Lennon and Paul McCartney gave them a song. \"I Wanna Be Your Man\" became the Stones' first British Top 20 hit, and watching the Beatles write showed Mick Jagger and Keith Richards what they had to become. Sixty years later Paul McCartney played bass on a Stones album. The rivalry was real marketing and real friendship at the same time.",
      "The band itself was Brian Jones's creation. Jagger and Richards had reconnected on platform two of Dartford station in 1961 over American blues records, but it was Jones who advertised for musicians, assembled the group, and named it after a Muddy Waters song. Manager Andrew Loog Oldham, nineteen years old and fresh from promoting the Beatles, dressed them as the anti-Beatles and pushed Jagger and Richards to write. In 1965 Richards dreamed a riff, taped it half-asleep, and argued against releasing it. \"Satisfaction\" made them stars in America.",
      "The sixties ended hard. Jones, sidelined by drugs, was dismissed in June 1969 and found dead in his pool less than a month later, aged twenty-seven. That December, at the Altamont free concert in California, eighteen-year-old Meredith Hunter was killed near the stage during their set — a tragedy that has shadowed the band ever since. They answered the seventies by forming their own label, adopting John Pasche's tongue logo, and releasing Sticky Fingers and Exile on Main St., the core of the greatest run in rock.",
      "Charlie Watts, the jazz drummer who joined in 1963, died in 2021 after fifty-eight years behind the kit. The band toured on with Steve Jordan, then released Hackney Diamonds in 2023 — new songs, a British number one, a Grammy, and McCartney guesting as if to close the circle. More than 250 million albums sold, and still rolling. The anti-Beatles turned out to be the ones who never stopped.",
      "Beat all three Rolling Stones games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete 9-page Rolling Stones Compendium: Dartford, Brian Jones, Altamont, and the tongue in full."
    ]
  },
  {
    id: "story-frank-sinatra",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "The Comeback That Invented the Album.",
    teaser: "A teen idol, a career in ruins, one small soldier \u2014 and the Capitol records that taught pop how to sequence.",
    relatedGameId: "frank-sinatra-quiz",
    body: [
      "Frank Sinatra had already been famous once. The Hoboken kid who never learned to read music learned phrasing from Harry James's trumpet and Tommy Dorsey's trombone, went solo in 1942, and became the idol of the bobby-soxers \u2014 teenage girls screaming at the Paramount Theatre in the first teen-idol mania the music business had ever seen. His 1946 debut album reached number one. Then the bobby-soxers grew up, tastes changed, and by the early 1950s the Voice was nearly finished: no label confidence, no film offers, a marriage to Ava Gardner collapsing in public.",
      "What saved him was a small, wiry soldier. Director Fred Zinnemann was casting From Here to Eternity, and Sinatra wanted Private Angelo Maggio desperately enough to work for a fraction of his old salary. He played Maggio with a fury nobody expected from a crooner and won the Academy Award for Best Supporting Actor. The Oscar reclassified him \u2014 an actor who sang \u2014 and Capitol Records signed the new man. There, arranger Nelson Riddle gave the deeper, lived-in voice the settings it needed, and together they made the benchmark albums of the decade.",
      "In the Wee Small Hours (1955) gathered sixteen ballads of loneliness into one sustained late-night mood, one of the first concept albums. Songs for Swingin' Lovers! (1956) flipped to exuberance and became the first album ever to top the UK Albums Chart. Come Fly with Me turned an LP into a world tour; Only the Lonely returned to the dark. While his shelf-mates Elvis Presley and Buddy Holly were inventing rock and roll as a singles weapon, Sinatra was teaching the industry that an album could be sequenced like a film \u2014 one mood, sustained, with weather.",
      "In 1960 he founded his own label, Reprise, recorded with Basie, Ellington, and Jobim, and presided over the Rat Pack's Las Vegas as the Chairman of the Board. Paul Anka rewrote a French song into \"My Way\" for him in 1969, and it closed his shows for the rest of his life. He died on May 14, 1998, aged 82, with an estimated 150 million records sold. Teen idol, Oscar winner, album artist, chairman \u2014 most singers get one of those lives. Hoboken's kid collected them all.",
      "Beat all three Frank Sinatra games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 10-page Frank Sinatra Compendium: Hoboken, Maggio, Riddle, and the Rat Pack in full."
    ]
  },
  {
    id: "story-singin-in-the-rain",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "The Songs Were Older Than the Story.",
    teaser: "A producer's recycled songbook, a fever in the rain \u2014 and the modest hit that became the greatest musical ever made.",
    relatedGameId: "singin-in-the-rain-quiz",
    body: [
      "Arthur Freed had a trunk full of songs and an idea. In the first years of the talkies he had written lyrics to Nacio Herb Brown's music for MGM; by 1951 he ran the studio's great musical unit, and he proposed building a new Technicolor picture around that old catalog \u2014 \"Singin' in the Rain,\" \"Broadway Melody,\" \"You Were Meant for Me.\" Betty Comden and Adolph Green were brought from New York to invent a story to hold them, and after first refusing the assignment, they found the key: set it in 1927, when Hollywood itself was learning to talk, and every recycled song would sound brand new. Only two numbers were written fresh, \"Moses\" and \"Make 'Em Laugh.\"",
      "Gene Kelly and Stanley Donen co-directed, Kelly starring as silent idol Don Lockwood, Donald O'Connor as his pal Cosmo, and 19-year-old Debbie Reynolds \u2014 a gymnast with no dance training \u2014 as Kathy, the chorus girl hired to dub the dreadful voice of Jean Hagen's Lina Lamont. Reynolds trained for months under the demanding Kelly; the \"Good Morning\" marathon burst blood vessels in her feet. O'Connor filmed his wall-flip \"Make 'Em Laugh\" and spent days recovering. And Kelly shot the title number, the most joyful scene in movie history, running a fever of about 103 degrees, resting in the sun between takes while his wool suit shrank in the manufactured rain \u2014 rain with no milk in it, made visible by Harold Rosson's backlighting.",
      "The dubbing plot turned out to be a hall of mirrors. In the story, Kathy secretly supplies Lina's voice. In the studio, Hagen \u2014 whose real voice was low and trained \u2014 recorded the refined dialogue Kathy is supposed to dub for Lina, because Reynolds's accent was judged wrong for it; and uncredited Betty Noyes sang some of Reynolds's own songs, including the climactic reveal. Hagen earned the film's only acting Oscar nomination. Cyd Charisse, meanwhile, stopped the plot for the fourteen-minute \"Broadway Melody\" ballet and stole it anyway.",
      "Released in the spring of 1952, the film was a modest hit \u2014 about $7.2 million against a $2.54 million cost \u2014 with two Oscar nominations and no wins, and some critics ranked it below Kelly's An American in Paris. Then came the long climb: the National Film Registry's first class in 1989, number one on the AFI's Greatest Movie Musicals list, fifth among all American films. Its shelf-mate Jailhouse Rock arrived five years later, when rock and roll did to the musical what sound had done to the silents. Between them, the decade's whole story.",
      "Beat all three Singin' in the Rain games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Singin' in the Rain Compendium: the Freed unit, the fever, and the dubbing hall of mirrors in full."
    ]
  },
  {
    id: "story-chuck-berry",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "His Cousin Invented It in a Movie.",
    teaser: "A country fiddle tune, a duckwalk, a prison term \u2014 and the only rock song in interstellar space.",
    relatedGameId: "chuck-berry-quiz",
    body: [
      "In May 1955, a St. Louis guitarist named Chuck Berry drove to Chicago, watched his idol Muddy Waters, and asked whom to see about making records. Waters sent him to Leonard Chess. Berry had been fronting pianist Johnnie Johnson's trio in East St. Louis, mixing blues with the country songs white audiences liked, and the demo Chess wanted most was the least bluesy of the lot: a reworking of the western-swing tune \"Ida Red.\" Renamed \"Maybellene\" and cut on May 21, 1955, it turned the old song into a car chase, topped the R&B chart, reached number five pop, and sold a million copies. The songwriting credit was shared with disc jockey Alan Freed and another man \u2014 Berry lost two-thirds of his first hit before it was pressed, and he never forgot it.",
      "What followed was the blueprint. \"Roll Over Beethoven,\" \"School Day,\" \"Rock and Roll Music,\" \"Sweet Little Sixteen,\" \"Johnny B. Goode\" \u2014 songs about cars, school, dances, and teenage freedom, written with a poet's precision and played with guitar introductions every rock guitarist since has had to learn. Onstage came the duckwalk, a crouching glide from a childhood game. The Beatles, who hold their own set on our 1960s shelf, covered him more than any other writer; John Lennon said that if you had to give rock and roll another name, you might call it Chuck Berry.",
      "The record has a darker ledger, and an honest shelf keeps both. Berry served about three years in a reformatory as a teenager after armed-robbery convictions. In 1959 he was charged under the federal Mann Act for transporting a 14-year-old girl across state lines; his first conviction was overturned because of the trial judge's racist remarks, but he was convicted at retrial and served about twenty months in federal prison from early 1962 to October 1963 \u2014 his peak years, spent inside, while the British Invasion learned his songs. A tax-evasion term followed in 1979, and civil settlements in 1990. He answered the sixties with \"Nadine\" and \"You Never Can Tell,\" and in 1972 scored his only number-one single with a novelty, \"My Ding-a-Ling.\"",
      "Hollywood gave him the most affectionate joke in rock history: in Back to the Future, at the 1955 school dance, Marty McFly plays \"Johnny B. Goode\" three years early while Marvin Berry phones his cousin Chuck to hear that new sound. That film sits on our Classic Movies shelf, and the crossover link walks you to the dance floor. A year after the film, Keith Richards led the band for Berry's 60th-birthday concert movie, Hail! Hail! Rock 'n' Roll. Berry played St. Louis's Blueberry Hill into his late eighties and died on March 18, 2017, at age 90, months before his final album appeared.",
      "Beat all three Chuck Berry games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Chuck Berry Compendium: Chess Records, the duckwalk, the Beatles, and \"Johnny B. Goode\" aboard the Voyager Golden Record, the only rock song in interstellar space, in full."
    ]
  },
  {
    id: "story-mary-poppins",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "Twenty Years to Cherry Tree Lane.",
    teaser: "An author who said no for two decades, a debutante nanny — and the album that out-charted the Beatles.",
    relatedGameId: "mary-poppins-quiz",
    body: [
      "Walt Disney made a promise to his daughters. Diane and Sharon had fallen in love with P. L. Travers's Mary Poppins books, and in 1938 Walt first tried to buy the film rights. Travers said no, and kept saying it for more than twenty years, certain that Hollywood would sweeten her stern, vain, unexplaining nanny into something she would not recognize. When she finally agreed in 1961, it was with script approval, a consultant's credit, and a seat in the story conferences — where she objected to the songs, the sentiment, and above all the animation, while a tape recorder preserved every round. Disney made his film anyway. The tapes later helped inspire Saving Mr. Banks.",
      "His Mary was a debutante. Disney saw Julie Andrews on Broadway in Camelot, went backstage to talk her into it, and delayed production while she was pregnant with her first child. Andrews had originated Eliza Doolittle in My Fair Lady on stage, but Jack Warner cast Audrey Hepburn in the film; so Andrews's first motion picture was this one, and it won her the Academy Award for Best Actress, in a category where Hepburn was not nominated. The next year she filmed Maria in The Sound of Music — cast from unreleased Poppins footage — and that set sits beside this one on our Classic Movies shelf: two governesses, back to back, one voice.",
      "Her partner was television's favorite husband. Dick Van Dyke, cast as Bert after Disney saw The Dick Van Dyke Show — his own set lives on our Classic TV shelf — then begged for a second role, the ancient bank chairman Mr. Dawes Sr., offering to play him for free and ending up donating $4,000 to CalArts for the privilege. The credits bill the old man as Navckid Keyd, an anagram that unscrambles on screen. Bert's Cockney accent, coached by an Irishman, has been lovingly mocked ever since; Van Dyke apologized for it to BAFTA in 2017, and nobody would change a vowel. London, meanwhile, was Burbank: every street a soundstage, every rooftop a matte painting, the penguins courtesy of the sodium-vapor process.",
      "The film premiered in August 1964 and became the year's highest-grossing picture in America and Disney's biggest hit to that date, with thirteen Oscar nominations — still a studio record — and five wins. Then the record went to war with the British Invasion. The Sherman brothers' soundtrack reached number one in March 1965, dislodging the Beatles, and logged fourteen weeks on top, the best-selling album of the year; that autumn The Sound of Music bumped the Beatles again. Travers, uninvited to the premiere, got herself a ticket anyway and told Walt at the party that the animated sequence had to go. It stayed. Sixty years on, the wind still changes over Cherry Tree Lane.",
      "Beat all three Mary Poppins games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete 9-page Mary Poppins Compendium: the twenty-year pursuit, the Sherman brothers, and the Burbank London in full."
    ]
  },
  {
    id: "story-the-sound-of-music",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "The Film That Saved the Studio.",
    teaser: "A singing governess, a studio near bankruptcy — and the roadshow that passed Gone with the Wind.",
    relatedGameId: "the-sound-of-music-quiz",
    body: [
      "In 1964, 20th Century-Fox was a studio in trouble. Cleopatra had ballooned toward $40 million in costs, forced out the studio president, and left Fox fighting for survival. Into that wreckage walked an $8.2 million musical about a young Austrian postulant sent to govern seven children — with a leading lady, Julie Andrews, whose film debut had not yet been released. Fox had paid $1.25 million for the rights in 1960, then a record sum. Now the singing governess was, quietly, a rescue mission.",
      "The material had already lived several lives. Maria von Trapp's 1949 memoir became two West German films, then the 1959 Broadway musical that was Rodgers and Hammerstein's final collaboration, with Mary Martin as Maria. Screenwriter Ernest Lehman's first and only choice for the film was Andrews; director Robert Wise screened unreleased footage of her in Disney's Mary Poppins and agreed. She worried the show was too sweet, and Wise and Lehman — who shared the concern — promised a Maria with a spine. Christopher Plummer, wary of musicals, pressed for a Captain who was dry, funny, and grieving rather than cardboard. Mary Poppins holds her own set on our Classic Movies shelf, and the crossover link walks you from the abbey to Cherry Tree Lane: Andrews won her Oscar as the nanny the same year she filmed Maria.",
      "The shoot married two Salzburgs. The real city supplied the Mirabell Gardens, Nonnberg Abbey's gates, and the Felsenreitschule where the family sings its farewell — a stage the real Trapps had genuinely performed on. Hollywood supplied the interiors, the cemetery, the gazebo, and half the villa: Schloss Frohnburg for the front, Schloss Leopoldskron for the lake. The famous opening spin was filmed on a meadow in Bavaria, Germany. And the climax is pure invention: the real von Trapps, married in 1927, left Austria openly by train to Italy in June 1938, concert contract in hand. As daughter Maria put it, they did not climb over mountains with heavy suitcases and instruments.",
      "The film premiered as a reserved-seat roadshow at New York's Rivoli Theatre on March 2, 1965 — and the roadshow simply kept going, for four and a half years. It was the highest-grossing film of 1965; by November 1966 it had passed Gone with the Wind as the highest-grossing film of all time, a crown it held for five years. Five Academy Awards followed, including Best Picture and Best Director, and the soundtrack sold more than 20 million copies. Fox was saved, and studio wags nicknamed the picture The Sound of Money. Sixty years on, Salzburg still fills with visitors tracing Maria's route — the hills, and the ledger, are alive.",
      "Beat all three Sound of Music games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete 9-page Sound of Music Compendium: the real von Trapps, the Salzburg shoot, and the roadshow phenomenon in full."
    ]
  },
  {
    id: "story-the-supremes",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "Five in a Row, Mid-Invasion.",
    teaser: "A sister act from the Brewster projects, a song nobody wanted — and twelve number ones.",
    relatedGameId: "the-supremes-quiz",
    body: [
      "In 1959, four teenagers from Detroit's Brewster-Douglass public housing project formed a singing group called the Primettes — Florence Ballard, Mary Wilson, Diana Ross, and Betty McGlown, a sister act to the Primes, whose Paul Williams and Eddie Kendricks would help found the Temptations. Ballard recruited her best friend Wilson; Ross lived in the same project. When they auditioned for Motown founder Berry Gordy, he told them they were too young and to finish school first. They refused to disappear, haunting Hitsville U.S.A. to clap hands and sing backup, until Gordy signed them on January 15, 1961 — on condition of a new name. Ballard chose it from his list: the Supremes.",
      "For three years the name looked like a joke. Barbara Martin replaced McGlown, then left in 1962, leaving the classic trio, and single after single missed — around the studio they were teased as the no-hit Supremes. Gordy named Ross lead singer in late 1963 and handed the trio to his newest writing-production team, Holland-Dozier-Holland. The team brought them a song the Marvelettes had rejected and the Supremes did not much like either. The producers insisted. In August 1964, “Where Did Our Love Go” reached number one.",
      "What followed was five consecutive number-one singles across 1964 and 1965 — “Baby Love,” “Come See About Me,” “Stop! In the Name of Love,” “Back in My Arms Again” — achieved in the teeth of the British Invasion. The Beatles, who hold their own set on this shelf, were the other half of the decade's great chart rivalry. Sequined gowns, Cholly Atkins choreography, some twenty Ed Sullivan appearances, and a triumphant Copacabana debut in July 1965 made three project kids into American royalty. In October 1966, The Supremes A' Go-Go became the first album by an all-female group to top the American chart, knocking the Beatles' Revolver off the top.",
      "The fracture came in 1967: the billing became Diana Ross & the Supremes, and that July in Las Vegas, founding member Florence Ballard — who had named the group and anchored its harmonies — was dismissed and replaced by Cindy Birdsong. She died in 1976 at only 32. Holland-Dozier-Holland left Motown soon after, yet “Love Child” and “Someday We'll Be Together” still reached number one, the latter the final chart-topper of the 1960s. Ross left in January 1970, Jean Terrell succeeded her, and Mary Wilson — the one constant from 1959 — carried the Supremes until 1977. Twelve number ones in all; among groups, only the Beatles topped the chart more often.",
      "Beat all three Supremes games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete 9-page Supremes Compendium: the Primettes, Holland-Dozier-Holland, the Copacabana, and the farewell in full."
    ]
  },
  {
    id: "story-a-hard-days-night",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "Cheap, Black and White, and Finished by July.",
    teaser: "A Ringoism, an overnight song, a very clean old man — and Beatlemania caught at full scream.",
    relatedGameId: "a-hard-days-night-quiz",
    body: [
      "United Artists did not want a masterpiece. In early 1964 the studio wanted a Beatles film quickly, before the fad faded, mainly to sell soundtrack albums — cheap, black and white, and finished by July, as director Richard Lester later recalled the brief. The budget was roughly £200,000, about half a million dollars. What saved the picture was who made it: the Beatles themselves chose Lester, whose anarchic short films they admired, and screenwriter Alun Owen, whose Liverpool dialogue they trusted from his play No Trams to Lime Street. Owen travelled with the band first and saw the truth of their lives — a train, a room, a car, another room, screaming outside every door — and built the script from it: four young men who are prisoners of their own fame.",
      "Filming began on March 2, 1964, at Marylebone station, the Beatles having joined the actors' union Equity that morning, and wrapped in under seven weeks, shot in near-sequential order to help four non-actors relax into themselves. A week on a real train between London and Minehead, interiors at Twickenham, the television concert at the Scala Theatre, the casino at a Mayfair club, and the “Can't Buy Me Love” romp on a playing field in Isleworth, cameras undercranked so the boys bounce across the grass. Lester and cinematographer Gilbert Taylor shot hand-held on real streets, fans never far away. Around the boys he placed seasoned comics: Wilfrid Brambell as Paul's trouble-making grandfather — television's dirty old man, here forever described as very clean — Norman Rossington as manager Norm, John Junkin as road manager Shake, and Victor Spinetti as the harassed television director.",
      "The title was an accident, and so was the song. Ringo, coming out after working all day and into the night, said it had been a hard day, noticed the dark, and added “…night.” Lennon loved the malapropism; when the film needed a title in April 1964, the phrase won, and Lennon wrote the title song that evening, bringing it in the next morning. It opens with the most famous chord in rock — Harrison's 12-string, Lennon's acoustic, McCartney's bass, and George Martin's piano ringing together, a sonority mathematicians would still be unpicking forty years later. Seven songs appear in the film, and the American soundtrack album spent 14 weeks at number one, the longest run of any album that year. The Beatles hold their own set on our Classic Music shelf, and the crossover link walks you from this train back to the band — Liverpool, Hamburg, Sullivan, and the rooftop.",
      "The film premiered at London's Pavilion Theatre on July 6, 1964, the eve of Ringo's 24th birthday, set records in its first week, and at its peak had more than 1,600 prints in circulation at once. Made for half a million dollars, it grossed roughly $14 million and earned two Academy Award nominations, for Owen's screenplay and Martin's score. Critic Andrew Sarris called it “the Citizen Kane of jukebox musicals,” and its quick-cut song sequences helped inspire the Monkees' television show and the pop music video itself. Cheap, black and white, and finished by July — and still the sound of 1964, running for a train.",
      "Beat all three A Hard Day's Night games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete 9-page A Hard Day's Night Compendium: the shoot, the songs, and Beatlemania in full."
    ]
  },
  {
    id: "story-the-beatles",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "Seventy-Three Million People Watched.",
    teaser: "A church fete, Hamburg marathons, a rejected audition \u2014 and one Sunday night that changed America.",
    relatedGameId: "the-beatles-quiz",
    body: [
      "On July 6, 1957, a skiffle group called the Quarrymen played a church fete in Woolton, Liverpool. In the audience stood 15-year-old Paul McCartney, who afterward showed singer John Lennon how to tune a guitar and played a few songs of his own. Lennon invited him to join; George Harrison followed within the year. From 1960, as the Beatles, they served a brutal apprenticeship in Hamburg's Reeperbahn clubs \u2014 marathon sets, seven nights a week \u2014 and came home to Liverpool a ferocious live act, playing some 292 times in the brick cellar of the Cavern Club.",
      "Record-shop owner Brian Epstein saw a Cavern lunchtime session in November 1961, became their manager, swapped the leather for matching suits, and kept knocking on London doors after Decca and others turned them down. Producer George Martin at Parlophone finally signed them; drummer Pete Best was replaced by Ringo Starr in August 1962, weeks before the first single. Most of the debut album was cut in a single day in February 1963, Lennon singing through a heavy cold, and by that autumn Beatlemania had a name.",
      "America fell in one Sunday night. On February 9, 1964, an estimated 73 million people watched them on The Ed Sullivan Show, then the largest television audience in American history; two months later they held the top five places on the Billboard Hot 100 at once. Their first film, A Hard Day's Night, shot that same spring, is next on our Classic Movies shelf \u2014 the crossover captures the band at the exact moment of the scream. Shea Stadium's 55,000 fans followed in 1965; by 1966 touring had become impossible, and they retired to the studio.",
      "What came next remade the album itself: Rubber Soul, Revolver, Sgt. Pepper \u2014 spurred in part by a friendly rivalry with the Beach Boys, whose Pet Sounds pushed McCartney to answer it. Epstein's death in 1967 loosened the structure that held them together, and after the White Album and Abbey Road, the end arrived in stages: the rooftop concert of January 30, 1969, their last public performance, then the public split in April 1970. An estimated 600 million records later, they remain the best-selling music act of all time, with a record 20 American number-one singles.",
      "Beat all three Beatles games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Beatles Compendium: Liverpool, Hamburg, Sullivan, Pepper, and the rooftop in full."
    ]
  },
  {
    id: "story-grease",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "Doody Grew Up to Be Danny.",
    teaser: "A Chicago nightclub, a screen test, sewn-in pants \u2014 and Barry Gibb writing the title song.",
    relatedGameId: "grease-quiz",
    body: [
      "Before John Travolta was Danny Zuko, he was Doody. In stage productions of Grease in the early 1970s, the young Travolta played the guitar-carrying T-Bird at the edge of the gang, watching Danny night after night. Jim Jacobs and Warren Casey had created the show from Jacobs's memories of Taft High School in Chicago; it premiered in a Lincoln Avenue nightclub in February 1971, reached New York in 1972, and ran 3,388 performances \u2014 then the longest run in Broadway history. Rydell High, named for Bobby Rydell, was already an institution before a camera ever saw it.",
      "Producer Robert Stigwood brought the film together as the second half of an astonishing double. Saturday Night Fever, filmed first, opened in December 1977 while Grease was still in production; by the time Grease opened on June 16, 1978, Travolta had gone from television Sweathog to the biggest movie star in the world. Director Randal Kleiser, making his feature debut, moved the story from Chicago to sunlit California \u2014 Venice High School's facade, Huntington Park's gym, John Marshall's carnival field. Olivia Newton-John, 28 and worried she was too old for a high-school senior, insisted on a screen test with Travolta before signing; Sandy Dumbrowski became Australian Sandy Olsson to fit her voice, and the chemistry did the rest. Stockard Channing was 33 as Rizzo. Nobody cared. The film's 1959 is a remembered 1959, and memory casts adults.",
      "The songs tell the crossover story. Jacobs and Casey supplied \u201cSummer Nights\u201d and \u201cGreased Lightnin'.\u201d John Farrar, Newton-John's longtime collaborator, wrote the film's two defining new numbers: \u201cYou're the One That I Want,\u201d a number one in America and Britain, and \u201cHopelessly Devoted to You,\u201d number three and the film's only Oscar nomination. And the title song came from Barry Gibb, at the peak of the Fever phenomenon, who chose Frankie Valli to sing it with Peter Frampton on guitar; it spent two weeks at number one in August 1978. The Bee Gees hold their own set on our Classic Music shelf and Saturday Night Fever sits beside Grease on this one \u2014 the crossover links form a triangle, which is simply the shape of American pop in 1978.",
      "Made for about $6 million, Grease became the top film of 1978 in America, passed The Sound of Music as the highest-grossing movie musical ever, and held that title for thirty years. The soundtrack spent 12 weeks at number one and sold more than 30 million copies. Newton-John, sewn into her vintage pants for the carnival finale after the zipper broke, died in August 2022 at 73, mourned as Sandy by a world that had grown up with her. Doody grew up to be Danny; the summer never ended.",
      "Beat all three Grease games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 10-page Grease Compendium: Chicago, Rydell, and the Bee Gees crossover in full."
    ]
  },
  {
    id: "story-saturday-night-fever",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "The Article Was Invented. The Fever Was Real.",
    teaser: "A fabricated magazine piece, an off-the-rack white suit, three brothers in France \u2014 and 24 weeks at number one.",
    relatedGameId: "saturday-night-fever-quiz",
    body: [
      "Saturday Night Fever begins with a confession. Nik Cohn's 1976 New York magazine article \"Tribal Rites of the New Saturday Night\" claimed to report from Brooklyn's disco world, following a young dancer who ruled the 2001 Odyssey in Bay Ridge. Years later Cohn admitted he had fabricated most of it: new to America and baffled by the scene, he based his hero on an English mod he knew. Producer Robert Stigwood optioned the piece anyway, Norman Wexler wrote the screenplay, John Badham directed on Brooklyn locations, and the invented kid became Tony Manero \u2014 a paint-store clerk who is nobody all week and king every Saturday night.",
      "John Travolta, 23 and famous from Welcome Back, Kotter, refused a dance double and rehearsed about three hours a day with choreographer Lester Wilson and coach Deney Terrio, losing roughly twenty pounds. He fought for wide shots that showed his feet. Costume designer Patrizia von Brandenstein talked him out of a black suit and into white \u2014 a dark suit vanishes in a dark club \u2014 and bought three identical suits off the rack in Brooklyn. Karen Lynn Gorney, nine years his senior, played Stephanie, the partner with a Manhattan job and a plan to leave, while Donna Pescow's Annette and Barry Miller's Bobby carried the film's shadows. The poster promises joy; the R-rated film underneath is about dead-end work, a rigged contest, and a friend lost at the bridge.",
      "The other half of the phenomenon never visited the set. The Bee Gees were recording in a French chateau when Stigwood, who also managed them, commissioned the songs. \"Stayin' Alive,\" \"Night Fever,\" and \"How Deep Is Your Love\" all reached number one, Yvonne Elliman took \"If I Can't Have You\" there too, and the double album spent 24 consecutive weeks atop the American chart, won five Grammys including Album of the Year, and sold more than 40 million copies. The brothers hold their own set on our Classic Music \u00b7 1970s shelf, and the crossover links walk you between them and this floor \u2014 one songwriting family, one white suit.",
      "Made for about $3.5 million, the film grossed roughly $237 million worldwide, third in America for 1977 behind only Star Wars and Close Encounters, and Travolta earned its sole Oscar nomination. A PG version followed in 1979 for the teenagers who had made the soundtrack a monster, later double-billed with Grease \u2014 next on this shelf, its title song written by Barry Gibb. In 2010 the Library of Congress placed the film in the National Film Registry. The article was invented. The fever was real.",
      "Beat all three Saturday Night Fever games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Saturday Night Fever Compendium: the invented article, the white suit, and the Bee Gees in full."
    ]
  },
  {
    id: "story-bee-gees",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "Can You Scream in Tune?",
    teaser: "A broken record, a Miami studio, five songs in the top ten \u2014 and the voice Barry didn't know he had.",
    relatedGameId: "bee-gees-quiz",
    body: [
      "The most imitated vocal sound of the 1970s was discovered by accident, in a Miami studio, because a producer wanted a scream. In January 1975 the Bee Gees were recording \"Nights on Broadway\" at Criteria Studios with Arif Mardin, the soul-and-jazz veteran manager Robert Stigwood had paired them with to rescue a fading career. Mardin asked whether one of the brothers could scream during the chorus to make it more exciting. Barry Gibb sang higher and higher until out came a sustained falsetto, powerful and controlled, that he had never used before. Within two albums it was the signature sound of the group \u2014 and soon, of disco itself.",
      "The brothers had already been stars once. Barry, born on the Isle of Man in 1946, and twins Robin and Maurice, born there in 1949, learned harmony in a Manchester house, emigrated to Australia in 1958, and were named the BGs by Brisbane radio presenter Bill Gates after his initials, promoter Bill Goode's, and Barry's \u2014 not, as everyone assumes, for Brothers Gibb. Back in London in 1967, \"Massachusetts\" topped the British chart, Robin's vibrato carried \"Words\" and \"I Started a Joke,\" and \"How Can You Mend a Broken Heart\" became their first American number one in 1971. Then the hits thinned, and Stigwood sent them to Miami. \"Jive Talkin',\" its rhythm taken from tires thumping over a causeway, restarted the engine; the falsetto built the rocket.",
      "The rocket was Saturday Night Fever. Stigwood commissioned songs for a small Brooklyn dance film while the brothers recorded in a French chateau; they never visited the set or watched John Travolta rehearse. \"How Deep Is Your Love,\" \"Stayin' Alive,\" and \"Night Fever\" all reached number one, the soundtrack spent 24 consecutive weeks atop the album chart and won five Grammys, and in the spring of 1978 the Gibbs achieved something no one else has: five songs they wrote in the American top ten at the same time, Barry breaking a Lennon\u2013McCartney record with four consecutive songwriting number ones. That same summer Barry's \"Grease,\" sung by Frankie Valli, topped the chart too. Fever and Grease both hold sets on our Classic Movies shelf, and the crossover links on this page walk you between the brothers and the dance floor \u2014 one songwriting family, two of the biggest soundtracks ever made.",
      "When the disco backlash cooled their own American run, they simply wrote number ones for everyone else: Barbra Streisand, Dionne Warwick, Kenny Rogers and Dolly Parton, Diana Ross. Maurice died unexpectedly in January 2003 at 53, and Barry and Robin retired the Bee Gees name, deciding it belonged to the three of them together; Robin died in 2012. Barry carries the songs on alone. But every record still opens the same way \u2014 three voices that grew up in the same house, stacking into a harmony no one else could reproduce, because it was literally family.",
      "Beat all three Bee Gees games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Bee Gees Compendium: the falsetto, the Fever, and the songwriting firm in full."
    ]
  },
  {
    id: "story-jailhouse-rock",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "Locked In, Singing Out.",
    teaser: "Songwriters locked in a hotel room, a convict in a cell block, a tooth cap in the King's lung \u2014 and Judy Tyler.",
    relatedGameId: "jailhouse-rock-quiz",
    body: [
      "Everybody in Jailhouse Rock is locked in somewhere. Vince Everett is locked in a cell for manslaughter. Jerry Leiber and Mike Stoller were locked in a New York hotel room by publisher Jean Aberbach, who refused to let them out until they wrote the songs they had promised MGM months earlier. About four hours later they emerged with four, including the title track \u2014 written as a tongue-in-cheek novelty in the style of their Coasters songs. Elvis sang it absolutely straight, and it spent seven weeks at number one.",
      "The film was Elvis's third feature and his first for MGM, shot in black and white in five weeks in the spring of 1957 by Richard Thorpe, a director famous for single takes. The story came from Nedrick Young, a blacklisted writer, which is why MGM quietly left the picture off its published list of planned releases. Vince, mentored by cellmate Hunk Houghton (Mickey Shaughnessy) and promoted after parole by Peggy Van Alden (Judy Tyler), is selfish, arrogant, and ungrateful \u2014 and that edge is exactly why this film still lives while the later formula pictures feel embalmed. A year after its release, Young won an Academy Award for The Defiant Ones, another story that begins behind bars.",
      "The title number was the first scene filmed. Choreographer Alex Romero first built it from smooth Fred Astaire-style steps; Elvis was not convinced, so Romero watched him move the way he did on stage and rebuilt the routine from Elvis's own vocabulary, with Russ Tamblyn helping the night before. The cell-block sequence is still cited as his greatest musical moment on screen and a forerunner of the music video. It nearly cost him his voice: sliding down a pole, Elvis aspirated a dental cap that lodged in his lung, spent a night in hospital, and was back at work the next day.",
      "Then the shadow. Judy Tyler, once Princess Summerfall Winterspring on Howdy Doody, was killed in a car crash near Rock River, Wyoming, on July 3, 1957, days after filming wrapped, at 24. Elvis was devastated, skipped the Memphis premiere, and reportedly never watched the finished film. It opened nationwide that November, grossed about four million dollars on a one-million budget, and in 2004 became the only Elvis feature selected for the National Film Registry. There was never even a soundtrack LP \u2014 just a five-song EP that ruled the EP chart for 28 weeks. Elvis holds his own set on our Classic Music \u00b7 1950s shelf; the crossover links walk you between the singer and the cell block, one King, two shelves.",
      "Beat all three Jailhouse Rock games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Jailhouse Rock Compendium: the locked hotel room, the dance number, and Judy Tyler in full."
    ]
  },
  {
    id: "story-elvis-presley",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "Buddy Holly Opened for Him.",
    teaser: "A four-dollar acetate, a break-time blues song, 60 million television viewers \u2014 and the Lubbock kid on the same bill.",
    relatedGameId: "elvis-presley-quiz",
    body: [
      "In the summer of 1953, an eighteen-year-old truck driver walked into Sam Phillips's Memphis Recording Service and paid about four dollars to cut a two-sided acetate, reportedly as a gift for his mother. Office manager Marion Keisker noted his name as a promising ballad singer. A second acetate went nowhere. But Keisker remembered Elvis Presley, and on July 5, 1954, Phillips paired him with guitarist Scotty Moore and bassist Bill Black. Hours of ballads went nowhere \u2014 until a break, when Elvis started fooling around with Arthur Crudup's \"That's All Right\" at twice its usual speed and the other two fell in. Phillips told them to start again so he could roll tape. The single, backed with a sped-up Bill Monroe bluegrass song, put blues and country on the same record by the same three men, and Memphis caught fire.",
      "The fire spread in person. In Lubbock, Texas, in 1955, a high-school senior named Buddy Holly opened for Elvis three times, watched the screaming crowds, and shifted his band from country and western to rock and roll. Holly later said that without Elvis Presley, none of them would have made it. That is why these two sets sit side by side on our Classic Music \u00b7 1950s shelf, with crossover links between them: the King and the kid who opened for him, on a bill they actually shared. In November 1955 RCA Victor bought Elvis's Sun contract for $35,000 plus $5,000 to Elvis, an unprecedented sum, and \"Heartbreak Hotel\" topped the chart for seven weeks in early 1956. His debut album was the first rock and roll album to top the Billboard chart. \"Hound Dog\" and \"Don't Be Cruel\" shared eleven weeks at number one. Within a year RCA had sold ten million Elvis singles.",
      "Television finished the conquest. Ed Sullivan had declared Elvis unfit for family viewing, then booked three appearances for a record $50,000; the first, on September 9, 1956, drew an estimated 60 million viewers, about 82.6 percent of the audience, and by the third CBS filmed him only from the waist up. It did not matter. In March 1957 he bought Graceland for $102,500. He made 31 feature films, Jailhouse Rock the standout \u2014 it is coming to our Classic Movies shelf, the other half of his two careers. Drafted in 1958, he served as a regular soldier in Germany and rose to sergeant, losing his mother Gladys that August while in basic training. The sixties narrowed him into formula films and soundtrack albums, until December 3, 1968, when the NBC comeback special put him in black leather before a live audience for the first time in seven years and became the network's highest-rated show of the season.",
      "Las Vegas followed in July 1969, 57 shows at the new International Hotel, and \"Suspicious Minds\" became his 18th and final American number one. In January 1973 Aloha from Hawaii aired live via satellite, the first solo concert broadcast around the world. Elvis died at Graceland on August 16, 1977, at 42, having sold an estimated 500 million records. In 1986 he entered the Rock and Roll Hall of Fame in its first class \u2014 the same first class as Buddy Holly. The shelf arranged itself.",
      "Beat all three Elvis Presley games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete 9-page Elvis Presley Compendium: Sun Studio, the films, the Army, the comeback, and the Buddy Holly crossover in full."
    ]
  },
  {
    id: "story-kenny-loggins",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "The Producer Became the Partner, the Singer Became the Soundtrack.",
    teaser: "An accidental duo, a Grammy for somebody else's hit, broken ribs \u2014 and one voice welding Footloose to Top Gun.",
    relatedGameId: "kenny-loggins-quiz",
    body: [
      "Kenny Loggins' first business manager warned him that most acts last three or four years, so he should save his money. He has now been proving her wrong for more than fifty. It started by accident: in 1971 Columbia Records signed the young staff songwriter as a solo act and assigned producer Jim Messina, a veteran of Buffalo Springfield and Poco, to make his debut. Messina meant to produce and perhaps add some guitar. Instead the two voices locked together, the album was credited to Loggins and Messina, and Sittin' In launched one of the defining soft-rock duos of the seventies \u2014 seven albums, hits like \"Your Mama Don't Dance\" and \"House at Pooh Corner,\" and a song Loggins had written as a teenager for his brother Danny that Anne Murray took to number seven.",
      "Solo, he needed friends, and he had the right ones. \"Whenever I Call You Friend,\" co-written with Melissa Manchester and duetted with Stevie Nicks, reached number five in 1978; Loggins credits Nicks with kickstarting his solo career. With Michael McDonald he co-wrote \"What a Fool Believes\" \u2014 recorded it first, watched the Doobie Brothers take it to number one, and collected the Song of the Year Grammy as its co-writer. Then the two wrote \"This Is It\" while Loggins' father faced heart surgery, and Loggins won Best Male Pop Vocal. By 1980 he was a Platinum solo artist with two Grammys. Hollywood was about to make him something else entirely.",
      "Producer Jon Peters had used Loggins in A Star Is Born, so when Peters started a golf comedy called Caddyshack, he asked for a theme. \"I'm Alright\" reached number seven and founded a kingdom: for the next decade, a Loggins vocal over the opening credits told audiences exactly what kind of good time was coming. For Footloose in 1984 he co-wrote the title song with Dean Pitchford, broke several ribs walking off a darkened stage in Provo, and kept working \u2014 the song spent three weeks at number one, his only chart-topper, and earned an Oscar nomination, while the soundtrack album deposed Thriller and eventually went Diamond. Two years later he sang \"Danger Zone\" over Top Gun's carrier launches and \"Playing with the Boys\" over its volleyball game; \"Danger Zone\" reached number two, the album went nine-times Platinum, and in 2022 Maverick brought the song back to theaters for a generation not yet born in 1986. Footloose and Top Gun both hold their own sets on our Classic Movies shelf, and the crossover links on this page walk you between the films and the voice that carried them both \u2014 one singer, two shelves, the whole Retro Dial idea in a single career.",
      "The reign kept its receipts: \"Meet Me Half Way\" for Over the Top, \"Nobody's Fool\" back at the Caddyshack golf course, a second Oscar nomination for One Fine Day in 1996, a Daytime Emmy, a Tony nomination for the Broadway Footloose. And at home, Return to Pooh Corner turned the young man's farewell-to-childhood song into a Platinum children's album. Duo, solo star, soundtrack king, dad \u2014 four audiences, one voice, and a business manager's three-year warning still unfulfilled.",
      "Beat all three Kenny Loggins games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete Compendium, with the duo, the solo years, and the Footloose/Top Gun crossover story!"
    ]
  },
  {
    id: "story-footloose",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "The Town That Banned Dancing, the Album That Dethroned Thriller.",
    teaser: "Fourteen Oklahoma kids, nine original songs, two number ones \u2014 and Kenny Loggins with broken ribs.",
    relatedGameId: "footloose-quiz",
    body: [
      "Elmore City, Oklahoma banned public dancing in 1898, the year it was founded, in an effort to curb heavy drinking. The ban outlived the horse-and-buggy era, two world wars, and the entire rise of rock and roll; the local high school had never held a prom. Then, in 1980, fourteen students petitioned the school board and won. Songwriter Dean Pitchford, fresh off an Academy Award for the title song of Fame, read the story, traveled to Elmore City, and interviewed the students and parents. He wrote his first screenplay around their fight \u2014 and, in a move almost without precedent, wrote the lyrics to nine original songs alongside it, matching each lyric to a different composer and singer.",
      "The film that resulted nearly didn't. The project moved from Fox to Paramount; Michael Cimino was hired and fired within a month; Herbert Ross, a former Broadway dancer, finally directed. Kevin Bacon gambled on a screen test over an offered lead in Stephen King's Christine and won the role of Ren McCormack, the Chicago kid who lands in Bomont. John Lithgow played Reverend Shaw Moore not as a cartoon censor but as a father who lost his son in a car crash after a dance \u2014 the grief under the ordinance. Bomont was built from Payson, Lehi, American Fork, and Provo, Utah, and Ren's famous warehouse solo took four doubles: a stunt man, dance double Peter Tramm, and two gymnasts.",
      "Then came the second career. Kenny Loggins co-wrote the title song with Pitchford, broke several ribs walking off a darkened stage in Provo, and kept working through Pitchford's own 103-degree fever; the song became Loggins' only number-one single. Deniece Williams re-recorded \"Let's Hear It for the Boy\" in about twenty minutes after the first take was judged too girlish, and it became her second career peak \u2014 the album's second number one. Bonnie Tyler and Jim Steinman contributed \"Holding Out for a Hero,\" a number-34 single that grew into a four-decade anthem. Six of the nine songs hit the Top 40. Two years later Loggins would sing \"Danger Zone\" for Top Gun, on this same shelf \u2014 one voice welding two films together, with his own Classic Music set on the way.",
      "Footloose opened February 17, 1984, and grossed about $80 million in North America, seventh for the year. The soundtrack did better: ten consecutive weeks at number one on the Billboard 200, deposing Michael Jackson's Thriller, and a Diamond certification in December 2024, forty years on. A Broadway musical ran 709 performances from 1998; a remake followed in 2011. And in Elmore City, the town that started it all holds its dances in peace.",
      "Beat all three Footloose games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete Compendium, with the full film, Diamond soundtrack, and Kenny Loggins crossover story!"
    ]
  },
  {
    id: "story-ghostbusters",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "Ghost Janitors, a Guessed Budget, and a Lawsuit.",
    teaser: "A $200 million fever dream, a theme written in days \u2014 and Huey Lewis on the other side of the courtroom.",
    relatedGameId: "ghostbusters-quiz",
    body: [
      "Dan Aykroyd inherited the paranormal. His great-grandfather held seances, his grandfather corresponded with Arthur Conan Doyle about spiritualism, and his father wrote a history of ghosts. So when Aykroyd sat down in late 1981 to write a comedy for himself and John Belushi, he dreamed big: teams of Ghostbusters traveling through time and other dimensions, fighting dozens of giant monsters with wands. Director Ivan Reitman estimated the script would cost hundreds of millions of dollars and set it aside. Then, on March 5, 1982, while Aykroyd was writing one of Belushi's lines, word came that Belushi had died. Bill Murray stepped into Peter Venkman's shoes, Harold Ramis came aboard to rewrite, and the green glutton at the Sedgewick Hotel was conceived as a Belushi-like party animal in his honor \u2014 the creature the world would call Slimer.",
      "Reitman sold the rescued idea to Columbia chief Frank Price in one sentence: ghost janitors in New York. Asked the cost, he guessed about $30 million \u2014 triple his hit Stripes, and the most ever spent on a comedy. Price agreed, provided the film opened in June 1984. That deadline forced a three-week rewrite at Martha's Vineyard, where Winston Zeddemore was added as the grounded working man who answers the help-wanted ad, and it forced something bolder: with every effects house in Hollywood booked, Richard Edlund used part of the budget to found Boss Film Studios from scratch. In months, his team delivered hundreds of effects shots \u2014 Slimer, the terror dogs, the Stay Puft Marshmallow Man stomping through Manhattan \u2014 and earned an Academy Award nomination for Best Visual Effects. The Ecto-1 was a 1959 Cadillac ambulance conversion with a siren built from a leopard's snarl played backward; headquarters was a real Tribeca firehouse, Hook & Ladder 8.",
      "Then came the second career, the one this site exists to trace. Elmer Bernstein, composer of The Magnificent Seven, scored the film like a drama, threading the eerie ondes Martenot through a full orchestra \u2014 and watched his main theme replaced by pop songs. The filmmakers auditioned dozens of themes. Huey Lewis was asked and declined, committed to the film that became Back to the Future, while his \"I Want a New Drug\" sat in the edit as temporary music. Ray Parker Jr., given a few days, wrote his theme as an advertising jingle for the business itself, and it spent three weeks at number one, earned an Oscar nomination, and is estimated to have added some $20 million to the box office. Lewis sued, alleging the melody plagiarized his song; the case settled out of court in 1985, with no court finding \u2014 and years later Parker sued Lewis for discussing the settlement. Huey Lewis & The News hold their own set on our Classic Music \u00b7 1980s shelf, and the crossover link on this page walks you through the triangle: Ghostbusters, Huey Lewis, Back to the Future.",
      "Columbia had doubted the whole enterprise. Ghostbusters opened June 8, 1984, against Indiana Jones and the Temple of Doom and Gremlins, and owned the summer anyway: seven consecutive weeks at number one, a return to the top later in the season, at least $282 million worldwide in its initial run, and the title of highest-grossing comedy of all time to that point. The soundtrack album peaked at number six and went Platinum. Sequels arrived in 1989, 2016, 2021, and 2024; an animated series made Slimer a Saturday-morning star; and in 2015 the Library of Congress placed the film in the National Film Registry. A guessed budget, a founded effects company, a jingle written in days \u2014 and forty years later, everybody still knows who to call.",
      "Beat all three Ghostbusters games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete Compendium, with the full film, Parker theme, and Huey Lewis crossover story!"
    ]
  },
  {
    id: "story-top-gun",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "A Saab Commercial, a Borrowed Navy, Nine Million Records.",
    teaser: "A magazine article, real Tomcats at sunset, Kenny Loggins on the catapult \u2014 and Berlin taking the Oscar.",
    relatedGameId: "top-gun-quiz",
    body: [
      "In May 1983, California magazine published Ehud Yonay's \"Top Guns,\" a profile of the Navy's Fighter Weapons School at Miramar in San Diego \u2014 the graduate school, founded March 3, 1969, where the top one percent of naval aviators learned air combat from instructors flying as the enemy. Producers Don Simpson and Jerry Bruckheimer read it and saw a movie. Screenwriters Jim Cash and Jack Epps Jr. researched in person; Epps attended declassified classes and was flown in an F-14 Tomcat. For a director they chose Tony Scott, largely on the strength of a Swedish Saab commercial in which a car raced a fighter jet. Scott shot machines the way other directors shot faces \u2014 backlight, smoke, silhouettes, sunset on chrome \u2014 and that music-video grammar became the look of the decade's blockbusters.",
      "The production's greatest special effect was a negotiation. In exchange for script approval, the Navy opened Miramar, lent F-14 Tomcats flown by real aviators \u2014 some of them Top Gun instructors \u2014 and allowed filming aboard the carriers Enterprise and Ranger, with black-painted F-5s playing the enemy MiGs. The hardware was not free: flight time ran about $7,800 an hour, and when a carrier captain changed course and spoiled Scott's sunset, the director wrote a personal check for $25,000 to turn the ship back for five more minutes of light. The Navy's notes shaped the story, too: Kelly McGillis's Charlie became a civilian astrophysicist rather than an officer, to avoid any suggestion of fraternization. And the exuberance had a shadow: camera pilot Art Scholl, a legend of aerobatic flight, was killed in September 1985 when his biplane failed to recover from a flat spin off the California coast. The film is dedicated to his memory.",
      "Then came the second career, the one this site exists to trace. Giorgio Moroder and Tom Whitlock wrote \"Danger Zone,\" and Kenny Loggins \u2014 already the voice of Caddyshack and Footloose \u2014 sang it onto the catapult, then sang \"Playing with the Boys\" over the beach volleyball game: two songs, two defining images, one album. Berlin's \"Take My Breath Away,\" also by Moroder and Whitlock, reached number one and won the Academy Award. Harold Faltermeyer's synth \"Top Gun Anthem\" opened the film over a dawn carrier deck. Cheap Trick, Loverboy, Miami Sound Machine, and Otis Redding filled out a soundtrack that spent five weeks at number one and reached nine-times Platinum \u2014 one of the best-selling film albums ever made. Loggins is a keystone of our Classic Music \u00b7 1980s shelf, welding this film to Footloose; when his set lands, the crossover link on this page will walk you through it.",
      "Released May 16, 1986, Top Gun drew mixed reviews \u2014 style over substance, said the critics \u2014 and then refused to leave theaters, its screen count rising 45 percent four weeks in. It finished as the highest-grossing film of 1986, about $360 million worldwide on a budget of roughly $15 million, made Cruise a superstar, put recruiting booths in theater lobbies, and sold a great many pairs of Ray-Ban Aviators. The Library of Congress added it to the National Film Registry in 2015. Thirty-six years later, Top Gun: Maverick brought Cruise and Val Kilmer back, dedicated to Tony Scott, and grossed about $1.5 billion. The original turned forty in May 2026 \u2014 its jets museum pieces, its school moved to the Nevada desert, its soundtrack still on the catapult.",
      "Beat all three Top Gun games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF\u2014or join Backstage/VIP for the complete Compendium, with the full film, Loggins and Berlin crossover, and Maverick sequel story!"
    ]
  },
  {
    id: "story-back-to-the-future",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "The Judge Rejected His Own Song.",
    teaser: "A rejected script, a recast Marty, a flop of a car — and Huey Lewis at number one, telling the Pinheads they are too darn loud.",
    relatedGameId: "back-to-the-future-quiz",
    body: [
      "Bob Gale found the idea in his father's high school yearbook: his dad had been class president, and Gale wondered whether they would have been friends as teenagers. He and Robert Zemeckis wrote the script in 1980 and watched Hollywood reject it for years — too gentle for the raunchy teen-comedy market, too strange in its mother-son storyline for Disney. Only after Zemeckis directed Romancing the Stone did Steven Spielberg's Amblin and Universal say yes. Then casting nearly sank it anyway: Michael J. Fox, the first choice for Marty McFly, was locked into the sitcom Family Ties, so Eric Stoltz filmed for about five weeks before Zemeckis concluded his intense approach was wrong for the comedy. The production fired its lead, reshot his scenes, added roughly $4 million to the budget, and Fox worked both jobs at once — sitcom by day, film by night, a few hours of sleep between.",
      "The machine itself was a rescue. Early drafts put the time machine in a refrigerator; fearing children would climb into fridges, Zemeckis and Gale chose a car — the stainless-steel, gull-winged DeLorean DMC-12, a commercial failure of which only about 9,000 were built, strange enough that a 1955 farm boy could mistake it for a flying saucer. The rules were built to be remembered: 88 miles per hour, chosen to look right on a speedometer the production had to custom-build because American ones capped at 85, and 1.21 gigawatts — pronounced jigowatts after a physicist consultant — roughly the output of the lightning bolt that strikes Hill Valley's clock tower at 10:04 p.m. on November 12, 1955. Around the car: Christopher Lloyd's Doc Brown, Lea Thompson as Lorraine at two ages, Crispin Glover's George, Thomas F. Wilson's Biff, and a backlot town square dressed for two decades.",
      "Then came the second career, the one this site exists to trace. The filmmakers wanted Huey Lewis and the News to be Marty's favorite band and asked Lewis for a theme song; he declined, saying he did not know how to write for a film and would not write about the plot. Told he could write anything, he submitted the next song he wrote — \"The Power of Love,\" which never mentions the movie and became the band's first number one in August 1985, with an Academy Award nomination. Zemeckis asked for one more for the end credits, and Lewis, Sean Hopper, and Chris Hayes built \"Back in Time,\" the one that is about the film. And Lewis appears in the picture himself, as the audition judge who cuts off Marty's band the Pinheads — playing a hard-rock \"Power of Love\" — with a megaphone: just too darn loud. Huey Lewis & The News hold their own set on our Classic Music · 1980s shelf; this film is the other door into their story, and the crossover link on this page walks you through it.",
      "The music reaches further back, too. At the Enchantment Under the Sea dance, Marty performs \"Johnny B. Goode\" in 1955, three years before Chuck Berry released it, while Marvin Berry phones his cousin Chuck to hear that new sound he has been looking for — rock and roll handed to its inventor by telephone. Alan Silvestri's score gave the whole thing an adventure epic's brass, his first blockbuster. Released July 3, 1985, the film became the highest-grossing movie of the year, about $381 million worldwide on a $19 million budget, and won the Academy Award for sound effects editing. Sequels took Marty to 2015 and 1885; a stage musical with Silvestri and Glen Ballard songs won the Olivier Award in London and reached Broadway in 2023; the film entered the National Film Registry in 2007 and turned forty in 2025. A rejected script, a recast hero, a flop of a car, and a judge rejecting his own number-one song — heavy, and still accelerating.",
      "Beat all three Back to the Future games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium, with the full film, Huey Lewis crossover, and trilogy story!"
    ]
  },
  {
    id: "story-star-wars",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "Thirty-Two Theaters, Then the Galaxy.",
    teaser: "A warehouse effects company, a symphony orchestra, a disco number one — and the beer run that finished second.",
    relatedGameId: "star-wars-quiz",
    body: [
      "In May 1977, the two biggest movies in America opened six days apart. Smokey and the Bandit came first, on May 19; Star Wars followed on May 25, in just 32 theaters, because 20th Century Fox could not convince exhibitors to book more. George Lucas, busy approving advertising and mixing sound, forgot his own film was opening that day. That evening he saw the lines outside a Hollywood theater and understood. By late summer the film played in more than a thousand theaters, some for over a year, and its initial run grossed $410 million worldwide — passing Jaws as the highest-grossing film ever made until E.T. arrived in 1982. Smokey finished 1977 at number two, second only to Star Wars, which is why the two sets open this shelf side by side.",
      "Almost nothing about it was supposed to work. United Artists and Universal had passed on the script; Fox executive Alan Ladd Jr. admitted he did not understand the story but believed in Lucas after American Graffiti. Lucas kept his directing fee modest and negotiated instead for sequel and merchandising control — rights the studio considered worthless. Fox's effects department had been shut down, so Lucas founded Industrial Light & Magic in a Van Nuys warehouse, where John Dykstra's team built a computer-controlled motion-control camera to make model spaceships bank and dive. The shoot itself was misery: a rainstorm in the Tunisian desert standing in for Tatooine, malfunctioning droids, all nine sound stages at Elstree Studios in London, and a largely unknown cast — Mark Hamill, Carrie Fisher, and Harrison Ford, a carpenter between acting jobs — anchored by Alec Guinness and Peter Cushing, with David Prowse in Vader's armor and James Earl Jones as his voice.",
      "Then came the second career, the one this site exists to trace. John Williams recorded his symphonic score with the London Symphony Orchestra in March 1977; the double-LP soundtrack peaked at number two, went Platinum, and became the best-selling symphonic album of all time, while Williams's main title reached number ten as a single. And then a producer named Meco rebuilt those themes as a disco medley — \"Star Wars Theme/Cantina Band\" hit number one in October 1977 and sold two million copies. A movie score, a symphony orchestra, and a dance floor, all in one summer. Sound designer Ben Burtt completed the spell, building the lightsaber hum from a projector motor and a television tube, blasters from a hammered radio-tower wire, and the TIE fighter scream from an elephant and a car on wet pavement.",
      "The film won six Academy Awards, entered the National Film Registry in its first class in 1989, and saw its soundtrack join the National Recording Registry in 2004. But the version in the registry — the 1977 theatrical cut — became the hardest to see after the 1997 Special Edition altered scenes, most famously letting Greedo fire first in the cantina; the unaltered original has never had an official high-definition home release. That changes in the fiftieth year: a newly restored original returns to theaters on February 19, 2027, ahead of the exact anniversary on May 25. Thirty-two theaters, fifty years ago — and the galaxy is still expanding.",
      "Beat all three Star Wars games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium, with the full film, Williams score, and version-wars story!"
    ]
  },
  {
    id: "story-fleetwood-mac",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "Five People, Two Breakups, Forty Million Records.",
    teaser: "A London blues band, a tape heard by accident at Sound City, and the Sausalito sessions where everybody wrote songs about each other.",
    relatedGameId: "fleetwood-mac-quiz",
    body: [
      "Fleetwood Mac began in London in 1967 as a British blues band, named by guitarist Peter Green for its rhythm section: drummer Mick Fleetwood and bassist John McVie, shortened to Mac. Green's instrumental \"Albatross\" topped the British chart in 1969, but Green himself was gone by 1970, his mental health collapsing under fame. That same year Christine McVie — born Christine Perfect, a blues singer and pianist who had married John in 1968 — joined full-time, bringing a third lead voice and the plainspoken songwriting that would one day produce \"Don't Stop\" and \"Songbird.\" Through the early seventies the band cycled through guitarists, survived a manager who sent a fake Fleetwood Mac on tour, and relocated to California.",
      "The turn came by accident. In late 1974, scouting Los Angeles studios after guitarist Bob Welch quit, Mick Fleetwood visited Sound City in Van Nuys, where engineer Keith Olsen played him \"Frozen Love\" from a flop 1973 album by the duo Buckingham Nicks. Fleetwood wanted the guitarist; Lindsey Buckingham would come only if Stevie Nicks came too. They joined on New Year's Eve 1974, and the new lineup's self-titled 1975 album — the white album, with \"Rhiannon\" and \"Landslide\" — slowly climbed to number one in America.",
      "Then both couples in the band broke up at once: John and Christine McVie divorced, Buckingham and Nicks split, and Fleetwood's own marriage crumbled. Instead of quitting, the five checked into the Record Plant in Sausalito in 1976 and wrote about each other, to each other, singing harmonies on the evidence. John suggested the title: Rumours. Released February 4, 1977, it spent 31 non-consecutive weeks at number one, won the Grammy for Album of the Year, and produced four Top Ten singles — Buckingham's \"Go Your Own Way,\" Nicks's answering \"Dreams\" (the band's only American number one), and Christine's \"Don't Stop\" and \"You Make Loving Fun.\" It has sold more than 40 million copies and turns fifty in February 2027.",
      "The chain held, mostly, for decades: the million-dollar double album Tusk, the polished Tango in the Night, Buckingham's 1987 departure and 1997 return for The Dance, Christine's retirement and 2014 comeback, and Buckingham's dismissal in 2018, replaced by Mike Campbell and Neil Finn. Christine McVie died on November 30, 2022, at 79, and the survivors have said the band cannot really continue without her. But the songs keep crossing over — \"Go Your Own Way\" rides the Forrest Gump soundtrack, and in 2020 a skateboard, a bottle of cranberry juice, and \"Dreams\" sent a 43-year-old song back into the Top 20.",
      "Beat all three Fleetwood Mac games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium, with the full blues-to-Rumours story!"
    ]
  },
  {
    id: "story-buddy-holly",
    category: "Classic Music",
    readTime: "5 Min Read",
    title: "Eighteen Months, Then the Music Died.",
    teaser: "A Lubbock kid in heavy glasses, a studio in Clovis, a coin toss in Clear Lake — and the echo through American Pie and La Bamba.",
    relatedGameId: "buddy-holly-quiz",
    body: [
      "Charles Hardin Holley was born in Lubbock, Texas, on September 7, 1936, and his national recording career lasted barely eighteen months. In that sliver of time he helped invent the modern rock band. Decca Records had signed him in 1956, sent him to Nashville to be molded into a country singer, and dropped him when it didn't take — and his contract barred him from re-recording his Nashville songs under his own name. So he formed a band, the Crickets, with drummer Jerry Allison, bassist Joe B. Mauldin, and rhythm guitarist Niki Sullivan, and crossed into New Mexico to record at Norman Petty's studio in Clovis. Petty charged by the song rather than the hour, which bought time to experiment: overdubbed voices, double-tracked guitar, the studio itself as an instrument. The Clovis remake of \"That'll Be the Day,\" released under the Crickets' name in May 1957, topped the American and British charts by September.",
      "For the next year and a half Holly's records came out under two names at once — the Crickets on Brunswick, Buddy Holly on Coral. \"Oh, Boy!\" and \"Not Fade Away\" were Crickets records; \"Peggy Sue,\" renamed from \"Cindy Lou\" for Allison's girlfriend and reaching number three with \"Everyday\" on the flip, was a solo record. The look matched the sound: heavy black glasses a Lubbock optician talked him into, a Fender Stratocaster played with locked-wrist downstrokes, a hiccup in the voice that made every record unmistakable in two bars. In early 1958 the Crickets toured Britain, and the teenagers studying those records included the future Beatles — who took their insect name as a nod to the Crickets and made their first recording a Holly cover — and the future Rolling Stones, who would cut \"Not Fade Away\" as an early single. Bob Dylan saw Holly in Duluth days before the end and spoke of it for the rest of his life.",
      "By late 1958 Holly had split from Petty and the Crickets, married Maria Elena Santiago, and moved to New York, where he recorded with orchestras — \"True Love Ways,\" Paul Anka's \"It Doesn't Matter Anymore\" — pointing somewhere new. But royalties were tangled and he needed money, so he joined the Winter Dance Party: twenty-four Midwestern cities in twenty-four days from January 23, 1959, with Ritchie Valens, the Big Bopper, and Dion and the Belmonts, backed by Waylon Jennings, Tommy Allsup, and Carl Bunch. The buses were unheated and kept breaking down; flu ran through the company. On February 2 the tour filled an open date at the Surf Ballroom in Clear Lake, Iowa. After the show Holly chartered a small plane to Fargo. Jennings gave his seat to the ill Big Bopper; Valens, who feared flying, won the last seat from Allsup on a coin toss. The plane crashed minutes after takeoff in the early hours of February 3, 1959, killing Holly, Valens, J.P. Richardson, and pilot Roger Peterson. Holly was 22; Valens was 17.",
      "The echo has never stopped. Don McLean, a 13-year-old paperboy when he learned of the crash, named that morning \"the day the music died\" in his 1971 epic \"American Pie,\" four weeks at number one with the album dedicated to Holly. Gary Busey earned an Academy Award nomination playing Holly in The Buddy Holly Story in 1978; Paul McCartney, by then owner of Holly's publishing, answered its inventions with his own documentary. And in 1987, Marshall Crenshaw played Holly inside La Bamba, Ritchie Valens's film, singing \"Crying, Waiting, Hoping\" on its soundtrack — the two stories meeting on screen as they had in Clear Lake. That film waits on our Classic Movies · 1980s shelf; this collection is the other door into the same night. Holly entered the Rock and Roll Hall of Fame in its first class, in 1986, and his hits turn seventy in 2027.",
      "Beat all three Buddy Holly games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium, with the full Crickets, Clear Lake, and crossover story!"
    ]
  },
  {
    id: "story-la-bamba",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "Eight Months, Then Number One.",
    teaser: "A Pacoima teenager, a coin toss in Clear Lake, and the Los Lobos soundtrack that took his folk song to the top of the world.",
    relatedGameId: "la-bamba-quiz",
    body: [
      "Ritchie Valens had eight months. Born Richard Steven Valenzuela in Pacoima on May 13, 1941, he was discovered playing a Saturday matinee in San Fernando, signed to tiny Del-Fi Records in May 1958 — owner Bob Keane shortened his name for the marquee — and by that fall he was on American Bandstand. \"Come On, Let's Go\" reached number 42. Then came the double-sided record that made him immortal: \"Donna,\" a ballad for his girlfriend Donna Ludwig that reached number two, backed with \"La Bamba,\" a traditional Mexican wedding song he rebuilt as rock and roll and sang in Spanish, a language he barely spoke. It peaked at number 22. He was 17, and he was just getting started.",
      "On February 2, 1959, the Winter Dance Party tour played the Surf Ballroom in Clear Lake, Iowa — an open date filled at short notice, in the middle of a brutal bus tour. Buddy Holly chartered a small plane to the next stop. The Big Bopper, ill with flu, took Waylon Jennings's seat. Valens, who feared flying, won the last seat from Tommy Allsup on a coin toss. In the early hours of February 3, the plane crashed outside Clear Lake, killing Holly, Valens, Richardson, and pilot Roger Peterson. Don McLean would later call it the day the music died. On this site that night has two doors: this one, and the Buddy Holly collection on our Classic Music · 1950s shelf.",
      "The film took fourteen years to arrive. Producer Taylor Hackford and Daniel Valdez first discussed it in 1973; in 1984 the family came aboard and Daniel's brother Luis — founder of El Teatro Campesino, the father of Chicano theater — wrote the script in about three months and directed. Columbia would distribute but not finance, so the picture was made independently for $6.5 million. A Texas talent search found Lou Diamond Phillips, who first read for half-brother Bob and was asked to read for Ritchie instead; Esai Morales, who had read for Ritchie, became Bob. Rosana DeSoto played mother Connie, Elizabeth Peña played Rosie, and Danielle von Zerneck played Donna.",
      "Then the second career began. Los Lobos — the East Los Angeles band raised on the same two musical worlds as Valens — re-recorded his songs, with David Hidalgo's voice behind Phillips's performance, and appeared in the film themselves. Marshall Crenshaw played Buddy Holly and sang Holly's \"Crying, Waiting, Hoping\"; Brian Setzer played Eddie Cochran; Howard Huntsberry played Jackie Wilson. Released in July 1987, the film earned about $54 million and a Golden Globe nomination for Best Motion Picture, Drama. The soundtrack spent two weeks at number one and went double Platinum, and Los Lobos' \"La Bamba\" topped the Hot 100 for three weeks — a Spanish-language folk song, carried by a 17-year-old from Pacoima, finishing its journey twenty-nine years later. The Library of Congress added the film to the National Film Registry in 2017; it turns forty in July 2027.",
      "Beat all three La Bamba games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium, with the full Valens and Los Lobos story!"
    ]
  },
  {
    id: "story-dirty-dancing",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "A $5 Million Summer That Sold 32 Million Records.",
    teaser: "Eleanor Bergstein's own Catskills childhood, a resort built from two states, and the soundtrack that carried 1963 into 1987.",
    relatedGameId: "dirty-dancing-quiz",
    body: [
      "Eleanor Bergstein did not research Dirty Dancing; she remembered it. The younger daughter of a New York Jewish doctor, she spent childhood summers at Grossinger's, the grand Catskills resort, and had been a young competitive dancer who knew the staff side of the talent-show curtain. When a dancing sequence was cut from an earlier script of hers, the idea grew into its own screenplay: Frances \"Baby\" Houseman, a sheltered teenager at the fictional Kellerman's resort in the summer of 1963, crosses the line between guests and staff and falls for dance instructor Johnny Castle. Bergstein finished the script in 1985 and wrote it scene by scene against specific records from her own collection — the soundtrack was in the screenplay before the film existed.",
      "Every major studio passed. Producer Linda Gottlieb finally took it to Vestron Pictures, the new film arm of a home-video company, which approved about $5 million when an average film cost roughly $12 million. Director Emile Ardolino had never made a feature, but his PBS dance specials and Oscar-winning documentary proved he could film the feeling of dancing; choreographer Kenny Ortega built the numbers around Patrick Swayze, a trained dancer, and Jennifer Grey, who had danced since childhood. Kellerman's itself was stitched from two states — Mountain Lake Lodge in Virginia for the resort and the lake lift, a former boys' camp on Lake Lure, North Carolina, for the staff cabins, the watermelon stairs, and the final dance. Jerry Orbach played Baby's father, Cynthia Rhodes played Penny, and the serious thread Bergstein wove through the romance gave the summer its weight.",
      "Released in August 1987, the film was a sleeper that kept waking up: over $214 million worldwide at the box office, then the first movie ever to sell a million copies on home video. But the second career was bigger. Music supervisor Jimmy Ienner built the soundtrack the way Bergstein wrote — the Ronettes' \"Be My Baby,\" the Five Satins, Mickey and Sylvia, and Bruce Channel carrying 1963, woven together with brand-new songs: Eric Carmen's \"Hungry Eyes,\" Merry Clayton's \"Yes,\" and Swayze himself singing \"She's Like the Wind.\" The finale duet, \"(I've Had) The Time of My Life\" by Bill Medley and Jennifer Warnes, won the Academy Award, the Golden Globe, and a Grammy. The album spent 18 weeks at number one, was certified 14-times Platinum in the United States, and sold more than 32 million copies worldwide — and it sent a generation of teenagers backward to the girl groups and doo-wop of our Classic Music shelves. That bridge, movie to music and back again, is exactly what this site is built to show.",
      "A stage musical, a National Film Registry honor in 2024, and a fortieth anniversary in August 2027 later, nobody puts this summer in a corner. Beat all three Dirty Dancing games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium, with the full film and soundtrack story!"
    ]
  },
  {
    id: "story-smokey-and-the-bandit",
    category: "Classic Movies",
    readTime: "5 Min Read",
    title: "Second Only to Star Wars.",
    teaser: "A stuntman's first film, a truckload of Coors, Ralph Kramden in a sheriff's hat — and the black Trans Am that outsold everything but a galaxy far, far away.",
    relatedGameId: "smokey-and-the-bandit-quiz",
    body: [
      "In 1977, the two biggest movies in America were a space opera and a beer run. Smokey and the Bandit opened that May as the directing debut of Hal Needham, a legendary Hollywood stuntman who had spent his career falling off things for other people. Needham planned it as a cheap B-movie starring country singer Jerry Reed; his friend and housemate Burt Reynolds read the idea, liked the concept, and signed on as the Bandit. Universal trimmed the budget to about $4.3 million days before shooting. The bet at the story's center was pure 1970s: haul 400 cases of Coors from Texarkana to Atlanta in 28 hours, back when Coors wasn't legally sold east of Texas. Reed's Snowman drove the truck, Reynolds ran interference in a black-and-gold Pontiac Trans Am, Sally Field's runaway bride Carrie — \"Frog\" on the CB — rode shotgun, and the whole South turned into a chase.",
      "The man chasing them is why this set lives on two of our shelves at once. Sheriff Buford T. Justice was played by Jackie Gleason, and if the bluster feels familiar, it should: twenty years earlier Gleason had been Ralph Kramden, the Brooklyn bus driver of The Honeymooners, forever one scheme away from the moon. Gleason was no TV refugee slumming in movies, either — he had earned an Academy Award nomination as Minnesota Fats in The Hustler (1961), won a Tony on Broadway, and sold millions of mood-music albums under his own name. Justice is Kramden with a badge and a Texas drawl: the same timing, the same wounded pride, the same genius for coming apart in public. It introduced Gleason to a whole new generation — find his other home on our Classic TV · 1950s shelf, in The Honeymooners collection.",
      "The music crossed over just as hard. Jerry Reed didn't only play the Snowman; he co-wrote and sang the theme, \"East Bound and Down\" (with Dick Feller, credited under Reed's birth name, Jerry Hubbard), plus the opening-credits song \"The Legend,\" while Bill Justis — the man behind the 1957 instrumental hit \"Raunchy\" — composed and arranged the score. The soundtrack album carried the CB chatter right into living rooms, and the song became Reed's signature for the rest of his career.",
      "Nobody at Universal expected what happened next. Southern drive-ins went wild, the studio widened the release, and the little chase picture grossed roughly $127 million in North America — the second-highest-grossing domestic film of 1977, behind only Star Wars. The Trans Am became a star in its own right: Pontiac sold just under 47,000 in 1976 and more than 117,000 by 1979, and black-and-gold became the color combination a generation wanted. Two sequels followed in 1980 and 1983 — Reed himself took the wheel as the Bandit in Part 3 — plus a run of TV movies in the 1990s. The original turns fifty in 2027, and it still moves like it has somewhere to be.",
      "Beat all three Smokey and the Bandit games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium, with the full Gleason and Jerry Reed story!"
    ]
  },
  {
    id: "story-home-improvement",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "More Power, Second in America.",
    teaser: "A stand-up act, a Binford sponsorship, a neighbor behind a fence, and ABC's workshop flagship of the 1990s.",
    relatedGameId: "home-improvement-quiz",
    body: [
      "Carmen Finestra, David McFadzean, and Matt Williams built Home Improvement around Tim Allen's stand-up act about men and their tools, and ABC premiered it on September 17, 1991. Allen played Tim Taylor, host of Tool Time, a Binford-sponsored do-it-yourself show in suburban Detroit — and a husband and father whose answer to every problem, at work and at home, was more power.",
      "The family made it sing. Patricia Richardson, cast as Jill just days before the pilot taped, was the dry, patient center; Zachery Ty Bryan, Jonathan Taylor Thomas, and Taran Noah Smith grew up on camera as Brad, Randy, and Mark. Richard Karn's Al Borland was the competent co-host forever cleaning up Tim's accidents, Pamela Anderson and then Debbe Dunning asked the audience what time it was, and Earl Hindman's Wilson dispensed philosophy from behind the backyard fence, his full face never shown in eight seasons.",
      "The ratings were enormous. The show debuted in the Top 5, stayed in or near the Top 10 for its whole run, and peaked at number two in the household ratings in 1993–94 — some tables rank that season first by total viewers — the same year Allen also had the number-one book and the hit film The Santa Clause. It ended May 25, 1999, after eight seasons and 204 episodes, still in the Top 10, with the Taylors moving their entire house on a truck. The complete series later arrived on DVD in a collectible toolbox.",
      "Beat all three Home Improvement games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-full-house",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "71st in America, Then TGIF Made It Family.",
    teaser: "Three men, three girls, two Michelles, and the Friday-night flagship that climbed from 71st to eighth.",
    relatedGameId: "full-house-quiz",
    body: [
      "On September 22, 1987, ABC opened the Tanner house. Creator Jeff Franklin built Full House around a loss: widowed San Francisco sportscaster Danny Tanner, played by Bob Saget, recruits his brother-in-law Jesse and his childhood best friend Joey to help raise D.J., Stephanie, and baby Michelle. John Stamos played Jesse — Cochran in season one, Katsopolis from season two at Stamos's request, reflecting his Greek heritage — and Dave Coulier played Joey, whose voices and \"Cut it out!\" became household sounds.",
      "The girls grew up on camera. Candace Cameron played responsible eldest D.J., Jodie Sweetin played Stephanie of \"How rude!,\" and Michelle was played by twins Mary-Kate and Ashley Olsen alternating in the role, thumbs up: \"You got it, dude!\" Lori Loughlin joined as Becky, Danny's Wake Up, San Francisco co-host, married Jesse in season four, and added twin boys Nicky and Alex to a house that kept getting fuller. Andrea Barber's Kimmy Gibbler completed the picture from next door.",
      "The ratings climb is the real story. Season one finished 71st in America. Then ABC built its Friday TGIF block around the show in 1989, and the ranks marched upward — 28th, 21st, 14th, and number eight in 1991–92. Critics shrugged; families, especially kids, made it appointment television. After eight seasons and 192 episodes it ended May 23, 1995, still in the Top 25, closed by rising costs rather than empty seats. Fuller House brought the family back for five Netflix seasons, and when Bob Saget died in 2022, a generation mourned television's favorite dad. The premiere turns forty on September 22, 2027.",
      "Beat all three Full House games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-fresh-prince",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "Sixteenth in America, First with a Generation.",
    teaser: "A rapper who had never acted, a mansion in Bel-Air, and the number-sixteen sitcom that outlived the Top 10.",
    relatedGameId: "fresh-prince-quiz",
    body: [
      "In 1990, Will Smith was a Grammy-winning rapper with no acting résumé, and Quincy Jones decided to build him a sitcom. Andy and Susan Borowitz created The Fresh Prince of Bel-Air from a format by Benny Medina and Jeff Pollack, and NBC premiered it on September 10, 1990. The premise fit in the theme song Smith performed himself: a West Philadelphia teenager sent to live with wealthy relatives in a Bel-Air mansion, where his ease collided with their formality every single week.",
      "The mansion was perfectly cast. James Avery's Uncle Phil — lawyer, later judge — was the anchor, a father figure whose final embrace could land an episode's whole heart. Janet Hubert played Aunt Vivian for three seasons before Daphne Maxwell Reid took over, Alfonso Ribeiro's Carlton danced into pop-culture history, Karyn Parsons and Tatyana Ali played Hilary and Ashley, and Joseph Marcell's butler Geoffrey stole scenes with a raised eyebrow. The show could turn serious, too: the 1994 episode where Will's father leaves again still stops viewers cold.",
      "Here is the ratings twist: the series never cracked the Nielsen Top 10, peaking at number sixteen in its third season. Yet its young audience carried it into reruns and streaming until it became one of the defining shows of the decade — the 1990s shelf's biggest riser. After six seasons and 148 episodes it ended May 20, 1996, with Will alone in the empty living room. A 2020 reunion and the dramatic Bel-Air reimagining, which ran four seasons through 2025, only proved the address still matters.",
      "Beat all three Fresh Prince games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-frasier",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "The Spin-Off That Out-Emmyed Everyone.",
    teaser: "A Boston barfly psychiatrist goes home to Seattle, gains a brother, a father, a dog — and 37 Emmys.",
    relatedGameId: "frasier-quiz",
    body: [
      "When Cheers closed its doors in May 1993, its resident psychiatrist was the last character anyone expected to carry a series. Frasier Crane had been a pompous foil in a Boston bar. But Cheers writer-producers David Angell, Peter Casey, and David Lee saw a different show: a divorced Frasier returning to his hometown of Seattle, dispensing advice on radio station KACL, and colliding with the family he had spent years avoiding. Frasier premiered on NBC on September 16, 1993, and the gamble paid off immediately.",
      "The Seattle household was perfectly engineered friction. David Hyde Pierce played younger brother Niles, somehow even more fastidious than Frasier; John Mahoney was their father Martin, a retired police detective whose duct-taped recliner and Jack Russell terrier Eddie — played by a dog named Moose — offended Frasier's taste daily. Jane Leeves was Daphne Moon, Martin's live-in physical therapist, and Peri Gilpin was Roz Doyle, the producer screening KACL's callers. Between Cafe Nervosa, the opera, and a glass of sherry, the Crane brothers turned sibling rivalry into drawing-room farce.",
      "The industry noticed. Frasier won Outstanding Comedy Series five consecutive years and 37 Primetime Emmys in all, then a record for a scripted series, passing The Mary Tyler Moore Show's 29. In the ratings it peaked at number three in America in 1998–99. Kelsey Grammer even sang the closing theme, \"Tossed Salads and Scrambled Eggs\" — Bruce Miller and Darryl Phinnessee's ode to things mixed up, like Frasier's callers. After eleven seasons and 264 episodes, the original run ended May 13, 2004. A Boston-set revival ran two seasons in 2023–24, but Seattle remains the classic address: Frasier has left the building, and the building is still beloved.",
      "Beat all three Frasier games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-friends",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "Six Friends, Ten Top-Ten Seasons.",
    teaser: "A wedding dress in a coffeehouse, an orange couch, a theme song a DJ made into a hit, and 52 million goodbyes.",
    relatedGameId: "friends-quiz",
    body: [
      "On September 22, 1994, Rachel Green fled her wedding and walked into Central Perk in her gown, and television acquired its most famous group of friends. David Crane and Marta Kauffman had set out to write about the years when friends are your family, and NBC's Thursday lineup gave them the perfect address. Jennifer Aniston, Courteney Cox, Lisa Kudrow, Matt LeBlanc, Matthew Perry, and David Schwimmer were largely unknowns; within two seasons, Rachel, Monica, Phoebe, Joey, Chandler, and Ross were everywhere.",
      "The numbers still startle: all ten seasons finished in the Nielsen Top 10, and the eighth reached number one in America, winning the Emmy for Outstanding Comedy Series along the way. The Rembrandts' theme became a chart hit after a disc jockey looped it, Central Perk helped turn the coffeehouse into America's living room, and the language followed — pivot, smelly cat, and an eternal debate about a break. It was all filmed in Burbank, fountain included, which only made the New York of it feel warmer.",
      "After 236 episodes, 'The Last One' aired on May 6, 2004, to about 52.5 million viewers, and the keys were left on the counter. In 2021 the six returned to the original sets for a reunion special — the last full gathering, as Matthew Perry, whose Chandler defined a generation's timing, died in 2023 at 54, having written candidly about addiction and worked to help others recover. The couch is still there whenever anyone presses play, and the friends are still, somehow, there for you.",
      "Beat all three Friends games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-seinfeld",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "The Show About Nothing Quit at Number One.",
    teaser: "A rejected pilot, a five-episode lifeline, a booth at Monk's, and 76 million people at the finale.",
    relatedGameId: "seinfeld-quiz",
    body: [
      "On July 5, 1989, NBC aired The Seinfeld Chronicles and nearly walked away. Jerry Seinfeld and Larry David had pitched a show about how a stand-up comic gets his material; test audiences were lukewarm, and only the network's late-night division kept it alive, funding a first season of just five episodes. Elaine was not in the pilot, Kramer was called Kessler, and nobody — least of all NBC — knew the booth at Monk's Cafe would define a decade.",
      "The climb was slow, then total. Seinfeld did not crack the Nielsen Top 30 until season four, the year it won its only Emmy for Outstanding Comedy Series. By season five it was third in America, and from 1994 to 1998 it finished first or second every year, leading the ratings in seasons six and nine. Julia Louis-Dreyfus, Jason Alexander, and Michael Richards turned Elaine, George, and Kramer into archetypes, and the language followed: yada yada, shrinkage, sponge-worthy, Festivus.",
      "Then Jerry quit while he was ahead. After nine seasons and 180 episodes, the finale aired May 14, 1998, to about 76.3 million viewers — one of the largest audiences in sitcom history. Only I Love Lucy and The Andy Griffith Show had ever finished at number one before; Seinfeld joined them on purpose. 'The Contest' turns thirty-five in November 2027, and the show about nothing is still, somehow, about everything.",
      "Beat all three Seinfeld games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-alf",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "Tenth in America, Captured in the Finale.",
    teaser: "A party puppet, a floor full of trap doors, a cat forever on the menu, and a cliffhanger that waited six years.",
    relatedGameId: "alf-quiz",
    body: [
      "On September 22, 1986, a spacecraft took out the Tanners' garage roof, and NBC acquired the most demanding star in television. Paul Fusco had created the character two years earlier as a party puppet; with writer Tom Patchett he built ALF around Gordon Shumway of Melmac, an Orbit Guard member homeless since his planet's destruction, drawn to Earth by Willie Tanner's amateur radio signal. Willie named him ALF, for Alien Life Form, and social worker Willie, his wife Kate, daughter Lynn, and son Brian settled into hiding him from the Alien Task Force and the nosy Ochmoneks next door.",
      "The performance was an engineering feat. The Tanner living room stood on a platform four feet high, cut with trap doors, and three puppeteers played one alien: Fusco on mouth, right arm, and voice; Lisa Buckley on the left arm beneath the set; Bob Fappiano on eyes and ears by radio control. It was slow, punishing work, and the strain on everyone was real. America never saw the effort — it saw a wisecracker who wanted to eat the cat. Season one finished 28th, season two reached tenth place, and two Saturday-morning cartoons and a mountain of merchandise followed.",
      "The run lasted four seasons and 97 original episodes, and it ended on the most famous cliffhanger of its era. In 'Consider Me Gone,' broadcast March 24, 1990, Melmac survivors came to collect ALF, the Task Force intercepted the rendezvous, and the final shot left him surrounded, promising to be continued. NBC had verbally promised a fifth season and withdrew it. Closure took six years: Project: ALF, an ABC TV movie in February 1996, freed him and made him ambassador to Earth. The premiere turned forty in September 2026, and the kids who hid him the first time are showing him to their own.",
      "Beat all three ALF games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-different-world",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "Number Two in America, Then Debbie Allen Made It Real.",
    teaser: "A spin-off between two giants, a Howard alumna's reinvention, Whitley and Dwayne, and a campus that came back.",
    relatedGameId: "different-world-quiz",
    body: [
      "On September 24, 1987, NBC sent Denise Huxtable off to college. A Different World began as a spin-off of The Cosby Show — that origin is part of its history, stated plainly — with Lisa Bonet enrolling at Hillman College, a fictional historically Black college in Virginia and her parents' alma mater. Scheduled Thursdays between its parent show and Cheers, it finished its first season second in the Nielsen ratings at 25.0. But critics said the campus did not feel real, and the producers listened.",
      "For season two they hired Debbie Allen — Howard University alumna, dancer, choreographer, director — as producer-director, and she rebuilt the show from the quad up. The writing staff changed, writers traveled to Atlanta each spring to visit Morehouse and Spelman, and new students arrived: Cree Summer's Freddie Brooks, Charnele Brown's Kim Reese, Lou Myers's Mr. Gaines of the Pit, Glynn Turman's Colonel Taylor. Bonet departed, and the heart of the series became Jasmine Guy's Whitley Gilbert and Kadeem Hardison's Dwayne Wayne, sparring their way toward one of television's great romances. The revamped show stayed in the Top 4 for four straight seasons.",
      "Hillman ran six seasons and 144 episodes, ending in July 1993, and its influence outlasted its schedule: enrollment at historically Black colleges rose by about a quarter during its run, and a generation pictured college through Gilbert Hall. In 2026 the campus reopened — a Netflix sequel created by Felicia Pride, with Allen returning, following Whitley and Dwayne's daughter Deborah through her own freshman year. It premiered exactly thirty-nine years after the original and was renewed within days. The premiere turns forty on September 24, 2027, with Hillman still in session.",
      "Beat all three A Different World games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-night-court",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "Justice After Dark, Seventh in America.",
    teaser: "A magician judge, a bass line at midnight, four straight Emmys, and a courtroom that reconvened thirty years later.",
    relatedGameId: "night-court-quiz",
    body: [
      "On January 4, 1984, NBC opened a Manhattan courtroom that only worked nights. Creator Reinhold Weege, a veteran of Barney Miller, built Night Court around Judge Harold T. Stone — young, unorthodox, and played by Harry Anderson, a former street magician who brought his real card tricks to the bench. Around him stood prosecutor Dan Fielding, clerk Mac Robinson, towering bailiff Bull Shannon, and a rotating cast of defendants stranger than any of them. The first season finished 47th in the ratings, and the night shift looked like a short shift.",
      "Then NBC moved the show to Thursdays, into the most famous comedy lineup in television history, and the court climbed with the tide: 20th, 11th, then seventh in America two seasons running. John Larroquette's Dan — vain, scheming, impossible to hate — won four consecutive Emmys from 1985 to 1988, after which Larroquette withdrew his name from the ballot. Markie Post settled in as public defender Christine Sullivan in season three, Marsha Warfield took the bailiff seat as Roz Russell in season four, and Jack Elliott's bass-heavy theme, with Ernie Watts on saxophone, became the sound of midnight in Manhattan.",
      "The run carried real sorrow: Selma Diamond, the first second-bailiff, died in 1985, and her replacement Florence Halop died in 1986, both of lung cancer. The show endured, running nine seasons and 193 episodes before ending in May 1992. Thirty years later it reconvened: Melissa Rauch took the bench as Harry's daughter Abby, Larroquette returned as Dan, and the revival ran three seasons from 2023 to 2025. The premiere turns forty-five on January 4, 2029.",
      "Beat all three Night Court games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-family-ties",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "The Parents Were Hippies. The Son Wore a Tie.",
    teaser: "A 56th-place start, a Thursday-night explosion, three straight Emmys, and a goodbye that made the cast cry.",
    relatedGameId: "family-ties-quiz",
    body: [
      "On September 22, 1982, NBC introduced the Keatons of Columbus, Ohio. Creator Gary David Goldberg, drawing on his own life, flipped the generation gap: Steven and Elyse Keaton were former 1960s hippies — he ran a public television station, she worked as an architect — raising children in the Reagan era. Their eldest, Alex P. Keaton, played by Michael J. Fox, was an earnest young Republican with a briefcase, a tie, and absolute faith in success. Mallory cared about fashion, Jennifer watched everything dryly, and the argument at the kitchen table was the argument America was having with itself, played with love on both sides.",
      "America did not show up at first: 56th place in season one, 42nd in season two. Then NBC put the show on Thursdays behind The Cosby Show, and Family Ties finished fifth, then second in the entire country two seasons running, at ratings of 30.0 and 32.7. Fox won the Emmy for Outstanding Lead Actor in a Comedy three straight years, 1986 to 1988. In early 1985 he also filmed Back to the Future at night while shooting the sitcom by day, for about three and a half months — and in 1988 he married Tracy Pollan, who had played Alex's girlfriend Ellen.",
      "Andrew, born mid-series and played from 1986 by Brian Bonsall, grew up on camera; Tom Hanks and Courteney Cox passed through the Columbus house on their way to stardom; and every episode ended with Goldberg's black Labrador and the words 'Sit, Ubu, sit. Good dog.' After seven seasons and 176 episodes, the producers chose to end it: in the hour-long finale on May 14, 1989, Alex took a job in New York and left home, in a taping that reportedly started late because the cast kept crying. The premiere turns forty-five on September 22, 2027.",
      "Beat all three Family Ties games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-golden-girls",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "Four Friends, One House, a Billion Hours.",
    teaser: "A bulletin-board ad, a younger mother, a hated cheesecake, and the friendship that never retired.",
    relatedGameId: "golden-girls-quiz",
    body: [
      "On September 14, 1985, NBC put four women past fifty at the center of Saturday night, and television was never quite the same. Creator Susan Harris, with producers Paul Junger Witt and Tony Thomas, built The Golden Girls around Blanche Devereaux's Miami house: Blanche the Southern belle who owned it, Rose Nylund from St. Olaf, Minnesota, and Dorothy Zbornak, a substitute teacher with a stare that could end arguments — the latter two having answered Blanche's room-for-rent ad on a grocery-store bulletin board. In the pilot, Dorothy's mother Sophia arrived after the Shady Pines retirement home burned down, and a fifth housemate, Coco the cook, quietly disappeared after one episode. The quartet was set.",
      "The casting was the miracle. Bea Arthur's Dorothy, Betty White's Rose, Rue McClanahan's Blanche, and Estelle Getty's Sophia — Getty about a year younger than Arthur, aged by makeup, glasses, and a white wig into an eighty-year-old Sicilian matriarch. The show ranked in the Nielsen Top 10 for six of its seven seasons, peaking at fourth place in 1987–88, and won 11 Emmys from 68 nominations. White, McClanahan, and Arthur won lead actress in consecutive years, Getty won supporting actress, and it remains one of only four live-action sitcoms where every principal cast member won an Emmy.",
      "Its engine was the kitchen table at one in the morning, where problems were talked out over cheesecake — more than a hundred of them across seven seasons, though Bea Arthur genuinely disliked the stuff and pushed her slice around the plate. When Arthur chose to leave after seven seasons and 180 episodes, Dorothy married Blanche's uncle Lucas in the finale on May 9, 1992, before 27.2 million viewers, while Sophia stayed in Miami. Spin-offs Empty Nest, Nurses, and The Golden Palace followed, and the original kept growing: at its fortieth anniversary in 2025, Disney reported over one billion hours streamed globally. The friendship, it turns out, does not date.",
      "Beat all three Golden Girls games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-cheers",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "74th Place. Then Everybody Knew Its Name.",
    teaser: "A one-dollar Boston pub, a sober bartender, two great romances, and the biggest last call in television.",
    relatedGameId: "cheers-quiz",
    body: [
      "On September 30, 1982, NBC opened a Boston bar almost nobody visited. Glen Charles, Les Charles, and James Burrows — veterans of Taxi — had built Cheers around Sam Malone, a former Red Sox pitcher and recovering alcoholic who owned the bar where he used to drink, and Diane Chambers, the graduate student stranded there by her fiancé who took a waitress job she considered beneath her. The exterior was real: the Bull & Finch Pub on Beacon Hill, lent by owner Thomas Kershaw for a fee reported as one dollar. The first season finished 74th in the ratings, near last place, and one fall week the show ranked last in America.",
      "NBC renewed it anyway. Critics adored the writing, the network had little to lose, and summer reruns let America find the bar. Around Sam and Diane gathered Carla the waitress, Coach behind the bar, and Norm and Cliff on the stools, greeted like family every time the door opened. Cheers climbed into the Top 10, stayed there eight straight seasons, and finished number one in 1990–91. It won 28 Emmys from 117 nominations, including Outstanding Comedy Series four times — the last-place show had become the standard every sitcom was measured against.",
      "It survived losing its heart twice: Nicholas Colasanto's death in 1985, answered by Woody Harrelson's arrival as Woody Boyd, and Shelley Long's departure in 1987, answered by Kirstie Alley's Rebecca Howe and a whole new chemistry. Frasier Crane, meant to be a temporary annoyance, stayed nine seasons and then carried his own eleven-season spin-off in Seattle. When Diane returned for the finale on May 20, 1993, about 80 million people watched on average — NBC estimated 93 million in all — and Sam chose the bar, straightened a picture on the wall, and walked down the hall. The premiere turns forty-five on September 30, 2027.",
      "Beat all three Cheers games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-threes-company",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "Three Pilots, One Bathtub, Number Two.",
    teaser: "A British flat, a landlord's rule, a Sesame Street theme, and a pay fight that changed television.",
    relatedGameId: "threes-company-quiz",
    body: [
      "The idea came from Britain: Brian Cooke and Johnnie Mortimer's Man About the House, where a young chef shared a London flat with two women. American networks balked at a man living with two unmarried women, and it took three pilots to get the show made — the first with John Ritter as an aspiring filmmaker, the second recast, the third taped in January 1977 with Joyce DeWitt as Janet Wood and Suzanne Somers as Chrissy Snow. Developed by Don Nicholl, Michael Ross, and Bernie West, it premiered on ABC on March 15, 1977, with Jack Tripper discovered asleep in the roommates' bathtub.",
      "Landlord Stanley Roper would not allow a man to live with two women, so the roommates let him believe Jack was gay — a fib very much of its era, and one that reads differently today. What powered the show was the farce machinery built on top of it: overheard half-sentences, visitors at the worst moment, someone in the closet. A six-episode tryout finished 11th for the whole season; by 1978–79 Three's Company was second in America at a 30.3 rating, and second again the next year as the highest-rated comedy on television. The Ropers left for their own spin-off in 1979 and Don Knotts arrived as Mr. Furley, wardrobe and all.",
      "The hardest chapter came in 1980, when Somers — earning about $30,000 an episode on one of TV's biggest hits — asked for pay matching her co-star's, plus a profit share. ABC offered a small raise instead; Chrissy faded into brief phone calls from Fresno and Somers was gone in 1981, in an early landmark fight over equal pay. Cindy and then Terri took the third room, Jack got his bistro, and the show ran eight seasons and 172 episodes, ending with Janet's wedding in 1984 — the year Ritter won his Emmy. The premiere turns fifty on March 15, 2027.",
      "Beat all three Three's Company games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-brady-bunch",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "Never Top 30. Forever in Reruns.",
    teaser: "A newspaper statistic, a silent backstory, nine boxes, Cousin Oliver, and a house rebuilt fifty years later.",
    relatedGameId: "brady-bunch-quiz",
    body: [
      "In 1966, Sherwood Schwartz — fresh from Gilligan's Island — read in the Los Angeles Times that about 30 percent of American marriages included children from a previous marriage, and noticed television had almost none of them. He wrote a blended-family pilot, shelved it when every network wanted changes, and finally brought it to ABC on September 26, 1969: widowed architect Mike Brady, Carol and her three daughters, his three sons, housekeeper Alice, and Tiger the dog. Schwartz wanted Carol to be divorced; ABC objected, so the show never says what happened to her first husband at all.",
      "The opening told the whole story in thirty seconds — nine faces in a three-by-three grid, glancing at their new relatives, while a theme Schwartz wrote with Frank De Vol explained the premise. But the network run was modest: mostly negative early reviews, a peak of 31st place in 1971–72, and cancellation in 1974 after five seasons and 117 episodes, despite the late addition of young Cousin Oliver to win back younger viewers. By every prime-time measure, the Bradys were finished.",
      "Then syndication began in September 1975, and after-school reruns made them immortal — the Hawaii tiki trilogy, Marcia's nose, Jan's frustration, Peter's changing voice, learned by heart by generations who never saw an original broadcast. A hit movie followed in 1995, a sequel in 1996, and in 2019 HGTV reunited all six Brady kids to rebuild the set interiors inside the real Studio City house. A show that never cracked the Top 30 became the family America grew up next door to.",
      "Beat all three Brady Bunch games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-mary-tyler-moore",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "Lou Hated Her Spunk. America Loved It.",
    teaser: "A divorce the network would not allow, a hat over Nicollet Mall, a clown's funeral, and a group hug goodbye.",
    relatedGameId: "mary-tyler-moore-quiz",
    body: [
      "James L. Brooks and Allan Burns wanted Mary Richards to be a 30-year-old divorcée starting over in Minneapolis. CBS said no — executives worried viewers would think Mary Tyler Moore had divorced Rob Petrie, and network research warned that audiences would not accept a divorced heroine. So Mary arrived after a broken engagement instead, took an apartment from Phyllis Lindstrom, befriended upstairs neighbor Rhoda Morgenstern, and walked into WJM-TV, the lowest-rated station in town, on September 19, 1970.",
      "Lou Grant hired her as associate producer of the Six O'Clock News after the most famous job interview in sitcom history: she had spunk, he hated spunk, she got the job. Around her gathered Murray Slaughter writing the news, Ted Baxter anchoring it with total confidence, and later Sue Ann Nivens smiling her way through the Happy Homemaker show and Georgette Franklin loving Ted anyway. The show peaked at seventh in the ratings in 1972–73, won 29 Emmys, and spun off Rhoda, Phyllis, and Lou Grant — a workplace that became a family, in a decade when that was a new idea.",
      "It also knew when to leave. Brooks, Burns, and Moore ended the series by choice after seven seasons and 168 episodes, while it was still fresh. In 'The Last Show' on March 19, 1977, WJM's new owners fired everyone except Ted, and the staff shuffled across the newsroom in one tearful group hug before Mary turned out the lights. Minneapolis later put up a bronze statue of her hat toss. The finale turns fifty on March 19, 2027 — and she still looks like she is going to make it.",
      "Beat all three Mary Tyler Moore games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-mash",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "A Three-Year War That Ran Eleven Seasons.",
    teaser: "A surgeon's novel, a near-cancellation, a laugh-track fight, a secret last page, and 106 million goodbyes.",
    relatedGameId: "mash-quiz",
    body: [
      "Dr. H. Richard Hornberger had been a surgeon with a Mobile Army Surgical Hospital in Korea, and in 1968, writing with W. C. Heinz as Richard Hooker, he turned that experience into a novel. Robert Altman's film followed in 1970, and on September 17, 1972, CBS brought the 4077th to television, developed by Larry Gelbart with Gene Reynolds producing and directing the pilot. Alan Alda's Hawkeye Pierce would stay for the whole run; almost everyone around him would change.",
      "It nearly ended at once. The first season finished 46th in the ratings, but a move to Saturday night between All in the Family and The Mary Tyler Moore Show rescued it, and M*A*S*H spent nine of its eleven seasons in the Nielsen Top 10 without ever finishing a season at number one. Gelbart and Reynolds fought CBS over the laugh track and won the right to silence it in the operating room, where the show's jokes gave way to the work of saving lives.",
      "The company kept changing and somehow kept cohering: Henry Blake's death, revealed in a final page withheld from the cast; Colonel Potter, B. J. Hunnicutt, and Charles Winchester arriving; Radar going home and Klinger taking his desk. On February 28, 1983, 'Goodbye, Farewell and Amen' drew an average audience of about 106 million people, still the most-watched single episode of a scripted series in American history. A three-year war had run eleven seasons, and America was not ready to leave the 4077th.",
      "Beat all three M*A*S*H games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-happy-days",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "The Pilot Nobody Wanted Became Number One.",
    teaser: "An unsold pilot, a windbreaker instead of leather, a vanished brother, and a shark that couldn't stop it.",
    relatedGameId: "happy-days-quiz",
    body: [
      "Garry Marshall shot a pilot about a 1950s Milwaukee family in 1971, and nobody would buy it — who cared about the '50s? ABC aired it in 1972 as a segment of Love, American Style and moved on. Then George Lucas cast its young star, Ron Howard, in American Graffiti, the '50s revival exploded, and ABC came back for the pilot it had passed on. Happy Days premiered on January 15, 1974, with Howard, Marion Ross, and Anson Williams already in their roles.",
      "The show it became was not the show it started as. Fonzie, a minor greaser ABC insisted wear a windbreaker so he would not look like a hoodlum, kept stealing scenes; Marshall retooled around him, added a live studio audience, and by 1976–77 Happy Days was the number-one program in America, ending All in the Family's five-year reign. Older brother Chuck vanished without a word, Arnold handed his drive-in to Al, and the Cunninghams' kitchen became the warmest room on television.",
      "On September 20, 1977, Fonzie water-skied over a shark in his leather jacket before some 30 million viewers — and the show ran six more seasons, spun off Laverne & Shirley and Mork & Mindy, sent its jacket to the Smithsonian in 1980, and survived Richie and Ralph joining the Army. It ended in 1984 after 11 seasons and 255 episodes, with Joanie marrying Chachi and Howard and Marion thanking the audience for being part of their family. A '70s show nostalgic for the '50s had become nostalgia itself.",
      "Beat all three Happy Days games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-addams-family",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "Cancelled in Two Seasons. Immortal Ever Since.",
    teaser: "Unnamed cartoons, a bookstore window, improvised finger snaps, and the happiest marriage on television.",
    relatedGameId: "addams-family-quiz",
    body: [
      "Charles Addams drew his macabre family for The New Yorker starting in 1938, and for more than twenty years they had no names at all. Then producer David Levy walked past a Fifth Avenue bookstore display of Addams's books, saw a television series in the window, and secured the rights in 1962. Addams supplied the names himself — Gomez, Morticia, Wednesday, Pugsley — and the clan moved into 0001 Cemetery Lane on ABC on September 18, 1964.",
      "The joke was never that the Addamses were monsters. It was that they were happy. Gomez crashed model trains with dynamite and melted when Morticia spoke French; she clipped the buds off her roses to keep the thorns. Uncle Fester lit bulbs in his mouth, Lurch answered the noose-shaped bell pull with 'You rang?', Thing fetched the mail from his box, and Vic Mizzy's theme — finger snaps improvised at the audition — turned every viewer into part of the band.",
      "America was only partly ready. The show finished its first season 23rd in the ratings, slipped out of the top thirty in its second, and was cancelled after 64 black-and-white episodes, slightly outdrawn both years by CBS's rival Munsters. The finale, 'Ophelia's Career,' aired April 8, 1966, with no goodbye built in. Then came reruns, a 1977 Halloween reunion, the 1991 and 1993 films, and Netflix's Wednesday in 2022. Two seasons, cancelled — and every Halloween since, somebody somewhere snaps twice.",
      "Beat all three Addams Family games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-gilligans-island",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "Cancelled by Gunsmoke, Rescued by Reruns.",
    teaser: "A college speech, a boat named for a regulator, two castaways called 'the rest,' and a fourth season that vanished.",
    relatedGameId: "gilligans-island-quiz",
    body: [
      "Sherwood Schwartz got the idea in a college public-speaking class: if you were stranded on a desert island, what one thing would you want? His answer became seven people — a first mate, a skipper, a millionaire and his wife, a movie star, a professor, and a farm girl — a social microcosm that had to learn to get along to survive. The 1963 pilot had a different Professor, a secretary Ginger, and no Mary Ann at all; CBS ordered the series anyway, recast three roles, and Gilligan's Island premiered on September 26, 1964. The boat, the S.S. Minnow, was named with an extra 'n' for FCC chairman Newton Minow, who had called television a vast wasteland.",
      "The theme song told the whole story in a minute — except, at first, for two of the castaways. Tina Louise's contract protected her billing, so the Professor and Mary Ann were waved away as 'and the rest' until Bob Denver pushed back and season two named them outright. The show tied for 18th in its first season, ranked 22nd in its second, and even after sliding to 49th on Monday nights it was still winning its time slot against The Monkees. CBS assured Schwartz of a fourth year, and some of the cast bought houses.",
      "Then CBS un-cancelled Gunsmoke. Under pressure from network chief William S. Paley, his wife Babe, affiliates, and fans, the Western was restored and moved into Gilligan's Monday 7:30 slot, where it surged back into the top five. The sitcom was quietly cancelled while the cast was on vacation, and 'Gilligan, the Goddess' aired on April 17, 1967, with no rescue and no goodbye. Reruns did the rescuing instead: after-school broadcasts through the 1970s and 1980s made 98 episodes immortal, and three reunion movies finally brought the castaways home — then wrecked them again.",
      "Beat all three Gilligan's Island games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-bewitched",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "She Promised to Be Ordinary. America Made Her Number Two.",
    teaser: "A rehearsal on a dark November day, a nose twitch that was really a lip, two Darrins, and a bronze witch in Salem.",
    relatedGameId: "bewitched-quiz",
    body: [
      "Sol Saks wrote a pilot about a witch who marries a mortal and vows to live as a typical suburban housewife. The Samantha role was first offered to Tammy Grimes, who turned it down; Elizabeth Montgomery, newly married to director William Asher, took the part instead. Rehearsals began on November 22, 1963, the day President Kennedy was assassinated. Less than a year later, on September 17, 1964, Bewitched premiered on ABC—and finished its first season ranked number 2 in America, behind only Bonanza.",
      "Samantha Stephens could do anything, and promised Darrin she wouldn't. That one rule powered eight seasons: Endora calling her son-in-law 'Durwood,' Gladys Kravitz seeing everything and being believed by no one, Larry Tate chasing the big account at McMann and Tate, and a nose twitch—really Montgomery's upper lip moving fast, a nervous mannerism Asher had noticed—that children everywhere tried to copy in mirrors. Hanna-Barbera drew the animated opening, and in 1965 cartoon Samantha and Darrin moved in next door to The Flintstones.",
      "The show survived Tabitha's birth, a switch to color, and the most famous recast in sitcom history: Dick York's ruined back forced him out after five seasons, and Dick Sargent became Darrin with no explanation at all. It won three Emmys, two of them posthumous, and a Governors Award for the 1970 Christmas episode 'Sisters at Heart.' ABC still wanted more when Montgomery chose to stop in 1972, after 254 episodes. In 2005 Salem put up a bronze Samantha statue. She had promised to be ordinary; America never let her be.",
      "Beat all three Bewitched games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-dick-van-dyke",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "Ranked 80th, Then It Quit While It Was Ahead",
    teaser: "Carl Reiner fired himself, a sponsor saved the show, Laura wore capri pants, and the ottoman became a national bet.",
    relatedGameId: "dick-van-dyke-quiz",
    body: [
      "Carl Reiner wrote his own life into a pilot called Head of the Family in 1960, playing comedy writer Robbie Petrie himself. CBS passed. Producer Sheldon Leonard loved the scripts and told Reiner the fix was simple: somebody better should play him. Dick Van Dyke became Rob, Danny Thomas suggested Mary Tyler Moore as Laura, and Reiner kept the role of Rob's vain, unseen boss, Alan Brady. The Dick Van Dyke Show premiered on CBS on October 3, 1961, filmed before a live audience at Desilu.",
      "America almost missed it. The first season finished ranked 80th in the Nielsen ratings, and CBS was ready to cancel. Sponsor Procter & Gamble pushed back, the show moved to Wednesdays, and season two jumped to number 9; by 1963–64 it was number 3, right behind The Beverly Hillbillies. Half the comedy lived in a writers' room with Buddy and Sally, half in a New Rochelle living room where Laura wore capri pants instead of pearls and Rob met the ottoman coming through the door—sometimes tripping, sometimes not, while viewers bet on which.",
      "It gave television the walnut dream, the wrong-baby panic of 'That's My Boy??' with the longest laugh in the show's history, and Laura blurting out Alan Brady's bald secret coast to coast. Then, after five seasons, 158 black-and-white episodes, and 15 Emmy Awards, it stopped—not cancelled, still ranked number 16, exactly as everyone had agreed at the start. It quit while it was ahead, and sixty years of sitcoms have been trying to catch up.",
      "Beat all three Dick Van Dyke games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-beverly-hillbillies",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "The Critics Hated It. America Made It Number One.",
    teaser: "A Missouri farm boy who wrote for Burns and Allen, a theme song that topped the country chart, and a kangaroo that stopped a nation.",
    relatedGameId: "beverly-hillbillies-quiz",
    body: [
      "Paul Henning grew up on a farm near Independence, Missouri, camped in the Ozarks as a boy, and spent a decade writing for George Burns and Gracie Allen. When producer Al Simon asked him to develop a series, Henning imagined a poor country family striking oil and moving to Beverly Hills. The Beverly Hillbillies premiered on CBS on September 26, 1962—and the critics called it strained and painful.",
      "America disagreed, loudly. The show was number one in both of its first two seasons, peaking at a 39.1 Nielsen rating, and Henning's own theme song, performed by Flatt and Scruggs, topped the country chart. The joke cut both ways: the Clampetts were innocent about city ways but shrewd, honest, and kind, while banker greed and Beverly Hills snobbery supplied the foolishness. On January 8, 1964, Granny mistook a kangaroo for a giant jackrabbit and some 65 percent of televisions in use were watching.",
      "Nine seasons and 274 episodes later, CBS cancelled the show in the 1971 rural purge, chasing younger urban viewers while millions still watched. Henning's Hooterville universe—Petticoat Junction and Green Acres—went with it. But reruns never let the family leave: Jed, Granny, and Elly May, who appear in every episode, are still by the cement pond today.",
      "Beat all three Beverly Hillbillies games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-donna-reed",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "Donna Stone Ran Hilldale. Donna Reed Ran the Show.",
    teaser: "An Iowa farm girl, an Oscar, two teen-idol hit records, and the first TV mother at the center of her own sitcom—who also produced and directed it.",
    relatedGameId: "donna-reed-quiz",
    body: [
      "Donna Reed was born Donna Belle Mullenger on a farm near Denison, Iowa, in 1921. Hollywood made her Mary Hatch Bailey in It's a Wonderful Life (1946), then handed her an Academy Award for playing Lorene in From Here to Eternity (1953). When the film roles stayed bland, Reed and her husband Tony Owen built their own: Todon Productions, named for Tony plus Donna, launched The Donna Reed Show on ABC on September 24, 1958.",
      "It was the first television family sitcom to place the mother at the center of the story. Donna Stone, wife of pediatrician Alex and mother of Mary and Jeff in fictional Hilldale, was assertive, funny, and active in her community. Behind the camera Reed was just as much in charge, working as uncredited producer and director and mastering lighting and cinematography herself. The show nearly died in its first Wednesday-night season, moved to Thursdays, and ran eight seasons and 275 episodes.",
      "Hilldale even produced hit records: in March 1962 Shelley Fabares' 'Johnny Angel' and Paul Petersen's 'She Can't Find Her Keys' entered the Billboard Hot 100 the same week, and 'Johnny Angel' went to number one. When Mary left for college, the Stones adopted Trisha—played by Petersen's real sister Patty—and neighbor Bob Crane left in 1964 to become Colonel Hogan. Reed ended the series herself in 1966, tired of the grind while ratings were still decent. Donna Stone ran Hilldale; Donna Reed ran everything else.",
      "Beat all three Donna Reed games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-danny-thomas",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "The Man Who Made Room for Mayberry—and St. Jude",
    teaser: "An eleven-season sitcom, a stop-sign arrest that launched Andy Griffith, and a seven-dollar vow that built a hospital.",
    relatedGameId: "danny-thomas-quiz",
    body: [
      "Danny Thomas was born Amos Muzyad Yakhoob Kairouz, one of ten children of Lebanese immigrants, and raised in Toledo, Ohio. His sitcom — first Make Room for Daddy, then The Danny Thomas Show — ran eleven seasons from 1953 to 1964, surviving the first character death in sitcom history when Jean Hagen left and Margaret Williams died off-screen. Marjorie Lord's Kathy proposed to Danny herself, the show moved to CBS, and ratings hit number two.",
      "On February 15, 1960, Danny Williams ran a stop sign in Mayberry and got arrested by Sheriff Andy Taylor. That single episode launched The Andy Griffith Show, and Thomas's production company went on to make The Dick Van Dyke Show, Gomer Pyle, and That Girl. Few sitcom stars built an empire like Danny's.",
      "But his greatest production wasn't television. As a struggling entertainer he had vowed to St. Jude Thaddeus: 'Show me my way in life, and I will build you a shrine.' In 1962 that shrine opened in Memphis as St. Jude Children's Research Hospital, where no family ever receives a bill. 'Success in life,' Thomas said, 'is what you do for others.'",
      "Beat all three Danny Thomas games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-burns-and-allen",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "Say Goodnight, Gracie: Forty Years of Illogical Logic",
    teaser: "A flipped vaudeville act, a missing brother, a presidential run, and the first man to watch his own sitcom from his den.",
    relatedGameId: "burns-allen-quiz",
    body: [
      "George Burns and Gracie Allen met as small-time vaudevillians in the early 1920s, with George as the comedian and Gracie playing straight. When audiences laughed harder at Gracie's lines, Burns flipped the act — himself the patient straight man, Gracie the comic genius of 'illogical logic.' They married in 1926 and conquered every medium that came along: vaudeville, film, and then radio, where Gracie's 1933 search for her 'missing brother' and her 1940 Surprise Party presidential run became national sensations.",
      "Television arrived in 1950, and Burns and Allen played versions of themselves — the first show-business couple shown at home. George stepped out of scenes to talk to the audience and eventually watched the plot on a TV in his den, breaking the fourth wall decades before it was fashionable. Neighbor Harry Morton was played by four different actors, one introduced mid-scene by George himself.",
      "Gracie retired in 1958, worn down by heart trouble, and the partnership ended with a sip of champagne from a paper cup at the wrap party. George went on to win an Oscar at 80 and live to 100, always giving Gracie the credit — and, on their shared marker, top billing: 'Gracie Allen & George Burns — Together Again.'",
      "Beat all three Burns and Allen games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-honeymooners",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "39 Episodes, One Kitchen, Forever: How The Honeymooners Became Immortal",
    teaser: "A six-minute DuMont sketch, a frumpy audition photo, and the star who walked away from an $11 million contract to protect the quality.",
    relatedGameId: "honeymooners-quiz",
    body: [
      "Ralph and Alice Kramden started as a short sketch on October 5, 1951, on Jackie Gleason's DuMont variety show Cavalcade of Stars. The sketches followed Gleason to CBS, grew longer and more beloved, and in 1955 CBS and sponsor Buick handed him a reported $11 million contract to turn them into a half-hour sitcom. Audrey Meadows, rejected as too pretty for Alice, had won the role years earlier by sending Gleason photos of herself in a frumpy housedress with no makeup—he chose the woman in the photo without recognizing her.",
      "The sitcom premiered October 1, 1955, filmed with DuMont's Electronicam system at Manhattan's Adelphi Theatre before an audience of about 1,000, two shows a week, with Gleason refusing full rehearsals because 'comedy's not funny if it's rehearsed.' It started as the No. 2 show in America, slid to No. 19 against Perry Como, and Gleason ended it after one season rather than cheapen it—leaving exactly 39 episodes.",
      "Those Classic 39 went into syndication and never left. Meadows, thanks to a residual clause her lawyer brother insisted on, was the only cast member paid for the reruns. In 1985 Gleason opened his private vault of kinescopes and released the 'Lost Episodes' from the variety years. And in 1960, Fred Flintstone and Barney Rubble carried Ralph and Ed into the Stone Age.",
      "Beat all three Honeymooners games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-leave-it-to-beaver",
    category: "Classic TV",
    readTime: "4 Min Read",
    title: "The Show CBS Dropped After One Season Became America's Rerun Family",
    teaser: "A toilet-tank alligator, a Cub Scout audition, and how the Cleavers conquered television without ever cracking the Nielsen top 30.",
    relatedGameId: "beaver-quiz",
    body: [
      "When Leave It to Beaver premiered on CBS on October 4, 1957—the same day the Soviet Union launched Sputnik—nobody predicted a phenomenon. The episode meant to launch the series, 'Captain Jack,' was held back a week because censors objected to Wally and Beaver hiding a baby alligator in a toilet tank. The compromise, showing the tank but not the bowl, made it the first American series to display one.",
      "CBS cancelled the show after that first season. ABC picked it up for five more, and the Cleavers finished with six seasons and 234 episodes—without ever breaking into the Nielsen top 30. Eight-year-old Jerry Mathers had won the title role by honestly telling casting directors he'd rather be at his Cub Scout meeting, and he appeared in every single episode.",
      "The details fans remember were often practical fixes: June Cleaver's pearls covered a hollow in Barbara Billingsley's neck that studio lights shadowed, and her later high heels kept her eye-level with her growing TV sons. Eddie Haskell actor Ken Osmond grew up to become a real Los Angeles police motorcycle officer, surviving being shot three times in 1980 thanks to his vest and belt buckle.",
      "Beat all three Leave It to Beaver games in the Chrome Jukebox to unlock your free 10 Wildest Secrets Highlights PDF—or join Backstage/VIP for the complete Compendium!"
    ]
  },
  {
    id: "story-all-in-the-family",
    category: "Classic TV",
    readTime: "5 Min Read",
    title: "Why CBS Hired Extra Switchboard Operators Before 'All in the Family' Aired",
    teaser: "Two failed ABC pilots, TV's first flushing toilet, and how Norman Lear taped every episode twice in one night.",
    relatedGameId: "all-in-the-family-quiz",
    body: [
      "Before CBS ordered Season 1 of All in the Family, Norman Lear and Bud Yorkin filmed two earlier pilots—Justice for All (1968) and Those Were the Days (1969)—that ABC rejected. When CBS finally scheduled the premiere for January 12, 1971, executives braced for nationwide outrage by hiring dozens of extra switchboard operators and airing an on-screen disclaimer.",
      "Instead, callers flooded CBS with support—turning the show into the No. 1 series in America for five straight seasons and earning 22 Primetime Emmy Awards.",
      "Lear refused canned laugh tracks, warmed up the live studio audience himself before every taping, and taped every episode twice in one evening—rewriting flat jokes onstage between shows. He even battled censors over TV's first flushing toilet and fought back against the 1975 Family Viewing Hour by having Archie and Edith mock censorship right inside their theme song.",
      "Beat all three All in the Family games to unlock your free 10 Wildest Secrets Highlights PDF—or enter the Backstage/VIP Lounge for the complete 8-page Series & Character Archive!"
    ]
  },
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
      "Clear all three Huey Lewis games in the Chrome Jukebox to unlock your free 10 Wildest Rock Secrets Highlights PDF—or join Backstage/VIP for the complete uncut 13-page Anthology!"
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
      "Complete all three Lucy & Desilu games in the Chrome Jukebox to unlock your free Highlights PDF—or join Backstage/VIP for the full uncut 9-page Archival Dossier!"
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
      "Want the entire Ultimate Mayberry Compendium PDF free? Complete all three Mayberry games in the Chrome Jukebox to unlock your free copy!"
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
      "Think you know studio history? Play Vinyl Vault: Hitmakers & B-Sides and claim your personalized Gold 45 RPM badge."
    ]
  }
];

// 6. LOCKED VIP SLOTS SHOWN IN THE COLLECTOR'S CASE TO INSPIRE COMPLETION
const VIP_COLLECTOR_TEASERS = [
  {
    id: "vip-secret-80s",
    badgeSeries: "Secret Vault Limited",
    badgeCard: "Card #02 of 02",
    title: "1984 Midnight Neon Vault Master",
    note: "Unlockable inside VIP Collector's Box"
  }
];