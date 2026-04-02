// For the mobile nav

const btnNav = document.querySelector('.btn-mobile-nav');
const navBar = document.querySelector('.nav-bar');

navBar.addEventListener('click', function () {
  navBar.classList.toggle('nav-open');
});
