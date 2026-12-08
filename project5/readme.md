# Parallel New Yorks

NYU Networked Media — Project 5

## Project Overview

New York City has been home to countless fictional characters from movies, TV shows, books, and cartoons. But have you ever wondered which of them might have lived here at the same time?

**Parallel New Yorks** is an interactive website where visitors travel to a historical or futuristic version of NYC, make everyday decisions, and discover which fictional character they are most likely to encounter.

The project responds to the prompt: **A website that is different for every visitor.**

## Core Experience

1. **Home:** Introduce the project. Start Journey or Explore Collective NYC.
2. **Time Travel:** Visitors choose from 8 time periods, each containing 4 fictional characters.
3. **Quiz:** Visitors answer the same 5 multiple-choice questions, regardless of period. Each question has 4 options.
4. **Character Matching:** Each answer adds weighted points (0–3) to the four characters in the selected period.
5. **Final Encounter:** Reveal ONE character with the highest cumulative score and explain how the answers contributed.
6. **Personal Route:** Visualize the visitor's choices and final encounter through a subway-inspired diagram.
7. **Collective NYC:** Visitors can submit their results and explore other visitors' journeys.

## Matching System

- Character research and personality tags guide the scoring design, but tags are not used directly in the algorithm.
- Scores are manually assigned for each answer option and each character.
- After all 5 questions, sum each character's points.
- The highest-scoring character wins.
- Handle ties deterministically.
- Preserve individual answer contributions for the results screen.
- Matching represents an imagined fictional encounter, not a real statistical probability.

## Tech Stack

- HTML — Structure
- CSS — Styling and animations
- Vanilla JavaScript — Questions, scoring, interactions, visualizations
- SVG — Subway-inspired route diagrams
- Node.js / Express — Backend for Collective NYC

Project directory: `/project5`

Do not use `const fs = require('fs')` or `__dirname`.

Keep the code organized, understandable, and free of unnecessary dependencies.

## Character Data

The research database contains **32 characters across 8 time periods**, with 4 characters per period.

Each character has:
- Name and fictional source
- Time period and approximate timeline
- NYC locations
- Personality, motivation, interest, and lifestyle tags
- Timeline or fictional-universe caveats

The full character research table is maintained separately.

## Current Development Plan

**Phase 1 — Working Quiz**
- Implement the 2000s characters: Blair Waldorf, Alex the Lion, Giselle, and Ted Mosby.
- Use the five finalized universal questions and their weighted scores.
- Build a simple quiz interface.
- Display the final character and scoring breakdown.
- Test all 1,024 possible answer combinations to check matching balance.

**Phase 2 — Personal Visualization**
- Create a subway-inspired SVG route.
- Show five decisions as stops and the character encounter as the destination.
- Make stops interactive.

**Phase 3 — Expand & Connect**
- Add the remaining seven periods and their scoring matrices.
- Store completed journeys using the existing Express backend.
- Build Collective NYC to visualize results from multiple visitors.

**Phase 4 — Polish**
- Improve typography, graphics, transitions, and responsive design.
- Test the complete experience.

