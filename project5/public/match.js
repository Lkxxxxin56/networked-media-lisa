const giftCard = document.querySelector('.gift-card');
const pendingGift = document.querySelector('.gift-pending');
const revealedGift = document.querySelector('.gift-revealed');
const match = document.querySelector('.match');
const characterName = match.dataset.characterName;
const offeringPreview = document.querySelector('#offering-preview');
const offeringPlaceholder = document.querySelector('#offering-placeholder');
const offeringImage = sessionStorage.getItem('offeringImage');

if (offeringImage && offeringImage.startsWith('data:image/')) {
    offeringPreview.src = offeringImage;
    offeringPreview.hidden = false;
    offeringPlaceholder.hidden = true;
}

// Remember the period so the Collective page can reopen at this encounter.
localStorage.setItem('lastPeriod', match.dataset.periodId);

function revealGift() {
    pendingGift.hidden = true;
    revealedGift.hidden = false;
    giftCard.setAttribute('aria-label', `${characterName}'s gift revealed`);
}

giftCard.addEventListener('click', revealGift);
giftCard.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        revealGift();
    }
});
