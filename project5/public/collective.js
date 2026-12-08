const stops = document.querySelectorAll('.map-stop');
const sections = document.querySelectorAll('.collective-period');
const titles = document.querySelectorAll('.period-title');
const carousel = document.querySelector('.collective-carousel');
const status = document.querySelector('#carousel-status');
const defaultPeriod = document.querySelector('.collective').dataset.defaultPeriod;
const savedPeriod = localStorage.getItem('lastPeriod');
let currentPeriod = 0;
let currentPair = 0;

function showPeriod(period) {
    currentPeriod = Array.from(stops).findIndex(stop => stop.dataset.period === period);
    currentPair = 0;
    stops.forEach(stop => {
        const selected = stop.dataset.period === period;
        stop.classList.toggle('active', selected);
        stop.setAttribute('aria-pressed', selected);
    });

    titles.forEach(title => {
        title.classList.toggle('active', title.dataset.periodTitle === period);
    });

    sections.forEach(section => {
        section.hidden = section.dataset.periodSection !== period;
    });
    showPair();
}

function showPair() {
    const section = sections[currentPeriod];
    const pairs = section.querySelectorAll('.card-pair');

    pairs.forEach((pair, index) => {
        pair.hidden = index !== currentPair;
    });

    const periodName = titles[currentPeriod].textContent.trim();
    status.textContent = pairs.length
        ? `${currentPair + 1} / ${pairs.length} shared cards · ${periodName}`
        : `No shared cards · ${periodName}`;
}

// Move through the shared visitor-character pairs for the selected period.
function changePair(direction) {
    const pairs = sections[currentPeriod].querySelectorAll('.card-pair');
    if (!pairs.length) return;
    currentPair = (currentPair + direction + pairs.length) % pairs.length;
    showPair();
}

document.querySelector('#previous-period').addEventListener('click', () => changePair(-1));
document.querySelector('#next-period').addEventListener('click', () => changePair(1));
carousel.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        changePair(event.key === 'ArrowLeft' ? -1 : 1);
        carousel.focus();
    }
});

document.querySelectorAll('.card-pair').forEach(pair => {
    pair.addEventListener('click', () => {
        const visitorInFront = pair.classList.toggle('visitor-in-front');
        pair.setAttribute('aria-pressed', visitorInFront);
        pair.querySelector('.character-side').setAttribute('aria-hidden', visitorInFront);
        pair.querySelector('.visitor-side').setAttribute('aria-hidden', !visitorInFront);
    });
});

stops.forEach(stop => {
    stop.addEventListener('click', () => showPeriod(stop.dataset.period));
});

// Start at the period the visitor just completed, when the match page supplied one.
const initialStop = Array.from(stops).find(stop =>
    stop.dataset.period === defaultPeriod ||
    stop.dataset.periodId === defaultPeriod ||
    stop.dataset.periodId === savedPeriod
);
showPeriod(initialStop ? initialStop.dataset.period : stops[0].dataset.period);
