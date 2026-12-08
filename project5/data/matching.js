// Match a visitor to one of the four characters in their chosen period.
function findMatch(questions, characters, answers, periodId) {
    const totals = [0, 0, 0, 0];
    const contributions = [];

    questions.forEach((question, questionIndex) => {
        const option = question.options[answers[questionIndex]];
        const periodScores = option.scores[periodId];
        const pointsForOption = characters.map(character => periodScores[character.id]);
        pointsForOption.forEach((points, characterIndex) => {
            totals[characterIndex] += points;
        });
        contributions.push({ question: question.question, answer: option.label, points: pointsForOption });
    });

    // When scores tie, the earlier character in the list wins.
    const highestScore = Math.max(...totals);
    const winnerIndex = totals.indexOf(highestScore);

    return { winner: characters[winnerIndex], winnerIndex, totals, contributions };
}

module.exports = findMatch;
