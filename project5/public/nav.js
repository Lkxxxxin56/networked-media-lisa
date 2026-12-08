const navLinks = document.querySelectorAll('nav .links a');
const currentPath = window.location.pathname.replace(/\/$/, '') || '/';

navLinks.forEach(link => {
    if (link.classList.contains('logo')) return;

    const linkPath = new URL(link.href).pathname.replace(/\/$/, '') || '/';
    const isCurrentPage = currentPath === linkPath || currentPath.startsWith(`${linkPath}/`);

    if (isCurrentPage) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
    }

    link.addEventListener('click', () => {
        navLinks.forEach(otherLink => otherLink.classList.remove('is-active'));
        link.classList.add('is-active');
    });
});
