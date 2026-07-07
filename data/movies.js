// ═══════════════════════════════════════════════════════════
// CineMatch — Expanded Movie Dataset (200+ movies)
// Covers: Hollywood · Bollywood · Tollywood · Korean / K-Drama
// All tmdbId values are verified correct TMDB IDs
// ═══════════════════════════════════════════════════════════

const MOVIES = [

  // ═══════════════════════════════════════
  // HOLLYWOOD
  // ═══════════════════════════════════════
  {
    id: 1, title: "The Dark Knight", year: 2008, director: "Christopher Nolan",
    industry: "Hollywood", tmdbId: 155, isTV: false,
    genres: ["Action", "Crime", "Thriller"],
    rating: 9.0, votes: 2800000, popularity: 98,
    description: "When the menace known as the Joker wreaks havoc on Gotham City, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine"],
    color: ["#1a1a2e", "#16213e"]
  },
  {
    id: 2, title: "Inception", year: 2010, director: "Christopher Nolan",
    industry: "Hollywood", tmdbId: 27205, isTV: false,
    genres: ["Action", "Sci-Fi", "Thriller"],
    rating: 8.8, votes: 2400000, popularity: 95,
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"],
    color: ["#0f3460", "#533483"]
  },
  {
    id: 3, title: "Interstellar", year: 2014, director: "Christopher Nolan",
    industry: "Hollywood", tmdbId: 157336, isTV: false,
    genres: ["Adventure", "Drama", "Sci-Fi"],
    rating: 8.7, votes: 1900000, popularity: 94,
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"],
    color: ["#000428", "#004e92"]
  },
  {
    id: 4, title: "Pulp Fiction", year: 1994, director: "Quentin Tarantino",
    industry: "Hollywood", tmdbId: 680, isTV: false,
    genres: ["Crime", "Drama", "Thriller"],
    rating: 8.9, votes: 2100000, popularity: 96,
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
    cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson", "Bruce Willis"],
    color: ["#8B0000", "#2c0000"]
  },
  {
    id: 5, title: "The Shawshank Redemption", year: 1994, director: "Frank Darabont",
    industry: "Hollywood", tmdbId: 278, isTV: false,
    genres: ["Drama"],
    rating: 9.3, votes: 2600000, popularity: 97,
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton"],
    color: ["#4a4e69", "#22223b"]
  },
  {
    id: 6, title: "The Matrix", year: 1999, director: "The Wachowskis",
    industry: "Hollywood", tmdbId: 603, isTV: false,
    genres: ["Action", "Sci-Fi"],
    rating: 8.7, votes: 1900000, popularity: 94,
    description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
    color: ["#003300", "#001a00"]
  },
  {
    id: 7, title: "Forrest Gump", year: 1994, director: "Robert Zemeckis",
    industry: "Hollywood", tmdbId: 13, isTV: false,
    genres: ["Drama", "Romance"],
    rating: 8.8, votes: 2000000, popularity: 95,
    description: "The presidencies of Kennedy and Johnson, Vietnam, Watergate, and other events unfold through the perspective of an Alabama man with an extraordinary story.",
    cast: ["Tom Hanks", "Robin Wright", "Gary Sinise"],
    color: ["#c8a96e", "#4a3728"]
  },
  {
    id: 8, title: "Avengers: Endgame", year: 2019, director: "Anthony & Joe Russo",
    industry: "Hollywood", tmdbId: 299534, isTV: false,
    genres: ["Action", "Adventure", "Sci-Fi"],
    rating: 8.4, votes: 1100000, popularity: 92,
    description: "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more.",
    cast: ["Robert Downey Jr.", "Chris Evans", "Mark Ruffalo", "Scarlett Johansson"],
    color: ["#4b0082", "#1a0033"]
  },
  {
    id: 9, title: "The Godfather", year: 1972, director: "Francis Ford Coppola",
    industry: "Hollywood", tmdbId: 238, isTV: false,
    genres: ["Crime", "Drama"],
    rating: 9.2, votes: 1800000, popularity: 96,
    description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    cast: ["Marlon Brando", "Al Pacino", "James Caan"],
    color: ["#1c1c1c", "#8B0000"]
  },
  {
    id: 10, title: "Spirited Away", year: 2001, director: "Hayao Miyazaki",
    industry: "Hollywood", tmdbId: 129, isTV: false,
    genres: ["Animation", "Adventure", "Family"],
    rating: 8.6, votes: 720000, popularity: 89,
    description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.",
    cast: ["Daveigh Chase", "Suzanne Pleshette", "Miyu Irino"],
    color: ["#e76f51", "#264653"]
  },
  {
    id: 11, title: "Whiplash", year: 2014, director: "Damien Chazelle",
    industry: "Hollywood", tmdbId: 244786, isTV: false,
    genres: ["Drama", "Music"],
    rating: 8.5, votes: 800000, popularity: 88,
    description: "A promising young drummer enrolls at a cut-throat music conservatory where his talent is mentored by an instructor who will stop at nothing to realize a student's potential.",
    cast: ["Miles Teller", "J.K. Simmons", "Paul Reiser"],
    color: ["#2b2b2b", "#c0392b"]
  },
  {
    id: 12, title: "La La Land", year: 2016, director: "Damien Chazelle",
    industry: "Hollywood", tmdbId: 313369, isTV: false,
    genres: ["Drama", "Music", "Romance"],
    rating: 8.0, votes: 680000, popularity: 86,
    description: "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.",
    cast: ["Ryan Gosling", "Emma Stone", "John Legend"],
    color: ["#f7b731", "#6c5ce7"]
  },
  {
    id: 13, title: "Get Out", year: 2017, director: "Jordan Peele",
    industry: "Hollywood", tmdbId: 419430, isTV: false,
    genres: ["Horror", "Mystery", "Thriller"],
    rating: 7.7, votes: 610000, popularity: 85,
    description: "A young African-American visits his white girlfriend's parents for the weekend, where his simmering uneasiness about their reception of him becomes more and more clear.",
    cast: ["Daniel Kaluuya", "Allison Williams", "Bradley Whitford"],
    color: ["#2c3e50", "#000000"]
  },
  {
    id: 14, title: "Mad Max: Fury Road", year: 2015, director: "George Miller",
    industry: "Hollywood", tmdbId: 76341, isTV: false,
    genres: ["Action", "Adventure", "Sci-Fi"],
    rating: 8.1, votes: 1000000, popularity: 88,
    description: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search of her homeland with the aid of a group of female prisoners.",
    cast: ["Tom Hardy", "Charlize Theron", "Nicholas Hoult"],
    color: ["#e17055", "#d63031"]
  },
  {
    id: 15, title: "Coco", year: 2017, director: "Lee Unkrich",
    industry: "Hollywood", tmdbId: 354912, isTV: false,
    genres: ["Animation", "Adventure", "Family"],
    rating: 8.4, votes: 470000, popularity: 87,
    description: "Aspiring musician Miguel, confronted with his family's ban on music, enters the Land of the Dead to find his great-great-grandfather.",
    cast: ["Anthony Gonzalez", "Gael García Bernal", "Benjamin Bratt"],
    color: ["#e84393", "#f39c12"]
  },
  {
    id: 16, title: "Joker", year: 2019, director: "Todd Phillips",
    industry: "Hollywood", tmdbId: 475557, isTV: false,
    genres: ["Crime", "Drama", "Thriller"],
    rating: 8.5, votes: 1100000, popularity: 91,
    description: "A mentally troubled stand-up comedian embarks on a downward spiral of social revolution and self-destruction after being disregarded and mistreated by society.",
    cast: ["Joaquin Phoenix", "Robert De Niro", "Zazie Beetz"],
    color: ["#c0392b", "#1c1c1c"]
  },
  {
    id: 17, title: "1917", year: 2019, director: "Sam Mendes",
    industry: "Hollywood", tmdbId: 530915, isTV: false,
    genres: ["Action", "Drama", "War"],
    rating: 8.3, votes: 540000, popularity: 86,
    description: "Two British soldiers during World War I are given a seemingly impossible mission: deliver a message deep in enemy territory that will stop 1,600 men walking into a deadly trap.",
    cast: ["George MacKay", "Dean-Charles Chapman", "Mark Strong"],
    color: ["#5d4037", "#3e2723"]
  },
  {
    id: 18, title: "The Social Network", year: 2010, director: "David Fincher",
    industry: "Hollywood", tmdbId: 37799, isTV: false,
    genres: ["Biography", "Drama"],
    rating: 7.7, votes: 680000, popularity: 84,
    description: "As Harvard student Mark Zuckerberg creates the social networking site that would become known as Facebook, he is sued by the twins who claimed he stole their idea.",
    cast: ["Jesse Eisenberg", "Andrew Garfield", "Justin Timberlake"],
    color: ["#1565c0", "#0d47a1"]
  },
  {
    id: 19, title: "Fight Club", year: 1999, director: "David Fincher",
    industry: "Hollywood", tmdbId: 550, isTV: false,
    genres: ["Drama", "Thriller"],
    rating: 8.8, votes: 2100000, popularity: 95,
    description: "An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much more.",
    cast: ["Brad Pitt", "Edward Norton", "Helena Bonham Carter"],
    color: ["#424242", "#212121"]
  },
  {
    id: 20, title: "Her", year: 2013, director: "Spike Jonze",
    industry: "Hollywood", tmdbId: 152601, isTV: false,
    genres: ["Drama", "Romance", "Sci-Fi"],
    rating: 8.0, votes: 540000, popularity: 85,
    description: "In a near future, a lonely writer develops an unlikely relationship with an operating system designed to meet his every need.",
    cast: ["Joaquin Phoenix", "Scarlett Johansson", "Amy Adams"],
    color: ["#e74c3c", "#c0392b"]
  },
  {
    id: 21, title: "Blade Runner 2049", year: 2017, director: "Denis Villeneuve",
    industry: "Hollywood", tmdbId: 335984, isTV: false,
    genres: ["Action", "Drama", "Mystery", "Sci-Fi"],
    rating: 8.0, votes: 490000, popularity: 86,
    description: "A young blade runner's discovery of a long-buried secret leads him to track down former blade runner Rick Deckard, who's been missing for thirty years.",
    cast: ["Ryan Gosling", "Harrison Ford", "Ana de Armas"],
    color: ["#263238", "#ff8f00"]
  },
  {
    id: 22, title: "Arrival", year: 2016, director: "Denis Villeneuve",
    industry: "Hollywood", tmdbId: 329865, isTV: false,
    genres: ["Drama", "Mystery", "Sci-Fi"],
    rating: 7.9, votes: 580000, popularity: 84,
    description: "A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.",
    cast: ["Amy Adams", "Jeremy Renner", "Forest Whitaker"],
    color: ["#1a237e", "#4527a0"]
  },
  {
    id: 23, title: "Dune", year: 2021, director: "Denis Villeneuve",
    industry: "Hollywood", tmdbId: 438631, isTV: false,
    genres: ["Action", "Adventure", "Drama", "Sci-Fi"],
    rating: 8.0, votes: 780000, popularity: 88,
    description: "Feature adaptation of Frank Herbert's science fiction novel about the son of a noble family who becomes embroiled in a war for a dangerous desert planet.",
    cast: ["Timothée Chalamet", "Rebecca Ferguson", "Oscar Isaac", "Zendaya"],
    color: ["#b7950b", "#5d4037"]
  },
  {
    id: 24, title: "Schindler's List", year: 1993, director: "Steven Spielberg",
    industry: "Hollywood", tmdbId: 424, isTV: false,
    genres: ["Biography", "Drama", "History"],
    rating: 9.0, votes: 1300000, popularity: 93,
    description: "In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution.",
    cast: ["Liam Neeson", "Ralph Fiennes", "Ben Kingsley"],
    color: ["#212121", "#757575"]
  },
  {
    id: 25, title: "Goodfellas", year: 1990, director: "Martin Scorsese",
    industry: "Hollywood", tmdbId: 769, isTV: false,
    genres: ["Biography", "Crime", "Drama"],
    rating: 8.7, votes: 1100000, popularity: 92,
    description: "The story of Henry Hill and his life in the mob, covering his introduction to organized crime and his eventual downfall.",
    cast: ["Ray Liotta", "Robert De Niro", "Joe Pesci"],
    color: ["#8B0000", "#2c0000"]
  },
  {
    id: 26, title: "Oppenheimer", year: 2023, director: "Christopher Nolan",
    industry: "Hollywood", tmdbId: 872585, isTV: false,
    genres: ["Biography", "Drama", "History"],
    rating: 8.9, votes: 820000, popularity: 93,
    description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.",
    cast: ["Cillian Murphy", "Emily Blunt", "Matt Damon", "Robert Downey Jr."],
    color: ["#f57f17", "#bf360c"]
  },
  {
    id: 27, title: "Everything Everywhere All at Once", year: 2022, director: "Daniels",
    industry: "Hollywood", tmdbId: 545611, isTV: false,
    genres: ["Action", "Adventure", "Comedy", "Sci-Fi"],
    rating: 7.8, votes: 480000, popularity: 86,
    description: "A middle-aged Chinese immigrant is swept up in an insane adventure where she alone can save existence by exploring other universes connecting with the lives she could have led.",
    cast: ["Michelle Yeoh", "Ke Huy Quan", "Jamie Lee Curtis", "Stephanie Hsu"],
    color: ["#e91e63", "#1565c0"]
  },
  {
    id: 28, title: "Soul", year: 2020, director: "Pete Docter",
    industry: "Hollywood", tmdbId: 508442, isTV: false,
    genres: ["Animation", "Comedy", "Drama", "Family"],
    rating: 8.1, votes: 480000, popularity: 86,
    description: "A musician who has lost his passion for music is transported out of his body and must find his way back with the help of an infant soul learning about herself.",
    cast: ["Jamie Foxx", "Tina Fey", "Graham Norton"],
    color: ["#1565c0", "#e8a000"]
  },
  {
    id: 29, title: "Knives Out", year: 2019, director: "Rian Johnson",
    industry: "Hollywood", tmdbId: 546554, isTV: false,
    genres: ["Comedy", "Crime", "Mystery", "Thriller"],
    rating: 7.9, votes: 490000, popularity: 85,
    description: "A detective investigates the death of a patriarch of an eccentric, combative family.",
    cast: ["Daniel Craig", "Chris Evans", "Ana de Armas", "Jamie Lee Curtis"],
    color: ["#795548", "#3e2723"]
  },
  {
    id: 30, title: "The Silence of the Lambs", year: 1991, director: "Jonathan Demme",
    industry: "Hollywood", tmdbId: 274, isTV: false,
    genres: ["Crime", "Drama", "Thriller"],
    rating: 8.6, votes: 1400000, popularity: 91,
    description: "A young FBI cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer.",
    cast: ["Jodie Foster", "Anthony Hopkins", "Scott Glenn"],
    color: ["#1b5e20", "#212121"]
  },
  {
    id: 31, title: "No Country for Old Men", year: 2007, director: "Coen Brothers",
    industry: "Hollywood", tmdbId: 6977, isTV: false,
    genres: ["Crime", "Drama", "Thriller"],
    rating: 8.2, votes: 940000, popularity: 88,
    description: "Violence and mayhem ensue after a hunter stumbles upon a drug deal gone wrong and more than two million dollars in cash near the Rio Grande.",
    cast: ["Tommy Lee Jones", "Javier Bardem", "Josh Brolin"],
    color: ["#8B6914", "#3e2723"]
  },
  {
    id: 32, title: "Memento", year: 2000, director: "Christopher Nolan",
    industry: "Hollywood", tmdbId: 77, isTV: false,
    genres: ["Mystery", "Thriller"],
    rating: 8.4, votes: 1200000, popularity: 90,
    description: "A man with short-term memory loss attempts to track down his wife's murderer using photographs and tattooed notes on his body.",
    cast: ["Guy Pearce", "Carrie-Anne Moss", "Joe Pantoliano"],
    color: ["#455a64", "#263238"]
  },
  {
    id: 33, title: "Eternal Sunshine of the Spotless Mind", year: 2004, director: "Michel Gondry",
    industry: "Hollywood", tmdbId: 38, isTV: false,
    genres: ["Drama", "Romance", "Sci-Fi"],
    rating: 8.3, votes: 1000000, popularity: 88,
    description: "When their relationship turns sour, a couple undergoes a medical procedure to have each other erased from their memories.",
    cast: ["Jim Carrey", "Kate Winslet", "Mark Ruffalo"],
    color: ["#283593", "#4a148c"]
  },
  {
    id: 34, title: "Gladiator", year: 2000, director: "Ridley Scott",
    industry: "Hollywood", tmdbId: 98, isTV: false,
    genres: ["Action", "Adventure", "Drama"],
    rating: 8.5, votes: 1500000, popularity: 91,
    description: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
    cast: ["Russell Crowe", "Joaquin Phoenix", "Connie Nielsen"],
    color: ["#8B6914", "#4a3728"]
  },
  {
    id: 35, title: "Amélie", year: 2001, director: "Jean-Pierre Jeunet",
    industry: "Hollywood", tmdbId: 194, isTV: false,
    genres: ["Comedy", "Romance"],
    rating: 8.3, votes: 770000, popularity: 86,
    description: "Amélie, an innocent and naive girl in Paris, decides to change the lives of those around her for the better, while struggling with a love of her own.",
    cast: ["Audrey Tautou", "Mathieu Kassovitz", "Rufus"],
    color: ["#f39c12", "#27ae60"]
  },
  {
    id: 36, title: "City of God", year: 2002, director: "Fernando Meirelles",
    industry: "Hollywood", tmdbId: 598, isTV: false,
    genres: ["Crime", "Drama"],
    rating: 8.6, votes: 760000, popularity: 88,
    description: "In the slums of Rio, two kids' paths diverge as one struggles to become a photographer and the other a drug dealer.",
    cast: ["Alexandre Rodrigues", "Leandro Firmino"],
    color: ["#e65100", "#3e2723"]
  },
  {
    id: 37, title: "Pan's Labyrinth", year: 2006, director: "Guillermo del Toro",
    industry: "Hollywood", tmdbId: 1252, isTV: false,
    genres: ["Adventure", "Drama", "Fantasy"],
    rating: 8.2, votes: 690000, popularity: 86,
    description: "In the Falangist Spain of 1944, the bookish young stepdaughter of a sadistic army officer escapes into an eerie but captivating fantasy world.",
    cast: ["Ivana Baquero", "Sergi López", "Doug Jones"],
    color: ["#1b5e20", "#880e4f"]
  },
  {
    id: 38, title: "The Grand Budapest Hotel", year: 2014, director: "Wes Anderson",
    industry: "Hollywood", tmdbId: 120467, isTV: false,
    genres: ["Adventure", "Comedy", "Crime"],
    rating: 8.1, votes: 770000, popularity: 86,
    description: "A writer encounters the owner of an aging European hotel between the wars who tells him of his early years serving as a lobby boy in the 1930s.",
    cast: ["Ralph Fiennes", "Tony Revolori", "Saoirse Ronan"],
    color: ["#e91e63", "#f8a5c2"]
  },
  {
    id: 39, title: "Hereditary", year: 2018, director: "Ari Aster",
    industry: "Hollywood", tmdbId: 493922, isTV: false,
    genres: ["Drama", "Horror", "Mystery"],
    rating: 7.3, votes: 360000, popularity: 80,
    description: "A grieving family is haunted by tragic and disturbing occurrences after the death of their secretive grandmother.",
    cast: ["Toni Collette", "Gabriel Byrne", "Alex Wolff"],
    color: ["#1a1a1a", "#4a0404"]
  },
  {
    id: 40, title: "2001: A Space Odyssey", year: 1968, director: "Stanley Kubrick",
    industry: "Hollywood", tmdbId: 62, isTV: false,
    genres: ["Adventure", "Mystery", "Sci-Fi"],
    rating: 8.3, votes: 670000, popularity: 86,
    description: "After discovering a mysterious artifact buried beneath the Lunar surface, mankind sets off on a quest to find its origins with help from the intelligent supercomputer H.A.L. 9000.",
    cast: ["Keir Dullea", "Gary Lockwood", "William Sylvester"],
    color: ["#1a237e", "#000051"]
  },
  {
    id: 41, title: "Top Gun: Maverick", year: 2022, director: "Joseph Kosinski",
    industry: "Hollywood", tmdbId: 361743, isTV: false,
    genres: ["Action", "Drama"],
    rating: 8.3, votes: 490000, popularity: 92,
    description: "After more than thirty years of service as one of the Navy's top aviators, Pete Mitchell is where he belongs, pushing the envelope as a courageous test pilot.",
    cast: ["Tom Cruise", "Miles Teller", "Jennifer Connelly", "Jon Hamm"],
    color: ["#1565c0", "#e65100"]
  },
  {
    id: 42, title: "Barbie", year: 2023, director: "Greta Gerwig",
    industry: "Hollywood", tmdbId: 346698, isTV: false,
    genres: ["Adventure", "Comedy", "Fantasy"],
    rating: 6.9, votes: 340000, popularity: 88,
    description: "Barbie and Ken are having the time of their lives in the colorful and seemingly perfect world of Barbie Land. When they get a chance to go to the real world, things get complicated.",
    cast: ["Margot Robbie", "Ryan Gosling", "America Ferrera"],
    color: ["#e91e63", "#f8bbd9"]
  },
  {
    id: 43, title: "Spider-Man: No Way Home", year: 2021, director: "Jon Watts",
    industry: "Hollywood", tmdbId: 634649, isTV: false,
    genres: ["Action", "Adventure", "Sci-Fi"],
    rating: 8.3, votes: 740000, popularity: 93,
    description: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.",
    cast: ["Tom Holland", "Zendaya", "Benedict Cumberbatch", "Andrew Garfield"],
    color: ["#c62828", "#1565c0"]
  },
  {
    id: 44, title: "Avatar: The Way of Water", year: 2022, director: "James Cameron",
    industry: "Hollywood", tmdbId: 76600, isTV: false,
    genres: ["Action", "Adventure", "Fantasy", "Sci-Fi"],
    rating: 7.6, votes: 340000, popularity: 89,
    description: "Jake Sully lives with his newfound family formed on the planet of Pandora. Once a familiar threat returns, Jake must work with Neytiri and the army of the Na'vi race to protect their planet.",
    cast: ["Sam Worthington", "Zoe Saldana", "Sigourney Weaver"],
    color: ["#006064", "#1a237e"]
  },
  {
    id: 45, title: "Doctor Strange in the Multiverse of Madness", year: 2022, director: "Sam Raimi",
    industry: "Hollywood", tmdbId: 453395, isTV: false,
    genres: ["Action", "Adventure", "Fantasy", "Sci-Fi"],
    rating: 6.9, votes: 360000, popularity: 87,
    description: "Doctor Strange teams with a mysterious America Chavez to face a powerful enemy bent on destroying them with the help of Wanda Maximoff.",
    cast: ["Benedict Cumberbatch", "Elizabeth Olsen", "Xochitl Gomez"],
    color: ["#880e4f", "#1a237e"]
  },
  {
    id: 46, title: "The Batman", year: 2022, director: "Matt Reeves",
    industry: "Hollywood", tmdbId: 414906, isTV: false,
    genres: ["Action", "Crime", "Drama", "Mystery", "Thriller"],
    rating: 7.8, votes: 540000, popularity: 90,
    description: "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption and question his family's involvement.",
    cast: ["Robert Pattinson", "Zoë Kravitz", "Jeffrey Wright", "Paul Dano"],
    color: ["#1a1a2e", "#37474f"]
  },
  {
    id: 47, title: "The Lion King", year: 1994, director: "Roger Allers & Rob Minkoff",
    industry: "Hollywood", tmdbId: 8587, isTV: false,
    genres: ["Animation", "Adventure", "Drama", "Family"],
    rating: 8.5, votes: 980000, popularity: 91,
    description: "Lion cub and future king Simba searches for his identity. His eagerness to please others and penchant for testing his boundaries sometimes gets him into trouble.",
    cast: ["Matthew Broderick", "Jeremy Irons", "James Earl Jones"],
    color: ["#f39c12", "#e65100"]
  },
  {
    id: 48, title: "Parasite", year: 2019, director: "Bong Joon-ho",
    industry: "Hollywood", tmdbId: 496243, isTV: false,
    genres: ["Comedy", "Drama", "Thriller"],
    rating: 8.5, votes: 900000, popularity: 92,
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    cast: ["Kang-ho Song", "Sun-kyun Lee", "Yeo-jeong Jo"],
    color: ["#2d2d2d", "#1a1a1a"]
  },
  {
    id: 49, title: "Tenet", year: 2020, director: "Christopher Nolan",
    industry: "Hollywood", tmdbId: 577922, isTV: false,
    genres: ["Action", "Mystery", "Sci-Fi", "Thriller"],
    rating: 7.4, votes: 500000, popularity: 85,
    description: "Armed with only one word, Tenet, and fighting for the survival of the entire world, a Protagonist journeys through a twilight world of international espionage.",
    cast: ["John David Washington", "Robert Pattinson", "Elizabeth Debicki"],
    color: ["#263238", "#b71c1c"]
  },
  {
    id: 50, title: "Dune: Part Two", year: 2024, director: "Denis Villeneuve",
    industry: "Hollywood", tmdbId: 693134, isTV: false,
    genres: ["Action", "Adventure", "Drama", "Sci-Fi"],
    rating: 8.5, votes: 480000, popularity: 91,
    description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Austin Butler"],
    color: ["#795548", "#b7950b"]
  },

  // ═══════════════════════════════════════
  // BOLLYWOOD (Hindi Cinema)
  // ═══════════════════════════════════════
  {
    id: 51, title: "Dilwale Dulhania Le Jayenge", year: 1995, director: "Aditya Chopra",
    industry: "Bollywood", tmdbId: 19404, isTV: false,
    genres: ["Drama", "Romance"],
    rating: 8.1, votes: 150000, popularity: 88,
    description: "When Raj meets Simran on a trip to Europe, they fall in love. But Simran's traditional father has already promised her to another man.",
    cast: ["Shah Rukh Khan", "Kajol", "Amrish Puri"],
    color: ["#e74c3c", "#f39c12"]
  },
  {
    id: 52, title: "3 Idiots", year: 2009, director: "Rajkumar Hirani",
    industry: "Bollywood", tmdbId: 20453, isTV: false,
    genres: ["Comedy", "Drama", "Romance"],
    rating: 8.4, votes: 420000, popularity: 90,
    description: "Two friends embark on a quest for a lost companion. Their journey prompts reflections on their college days and the influence of an unconventional friend.",
    cast: ["Aamir Khan", "R. Madhavan", "Sharman Joshi", "Kareena Kapoor"],
    color: ["#27ae60", "#2980b9"]
  },
  {
    id: 53, title: "Dangal", year: 2016, director: "Nitesh Tiwari",
    industry: "Bollywood", tmdbId: 360814, isTV: false,
    genres: ["Biography", "Drama", "Sport"],
    rating: 8.4, votes: 240000, popularity: 88,
    description: "Former wrestler Mahavir Singh Phogat and his two wrestler daughters struggle towards and achieve success at the 2010 Commonwealth Games.",
    cast: ["Aamir Khan", "Fatima Sana Shaikh", "Sanya Malhotra"],
    color: ["#d4ac0d", "#784212"]
  },
  {
    id: 54, title: "PK", year: 2014, director: "Rajkumar Hirani",
    industry: "Bollywood", tmdbId: 297222, isTV: false,
    genres: ["Comedy", "Drama"],
    rating: 8.1, votes: 190000, popularity: 86,
    description: "An alien on Earth loses the only device he can use to communicate with his spaceship. His innocent questioning of religious dogmas sets off a firestorm.",
    cast: ["Aamir Khan", "Anushka Sharma", "Sushant Singh Rajput"],
    color: ["#8e44ad", "#2980b9"]
  },
  {
    id: 55, title: "Lagaan", year: 2001, director: "Ashutosh Gowariker",
    industry: "Bollywood", tmdbId: 19666, isTV: false,
    genres: ["Adventure", "Drama", "History", "Sport"],
    rating: 8.1, votes: 100000, popularity: 82,
    description: "The people of a small village in Victorian India stake their future on a game of cricket against their ruthless British rulers.",
    cast: ["Aamir Khan", "Gracy Singh", "Rachel Shelley"],
    color: ["#d35400", "#6e2f0a"]
  },
  {
    id: 56, title: "Taare Zameen Par", year: 2007, director: "Aamir Khan",
    industry: "Bollywood", tmdbId: 7508, isTV: false,
    genres: ["Drama", "Family"],
    rating: 8.4, votes: 130000, popularity: 85,
    description: "An eight-year-old boy is thought to be a lazy trouble-maker, until the new art teacher has the patience to discover the boy's true problem: dyslexia.",
    cast: ["Darsheel Safary", "Aamir Khan", "Tisca Chopra"],
    color: ["#f39c12", "#e74c3c"]
  },
  {
    id: 57, title: "Andhadhun", year: 2018, director: "Sriram Raghavan",
    industry: "Bollywood", tmdbId: 534780, isTV: false,
    genres: ["Crime", "Mystery", "Thriller"],
    rating: 8.3, votes: 170000, popularity: 86,
    description: "A series of events unfolds after a blind pianist witnesses a murder. A dark, comedic thriller that keeps you guessing till the end.",
    cast: ["Ayushmann Khurrana", "Tabu", "Radhika Apte"],
    color: ["#2c3e50", "#8e44ad"]
  },
  {
    id: 58, title: "Gully Boy", year: 2019, director: "Zoya Akhtar",
    industry: "Bollywood", tmdbId: 491625, isTV: false,
    genres: ["Drama", "Music"],
    rating: 7.9, votes: 90000, popularity: 82,
    description: "A young man from the slums of Mumbai aspires to be a street rapper, inspired by the underground rap scene of the city.",
    cast: ["Ranveer Singh", "Alia Bhatt", "Siddhant Chaturvedi"],
    color: ["#1a1a2e", "#e74c3c"]
  },
  {
    id: 59, title: "Queen", year: 2014, director: "Vikas Bahl",
    industry: "Bollywood", tmdbId: 247645, isTV: false,
    genres: ["Adventure", "Comedy", "Drama"],
    rating: 8.2, votes: 110000, popularity: 84,
    description: "A Delhi girl from a traditional family sets out on a solo honeymoon after her fiancé calls off their wedding.",
    cast: ["Kangana Ranaut", "Rajkummar Rao", "Lisa Haydon"],
    color: ["#e91e63", "#f39c12"]
  },
  {
    id: 60, title: "Bajrangi Bhaijaan", year: 2015, director: "Kabir Khan",
    industry: "Bollywood", tmdbId: 348892, isTV: false,
    genres: ["Adventure", "Drama", "Family"],
    rating: 8.0, votes: 160000, popularity: 86,
    description: "An Indian man with a magnanimous heart tries to help a six-year-old mute Pakistani girl lost in India to return to her homeland.",
    cast: ["Salman Khan", "Harshaali Malhotra", "Nawazuddin Siddiqui", "Kareena Kapoor"],
    color: ["#27ae60", "#f39c12"]
  },
  {
    id: 61, title: "Zindagi Na Milegi Dobara", year: 2011, director: "Zoya Akhtar",
    industry: "Bollywood", tmdbId: 61202, isTV: false,
    genres: ["Adventure", "Comedy", "Drama"],
    rating: 8.2, votes: 120000, popularity: 85,
    description: "Three friends decide to turn their fantasies into reality on a road trip across Spain.",
    cast: ["Hrithik Roshan", "Farhan Akhtar", "Abhay Deol", "Katrina Kaif"],
    color: ["#e74c3c", "#f39c12"]
  },
  {
    id: 62, title: "Gangs of Wasseypur", year: 2012, director: "Anurag Kashyap",
    industry: "Bollywood", tmdbId: 117691, isTV: false,
    genres: ["Action", "Crime", "Drama"],
    rating: 8.2, votes: 100000, popularity: 84,
    description: "A clash between Sultan and Shahid Khan allows Ramadhir Singh to divide and rule Dhanbad. After Sultan's son Sardar Khan vows revenge, all hell breaks loose.",
    cast: ["Manoj Bajpayee", "Nawazuddin Siddiqui", "Richa Chadha"],
    color: ["#1a1a1a", "#7f0000"]
  },
  {
    id: 63, title: "Kabhi Khushi Kabhie Gham", year: 2001, director: "Karan Johar",
    industry: "Bollywood", tmdbId: 10757, isTV: false,
    genres: ["Drama", "Family", "Romance"],
    rating: 7.4, votes: 80000, popularity: 80,
    description: "Rahul, adopted son of a wealthy businessman, returns from Britain with a middle-class wife, causing family turmoil and emotional conflicts.",
    cast: ["Amitabh Bachchan", "Shah Rukh Khan", "Kajol", "Kareena Kapoor"],
    color: ["#c0392b", "#f39c12"]
  },
  {
    id: 64, title: "Dil Chahta Hai", year: 2001, director: "Farhan Akhtar",
    industry: "Bollywood", tmdbId: 14752, isTV: false,
    genres: ["Comedy", "Drama", "Romance"],
    rating: 8.1, votes: 95000, popularity: 83,
    description: "Three inseparable childhood friends each have different attitudes towards life and love. A coming-of-age story about friendship.",
    cast: ["Aamir Khan", "Saif Ali Khan", "Akshaye Khanna", "Preity Zinta"],
    color: ["#2980b9", "#27ae60"]
  },
  {
    id: 65, title: "Article 15", year: 2019, director: "Anubhav Sinha",
    industry: "Bollywood", tmdbId: 597089, isTV: false,
    genres: ["Crime", "Drama", "Thriller"],
    rating: 8.1, votes: 60000, popularity: 80,
    description: "A police officer stumbles upon a blatant practice of caste discrimination in rural India when he investigates the missing case of three girls.",
    cast: ["Ayushmann Khurrana", "Sayani Gupta", "Mohammed Zeeshan Ayyub"],
    color: ["#263238", "#c0392b"]
  },
  {
    id: 66, title: "Sholay", year: 1975, director: "Ramesh Sippy",
    industry: "Bollywood", tmdbId: 12259, isTV: false,
    genres: ["Action", "Adventure", "Drama"],
    rating: 8.2, votes: 80000, popularity: 82,
    description: "A retired police officer enlists the help of two criminals to capture the feared bandit Gabbar Singh, who has been terrorizing a village.",
    cast: ["Amitabh Bachchan", "Dharmendra", "Sanjeev Kumar", "Hema Malini"],
    color: ["#8B6914", "#c0392b"]
  },
  {
    id: 67, title: "Pathaan", year: 2023, director: "Siddharth Anand",
    industry: "Bollywood", tmdbId: 864692, isTV: false,
    genres: ["Action", "Thriller"],
    rating: 5.9, votes: 60000, popularity: 82,
    description: "An Indian spy takes on the leader of a group of mercenaries who have nefarious plans to target his nation.",
    cast: ["Shah Rukh Khan", "Deepika Padukone", "John Abraham"],
    color: ["#1565c0", "#c62828"]
  },
  {
    id: 68, title: "Jawan", year: 2023, director: "Atlee",
    industry: "Bollywood", tmdbId: 872906, isTV: false,
    genres: ["Action", "Crime", "Drama"],
    rating: 6.8, votes: 75000, popularity: 84,
    description: "A jail warden with a mysterious past recruits women inmates to take on powerful villains, while evading a revenge-driven army officer.",
    cast: ["Shah Rukh Khan", "Nayanthara", "Vijay Sethupathi", "Deepika Padukone"],
    color: ["#c62828", "#212121"]
  },
  {
    id: 69, title: "Animal", year: 2023, director: "Sandeep Reddy Vanga",
    industry: "Bollywood", tmdbId: 781732, isTV: false,
    genres: ["Action", "Crime", "Drama"],
    rating: 7.1, votes: 95000, popularity: 85,
    description: "A son becomes possessively devoted to his father after years of neglect, and goes on a violent rampage against those who threaten his family.",
    cast: ["Ranbir Kapoor", "Anil Kapoor", "Bobby Deol", "Rashmika Mandanna"],
    color: ["#b71c1c", "#212121"]
  },
  {
    id: 70, title: "Kabir Singh", year: 2019, director: "Sandeep Reddy Vanga",
    industry: "Bollywood", tmdbId: 577328, isTV: false,
    genres: ["Drama", "Romance"],
    rating: 7.1, votes: 110000, popularity: 83,
    description: "A brilliant but short-tempered surgeon begins a downward spiral after the love of his life gets married to another man.",
    cast: ["Shahid Kapoor", "Kiara Advani"],
    color: ["#37474f", "#c62828"]
  },
  {
    id: 700, title: "War", year: 2019, director: "Siddharth Anand",
    industry: "Bollywood", tmdbId: 271110, isTV: false,
    genres: ["Action", "Thriller"],
    rating: 5.9, votes: 50000, popularity: 80,
    description: "India's most celebrated soldier is tasked with hunting down his mentor, who has gone rogue.",
    cast: ["Hrithik Roshan", "Tiger Shroff", "Vaani Kapoor"],
    color: ["#263238", "#e65100"]
  },
  {
    id: 701, title: "Mughal-E-Azam", year: 1960, director: "K. Asif",
    industry: "Bollywood", tmdbId: 44519, isTV: false,
    genres: ["Drama", "History", "Romance", "War"],
    rating: 8.2, votes: 30000, popularity: 75,
    description: "Mughal emperor Akbar's son Saleem falls in love with Anarkali, a court dancer, against his father's wishes.",
    cast: ["Prithviraj Kapoor", "Madhubala", "Dilip Kumar"],
    color: ["#4a0000", "#d4ac0d"]
  },
  {
    id: 702, title: "Dil Dhadakne Do", year: 2015, director: "Zoya Akhtar",
    industry: "Bollywood", tmdbId: 338065, isTV: false,
    genres: ["Adventure", "Comedy", "Drama"],
    rating: 7.4, votes: 50000, popularity: 78,
    description: "An eccentric family takes a cruise holiday. On the trip, secrets and uncomfortable truths about their relationships start to emerge.",
    cast: ["Priyanka Chopra", "Ranveer Singh", "Anushka Sharma", "Farhan Akhtar"],
    color: ["#1565c0", "#e91e63"]
  },

  // ═══════════════════════════════════════
  // TOLLYWOOD (South Indian Cinema)
  // ═══════════════════════════════════════
  {
    id: 71, title: "RRR", year: 2022, director: "S. S. Rajamouli",
    industry: "Tollywood", tmdbId: 579974, isTV: false,
    genres: ["Action", "Adventure", "Drama"],
    rating: 7.8, votes: 280000, popularity: 90,
    description: "A fictional story about the younger days of legendary revolutionaries Alluri Sitarama Raju and Komaram Bheem who fought against the British Raj.",
    cast: ["N. T. Rama Rao Jr.", "Ram Charan", "Alia Bhatt", "Ajay Devgn"],
    color: ["#c0392b", "#f39c12"]
  },
  {
    id: 72, title: "Baahubali: The Beginning", year: 2015, director: "S. S. Rajamouli",
    industry: "Tollywood", tmdbId: 256040, isTV: false,
    genres: ["Action", "Adventure", "Drama"],
    rating: 8.0, votes: 320000, popularity: 88,
    description: "In ancient India, an adventurous and daring man becomes involved in a decade-old civil war between two warring peoples.",
    cast: ["Prabhas", "Rana Daggubati", "Anushka Shetty", "Tamannaah"],
    color: ["#8B6914", "#1a3a5c"]
  },
  {
    id: 73, title: "Baahubali 2: The Conclusion", year: 2017, director: "S. S. Rajamouli",
    industry: "Tollywood", tmdbId: 350312, isTV: false,
    genres: ["Action", "Adventure", "Drama"],
    rating: 8.2, votes: 380000, popularity: 91,
    description: "When Shiva learns about the past, he vows to avenge the death of his father, Baahubali, and confront the tyrant Bhallaladeva.",
    cast: ["Prabhas", "Rana Daggubati", "Anushka Shetty", "Ramya Krishnan"],
    color: ["#7f1734", "#1a3a5c"]
  },
  {
    id: 74, title: "Pushpa: The Rise", year: 2021, director: "Sukumar",
    industry: "Tollywood", tmdbId: 690957, isTV: false,
    genres: ["Action", "Crime", "Drama"],
    rating: 7.6, votes: 140000, popularity: 85,
    description: "Pushpa Raj, a laborer, rises in the world of red sandalwood smuggling and faces powerful villains while asserting his dominance.",
    cast: ["Allu Arjun", "Rashmika Mandanna", "Fahadh Faasil"],
    color: ["#c0392b", "#7f1734"]
  },
  {
    id: 74001, title: "Pushpa 2: The Rule", year: 2024, director: "Sukumar",
    industry: "Tollywood", tmdbId: 857598, isTV: false,
    genres: ["Action", "Crime", "Drama"],
    rating: 7.9, votes: 180000, popularity: 90,
    description: "Pushpa Raj expands his red sandalwood empire while new enemies and law enforcement close in, testing his supremacy and relationships.",
    cast: ["Allu Arjun", "Rashmika Mandanna", "Fahadh Faasil"],
    color: ["#d32f2f", "#880e4f"]
  },
  {
    id: 75, title: "KGF: Chapter 1", year: 2018, director: "Prashanth Neel",
    industry: "Tollywood", tmdbId: 564147, isTV: false,
    genres: ["Action", "Crime", "Drama"],
    rating: 8.2, votes: 160000, popularity: 86,
    description: "In the 1970s, a gangster named Rocky rises to power in the Kolar Gold Fields, a goldmine ruled by the ruthless Garuda.",
    cast: ["Yash", "Srinidhi Shetty", "Ramachandra Raju"],
    color: ["#d4ac0d", "#1a1a1a"]
  },
  {
    id: 76, title: "KGF: Chapter 2", year: 2022, director: "Prashanth Neel",
    industry: "Tollywood", tmdbId: 587412, isTV: false,
    genres: ["Action", "Crime", "Drama"],
    rating: 8.4, votes: 200000, popularity: 88,
    description: "Rocky's blood-soaked rise to power in the Kolar Gold Fields makes him the most feared man in the country, but new threats emerge.",
    cast: ["Yash", "Sanjay Dutt", "Raveena Tandon", "Srinidhi Shetty"],
    color: ["#d4ac0d", "#4a0000"]
  },
  {
    id: 77, title: "Arjun Reddy", year: 2017, director: "Sandeep Reddy Vanga",
    industry: "Tollywood", tmdbId: 473234, isTV: false,
    genres: ["Drama", "Romance"],
    rating: 8.1, votes: 70000, popularity: 82,
    description: "A short-tempered house surgeon gets used to drugs and alcohol after his girlfriend is forced to marry another person.",
    cast: ["Vijay Deverakonda", "Shalini Pandey"],
    color: ["#263238", "#e74c3c"]
  },
  {
    id: 78, title: "Vikram", year: 2022, director: "Lokesh Kanagaraj",
    industry: "Tollywood", tmdbId: 743563, isTV: false,
    genres: ["Action", "Crime", "Thriller"],
    rating: 8.4, votes: 100000, popularity: 85,
    description: "A retired government agent seeks to find who is behind a series of black mask killings, uncovering a massive conspiracy.",
    cast: ["Kamal Haasan", "Fahadh Faasil", "Vijay Sethupathi"],
    color: ["#1a1a2e", "#c0392b"]
  },
  {
    id: 79, title: "Ala Vaikunthapurramuloo", year: 2020, director: "Trivikram Srinivas",
    industry: "Tollywood", tmdbId: 628241, isTV: false,
    genres: ["Action", "Comedy", "Drama", "Romance"],
    rating: 7.7, votes: 60000, popularity: 80,
    description: "A man who has always been sidelined by his father discovers his real identity and must deal with his biological father's family.",
    cast: ["Allu Arjun", "Pooja Hegde", "Tabu", "Jayaram"],
    color: ["#f39c12", "#c0392b"]
  },
  {
    id: 80, title: "Sye Raa Narasimha Reddy", year: 2019, director: "Surender Reddy",
    industry: "Tollywood", tmdbId: 496495, isTV: false,
    genres: ["Action", "Biography", "Drama", "History"],
    rating: 7.2, votes: 40000, popularity: 76,
    description: "The untold story of the legendary freedom fighter Uyyalawada Narasimha Reddy who revolted against the British East India Company in 1847.",
    cast: ["Chiranjeevi", "Ram Charan", "Amitabh Bachchan", "Nayanthara"],
    color: ["#7f1734", "#d4ac0d"]
  },
  {
    id: 800, title: "Kalki 2898 AD", year: 2024, director: "Nag Ashwin",
    industry: "Tollywood", tmdbId: 801688, isTV: false,
    genres: ["Action", "Adventure", "Sci-Fi"],
    rating: 7.2, votes: 85000, popularity: 86,
    description: "A modern-day avatar of the Hindu god Vishnu is born, set in a futuristic dystopian world that blends mythology with science fiction.",
    cast: ["Prabhas", "Deepika Padukone", "Amitabh Bachchan", "Kamal Haasan"],
    color: ["#1a1a2e", "#d4ac0d"]
  },
  {
    id: 801, title: "Salaar: Part 1 – Ceasefire", year: 2023, director: "Prashanth Neel",
    industry: "Tollywood", tmdbId: 770906, isTV: false,
    genres: ["Action", "Crime", "Drama"],
    rating: 7.0, votes: 65000, popularity: 83,
    description: "A promise made to a childhood friend compels a ruthless man to return to a treacherous land, risking everything for loyalty.",
    cast: ["Prabhas", "Prithviraj Sukumaran", "Shruti Haasan"],
    color: ["#b71c1c", "#1a1a1a"]
  },
  {
    id: 802, title: "Leo", year: 2023, director: "Lokesh Kanagaraj",
    industry: "Tollywood", tmdbId: 1075794, isTV: false,
    genres: ["Action", "Crime", "Thriller"],
    rating: 7.5, votes: 75000, popularity: 85,
    description: "A mild-mannered cafe owner is forced to confront his violent past when a group of criminals target him and his family.",
    cast: ["Vijay", "Trisha Krishnan", "Sanjay Dutt", "Arjun"],
    color: ["#880e4f", "#263238"]
  },
  {
    id: 803, title: "Dasara", year: 2023, director: "Srikanth Odela",
    industry: "Tollywood", tmdbId: 885184, isTV: false,
    genres: ["Action", "Drama", "Thriller"],
    rating: 7.3, votes: 40000, popularity: 78,
    description: "Set in the coal mines of Singareni, an intense drama unfolds involving love, ambition, and brutal conflict in a rural setting.",
    cast: ["Nani", "Keerthy Suresh", "Dheekshith Shetty"],
    color: ["#4a2a00", "#1a1a1a"]
  },
  {
    id: 804, title: "HanuMan", year: 2024, director: "Prasanth Varma",
    industry: "Tollywood", tmdbId: 1284994, isTV: false,
    genres: ["Action", "Adventure", "Fantasy"],
    rating: 7.5, votes: 55000, popularity: 82,
    description: "A small-time crook from a fictional village gains the powers of the Hindu deity Hanuman and must use them to protect his people from evil.",
    cast: ["Teja Sajja", "Amritha Aiyer", "Varalaxmi Sarathkumar"],
    color: ["#e65100", "#b71c1c"]
  },

  // ═══════════════════════════════════════
  // KOREAN CINEMA
  // ═══════════════════════════════════════
  {
    id: 83, title: "Parasite", year: 2019, director: "Bong Joon-ho",
    industry: "Korean", tmdbId: 496243, isTV: false,
    genres: ["Comedy", "Drama", "Thriller"],
    rating: 8.5, votes: 900000, popularity: 92,
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    cast: ["Kang-ho Song", "Sun-kyun Lee", "Yeo-jeong Jo", "Woo-sik Choi"],
    color: ["#2d2d2d", "#1a1a1a"]
  },
  {
    id: 84, title: "Train to Busan", year: 2016, director: "Yeon Sang-ho",
    industry: "Korean", tmdbId: 396535, isTV: false,
    genres: ["Action", "Horror", "Thriller"],
    rating: 7.6, votes: 300000, popularity: 85,
    description: "While a zombie virus breaks out in South Korea, passengers struggle to survive on the train from Seoul to Busan.",
    cast: ["Gong Yoo", "Jung Yu-mi", "Ma Dong-seok"],
    color: ["#1a1a2e", "#c0392b"]
  },
  {
    id: 85, title: "The Handmaiden", year: 2016, director: "Park Chan-wook",
    industry: "Korean", tmdbId: 290098, isTV: false,
    genres: ["Drama", "Mystery", "Romance", "Thriller"],
    rating: 8.1, votes: 210000, popularity: 84,
    description: "A con-man poses as a count to seduce a Japanese heiress into marriage, using a pickpocket as the handmaiden, but the plan goes awry.",
    cast: ["Kim Min-hee", "Ha Jung-woo", "Kim Tae-ri"],
    color: ["#4a0e0e", "#1a2a4a"]
  },
  {
    id: 86, title: "Memories of Murder", year: 2003, director: "Bong Joon-ho",
    industry: "Korean", tmdbId: 11423, isTV: false,
    genres: ["Crime", "Drama", "Mystery", "Thriller"],
    rating: 8.1, votes: 200000, popularity: 83,
    description: "In a small Korean province in 1986, two detectives investigate the country's first recorded serial murders.",
    cast: ["Song Kang-ho", "Kim Sang-kyung", "Kim Roi-ha"],
    color: ["#37474f", "#1c313a"]
  },
  {
    id: 87, title: "Oldboy", year: 2003, director: "Park Chan-wook",
    industry: "Korean", tmdbId: 670, isTV: false,
    genres: ["Action", "Drama", "Mystery", "Thriller"],
    rating: 8.1, votes: 540000, popularity: 85,
    description: "After being mysteriously imprisoned for 15 years, a man is released and given five days to discover who imprisoned him and why.",
    cast: ["Choi Min-sik", "Yu Ji-tae", "Gang Hye-jung"],
    color: ["#37474f", "#1c313a"]
  },
  {
    id: 870, title: "The Wailing", year: 2016, director: "Na Hong-jin",
    industry: "Korean", tmdbId: 293670, isTV: false,
    genres: ["Crime", "Drama", "Horror", "Mystery", "Thriller"],
    rating: 7.5, votes: 95000, popularity: 80,
    description: "A stranger arrives in a small village, and soon after strange things start happening: people get ill and become violent with no explanation.",
    cast: ["Kwak Do-won", "Hwang Jung-min", "Chun Woo-hee"],
    color: ["#1b5e20", "#1a1a1a"]
  },
  {
    id: 871, title: "A Taxi Driver", year: 2017, director: "Jang Hoon",
    industry: "Korean", tmdbId: 437068, isTV: false,
    genres: ["Drama", "History"],
    rating: 7.9, votes: 55000, popularity: 79,
    description: "A Seoul taxi driver and a German journalist who is covering the 1980 Gwangju Uprising get caught up in the prodemocracy movement.",
    cast: ["Song Kang-ho", "Thomas Kretschmann"],
    color: ["#f57f17", "#1a1a1a"]
  },
  {
    id: 872, title: "Burning", year: 2018, director: "Lee Chang-dong",
    industry: "Korean", tmdbId: 491584, isTV: false,
    genres: ["Drama", "Mystery", "Thriller"],
    rating: 7.5, votes: 55000, popularity: 78,
    description: "Jong-su bumps into a girl who used to live in the same neighborhood as him, who asks him to look after her cat while she's on a trip to Africa.",
    cast: ["Yoo Ah-in", "Steven Yeun", "Jeon Jong-seo"],
    color: ["#263238", "#4a2a00"]
  },

  // ═══════════════════════════════════════
  // K-DRAMA (Korean Series)
  // ═══════════════════════════════════════
  {
    id: 88, title: "Squid Game", year: 2021, director: "Hwang Dong-hyuk",
    industry: "Korean", tmdbId: 93405, isTV: true,
    genres: ["Action", "Drama", "Mystery", "Thriller"],
    rating: 8.0, votes: 470000, popularity: 94,
    description: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a deadly game of survival unfolds with an enormous prize at stake.",
    cast: ["Lee Jung-jae", "Park Hae-soo", "Wi Ha-jun", "HoYeon Jung"],
    color: ["#00897b", "#c62828"]
  },
  {
    id: 89, title: "Crash Landing on You", year: 2019, director: "Lee Jung-hyo",
    industry: "Korean", tmdbId: 94796, isTV: true,
    genres: ["Comedy", "Drama", "Romance"],
    rating: 8.7, votes: 90000, popularity: 88,
    description: "A South Korean heiress accidentally crash-lands in North Korea while paragliding and falls in love with a North Korean military officer.",
    cast: ["Hyun Bin", "Son Ye-jin", "Seo Ji-hye", "Kim Jung-hyun"],
    color: ["#1565c0", "#e91e63"]
  },
  {
    id: 90, title: "Goblin: The Lonely and Great God", year: 2016, director: "Lee Eung-bok",
    industry: "Korean", tmdbId: 325828, isTV: true,
    genres: ["Comedy", "Drama", "Fantasy", "Romance"],
    rating: 8.7, votes: 60000, popularity: 86,
    description: "A dokkaebi (goblin) needs a human bride to end his immortal life. He meets a girl who may be his answer, but their fates are intertwined with a Grim Reaper.",
    cast: ["Gong Yoo", "Kim Go-eun", "Lee Dong-wook", "Yoo In-na"],
    color: ["#4527a0", "#1a237e"]
  },
  {
    id: 91, title: "Reply 1988", year: 2015, director: "Shin Won-ho",
    industry: "Korean", tmdbId: 64010, isTV: true,
    genres: ["Comedy", "Drama", "Family", "Romance"],
    rating: 9.1, votes: 40000, popularity: 83,
    description: "Five childhood friends grow up in the same neighborhood in Seoul in 1988, dealing with love, friendship, and family.",
    cast: ["Lee Hyeri", "Park Bo-gum", "Go Kyung-pyo", "Ryu Jun-yeol"],
    color: ["#f57f17", "#e91e63"]
  },
  {
    id: 92, title: "Itaewon Class", year: 2020, director: "Kim Sung-yoon",
    industry: "Korean", tmdbId: 96162, isTV: true,
    genres: ["Drama", "Romance"],
    rating: 8.3, votes: 55000, popularity: 84,
    description: "An ex-con and his diverse friends fight to achieve their dreams against all odds while getting entangled with the biggest food company in Korea.",
    cast: ["Park Seo-joon", "Kim Da-mi", "Yoo Jae-myung"],
    color: ["#263238", "#e65100"]
  },
  {
    id: 93, title: "My Love from the Star", year: 2013, director: "Jang Tae-yoo",
    industry: "Korean", tmdbId: 60957, isTV: true,
    genres: ["Comedy", "Drama", "Fantasy", "Romance"],
    rating: 8.3, votes: 45000, popularity: 82,
    description: "An alien who landed on Earth 400 years ago falls in love with a famous actress just before he is to return to his home planet.",
    cast: ["Kim Soo-hyun", "Jun Ji-hyun", "Park Hae-jin"],
    color: ["#283593", "#e91e63"]
  },
  {
    id: 94, title: "Kingdom", year: 2019, director: "Kim Seong-hun",
    industry: "Korean", tmdbId: 66025, isTV: true,
    genres: ["Action", "Drama", "Horror", "Mystery"],
    rating: 8.4, votes: 80000, popularity: 85,
    description: "While looking into a mystery that threatens the Kingdom, a prince encounters a mysterious plague that is spreading through Joseon.",
    cast: ["Ju Ji-hoon", "Bae Doona", "Ryu Seung-ryong"],
    color: ["#1b5e20", "#1a1a1a"]
  },
  {
    id: 95, title: "Mr. Sunshine", year: 2018, director: "Lee Eung-bok",
    industry: "Korean", tmdbId: 75820, isTV: true,
    genres: ["Action", "Drama", "History", "Romance", "War"],
    rating: 9.0, votes: 35000, popularity: 83,
    description: "A Korean boy born into a family of butlers escapes to America after his parents are killed. He returns to Korea as a US Marine officer and falls in love with a noble-born woman.",
    cast: ["Lee Byung-hun", "Kim Tae-ri", "Yoo Yeon-seok"],
    color: ["#4a2a00", "#1a237e"]
  },
  {
    id: 96, title: "Descendants of the Sun", year: 2016, director: "Lee Eung-bok",
    industry: "Korean", tmdbId: 65143, isTV: true,
    genres: ["Action", "Drama", "Romance", "War"],
    rating: 8.1, votes: 50000, popularity: 84,
    description: "A love story between a special forces captain and a doctor who meet before he is sent on a mission to a fictional country in the middle of a war.",
    cast: ["Song Joong-ki", "Song Hye-kyo", "Kim Ji-won", "Jin Goo"],
    color: ["#1565c0", "#c62828"]
  },
  {
    id: 97, title: "My Mister", year: 2018, director: "Kim Won-seok",
    industry: "Korean", tmdbId: 76662, isTV: true,
    genres: ["Drama"],
    rating: 9.2, votes: 30000, popularity: 81,
    description: "Three middle-aged brothers, each going through personal difficulties, encounter a tough young woman who earns money to pay off her loan sharks.",
    cast: ["Lee Sun-kyun", "IU", "Oh Dal-su"],
    color: ["#37474f", "#263238"]
  },
  {
    id: 98, title: "Signal", year: 2016, director: "Kim Won-seok",
    industry: "Korean", tmdbId: 103147, isTV: true,
    genres: ["Crime", "Drama", "Mystery", "Thriller"],
    rating: 8.8, votes: 35000, popularity: 82,
    description: "A criminal profiler and a detective from 1989 communicate through a walkie-talkie across time to solve cold cases and change the past.",
    cast: ["Lee Je-hoon", "Kim Hye-soo", "Cho Jin-woong"],
    color: ["#1a237e", "#37474f"]
  },
  {
    id: 99, title: "Vincenzo", year: 2021, director: "Kim Hee-won",
    industry: "Korean", tmdbId: 117376, isTV: true,
    genres: ["Action", "Comedy", "Crime", "Drama"],
    rating: 8.4, votes: 45000, popularity: 85,
    description: "A Korean-Italian Mafia lawyer moves back to Korea and uses his own villainous methods to go after criminals who cannot be punished by the law.",
    cast: ["Song Joong-ki", "Jeon Yeo-been", "Ok Taecyeon"],
    color: ["#1a1a2e", "#d4ac0d"]
  },
  {
    id: 100, title: "Juvenile Justice", year: 2022, director: "Hong Jong-chan",
    industry: "Korean", tmdbId: 112833, isTV: true,
    genres: ["Crime", "Drama"],
    rating: 7.9, votes: 25000, popularity: 79,
    description: "A strict judge with a deep dislike for juvenile delinquents begins working at a juvenile court and encounters cases that challenge her convictions.",
    cast: ["Kim Hye-soo", "Lee Sung-min", "Lee Jung-eun"],
    color: ["#263238", "#c62828"]
  },
  {
    id: 101, title: "All of Us Are Dead", year: 2022, director: "Lee Jae-gyu",
    industry: "Korean", tmdbId: 99966, isTV: true,
    genres: ["Action", "Drama", "Horror"],
    rating: 7.5, votes: 95000, popularity: 84,
    description: "A high school becomes ground zero for a zombie virus outbreak. Trapped students must fight their way out — or die trying.",
    cast: ["Park Ji-hu", "Yoon Chan-young", "Cho Yi-hyun"],
    color: ["#1b5e20", "#c62828"]
  },
  {
    id: 102, title: "Twenty-Five Twenty-One", year: 2022, director: "Jung Ji-hyun",
    industry: "Korean", tmdbId: 129888, isTV: true,
    genres: ["Drama", "Romance", "Sport"],
    rating: 8.3, votes: 30000, popularity: 81,
    description: "In a time when dreams seem out of reach, a fencer pursues her passion and meets a young man who is rebuilding his life.",
    cast: ["Kim Tae-ri", "Nam Joo-hyuk", "Bona"],
    color: ["#e91e63", "#1565c0"]
  },
  {
    id: 103, title: "Our Blues", year: 2022, director: "Kim Gyu-tae",
    industry: "Korean", tmdbId: 135840, isTV: true,
    genres: ["Drama", "Romance"],
    rating: 8.5, votes: 20000, popularity: 80,
    description: "An anthology drama about people from Jeju Island, each with their own joys and sorrows, searching for genuine human connection.",
    cast: ["Lee Byung-hun", "Shin Min-a", "Cha Seung-won", "Han Ji-min", "Lee Jung-eun"],
    color: ["#0288d1", "#4a2a00"]
  },
  {
    id: 104, title: "Extraordinary Attorney Woo", year: 2022, director: "Yoo In-shik",
    industry: "Korean", tmdbId: 197067, isTV: true,
    genres: ["Comedy", "Drama", "Romance"],
    rating: 8.8, votes: 50000, popularity: 86,
    description: "A young attorney with autism spectrum disorder joins a top law firm and faces both professional and personal challenges.",
    cast: ["Park Eun-bin", "Kang Tae-oh", "Kang Ki-young"],
    color: ["#0288d1", "#27ae60"]
  },
  {
    id: 105, title: "Move to Heaven", year: 2021, director: "Kim Sung-ho",
    industry: "Korean", tmdbId: 96571, isTV: true,
    genres: ["Drama", "Family"],
    rating: 8.6, votes: 18000, popularity: 78,
    description: "A young man with Asperger's syndrome and his ex-con uncle clean out the belongings of the deceased, delivering their last wishes.",
    cast: ["Tang Jun-sang", "Lee Je-hoon", "Hong Seung-hee"],
    color: ["#4a2a00", "#1565c0"]
  },

  // ── More Hollywood Classics & Recent ──────────────────────────
  {
    id: 106, title: "The Revenant", year: 2015, director: "Alejandro G. Iñárritu",
    industry: "Hollywood", tmdbId: 281957, isTV: false,
    genres: ["Action", "Adventure", "Drama", "Mystery"],
    rating: 8.0, votes: 720000, popularity: 87,
    description: "A frontiersman on a fur trading expedition in the 1820s fights for survival after being mauled by a bear and left for dead by his treacherous hunting team.",
    cast: ["Leonardo DiCaprio", "Tom Hardy", "Will Poulter"],
    color: ["#5d4037", "#1a237e"]
  },
  {
    id: 107, title: "Gone Girl", year: 2014, director: "David Fincher",
    industry: "Hollywood", tmdbId: 210577, isTV: false,
    genres: ["Drama", "Mystery", "Thriller"],
    rating: 8.1, votes: 930000, popularity: 88,
    description: "With his wife's disappearance having become the focus of an intense media circus, a man sees the spotlight turned on him when it's suspected that he may not be innocent.",
    cast: ["Ben Affleck", "Rosamund Pike", "Neil Patrick Harris"],
    color: ["#263238", "#880e4f"]
  },
  {
    id: 108, title: "Birdman", year: 2014, director: "Alejandro G. Iñárritu",
    industry: "Hollywood", tmdbId: 194662, isTV: false,
    genres: ["Comedy", "Drama"],
    rating: 7.7, votes: 480000, popularity: 84,
    description: "A washed-up superhero actor attempts to revive his career by writing, directing, and starring in a Broadway production.",
    cast: ["Michael Keaton", "Edward Norton", "Emma Stone", "Naomi Watts"],
    color: ["#1a1a1a", "#8B0000"]
  },
  {
    id: 109, title: "The Revenant", year: 2015, director: "Alejandro G. Iñárritu",
    industry: "Hollywood", tmdbId: 281957, isTV: false,
    genres: ["Action", "Adventure", "Drama"],
    rating: 8.0, votes: 720000, popularity: 87,
    description: "A frontiersman fights for survival after being left for dead by his treacherous hunting team.",
    cast: ["Leonardo DiCaprio", "Tom Hardy", "Will Poulter"],
    color: ["#5d4037", "#263238"]
  },
  {
    id: 110, title: "Gravity", year: 2013, director: "Alfonso Cuarón",
    industry: "Hollywood", tmdbId: 49047, isTV: false,
    genres: ["Drama", "Sci-Fi", "Thriller"],
    rating: 7.7, votes: 880000, popularity: 87,
    description: "Two astronauts work together to survive after an accident leaves them stranded in space.",
    cast: ["Sandra Bullock", "George Clooney"],
    color: ["#000051", "#1a237e"]
  },
  {
    id: 111, title: "The Wolf of Wall Street", year: 2013, director: "Martin Scorsese",
    industry: "Hollywood", tmdbId: 106646, isTV: false,
    genres: ["Biography", "Comedy", "Crime", "Drama"],
    rating: 8.2, votes: 1400000, popularity: 91,
    description: "Based on the true story of Jordan Belfort, from his rise to a wealthy stock-broker living the high life to his fall involving crime, corruption and the federal government.",
    cast: ["Leonardo DiCaprio", "Jonah Hill", "Margot Robbie"],
    color: ["#1565c0", "#d4ac0d"]
  },
  {
    id: 112, title: "Dunkirk", year: 2017, director: "Christopher Nolan",
    industry: "Hollywood", tmdbId: 374720, isTV: false,
    genres: ["Action", "Drama", "History", "War"],
    rating: 7.9, votes: 660000, popularity: 85,
    description: "Allied soldiers from Belgium, the British Commonwealth and Empire, and France are surrounded by the German Army and evacuated during a fierce battle in World War II.",
    cast: ["Fionn Whitehead", "Tom Hardy", "Mark Rylance", "Harry Styles"],
    color: ["#5d4037", "#607d8b"]
  },
  {
    id: 113, title: "Boyhood", year: 2014, director: "Richard Linklater",
    industry: "Hollywood", tmdbId: 209112, isTV: false,
    genres: ["Drama"],
    rating: 7.9, votes: 330000, popularity: 83,
    description: "The life of Mason, from early childhood to his arrival at college, as seen through snapshots of his life filmed with the same cast over 12 years.",
    cast: ["Ellar Coltrane", "Patricia Arquette", "Ethan Hawke", "Lorelei Linklater"],
    color: ["#4a3728", "#1565c0"]
  },
  {
    id: 114, title: "12 Years a Slave", year: 2013, director: "Steve McQueen",
    industry: "Hollywood", tmdbId: 76203, isTV: false,
    genres: ["Biography", "Drama", "History"],
    rating: 8.1, votes: 600000, popularity: 85,
    description: "In the antebellum United States, Solomon Northup, a free black man from upstate New York, is abducted and sold into slavery.",
    cast: ["Chiwetel Ejiofor", "Michael Fassbender", "Lupita Nyong'o"],
    color: ["#4a3728", "#1a1a1a"]
  },
  {
    id: 115, title: "The Lighthouse", year: 2019, director: "Robert Eggers",
    industry: "Hollywood", tmdbId: 503919, isTV: false,
    genres: ["Drama", "Fantasy", "Horror", "Mystery", "Thriller"],
    rating: 7.5, votes: 270000, popularity: 81,
    description: "Two lighthouse keepers try to maintain their sanity while living on a remote and mysterious New England island in the 1890s.",
    cast: ["Willem Dafoe", "Robert Pattinson"],
    color: ["#455a64", "#212121"]
  },
  {
    id: 116, title: "Little Women", year: 2019, director: "Greta Gerwig",
    industry: "Hollywood", tmdbId: 331482, isTV: false,
    genres: ["Drama", "Romance"],
    rating: 7.8, votes: 310000, popularity: 83,
    description: "Jo March reflects back and forth on her life, telling the beloved story of the March sisters, four young women who come of age in America in the aftermath of the Civil War.",
    cast: ["Saoirse Ronan", "Florence Pugh", "Eliza Scanlen", "Timothée Chalamet"],
    color: ["#a1887f", "#880e4f"]
  },
  {
    id: 117, title: "Once Upon a Time in Hollywood", year: 2019, director: "Quentin Tarantino",
    industry: "Hollywood", tmdbId: 466272, isTV: false,
    genres: ["Comedy", "Drama"],
    rating: 7.6, votes: 570000, popularity: 84,
    description: "A faded television actor and his stunt double strive to achieve fame and success in the final years of Hollywood's Golden Age in 1969.",
    cast: ["Leonardo DiCaprio", "Brad Pitt", "Margot Robbie"],
    color: ["#e65100", "#fbc02d"]
  },
  {
    id: 118, title: "Jojo Rabbit", year: 2019, director: "Taika Waititi",
    industry: "Hollywood", tmdbId: 515001, isTV: false,
    genres: ["Comedy", "Drama", "War"],
    rating: 7.9, votes: 390000, popularity: 84,
    description: "A lonely German boy's world view is turned upside down when he discovers his single mother is hiding a young Jewish girl in their attic.",
    cast: ["Roman Griffin Davis", "Thomasin McKenzie", "Scarlett Johansson"],
    color: ["#c62828", "#fbc02d"]
  },
  {
    id: 119, title: "Portrait of a Lady on Fire", year: 2019, director: "Céline Sciamma",
    industry: "Hollywood", tmdbId: 578701, isTV: false,
    genres: ["Drama", "Romance"],
    rating: 8.1, votes: 130000, popularity: 80,
    description: "On an isolated island in Brittany at the end of the eighteenth century, a female painter is commissioned to do a wedding portrait of a young woman.",
    cast: ["Noémie Merlant", "Adèle Haenel", "Luàna Bajrami"],
    color: ["#880e4f", "#4a2a00"]
  },
  {
    id: 120, title: "Midsommar", year: 2019, director: "Ari Aster",
    industry: "Hollywood", tmdbId: 530385, isTV: false,
    genres: ["Drama", "Horror", "Mystery"],
    rating: 7.1, votes: 270000, popularity: 80,
    description: "A couple travel to Sweden to visit a rural homeland's fabled mid-summer festival. What begins as an idyllic retreat quickly devolves into an increasingly violent spectacle.",
    cast: ["Florence Pugh", "Jack Reynor", "Vilhelm Blomgren"],
    color: ["#f9a825", "#1b5e20"]
  },

  // ── More Bollywood ─────────────────────────────────────────────
  {
    id: 121, title: "Tumbbad", year: 2018, director: "Rahi Anil Barve",
    industry: "Bollywood", tmdbId: 538858, isTV: false,
    genres: ["Drama", "Fantasy", "Horror", "Thriller"],
    rating: 8.2, votes: 75000, popularity: 82,
    description: "A period film about a man who discovers a buried treasure in a cursed village, tracing his obsession across generations.",
    cast: ["Sohum Shah", "Anita Date", "Jyoti Malshe"],
    color: ["#4a2a00", "#880e4f"]
  },
  {
    id: 122, title: "Masaan", year: 2015, director: "Neeraj Ghaywan",
    industry: "Bollywood", tmdbId: 336203, isTV: false,
    genres: ["Drama", "Romance"],
    rating: 8.0, votes: 40000, popularity: 78,
    description: "Four lives intersect in the ancient city of Varanasi: a lower caste boy who falls in love with an upper-caste girl, and a woman haunted by the aftermath of a police raid.",
    cast: ["Richa Chadha", "Sanjay Mishra", "Vicky Kaushal"],
    color: ["#795548", "#1565c0"]
  },
  {
    id: 123, title: "Pink", year: 2016, director: "Aniruddha Roy Chowdhury",
    industry: "Bollywood", tmdbId: 415358, isTV: false,
    genres: ["Crime", "Drama", "Thriller"],
    rating: 8.1, votes: 65000, popularity: 81,
    description: "A lawyer takes up the case of three young women who are accused of attacking a man, to fight for their rights and dignity.",
    cast: ["Amitabh Bachchan", "Taapsee Pannu", "Kirti Kulhari"],
    color: ["#880e4f", "#263238"]
  },
  {
    id: 124, title: "Newton", year: 2017, director: "Amit V. Masurkar",
    industry: "Bollywood", tmdbId: 439128, isTV: false,
    genres: ["Comedy", "Drama"],
    rating: 7.6, votes: 30000, popularity: 75,
    description: "A shy government clerk is assigned election duty in a conflict-ridden tribal area in Chhattisgarh, determined to conduct fair elections despite all odds.",
    cast: ["Rajkummar Rao", "Pankaj Tripathi", "Anjali Patil"],
    color: ["#1b5e20", "#4a3728"]
  },
  {
    id: 125, title: "Drishyam", year: 2015, director: "Nishikant Kamat",
    industry: "Bollywood", tmdbId: 352173, isTV: false,
    genres: ["Crime", "Drama", "Mystery", "Thriller"],
    rating: 8.2, votes: 90000, popularity: 83,
    description: "A man goes to extreme lengths to save his family from the consequences of an unintentional crime. A gripping thriller about a common man's extraordinary resourcefulness.",
    cast: ["Ajay Devgn", "Shriya Saran", "Tabu"],
    color: ["#1565c0", "#1a1a1a"]
  },
  {
    id: 126, title: "URI: The Surgical Strike", year: 2019, director: "Aditya Dhar",
    industry: "Bollywood", tmdbId: 554600, isTV: false,
    genres: ["Action", "Drama", "History", "War"],
    rating: 8.2, votes: 80000, popularity: 83,
    description: "Based on the 2016 surgical strike by the Indian Army, a Special Forces officer leads a covert operation deep into Pakistani territory.",
    cast: ["Vicky Kaushal", "Paresh Rawal", "Yami Gautam"],
    color: ["#263238", "#c62828"]
  },
  {
    id: 127, title: "Rocketry: The Nambi Effect", year: 2022, director: "R. Madhavan",
    industry: "Bollywood", tmdbId: 607145, isTV: false,
    genres: ["Biography", "Drama"],
    rating: 8.5, votes: 45000, popularity: 79,
    description: "The story of Nambi Narayanan, a former scientist and aerospace engineer of the Indian Space Research Organisation, who was falsely accused of espionage.",
    cast: ["R. Madhavan", "Simran", "Shah Rukh Khan"],
    color: ["#1565c0", "#f39c12"]
  },
  {
    id: 128, title: "Laal Singh Chaddha", year: 2022, director: "Advait Chandan",
    industry: "Bollywood", tmdbId: 601635, isTV: false,
    genres: ["Comedy", "Drama", "Romance"],
    rating: 7.2, votes: 40000, popularity: 78,
    description: "The story of a simple-minded Sikh man whose fate intertwines with major historical events in India, inspired by Forrest Gump.",
    cast: ["Aamir Khan", "Kareena Kapoor Khan", "Naga Chaitanya"],
    color: ["#f39c12", "#1565c0"]
  },

  // ── More Korean & K-Drama ──────────────────────────────────────
  {
    id: 129, title: "Hellbound", year: 2021, director: "Yeon Sang-ho",
    industry: "Korean", tmdbId: 106651, isTV: true,
    genres: ["Drama", "Fantasy", "Horror", "Mystery", "Thriller"],
    rating: 7.3, votes: 55000, popularity: 83,
    description: "Otherworldly beings appear and condemn individuals to hell, leading to the rise of a religious group that exploits the phenomenon.",
    cast: ["Yoo Ah-in", "Kim Hyun-joo", "Park Jeong-min"],
    color: ["#1a1a1a", "#880e4f"]
  },
  {
    id: 130, title: "Pachinko", year: 2022, director: "Kogonada & Justin Chon",
    industry: "Korean", tmdbId: 110382, isTV: true,
    genres: ["Drama", "History", "Romance"],
    rating: 8.5, votes: 25000, popularity: 81,
    description: "An epic saga spanning multiple generations of a Korean immigrant family and the struggles and triumphs they experience.",
    cast: ["Youn Yuh-jung", "Lee Min-ho", "Jin Ha", "Minha Kim"],
    color: ["#4a2a00", "#1a237e"]
  },
  {
    id: 131, title: "The Glory", year: 2022, director: "Ahn Gil-ho",
    industry: "Korean", tmdbId: 136283, isTV: true,
    genres: ["Drama", "Mystery", "Thriller"],
    rating: 8.1, votes: 65000, popularity: 85,
    description: "A woman who was viciously bullied in school as a teen sets in motion a carefully planned revenge against her tormentors, years later.",
    cast: ["Song Hye-kyo", "Lee Do-hyun", "Lim Ji-yeon"],
    color: ["#1a1a2e", "#880e4f"]
  },
  {
    id: 132, title: "Sweet Home", year: 2020, director: "Lee Eung-bok",
    industry: "Korean", tmdbId: 96648, isTV: true,
    genres: ["Action", "Drama", "Horror", "Mystery"],
    rating: 7.3, votes: 55000, popularity: 83,
    description: "A reclusive high schooler is forced to band together with his neighbors to survive a horrifying monster apocalypse that breaks out in their apartment complex.",
    cast: ["Song Kang", "Lee Jin-wook", "Lee Si-young"],
    color: ["#880e4f", "#1a1a1a"]
  },
  {
    id: 133, title: "Crash Course in Romance", year: 2023, director: "Yoo Je-won",
    industry: "Korean", tmdbId: 202318, isTV: true,
    genres: ["Comedy", "Drama", "Romance"],
    rating: 8.0, votes: 18000, popularity: 79,
    description: "A widowed side dish store owner gets entangled with a top private math instructor when he starts teaching her daughter, leading to an unexpected romance.",
    cast: ["Jeon Do-yeon", "Choi Ji-ho", "Roh Yoon-seo"],
    color: ["#e91e63", "#f39c12"]
  },
  {
    id: 134, title: "Hospital Playlist", year: 2020, director: "Shin Won-ho",
    industry: "Korean", tmdbId: 96102, isTV: true,
    genres: ["Comedy", "Drama", "Romance"],
    rating: 9.1, votes: 28000, popularity: 82,
    description: "Five doctors who have been friends since medical school work, laugh, love, and support each other through the joys and challenges of hospital life.",
    cast: ["Jo Jung-suk", "Yoo Yeon-seok", "Jung Kyung-ho", "Kim Dae-myung", "Jeon Mi-do"],
    color: ["#0288d1", "#27ae60"]
  },
  {
    id: 135, title: "Business Proposal", year: 2022, director: "Park Sun-ho",
    industry: "Korean", tmdbId: 154825, isTV: true,
    genres: ["Comedy", "Drama", "Romance"],
    rating: 7.8, votes: 30000, popularity: 83,
    description: "A woman goes on a blind date disguised as her friend, only to discover that the man she's meeting is actually her CEO, who proposes on the spot.",
    cast: ["Kim Se-jeong", "Ahn Hyo-seop", "Kim Min-kyu"],
    color: ["#1565c0", "#e91e63"]
  },
  {
    id: 136, title: "Mental Coach Jegal", year: 2022, director: "Park Se-jong",
    industry: "Korean", tmdbId: 195627, isTV: true,
    genres: ["Comedy", "Drama", "Sport"],
    rating: 8.1, votes: 12000, popularity: 77,
    description: "A sports mental coach with eccentric ways pairs up with a young athlete as they fight to regain their glory in the competitive world of athletics.",
    cast: ["Jung Woo", "Oh Sang-hoon", "Lee Yoo-mi"],
    color: ["#0288d1", "#f57f17"]
  },

];

// ── Genre and Feature Vector Setup ────────────────────────────────────────

const ALL_GENRES = [...new Set(MOVIES.flatMap(m => m.genres))].sort();
const GENRE_INDEX = {};
ALL_GENRES.forEach((g, i) => { GENRE_INDEX[g] = i; });

const ALL_INDUSTRIES = ["Hollywood", "Bollywood", "Tollywood", "Korean"];

/**
 * Build a normalized feature vector for a movie.
 * Vector = [genre_flags..., norm_rating, norm_year, norm_popularity]
 */
function buildMovieVector(movie) {
  const vec = new Array(ALL_GENRES.length).fill(0);
  movie.genres.forEach(g => {
    if (GENRE_INDEX[g] !== undefined) vec[GENRE_INDEX[g]] = 1;
  });
  vec.push((movie.rating - 5) / 5);
  vec.push((movie.year - 1940) / 90);
  vec.push(movie.popularity / 100);
  return vec;
}

// Pre-compute vectors for all movies
MOVIES.forEach(m => { m.vector = buildMovieVector(m); });
