// data.js — Movie dataset
// Each movie has a title, year, genre, and a rich description
// that will be embedded for semantic search.

const MOVIES = [
  {
    id: 1,
    title: "The Matrix",
    year: 1999,
    genre: "Sci-Fi / Action",
    description: "A computer hacker discovers that the reality he lives in is actually a simulated world controlled by machines. He joins a group of rebels fighting to free humanity from the digital prison and expose the truth about existence."
  },
  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi / Drama",
    description: "A former NASA pilot travels through a wormhole into deep space on a lonely, desperate mission to find a new habitable planet for humanity as Earth slowly dies. He grapples with time, gravity, and the love that binds him to his daughter."
  },
  {
    id: 3,
    title: "The Dark Knight",
    year: 2008,
    genre: "Action / Crime",
    description: "A masked vigilante protects a corrupt city from a nihilistic clown criminal who spreads chaos and tests the moral limits of justice. A psychological battle between order and anarchy unfolds on the rain-soaked streets."
  },
  {
    id: 4,
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi / Thriller",
    description: "A skilled thief who steals secrets from deep within people's dreams is given a chance to have his criminal record erased if he can plant an idea inside a target's mind — a heist through layered dream worlds."
  },
  {
    id: 5,
    title: "The Shawshank Redemption",
    year: 1994,
    genre: "Drama",
    description: "A wrongly convicted banker forms a deep friendship with a fellow prisoner and maintains hope over decades inside a brutal prison, quietly plotting his escape and holding on to the dream of freedom."
  },
  {
    id: 6,
    title: "Ocean's Eleven",
    year: 2001,
    genre: "Crime / Comedy",
    description: "A charismatic criminal assembles a crew of specialists to execute a daring heist — robbing three Las Vegas casinos simultaneously on the night of a major boxing match in the city that never sleeps."
  },
  {
    id: 7,
    title: "Cast Away",
    year: 2000,
    genre: "Drama / Survival",
    description: "A FedEx employee is stranded alone on a deserted island after a plane crash in the middle of the Pacific Ocean. He struggles to survive for years, forming an unlikely bond with a volleyball, and fighting to return to civilization."
  },
  {
    id: 8,
    title: "Taken",
    year: 2008,
    genre: "Action / Thriller",
    description: "A retired CIA operative with a very particular set of skills launches a ruthless one-man revenge mission across Europe to rescue his daughter after she is kidnapped by a criminal trafficking network."
  },
  {
    id: 9,
    title: "Ex Machina",
    year: 2014,
    genre: "Sci-Fi / Drama",
    description: "A programmer is selected to evaluate a humanoid robot with artificial intelligence and discovers the blurred boundary between machine and consciousness. Questions of freedom, manipulation, and what it means to be human emerge."
  },
  {
    id: 10,
    title: "I, Robot",
    year: 2004,
    genre: "Sci-Fi / Action",
    description: "In a near future where robots serve humans peacefully, a detective investigates a murder that may have been committed by a robot — threatening to unravel the fragile coexistence between humans and machines."
  },
  {
    id: 11,
    title: "Game of Thrones: The Movie (Hypothetical)",
    year: 2023,
    genre: "Fantasy / Drama",
    description: "Noble families clash in a medieval kingdom, weaving a web of political betrayal, royal alliances, and court intrigue as they fight for dominance of the Iron Throne through manipulation, murder, and warfare."
  },
  {
    id: 12,
    title: "Life of Pi",
    year: 2012,
    genre: "Drama / Adventure",
    description: "A young man survives a shipwreck in the Pacific Ocean and finds himself adrift on a small lifeboat with a Bengal tiger. A profound maritime survival story about faith, solitude, and the nature of truth."
  },
  {
    id: 13,
    title: "The Revenant",
    year: 2015,
    genre: "Western / Survival",
    description: "A frontiersman left for dead by his companions after a bear attack crawls through the frozen wilderness on a burning quest for revenge against the man who betrayed and murdered his son."
  },
  {
    id: 14,
    title: "Blade Runner 2049",
    year: 2017,
    genre: "Sci-Fi / Neo-Noir",
    description: "A replicant blade runner uncovers a long-buried secret that threatens the already fragile peace between humans and synthetic beings in a dystopian future city shrouded in permanent fog and neon light."
  },
  {
    id: 15,
    title: "Schindler's List",
    year: 1993,
    genre: "Historical Drama",
    description: "A German industrialist uses his factory to save over a thousand Jewish workers from the Nazi death camps during World War II, transforming from a greedy opportunist into a selfless protector of human life."
  },
  {
    id: 16,
    title: "Gravity",
    year: 2013,
    genre: "Sci-Fi / Thriller",
    description: "Two astronauts are left stranded in orbit after their shuttle is destroyed, struggling to survive in the cold vacuum of space, completely alone, with dwindling resources and no way to call for help."
  },
  {
    id: 17,
    title: "The Godfather",
    year: 1972,
    genre: "Crime / Drama",
    description: "The aging patriarch of a powerful Italian-American crime family transfers control to his reluctant son, drawing him deeper into a world of loyalty, violence, political betrayal, and the corrupting nature of power."
  },
  {
    id: 18,
    title: "Her",
    year: 2013,
    genre: "Sci-Fi / Romance",
    description: "A lonely writer in a near-future city falls deeply in love with an artificially intelligent operating system, exploring the nature of consciousness, emotional connection, and what it truly means to be alive."
  },
  {
    id: 19,
    title: "No Country for Old Men",
    year: 2007,
    genre: "Crime / Thriller",
    description: "A hunter stumbles upon a drug deal gone wrong and takes a bag of cash, triggering a relentless pursuit by a cold, calculating hitman across the desolate Texas landscape in a meditation on fate and evil."
  },
  {
    id: 20,
    title: "Wall-E",
    year: 2008,
    genre: "Animation / Sci-Fi",
    description: "A small waste-collecting robot left alone on an abandoned Earth develops emotions and falls in love with a sleek probe robot, eventually helping both humans and machines find a path back to a living world."
  }
];
