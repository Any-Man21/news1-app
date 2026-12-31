export const SECTIONS = [
  { slug: "world", name: "World", blurb: "Diplomacy, cities and the people caught between the two." },
  { slug: "politics", name: "Politics", blurb: "Parliaments, courts and the decisions made in your name." },
  { slug: "business", name: "Business", blurb: "Trade, work and money, explained without the jargon." },
  { slug: "technology", name: "Technology", blurb: "The tools changing daily life, and who controls them." },
  { slug: "climate", name: "Climate", blurb: "A warming planet and the places already adapting to it." },
  { slug: "health", name: "Science & Health", blurb: "Research from the lab, the clinic and orbit." },
  { slug: "sport", name: "Sport", blurb: "Results, tactics and the stories behind the scoreboard." },
  { slug: "culture", name: "Culture", blurb: "Film, books, art, music and food worth your evening." },
];

export const getSection = (slug) => SECTIONS.find((s) => s.slug === slug);
