const viewer = document.querySelector('.figure-viewer');
const viewport = viewer.querySelector('.viewport');
const enlarged = viewer.querySelector('img');
const caption = viewer.querySelector('.viewer-caption');
const zoom = viewer.querySelector('.zoom');

function setZoom(active, x = 0.5, y = 0.5) {
    viewport.classList.toggle('zoomed', active);
    zoom.textContent = active ? 'Fit image' : 'Zoom in';
    viewport.scrollLeft = x * viewport.scrollWidth - viewport.clientWidth / 2;
    viewport.scrollTop = y * viewport.scrollHeight - viewport.clientHeight / 2;
}

zoom.addEventListener('click', () => setZoom(!viewport.classList.contains('zoomed')));
enlarged.addEventListener('click', event => {
    setZoom(!viewport.classList.contains('zoomed'),
        event.offsetX / enlarged.clientWidth, event.offsetY / enlarged.clientHeight);
});
viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target === viewport) viewer.close();
});
viewer.addEventListener('close', () => enlarged.removeAttribute('src'));

// Leave linked images and browsers without native dialogs alone.
if (viewer.showModal) {
    for (const media of document.querySelectorAll('.article .figure-media')) {
        const image = media.querySelector(':scope > img:only-child, :scope > picture:only-child > img');
        if (!image) continue;

        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'enlarge';
        trigger.setAttribute('aria-haspopup', 'dialog');
        trigger.setAttribute('aria-label', 'Enlarge figure ' + image.alt);
        trigger.append(media.firstElementChild);
        media.append(trigger);

        trigger.addEventListener('click', event => {
            const rect = image.getBoundingClientRect();
            const description = media.parentElement.querySelector('figcaption');
            caption.textContent = description?.textContent.trim() || '';
            enlarged.alt = image.alt;
            enlarged.src = image.currentSrc || image.src;
            viewer.showModal();

            // When fitting would barely enlarge the image, zoom into the tapped
            // detail. Keyboard activation uses the center of the image.
            const startZoomed = rect.width > viewport.clientWidth * 0.85;
            const x = event.detail ? (event.clientX - rect.left) / rect.width : 0.5;
            const y = event.detail ? (event.clientY - rect.top) / rect.height : 0.5;
            setZoom(startZoomed, x, y);
        });
    }
}
