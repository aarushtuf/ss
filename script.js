// Get the main parts of the page so we can change them with JavaScript
const title = document.querySelector('h1');
const button = document.querySelector('.btn');
const smallInput = document.getElementById('smallInput');
const smallBtn = document.getElementById('smallBtn');
const smallOutput = document.getElementById('smallOutput');

// Change the title to a new option each time the button is clicked
const titleOptions = [
  'Creative UI Controls',
  'Coding Time',
  'Web Magic',
  'Simple and Fun',
  'Nice Work!'
];
let titleIndex = 0;

button.addEventListener('click', () => {
    titleIndex = (titleIndex + 1) % titleOptions.length;
    title.style.color = '#22d3ee';
    title.textContent = titleOptions[titleIndex];
    title.style.fontSize = '2.2rem';
    title.style.webkitTextStroke = '1px #0f172a';
    title.style.textShadow = '0 1px 0 #0f172a';
});

// Mix up the letters in the text so it looks scrambled
function scrambleText(text) {
  return text
    .split(' ')
    .map(word => {
      const letters = Array.from(word);
      for (let i = letters.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [letters[i], letters[j]] = [letters[j], letters[i]];
      }
      return letters.join('');
    })
    .join(' ');
}

// Show the scrambled text on the page when the button is clicked
smallBtn.addEventListener('click', () => {
    const text = smallInput.value.trim();
    smallOutput.textContent = text ? scrambleText(text) : 'Type something first.';
});
function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Get the buttons for the background and counter features
const bgBtn = document.getElementById('bgBtn');
const pageResetBtn = document.getElementById('pageResetBtn');
const counterBtn = document.getElementById('counterBtn');
const resetBtn = document.getElementById('resetBtn');
const counterOutput = document.getElementById('counterOutput');
let clickCount = 0;
let audioContext;

function playCounterSound() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }

  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }

  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(660, audioContext.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(880, audioContext.currentTime + 0.12);

  gainNode.gain.setValueAtTime(0.04, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.15);

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.15);
}

// Change the background to a random color when clicked
bgBtn.addEventListener('click', () => {
  const randomColor = getRandomColor();
  document.body.style.backgroundImage = 'none';
  document.body.style.backgroundColor = randomColor;
});

// Add one to the counter each time the button is pressed
counterBtn.addEventListener('click', () => {
  clickCount += 1;
  counterOutput.textContent = `Count: ${clickCount}`;
  playCounterSound();
});

// Reset the counter back to zero
resetBtn.addEventListener('click', () => {
  clickCount = 0;
  counterOutput.textContent = 'Count: 0';
});

// Reset the whole page to its starting look
pageResetBtn.addEventListener('click', () => {
  title.style.color = '';
  title.textContent = 'Creative UI Controls';
  title.style.fontSize = '';
  title.style.webkitTextStroke = '';
  title.style.textShadow = '';
  button.textContent = 'Change Title';
  button.style.backgroundColor = '';
  titleIndex = 0;
  title.textContent = titleOptions[titleIndex];
  smallInput.value = '';
  smallOutput.textContent = '';
  clickCount = 0;
  counterOutput.textContent = 'Count: 0';
  document.body.style.backgroundImage = '';
  document.body.style.backgroundColor = '';
  document.body.style.background = '';
});