const reel = document.querySelector('#period-reel');
const spinButton = document.querySelector('#spin-button');
const beginQuiz = document.querySelector('#begin-quiz');
const status = document.querySelector('#machine-status');
const journeyData = document.querySelector('#journey-data');
const username = journeyData.dataset.username;
const offering = journeyData.dataset.offering;
const category = journeyData.dataset.category;
const rowHeight = 70;
const periodCount = 8;
const startRow = 24; // Start at the fourth copy of the eight periods.
const spinTime = 2000; // Milliseconds: smaller number = faster spin.

reel.style.transition = 'none';
reel.style.transform = `translateY(-${startRow * rowHeight}px)`;

spinButton.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * periodCount);
    const chosenPeriod = reel.children[randomIndex];
    const name = chosenPeriod.querySelector('strong').textContent;

    spinButton.disabled = true;
    beginQuiz.hidden = true;
    status.textContent = 'Traveling through time…';

    // Jump back to the top copy, then slide downward through the repeated periods.
    reel.style.transition = 'none';
    reel.style.transform = `translateY(-${startRow * rowHeight}px)`;

    setTimeout(() => {
        reel.style.transition = `transform ${spinTime}ms ease-out`;
        reel.style.transform = `translateY(-${randomIndex * rowHeight}px)`;

        setTimeout(() => {
            status.textContent = `You landed in ${name}! Begin your day below.`;
            beginQuiz.href =
                `/journey/quiz?period=period${randomIndex + 1}` +
                `&username=${encodeURIComponent(username)}` +
                `&offering=${encodeURIComponent(offering)}` +
                `&category=${encodeURIComponent(category)}`;
            beginQuiz.hidden = false;
            spinButton.textContent = 'Spin Again';
            spinButton.classList.remove('button-dark');
            spinButton.disabled = false;
        }, spinTime);
    }, 50);
});
