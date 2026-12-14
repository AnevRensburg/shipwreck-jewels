// THE RINGS: one line per ring. Fill in the name and price (in rand) for each one.
//   n        = photo number (images/rings/ring-NNN.webp), don't change it
//   name     = ring name; left empty, the card shows "Style NNN"
//   price    = price in rand, e.g. 149; left at 0, no price is shown
//   featured = shown on the home page
//   tags     = hidden attributes used by the rings page filters (not shown to shoppers)
//              shapes: flower butterfly leaves heart bow moon star crown
//              style:  dangle double open
//              colour: pink purple blue green clear rainbow red yellow
// To remove a ring from the site, delete its line.
window.SJ_RINGS = [
  { n: "001", name: "Meadow Walk", price: 160, tags: ["flower", "pink", "green", "clear"] },
  { n: "002", name: "Blossom Swing", price: 160, tags: ["flower", "leaves", "open", "pink", "purple"] },
  { n: "003", name: "Lotus Sunrise", price: 160, tags: ["flower", "crown", "pink", "purple", "clear"] },
  { n: "004", name: "Moonrise", price: 160, tags: ["moon", "dangle", "purple", "green", "clear"] },
  { n: "005", name: "Sea Breeze Bloom", price: 160, tags: ["flower", "purple", "pink"] },
  { n: "006", name: "Twin Violets", price: 160, tags: ["flower", "open", "pink", "purple"] },
  { n: "007", name: "Lilac Lane", price: 160, tags: ["flower", "purple"], featured: true },
  { n: "008", name: "Sea Glass Wings", price: 160, tags: ["butterfly", "double", "green", "purple", "clear"] },
  { n: "009", name: "Ocean Bloom", price: 160, tags: ["flower", "double", "blue"], featured: true },
  { n: "010", name: "Morning Dew", price: 160, tags: ["flower", "double", "purple", "clear"] },
  { n: "011", name: "Rainforest", price: 160, tags: ["leaves", "open", "blue", "green", "clear"] },
  { n: "012", name: "Blush Flutter", price: 160, tags: ["butterfly", "pink", "purple"] },
  { n: "013", name: "Ripple", price: 160, tags: ["purple", "clear"] },
  { n: "014", name: "Prism", price: 160, tags: ["rainbow", "clear"] },
  { n: "015", name: "Amethyst Dream", price: 160, tags: ["heart", "purple", "pink"] },
  { n: "016", name: "Lavender Twig", price: 160, tags: ["leaves", "open", "purple", "pink"] },
  { n: "017", name: "Flower Crown", price: 160, tags: ["flower", "pink", "clear"], featured: true },
  { n: "018", name: "Swinging Blooms", price: 160, tags: ["flower", "dangle", "pink", "clear"] },
  { n: "019", name: "Lagoon Garden", price: 160, tags: ["flower", "open", "purple", "blue", "clear"], featured: true },
  { n: "020", name: "Moonbeam Wings", price: 160, tags: ["butterfly", "purple", "pink", "clear", "yellow"] },
  { n: "021", name: "Night Sky", price: 160, tags: ["moon", "star", "open", "pink", "clear"] },
  { n: "022", name: "Midnight Flutter", price: 160, tags: ["moon", "star", "butterfly", "rainbow", "blue"] },
  { n: "023", name: "Sunset Hearts", price: 160, tags: ["heart", "dangle", "pink", "green", "clear"] },
  { n: "024", name: "Butterfly Kiss", price: 160, tags: ["butterfly", "flower", "purple", "pink"] },
  { n: "025", name: "Ribbon Swing", price: 160, tags: ["bow", "double", "purple"] },
  { n: "026", name: "Lucky Clover", price: 160, tags: ["flower", "dangle", "pink", "clear"], featured: true },
  { n: "027", name: "Seafoam Blossom", price: 160, tags: ["flower", "leaves", "open", "pink", "clear", "green"] },
  { n: "028", name: "Jungle Path", price: 160, tags: ["leaves", "butterfly", "open", "green", "purple", "pink"] },
  { n: "029", name: "Secret Garden", price: 160, tags: ["flower", "rainbow", "purple"] },
  { n: "030", name: "Rain Dance", price: 160, tags: ["butterfly", "dangle", "double", "clear", "purple"] },
  { n: "031", name: "Wild Violet", price: 160, tags: ["flower", "leaves", "open", "purple", "clear"] },
  { n: "032", name: "Lavender Wings", price: 160, tags: ["butterfly", "purple", "clear"] },
  { n: "033", name: "Flutter By", price: 160, tags: ["butterfly", "dangle", "pink", "purple"] },
  { n: "034", name: "Raindrop Flower", price: 160, tags: ["flower", "dangle", "clear", "purple"] },
  { n: "035", name: "Violet Swirl", price: 160, tags: ["flower", "open", "purple", "clear"] },
  { n: "036", name: "Shipwreck Starfish", price: 160, tags: ["red", "blue", "clear"] },
  { n: "037", name: "Ice Garden", price: 160, tags: ["butterfly", "flower", "open", "clear"] },
  { n: "038", name: "Frost Butterfly", price: 160, tags: ["butterfly", "leaves", "clear"] },
  { n: "039", name: "Cloud Flowers", price: 160, tags: ["flower", "leaves", "open", "blue"] },
  { n: "040", name: "Pink Bow Stack", price: 160, tags: ["bow", "double", "pink", "clear"] },
  { n: "041", name: "Sea Glass Ribbon", price: 160, tags: ["bow", "green", "pink", "blue", "clear"] },
  { n: "042", name: "Dusk Bloom", price: 160, tags: ["flower", "double", "clear", "purple"] },
  { n: "043", name: "Waterfall Charm", price: 160, tags: ["dangle", "double", "clear"] },
  { n: "044", name: "Wave Rider", price: 160, tags: ["flower", "blue"] },
  { n: "045", name: "Garden Stack", price: 160, tags: ["flower", "double", "purple", "clear"] },
  { n: "046", name: "Aurora Blade", price: 160, tags: ["rainbow"] },
  { n: "047", name: "Night Swim", price: 160, tags: ["star", "open", "blue", "rainbow"] },
  { n: "048", name: "Snow Blossom", price: 160, tags: ["flower", "open", "clear"] },
  { n: "049", name: "Coral Reef", price: 160, tags: ["open", "blue", "purple", "clear"], featured: true },
  { n: "051", name: "Flamingo", price: 160, tags: ["crown", "pink"] },
  { n: "052", name: "Bluish Daisy", price: 160, tags: ["flower", "double", "blue", "clear"] },
  { n: "053", name: "Bluebell", price: 160, tags: ["flower", "open", "blue"] },
  { n: "054", name: "Blushing Bloom", price: 160, tags: ["flower", "pink"] },
  { n: "055", name: "Rope Swing", price: 160, tags: ["pink"] },
  { n: "056", name: "Pink Willow Branch", price: 160, tags: ["leaves", "open", "pink", "clear"], featured: true },
  { n: "057", name: "Mint Wings", price: 160, tags: ["butterfly", "green", "clear"] },
  { n: "058", name: "Girls' Trip", price: 160, tags: ["heart", "dangle", "pink"] },
  { n: "059", name: "Something Blue", price: 160, tags: ["bow", "blue", "clear"] },
  { n: "060", name: "Ribbon on Rope", price: 160, tags: ["bow", "clear"] },
  { n: "062", name: "Sky Band", price: 160, tags: ["flower", "double", "blue", "clear"] },
  { n: "063", name: "Petal Crown", price: 160, tags: ["flower", "purple", "pink", "clear"] },
  { n: "064", name: "Sunset Wave", price: 160, tags: ["heart", "pink", "purple"] },
  { n: "065", name: "Spring Garland", price: 160, tags: ["leaves", "flower", "pink", "clear"] },
  { n: "066", name: "Peony", price: 160, tags: ["flower", "bow", "pink", "clear"] },
  { n: "067", name: "Prism Wings", price: 160, tags: ["butterfly", "rainbow", "pink"] },
  { n: "068", name: "Frangipani", price: 160, tags: ["flower", "open", "pink"] },
  { n: "069", name: "After the Rain", price: 160, tags: ["double", "pink", "clear"], featured: true },
  { n: "070", name: "Moonlight Vine", price: 160, tags: ["leaves", "flower", "open", "clear", "purple", "pink"] },
  { n: "071", name: "Rosy Bow", price: 160, tags: ["heart", "bow", "pink"] },
  { n: "072", name: "Buttercup", price: 160, tags: ["flower", "pink", "yellow", "green"] },
  { n: "073", name: "Star Charm", price: 160, tags: ["bow", "star", "dangle", "pink", "rainbow"] },
  { n: "074", name: "Blush Ribbon", price: 160, tags: ["bow", "pink"] },
  { n: "075", name: "Starlit Sea", price: 160, tags: ["star", "dangle", "blue", "clear"] },
  { n: "076", name: "Compass", price: 160, tags: ["star", "double", "blue", "clear"] },
  { n: "077", name: "Celestial", price: 160, tags: ["moon", "star", "clear", "blue"] },
  { n: "078", name: "Lilac Fern", price: 160, tags: ["leaves", "open", "purple", "clear"] },
  { n: "079", name: "Spring Meadow", price: 160, tags: ["butterfly", "flower", "blue", "purple", "pink", "clear"] },
  { n: "080", name: "Snow Heart", price: 160, tags: ["heart", "clear"] },
  { n: "081", name: "Mermaid Crown", price: 160, tags: ["crown", "rainbow", "clear", "purple"] },
  { n: "082", name: "Plum Blossom", price: 160, tags: ["bow", "flower", "purple", "pink"] },
  { n: "083", name: "Sweet Pea", price: 160, tags: ["flower", "pink", "clear"] },
  { n: "084", name: "Starfish Moon", price: 160, tags: ["star", "moon", "purple"] },
  { n: "086", name: "Twisted Violets", price: 160, tags: ["flower", "purple"] },
  { n: "087", name: "Wild Meadow", price: 160, tags: ["leaves", "flower", "open", "purple", "green", "clear"] },
  { n: "088", name: "Sailor's Heart", price: 160, tags: ["heart", "pink"] },
  { n: "093", name: "Blush Wings", price: 160, tags: ["butterfly", "pink"] },
  { n: "094", name: "Pink Sail", price: 160, tags: ["heart", "dangle", "pink"] },
  { n: "095", name: "Ocean Crown", price: 160, tags: ["flower", "crown", "blue"] }
];

