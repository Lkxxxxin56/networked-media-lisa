const offerForm = document.querySelector('.offer form');
const fileInput = document.querySelector('#offering-file');
const uploadMessage = document.querySelector('#upload-message');

offerForm.addEventListener('submit', event => {
    const file = fileInput.files[0];
    sessionStorage.removeItem('offeringImage');
    if (!file) return;

    event.preventDefault();
    if (!file.type.startsWith('image/') || file.size > 1500000) {
        uploadMessage.textContent = 'Choose an image smaller than 1.5 MB.';
        uploadMessage.hidden = false;
        return;
    }

    const reader = new FileReader();
    reader.onload = () => {
        try {
            sessionStorage.setItem('offeringImage', reader.result);
            offerForm.submit();
        } catch {
            uploadMessage.textContent = 'This image could not be saved for the journey. Try a smaller image.';
            uploadMessage.hidden = false;
        }
    };
    reader.onerror = () => {
        uploadMessage.textContent = 'This image could not be read. Try another image.';
        uploadMessage.hidden = false;
    };
    reader.readAsDataURL(file);
});
