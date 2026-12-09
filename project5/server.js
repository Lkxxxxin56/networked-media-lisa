// Setup
const express = require('express'); 
const nunjucks = require('nunjucks'); 
const app = express();

app.use(express.static('public'));
app.use('/assets', express.static('assets'));
app.use(express.urlencoded({ extended: true }));

nunjucks.configure('views', {
    autoescape: true,
    noCache: true,
    express: app,
});
app.set('view engine', 'njk');

const characters = require('./data/characters');
const questions = require('./data/questions');
const findMatch = require('./data/matching');
const periods = [
    { id: 'period1', name: 'The Gilded City', years: '1870–1900' },
    { id: 'period2', name: 'Dreams & Hard Times', years: '1920s–1940s' },
    { id: 'period3', name: 'The Golden Age', years: '1950s–1960s' },
    { id: 'period4', name: 'The Sitcom City', years: '1990s' },
    { id: 'period5', name: 'The Pop Culture Capital', years: '2000s' },
    { id: 'period6', name: 'The City of Heroes', years: '2010s' },
    { id: 'period7', name: 'The City that Never Stops', years: '2020s' },
    { id: 'period8', name: 'New New York', years: 'The Future' }
];
const categoryLabels = {
    place: 'a place',
    object: 'an object',
    taste: 'a taste',
    audio: 'a sound or song'
};
const categoryReactions = {
    place: 'A place can hold an entire chapter of someone’s life. I understand why you brought this with you.',
    object: 'Objects become meaningful because of the stories we attach to them.',
    taste: 'Food can carry a whole neighborhood, memory, or feeling in one bite.',
    audio: 'A sound can turn an ordinary moment into a scene you remember.'
};
const journeys = [];

function collectivePeriods() {
    return periods.map(period => ({
        ...period,
        pairs: journeys
            .filter(journey => journey.period === period.id)
            .map(journey => ({
                character: characters.find(character => character.id === journey.characterId),
                journey
            }))
            .filter(pair => pair.character)
    }));
}

// Home Page
app.get('/', (req, res) => {
	res.render('home.njk');
});

app.get('/offer', (req, res) => {
    res.render('offer.njk');
})

app.get('/characters', (req, res) => {
    res.render('characters.njk', { characters, periods });
});

// Journey Page
app.get('/journey', (req, res) => {
    res.render('time-machine.njk', { periods: periods });
});

app.get('/collective', (req, res) => {
    const requestedPeriod = periods.find(period => period.id === req.query.period);
    const defaultPeriod = requestedPeriod
        ? requestedPeriod.id === 'period8' ? 'Future' : requestedPeriod.years
        : '';

    res.render('collective.njk', {
        periods: collectivePeriods(),
        defaultPeriod
    });
});

app.get('/journey/quiz', (req, res) => {
    const period = periods.find(item => item.id === req.query.period) || periods[4];
    res.render('journey.njk', { 
        question: questions[0], 
        questionIndex: 0, 
        answers: [], 
        period,
        username: req.query.username,
        offering: req.query.offering,
        category: req.query.category
    });
});

app.post('/journey/answer', (req, res) => {
    const period = periods.find(item => item.id === req.body.period);
    const questionIndex = Number(req.body.questionIndex);
    const username = req.body.username;
    const offering = req.body.offering;
    const category = req.body.category;

    // The form sends earlier answers as hidden inputs.
    const answers = [];
    for (let i = 0; i < questionIndex; i++) {
        answers.push(Number(req.body[`answer${i}`]));
    }
    answers.push(Number(req.body.answer));

    const characterPeriod = period.id === 'period8' ? 'Future' : period.years;
    const periodCharacters = characters.filter(character => character.period === characterPeriod);
    const currentResult = findMatch(
        // slice: after question one, it gives findMatch only question one. currentResult.totals is an array of four scores.
        questions.slice(0, answers.length),
        periodCharacters,
        answers,
        period.id
    );
    const scoreboard = periodCharacters.map((character, index)=>({
        name: character.name,
        score: currentResult.totals[index]
    }));

    // if current question is smaller than  4
    if (questionIndex < questions.length - 1) {
        const nextIndex = questionIndex + 1;
        return res.render('journey.njk', {
            question: questions[nextIndex], questionIndex: nextIndex, answers, period,
            scoreboard, username, offering, category
        });
    }
    const result = findMatch(questions, periodCharacters, answers, period.id);
    const scoreRanking = periodCharacters
        .map((character, index) => ({
            id: character.id,
            name: character.name,
            score: result.totals[index],
            index
        }))
        .sort((a, b) => b.score - a.score || a.index - b.index);
    journeys.push({
        username,
        offering,
        category: categoryLabels[category] || category,
        characterId: result.winner.id,
        period: period.id
    });
    const reaction = categoryReactions[category] || 'Every offering carries a story from the city you know.';
    res.render('match.njk', {
        ...result,
        period,
        username,
        offering,
        category: categoryLabels[category] || category,
        scoreRanking,
        reaction,
        souvenir: result.winner.souvenir || 'a small reminder from their New York',
        advice: result.winner.advice || 'Pay attention to the details that make a city feel like yours.'
    });
});

app.post('/offer', (req, res)=>{
    const username = req.body.username;
    const offering = req.body.offering;
    const category = req.body.category;
    res.render('time-machine.njk', {
        periods, username, offering, category
    });
})

app.listen(6005, ()=>{
    console.log(`http://159.223.155.121:6005/`);
})
