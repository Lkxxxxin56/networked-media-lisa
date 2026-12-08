// Each period has four possible character encounters.
// The id is a short, stable name for the quiz scoring code.
const characters = [
    // 1870–1900: The Gilded City
    { id: 'newland', name: 'Newland Archer', source: 'The Age of Innocence', period: '1870–1900', description: 'A thoughtful New Yorker torn between duty and desire.', souvenir: 'Academy of Music Opera Ticket', advice: "Before following tradition, ask yourself whether it's actually what you want." },
    { id: 'fievel', name: 'Fievel Mousekewitz', source: 'An American Tail', period: '1870–1900', description: 'A hopeful newcomer exploring an unfamiliar city.', souvenir: "Fievel's Blue Cap", advice: "When you're lost, keep looking for someone who might help. A big city doesn't mean you're alone." },
    { id: 'jack', name: 'Jack Kelly', source: 'Newsies', period: '1870–1900', description: 'An independent newsboy who dreams of freedom.', souvenir: '1899 Newsies Newspaper', advice: "If you want something to change, find people who believe in it too. One voice is easy to ignore; a crowd isn't." },
    { id: 'sara', name: 'Sara Howard', source: 'The Alienist', period: '1870–1900', description: 'A determined investigator who seeks justice.', souvenir: "Detective's Notebook Page", advice: 'Pay attention to what everyone else overlooks. The smallest detail can change the whole story.' },

    // 1920s–1940s: Dreams & Hard Times
    { id: 'tina', name: 'Tina Goldstein', source: 'Fantastic Beasts and Where to Find Them', period: '1920s–1940s', description: 'A brave investigator in a magical New York.', souvenir: 'MACUSA Emblem Pin', advice: 'Trust your instincts, but check your facts before you act.' },
    { id: 'annie', name: 'Annie', source: 'Annie', period: '1920s–1940s', description: 'An optimistic child looking for family and belonging.', souvenir: "Annie's Heart Locket", advice: 'When everything goes wrong, find one thing worth looking forward to.' },
    { id: 'steve', name: 'Steve Rogers', source: 'Captain America: The First Avenger', period: '1920s–1940s', description: 'A humble Brooklynite who wants to help others.', souvenir: "Steve's Sketchbook Page", advice: "You don't have to be the strongest person in the room to stand up for someone." },
    { id: 'peggy', name: 'Peggy Carter', source: 'Agent Carter', period: '1920s–1940s', description: 'A confident agent who pursues her own path.', souvenir: 'SSR Agent Badge', advice: 'Never confuse being underestimated with being incapable.' },

    // 1950s–1960s: The Golden Age
    { id: 'midge', name: 'Miriam “Midge” Maisel', source: 'The Marvelous Mrs. Maisel', period: '1950s–1960s', description: 'A witty performer making room for her own voice.', souvenir: 'Gaslight Comedy Setlist', advice: 'Write down the ridiculous things that happen to you. They might make a great story later.' },
    { id: 'maria', name: 'Maria', source: 'West Side Story', period: '1950s–1960s', description: 'A hopeful romantic drawn to music and dance.', souvenir: "Maria's Dress Ribbon", advice: "When words aren't enough, find another way to express yourself." },
    { id: 'holly', name: 'Holly Golightly', source: "Breakfast at Tiffany's", period: '1950s–1960s', description: 'An independent socialite chasing freedom and possibility.', souvenir: 'Cracker Jack Ring', advice: "A little elegance doesn't require a lot of money. Make the ordinary feel special." },
    { id: 'eloise', name: 'Eloise', source: 'Eloise', period: '1950s–1960s', description: 'A curious child who turns the city into an adventure.', souvenir: 'Plaza Room-Service Menu', advice: "If a place seems boring, invent your own adventure. There's always something to explore." },

    // 1990s: The Sitcom City
    { id: 'jerry', name: 'Jerry Seinfeld', source: 'Seinfeld', period: '1990s', description: 'An observant comedian who finds humor in everyday life.', souvenir: 'Superman Figurine', advice: "Pay attention to life's tiny absurdities. They make the best stories." },
    { id: 'rachel', name: 'Rachel Green', source: 'Friends', period: '1990s', description: 'A sociable New Yorker building an independent life.', souvenir: 'Central Perk Coffee Mug', advice: "It's okay to start over. Nobody figures out adulthood in one day." },
    { id: 'carrie', name: 'Carrie Bradshaw', source: 'Sex and the City', period: '1990s', description: 'A writer drawn to fashion, friendship, and romance.', souvenir: 'Sex and the City Column Clipping', advice: "Write down what you're feeling before asking everyone else what they think." },
    { id: 'stuart', name: 'Stuart Little', source: 'Stuart Little', period: '1990s', description: 'A kind adventurer who loves exploring with his family.', souvenir: 'The Wasp Sailboat Miniature', advice: "Being small doesn't stop you from going somewhere big. Just learn how to steer." },

    // 2000s: The Pop Culture Capital
    { id: 'blair', name: 'Blair Waldorf', source: 'Gossip Girl', period: '2000s', description: 'An ambitious New Yorker who loves fashion and a well-made plan.', souvenir: "Blair's Crystal Headband", advice: 'Know what you want before entering the room. Confidence begins with having a plan.' },
    { id: 'alex', name: 'Alex the Lion', source: 'Madagascar', period: '2000s', description: 'A playful performer who is happiest in the spotlight.', souvenir: 'Miniature Steak', advice: "Don't get so caught up in being the star that you forget the people sharing your adventure." },
    { id: 'giselle', name: 'Giselle', source: 'Enchanted', period: '2000s', description: 'An optimistic visitor who finds music and wonder in the city.', souvenir: 'Blue Curtain-Dress Fabric', advice: 'Before throwing something away, imagine what else it could become.' },
    {   id: 'ted',
        name: 'Ted Mosby',
        source: 'How I Met Your Mother',
        period: '2000s',
        description: 'A romantic architect who looks for meaning in everyday encounters.',
        souvenir: 'Architectural Sketch',
        advice: 'Next time you explore somewhere new, look up. The buildings tell stories too.'
    },

    // 2010s: The City of Heroes
    { id: 'auggie', name: 'August “Auggie” Pullman', source: 'Wonder', period: '2010s', description: 'A kind, imaginative student who values friendship.', souvenir: 'Astronaut Helmet Keychain', advice: "You never know what someone's going through. Give people the kindness you'd want on a hard day." },
    { id: 'peter', name: 'Peter Parker', source: 'Spider-Man: Homecoming', period: '2010s', description: 'A curious student learning to balance school and responsibility.', souvenir: 'Homemade Web-Shooter Miniature', advice: 'If something feels impossible, break it into smaller problems. And test your inventions before using them.' },
    { id: 'miles', name: 'Miles Morales', source: 'Spider-Man: Into the Spider-Verse', period: '2010s', description: 'A creative teenager finding his place in the city.', souvenir: "Miles's Graffiti Sticker", advice: "You don't need to copy someone else's style. Figure out what makes yours different." },
    { id: 'max', name: 'Max', source: 'The Secret Life of Pets', period: '2010s', description: 'A loyal dog who likes familiar routines and friends.', souvenir: "Max's Collar Tag", advice: 'When everything changes, start by finding someone you trust.' },

    // 2020s: The City that Never Stops
    { id: 'joe', name: 'Joe Gardner', source: 'Soul', period: '2020s', description: 'A music teacher chasing his dream of playing jazz.', souvenir: 'Handwritten Jazz Melody', advice: "Don't spend so much time waiting for your big moment that you miss the small ones happening right now." },
    { id: 'mabel', name: 'Mabel Mora', source: 'Only Murders in the Building', period: '2020s', description: 'An observant artist drawn to a good mystery.', souvenir: 'Arconia Mural Fragment', advice: "When something doesn't add up, write down what you know before jumping to conclusions." },
    { id: 'nora', name: 'Nora Lin', source: 'Awkwafina Is Nora from Queens', period: '2020s', description: 'A spontaneous New Yorker who follows her own rhythm.', souvenir: 'Queens Food Recommendation Card', advice: "You don't need your whole life figured out. Start with something you're curious enough to try." },
    { id: 'lunella', name: 'Lunella Lafayette', source: 'Moon Girl and Devil Dinosaur', period: '2020s', description: 'A brilliant young inventor helping her neighborhood.', souvenir: 'Roller-Skate Gadget Blueprint', advice: "Don't wait until you have perfect materials. The best inventions often start with whatever you can find." },

    // Future: New New York
    { id: 'miguel', name: "Miguel O'Hara", source: 'Spider-Man 2099', period: 'Future', description: 'A serious scientist navigating a futuristic city.', souvenir: 'Multiverse Travel Watch Miniature', advice: 'Think about the consequences before making a decision. Every choice leads somewhere.' },
    { id: 'leeloo', name: 'Leeloo', source: 'The Fifth Element', period: 'Future', description: 'A brave newcomer discovering a strange future.', souvenir: 'MULTIPASS', advice: 'Learning a new world starts with curiosity. Do not assume something is meaningless just because you do not understand it.' },
    { id: 'fry', name: 'Philip J. Fry', source: 'Futurama', period: 'Future', description: 'An impulsive explorer adjusting to life in the future.', souvenir: 'Tin of Anchovies', advice: 'Keep a little piece of home with you. Even the strangest future feels easier with something familiar.' },
    { id: 'bender', name: 'Bender', source: 'Futurama', period: 'Future', description: 'A sarcastic robot who enjoys mischief and nightlife.', souvenir: 'Slurm Can', advice: 'Not every problem needs an elegant solution. Sometimes you just have to improvise.' }
];

