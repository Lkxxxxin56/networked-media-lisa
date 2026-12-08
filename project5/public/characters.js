const grid = document.querySelector('#character-grid');
const cards = Array.from(grid.querySelectorAll('.character'));
const periodFilter = document.querySelector('#period-filter');
const sortSelect = document.querySelector('#character-sort');
const count = document.querySelector('#character-count');

function updateCharacters() {
    const selectedPeriod = periodFilter.value;
    const sortBy = sortSelect.value;

    cards.sort((a, b) => a.dataset[sortBy].localeCompare(b.dataset[sortBy]));
    cards.forEach(card => grid.append(card));

    let visibleCount = 0;
    cards.forEach(card => {
        const visible = selectedPeriod === 'all' || card.dataset.period === selectedPeriod;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
    });

    count.textContent = `${visibleCount} character${visibleCount === 1 ? '' : 's'}`;
}

periodFilter.addEventListener('change', updateCharacters);
sortSelect.addEventListener('change', updateCharacters);
updateCharacters();
