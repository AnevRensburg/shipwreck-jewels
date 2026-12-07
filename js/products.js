// Launch range. Names and prices are previews. Photos: images/rings/ring-NNN.webp
// (NNN = supplier variant number, satin background recoloured).
// Without an image, a ring falls back to a drawing: add petals/centre/bg colours.
window.SJ_PRODUCTS = [
  { id: "llandudno-bloom", name: "Llandudno Bloom", colour: "pink", stone: "Pink heart-petal flower", price: 149,
    image: "images/rings/ring-026.webp", tag: "Bestie pick", featured: true },
  { id: "lilac-tide", name: "Lilac Tide", colour: "lilac", stone: "A row of tiny lilac flowers", price: 149,
    image: "images/rings/ring-007.webp", featured: true },
  { id: "opal-shore", name: "Opal Shore", colour: "opal", stone: "Opal-look and pink flowers", price: 179,
    image: "images/rings/ring-017.webp", tag: "Opal-look", featured: true },
  { id: "kelp-forest", name: "Kelp Forest", colour: "green", stone: "Sea-green flower, lilac sparkle", price: 149,
    image: "images/rings/ring-019.webp", featured: true },
  { id: "lagoon-daisy", name: "Lagoon Daisy", colour: "blue", stone: "Blue daisies, double band", price: 159,
    image: "images/rings/ring-009.webp" },
  { id: "sunset-bow", name: "Sunset Bow", colour: "pink", stone: "Pink bow and mint stones, double band", price: 169,
    image: "images/rings/ring-069.webp", tag: "Stackable" },
  { id: "waterfall", name: "Waterfall", colour: "blue", stone: "Aqua, lilac and blue stone cluster", price: 199,
    image: "images/rings/ring-049.webp", tag: "Colourful" },
  { id: "fynbos-vine", name: "Fynbos Vine", colour: "pink", stone: "Pink leaf vine", price: 139,
    image: "images/rings/ring-056.webp" },
  { id: "butterfly-bay", name: "Butterfly Bay", colour: "pink", stone: "Pink butterfly with lilac flowers", price: 159,
    image: "images/rings/ring-033.webp" }
];

window.SJ_COLOURS = [
  { id: "all", label: "All" },
  { id: "pink", label: "Pink" },
  { id: "lilac", label: "Lilac" },
  { id: "opal", label: "Opal-look" },
  { id: "green", label: "Green" },
  { id: "blue", label: "Blue" }
];

// Every other photographed style, shown in "The full collection" on rings.html.
window.SJ_STYLES = ("001 002 003 004 005 006 008 010 011 012 013 014 015 016 018 020 021 022 023 024 025 027 028 " +
  "029 030 031 032 034 035 036 037 038 039 040 041 042 043 044 045 046 047 048 051 052 053 054 055 057 058 059 060 " +
  "062 063 064 065 066 067 068 070 071 072 073 074 075 076 077 078 079 080 081 082 083 084 086 087 088 093 094 095").split(" ");
