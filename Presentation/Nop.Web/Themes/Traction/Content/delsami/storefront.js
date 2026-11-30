document.querySelectorAll('.delsami-rail').forEach((rail) => {
    const track = rail.querySelector('.delsami-track');
    if (track.children.length < 2) return;

    const controls = document.createElement('div');
    controls.className = 'delsami-rail-controls';
    const rtl = getComputedStyle(track).direction === 'rtl';
    const previous = createButton('قبلی', rtl ? '→' : '←', -1);
    const next = createButton('بعدی', rtl ? '←' : '→', 1);
    controls.append(previous, next);
    track.before(controls);

    function createButton(label, arrow, direction) {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', label);
        button.textContent = arrow;
        button.addEventListener('click', () => {
            const distance = track.firstElementChild.getBoundingClientRect().width
                + (parseFloat(getComputedStyle(track).columnGap) || 0);
            const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
            track.scrollBy({
                left: distance * direction * (rtl ? -1 : 1),
                behavior: reducedMotion ? 'auto' : 'smooth'
            });
        });
        return button;
    }

    function updateControls() {
        const maxScroll = track.scrollWidth - track.clientWidth;
        const position = Math.abs(track.scrollLeft);
        controls.hidden = maxScroll < 2;
        previous.disabled = position < 2;
        next.disabled = position >= maxScroll - 2;
    }

    track.addEventListener('scroll', updateControls, { passive: true });
    new ResizeObserver(updateControls).observe(track);
    updateControls();
});

const categoryMenu = document.querySelector('.delsami-category-menu');
if (categoryMenu) {
    document.addEventListener('click', (event) => {
        if (categoryMenu.open && !categoryMenu.contains(event.target)) {
            categoryMenu.open = false;
        }
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && categoryMenu.open && categoryMenu.contains(document.activeElement)) {
            event.stopPropagation();
            categoryMenu.open = false;
            categoryMenu.querySelector('summary').focus();
        }
    }, { capture: true });
}
