new Splide( '.splide', {
  type: "loop",
  padding: '3em',
} ).mount();

document.addEventListener('DOMContentLoaded', () => {
  new Zooming().listen('.js-zooming')
})

const image = document.getElementsByClassName('background-full');
new simpleParallax(image);