// Image filenames are kept here because two uploaded files use source-name spellings
// that differ from the character IDs: Seinfeld is spelled "seinfield" and Fry "phillip".
const imageFiles = {
    newland: '1-1newland.jpeg',
    fievel: '1-2fievel.jpeg',
    jack: '1-3jack.jpeg',
    sara: '1-4sara.jpeg',
    tina: '2-1tina.jpeg',
    annie: '2-2annie.jpeg',
    steve: '2-3steve.jpeg',
    peggy: '2-4peggy.jpeg',
    midge: '3-1midge.jpg',
    maria: '3-2maria.jpeg',
    holly: '3-3holly.jpeg',
    eloise: '3-4eloise.jpeg',
    jerry: '4-1seinfield.jpeg',
    rachel: '4-2rachel.jpg',
    carrie: '4-3carrie.jpg',
    stuart: '4-4stuart.jpeg',
    blair: '5-1blair.jpeg',
    alex: '5-2alex.jpg',
    giselle: '5-3giselle.jpeg',
    ted: '5-4ted.jpeg',
    auggie: '6-1auggie.jpeg',
    peter: '6-2peter.jpeg',
    miles: '6-3miles.jpeg',
    max: '6-4max.jpeg',
    joe: '7-1joe.jpeg',
    mabel: '7-2mabel.jpeg',
    nora: '7-3nora.jpeg',
    lunella: '7-4lunella.jpeg',
    miguel: '8-1miguel.jpeg',
    leeloo: '8-2leeloo.jpeg',
    fry: '8-3phillip.jpeg',
    bender: '8-4bender.jpeg'
};