// HOME PAGE OVAL: "Our most popular", 20 rings in a pink → green → blue pattern.
// Ranked from the Facebook Marketplace listings on 13 Dec 2026 (most messages first, then most clicks):
//   039 Blue Opal Flower 3 messages, 295 clicks · 080 Gold Heart Flower 1 msg, 23 · 074 Pink Bow 1 msg, 16 ·
//   036 Starfish and Shell 1 msg, 8 · 027 Opal Flower Branch 22 · 084 Lilac Star and Moon 19 · 004 Gold Moon Charm 16 ·
//   033 Pink Butterfly Charm 15 · 055 Pink Heart Rope 14 · 019 Turquoise Flower Wrap 14 · 025 Gold Bow Double Band 11 ·
//   075 Gold Star Charm 11 · 034 Lilac Flower Teardrop 11 · 046 Iridescent Butterfly 10 · 020 Lilac Butterfly Opal 10 ·
//   072 Pink Butterfly Garden 10 · 009 Blue Daisy Double Band 8 · 068 Pink Flower Wrap 6 · 079 Blue Flower Butterfly 5 ·
//   037 Sparkly Flower and Butterfly 5
// ":sage" = use the green-background photo in images/rings/popular/ (only 2 of the top 20 were on green).
// The first ring in SJ_POPULAR_START starts at the front.
window.SJ_POPULAR = [
  "084", "020", "039", "004", "079", "080", "019", "009:sage", "074", "025",
  "068:sage", "036", "075", "055:sage", "027", "034", "037:sage", "033", "046", "072:sage"
];
window.SJ_POPULAR_START = "039";