## Data ##
| Combined Period | Character | Source & Medium | In-story years | NYC locations | Personality tags | Timeline / setting caveats |
| --- | --- | --- | --- | --- | --- | --- |
| **1870–1900
The Gilded City** | Newland Archer | The Age of Innocence (novel) | 1870s | Fifth Avenue, opera houses, Manhattan social clubs | Intellectual, reserved, romantic, duty, art, opera, high-society | Set primarily in 1870s NYC |
|  | Fievel Mousekewitz | An American Tail (animated film) | 1885 | New York Harbor, immigrant neighborhoods, streets | Curious, adventurous, hopeful, family, exploration, friendship, outsider | Animated animal world; encounters are fictional crossovers |
|  | Jack Kelly | Newsies (musical/film) | 1899 | Lower Manhattan, Bowery, newspaper distribution areas | Rebellious, ambitious, independent, freedom, art, leadership, working-class | Fictional character inspired by historical newsboys |
|  | Sara Howard | The Alienist (TV/novel) | 1890s | Manhattan, police offices, investigative settings | Intelligent, determined, independent, justice, investigation, professional, discovery | Primarily 1890s NYC |
| **1920s–1940s
Dreams & Hard Times** | Tina Goldstein | Fantastic Beasts and Where to Find Them (film) | 1926 | Manhattan, MACUSA headquarters, apartment | Responsible, brave, kind, justice, investigation, magic, professional | Magical version of historical NYC |
|  | Annie | Annie (musical) | 1933 | Orphanage, Manhattan streets, Warbucks mansion | Optimistic, playful, resilient, belonging, music, friendship, family | Uses original musical setting |
|  | Steve Rogers | Captain America: The First Avenger (film/comics) | 1930s–1940s | Brooklyn, Manhattan, military-related locations | Brave, principled, humble, justice, art, sports, helping others | Pre-serum / wartime MCU version |
|  | Peggy Carter | Agent Carter (TV) | 1946 | Manhattan, SSR offices, residential hotel | Confident, independent, determined, justice, investigation, espionage, professional | 1946 NYC; later MCU appearances span other eras |
| **1950s–1960s
The Golden Age** | Miriam “Midge” Maisel | The Marvelous Mrs. Maisel (TV) | 1958–early 1960s | Upper West Side, Greenwich Village, Gaslight Café | Witty, confident, ambitious, self-expression, comedy, performance, nightlife | Spans 1950s and 1960s |
|  | Maria | West Side Story (musical/film) | 1957 | Upper West Side, Lincoln Square, neighborhood shops | Romantic, hopeful, kind, love, dance, music, friendship | Original musical timeline |
|  | Holly Golightly | Breakfast at Tiffany's (film) | Early 1960s | Upper East Side, Fifth Avenue, Tiffany & Co. | Independent, charismatic, eccentric, freedom, fashion, parties, high-society | Uses 1961 film version, not earlier novella |
|  | Eloise | Eloise (illustrated book) | 1950s approx. | Plaza Hotel, Fifth Avenue, Central Park | Curious, mischievous, playful, adventure, exploration, hotels, imagination | Story year inferred from publication era |
| **1990s
The Sitcom City** | Jerry Seinfeld | Seinfeld (TV) | 1989–1998 | Upper West Side, Monk's Café, comedy clubs | Witty, observant, independent, humor, comedy, cafés, socializing | Fictionalized television version of comedian |
|  | Rachel Green | Friends (TV) | 1994–2004 | Greenwich Village, Central Perk, fashion workplaces | Sociable, ambitious, fashionable, independence, fashion, shopping, friendship | Also eligible in early 2000s |
|  | Carrie Bradshaw | Sex and the City (TV) | 1998–2004 | Upper East Side, Manhattan boutiques, restaurants | Romantic, expressive, curious, love, writing, fashion, nightlife | Also eligible in early 2000s |
|  | Stuart Little | Stuart Little (film) | Late 1990s approx. | Manhattan family home, Central Park | Adventurous, kind, optimistic, belonging, sports, exploration, family | Uses 1999 film rather than 1945 novel |
| **2000s
The Pop Culture Capital** | Blair Waldorf | Gossip Girl (TV) | 2007–2012 | Upper East Side, Fifth Avenue, school, social venues | Ambitious, confident, strategic, status, fashion, parties, high-society | Original TV adaptation |
|  | Alex the Lion | Madagascar (animated film) | Early 2000s approx. | Central Park Zoo | Charismatic, dramatic, playful, fame, performance, entertainment, friendship | Leaves NYC during the first film; limited overlap with late-2000s characters |
|  | Giselle | Enchanted (film) | 2007 approx. | Times Square, Central Park, Manhattan home | Romantic, optimistic, kind, love, music, art, nature | Arrives from a fairy-tale world |
|  | Ted Mosby  | How I Met Your Mother (TV) | 2005–2014 | Upper West Side, MacLaren's Pub, Manhattan | Romantic, intellectual, idealistic, love, architecture, reading, socializing | Main storyline, not 2030 narration |
| **2010s
The City of Heroes** | August “Auggie” Pullman | Wonder (novel/film) | Early 2010s approx. | Upper Manhattan, Beecher Prep, residential neighborhoods | Kind, imaginative, resilient, friendship, science, school, games | Exact fictional year uncertain |
|  | Peter Parker | Spider-Man: Homecoming (film/comics) | 2016–2017 approx. | Queens, high school, Manhattan | Intellectual, responsible, witty, justice, science, technology, photography | MCU version |
|  | Miles Morales | Spider-Man: Into the Spider-Verse (animated film) | Late 2010s approx. | Brooklyn, school, subway, graffiti locations | Creative, adventurous, independent, belonging, art, music, sports | Alternate universe from MCU Peter |
|  | Max | The Secret Life of Pets (animated film) | Mid-2010s approx. | Manhattan apartment, Washington Square Park | Loyal, cautious, protective, friendship, parks, routine, family | Talking-animal world |
| **2020s
The City that Never Stops** | Joe Gardner | Soul (animated film) | Contemporary / 2020s approx. | Manhattan, school, jazz clubs, barbershop | Passionate, creative, ambitious, self-expression, jazz, music, teaching | Exact story year unspecified |
|  | Mabel Mora | Only Murders in the Building (TV) | 2020s | Arconia, Upper West Side, Manhattan | Independent, observant, reserved, truth, art, investigation, podcasts | Arconia is a fictional building |
|  | Nora Lin | Awkwafina Is Nora from Queens (TV) | 2020s | Flushing, Queens, family home, restaurants | Witty, unconventional, spontaneous, independence, food, family, socializing | Fictionalized sitcom character |
|  | Lunella Lafayette | Moon Girl and Devil Dinosaur (animated TV) | 2020s | Lower East Side, school, family neighborhood | Intellectual, creative, confident, justice, science, technology, invention | Disney animated continuity |
| **Future** (beyond 2026)
**New New York** | Miguel O'Hara | Spider-Man 2099 (comics) | 2099 | Nueva York, futuristic skyscrapers, laboratories | Intellectual, determined, serious, responsibility, science, technology, investigation | Alternate future NYC |
|  | Leeloo | The Fifth Element (film) | 2263 | Futuristic NYC, flying traffic corridors, Korben's apartment | Curious, brave, compassionate, discovery, exploration, learning, adventure | Futuristic fictional setting |
|  | Philip J. Fry | Futurama (animated TV) | 2999 onward | New New York, Planet Express, futuristic streets | Playful, impulsive, romantic, friendship, food, entertainment, exploration | Originally from 1999; awakens in 2999 |
|  | Bender | Futurama (animated TV) | 3000s | New New York, Planet Express, bars | Rebellious, sarcastic, selfish, freedom, nightlife, technology, mischief | Same source and continuity as Fry |