const souvenirImageFiles = {
    newland: 'newland-opera-ticket.jpeg',
    fievel: 'fievel-blue-cap.png',
    jack: 'jack-newsies-newspaper.png',
    sara: 'sara-detective-notebook-page.png',
    tina: 'tina-macusa-emblem-pin.png',
    annie: 'annie-heart-locket.png',
    steve: 'steve-sketchbook-page.jpeg',
    peggy: 'peggy-ssr-agent-badge.png',
    midge: 'midge-gaslight-comedy-setlist.png',
    maria: 'maria-dress-ribbon.jpeg',
    holly: 'holly-cracker-jack-ring.jpeg',
    eloise: 'eloise-plaza-room-service-menu.png',
    jerry: 'jerry-superman-figurine.png',
    rachel: 'rachel-central-perk-coffee-mug.jpeg',
    carrie: 'carrie-column-clipping.jpeg',
    stuart: 'stuart-wasp-sailboat.jpeg',
    blair: 'blair-crystal-headband.jpeg',
    alex: 'alex-miniature-steak.jpeg',
    giselle: 'giselle-curtain-dress-fabric.jpeg',
    ted: 'ted-architectural-sketch.jpeg',
    auggie: 'auggie-astronaut-helmet-keychain.jpg',
    peter: 'peter-web-shooter-miniature.jpg',
    miles: 'miles-graffiti-sticker.jpeg',
    max: 'max-collar-tag.jpeg',
    joe: 'joe-handwritten-jazz-melody.jpeg',
    mabel: 'mabel-arconia-mural-fragment.jpeg',
    nora: 'nora-queens-food-recommendation.jpeg',
    lunella: 'lunella-roller-skate-gadget-blueprint.jpeg',
    miguel: 'miguel-multiverse-travel-watch.jpeg',
    leeloo: 'leeloo-multipass.jpeg',
    fry: 'fry-tin-of-anchovies.jpeg',
    bender: 'bender-slurm-can.jpeg'
};

characters.forEach(character => {
    character.image = `/assets/characters/${imageFiles[character.id]}`;
    character.souvenirImage = `/assets/objects/${souvenirImageFiles[character.id]}`;
});

 
module.exports = characters;
