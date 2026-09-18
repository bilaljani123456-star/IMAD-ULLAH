const API_URL = 'https://v2.jokeapi.dev/joke/Any?safe-mode&type=single,twopart';
const jokeButton = document.querySelector('#joke-button');
const copyButton = document.querySelector('#copy-button');
const content = document.querySelector('#joke-content');
const category = document.querySelector('#category');
const jokeNumber = document.querySelector('#joke-number');
const errorMessage = document.querySelector('#error-message');
const toast = document.querySelector('#toast');
let currentJoke = '';
let jokeCount = 0;

function setLoading(isLoading) {
  jokeButton.disabled = isLoading;
  jokeButton.innerHTML = isLoading ? '<span aria-hidden="true">…</span> Finding a laugh' : '<span aria-hidden="true">✦</span> Tell me a joke';
  content.classList.toggle('loading', isLoading);
}

function displayJoke(joke) {
  currentJoke = joke.type === 'twopart' ? `${joke.setup}\n\n${joke.delivery}` : joke.joke;
  content.innerHTML = joke.type === 'twopart'
    ? `<p class="setup">${escapeHtml(joke.setup)}</p><p class="delivery">${escapeHtml(joke.delivery)}</p>`
    : `<p class="joke-text">${escapeHtml(joke.joke)}</p>`;
  category.textContent = joke.category.toUpperCase();
  jokeNumber.textContent = `# ${String(++jokeCount).padStart(2, '0')}`;
  copyButton.disabled = false;
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' }[character]));
}

async function getJoke() {
  setLoading(true);
  errorMessage.hidden = true;
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Network response was not ok');
    const joke = await response.json();
    if (joke.error) throw new Error(joke.message);
    displayJoke(joke);
  } catch (error) {
    errorMessage.hidden = false;
    console.error('Unable to load joke:', error);
  } finally {
    setLoading(false);
  }
}

copyButton.addEventListener('click', async () => {
  if (!currentJoke) return;
  try {
    await navigator.clipboard.writeText(currentJoke);
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 1800);
  } catch (error) {
    errorMessage.textContent = 'Copy is unavailable in this browser. Select the joke text instead.';
    errorMessage.hidden = false;
  }
});

jokeButton.addEventListener('click', getJoke);