## 5 Universal Questions ##
<aside>
1️⃣

**Aspect: Interests & activities**

Q: You have a free day in New York. Where would you head first?

1.  A live performance or creative event (creativity, entertainment, performance)
2. A museum, library, or somewhere to learn something new (intellectual curiosity, learning)
3. A lively gathering or hangout (socializing, popularity, recognition)
4. An unfamiliar neighborhood to explore (adventure, exploration, spontaneity)

---

Example character scoring matrix

| Answer | Blair | Alex | Giselle | Ted |
| --- | --- | --- | --- | --- |
| A. Live performance | 2 | 3 | 3 | 1 |
| B. Museum / library | 1 | 0 | 1 | 3 |
| C. Lively gathering | 3 | 3 | 2 | 2 |
| D. Explore somewhere new | 1 | 2 | 3 | 2 |

**Note**: I used a matrix rather than a one-to-one, option-to-character algorithm. This lets me reuse the same five questions and answer choices across all time periods. A matrix also makes sense because the website predicts what a character would like to do to an extent. The other questions follow the same matrix system. The character with the most score will be matched to the user. Keywords are for reference and will not be shown to the user. 

</aside>

<aside>
2️⃣

**Aspect: Motivations & values**

Q: What would make today feel like a day well spent?

1. Achieving something I've been working toward
2. Making a meaningful connection with someone
3. Discovering or experiencing something new
4. Helping someone or making a difference
</aside>

<aside>
2️⃣

**Aspect: Social personality**

Q: You're invited to a party where you barely know anyone. What do you do?

1. Become the life of the party
2. Strike up a conversation with someone interesting
3. Observe the crowd and people-watch
4. Find a familiar face and stick together
</aside>

<aside>
4️⃣

Aspect: Response to the unexpected

Q: Something unusual happens on the street. What's your instinct?

1. Step in and help
2. Investigate what happened
3. Jump into the excitement
4. Stay back and see how things unfold
</aside>

<aside>
5️⃣

Aspect: Ambition & opportunities

Q: An unexpected opportunity comes your way. Which would you choose?

1. A chance to become famous or successful
2. A chance to create something entirely my own’
3. A chance to explore a completely new world
4. A chance to work with people I admire
</aside>

## Instructions for AI Coding Agent

- Prioritize functionality before visual polish.
- Start with the 2000s quiz.
- Keep data, matching logic, and UI code separate.
- Use simple, readable JavaScript.
- Explain important functions and changes.
- Test features before expanding.
- Do not introduce new features or frameworks without discussing them first.

**Immediate goal:** A visitor can complete five questions, receive one fictional character match, and understand why their choices produced that result.
