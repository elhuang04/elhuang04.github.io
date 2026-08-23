const navbar = document.getElementById('navbar');

const updateNavbarState = () => {
  navbar.classList.toggle('nav-scrolled', window.scrollY > 12);
};

window.addEventListener('scroll', updateNavbarState, { passive: true });
updateNavbarState();