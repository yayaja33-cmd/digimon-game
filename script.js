let hunger = 10;

const hungerElement = document.getElementById('hunger');
const feedButton = document.getElementById('feed-btn');

feedButton.addEventListener('click', () => {
  hunger -= 1;
  hungerElement.textContent = hunger;
});
