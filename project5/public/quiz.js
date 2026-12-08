const scene = document.querySelector('[data-coordinate-helper]');

if (scene) {
    scene.addEventListener('click', event => {
        const bounds = scene.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;
        const left = (x / bounds.width) * 100;
        const top = (y / bounds.height) * 100;

        console.log({
            scene: scene.dataset.coordinateHelper,
            target: event.target.closest('.scene-option')?.textContent.trim() || 'background',
            x: `${Math.round(x)}px`,
            y: `${Math.round(y)}px`,
            left: `${left.toFixed(2)}%`,
            top: `${top.toFixed(2)}%`
        });
    });
}
