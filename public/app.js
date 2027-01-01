// Simple sentiment based on tiny word lists
const POSITIVE = ['good','great','positive','awesome','love','excellent','fantastic','nice'];
const NEGATIVE = ['bad','terrible','negative','hate','poor','worst','awful','sucks'];

function sentiment(text) {
  let score = 0;
  const words = text.toLowerCase().split(/\W+/);
  words.forEach(w => {
    if (POSITIVE.includes(w)) score++;
    if (NEGATIVE.includes(w)) score--;
  });
  if (score > 0) return 'positive';
  if (score < 0) return 'negative';
  return 'neutral';
}

// Escape any user‑provided text before inserting into the DOM
function safeText(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Render list of stories
function render(stories) {
  const ul = document.getElementById('stories');
  ul.innerHTML = '';
  stories.forEach(s => {
    const li = document.createElement('li');
    const title = safeText(s.title);
    const sent = sentiment(s.title);
    li.innerHTML = `<a href="${s.url}" target="_blank">${title}</a> <strong>${sent}</strong>`;
    ul.appendChild(li);
  });
}

// Load data from the Cloudflare Worker
function loadData(filter = '') {
  fetch('/api')
    .then(r => r.json())
    .then(data => {
      let stories = data;
      if (filter) {
        const f = filter.toLowerCase();
        stories = stories.filter(s => s.title.toLowerCase().includes(f));
      }
      render(stories);
    })
    .catch(err => console.error('Error loading data', err));
}

// Initialize UI
document.addEventListener('DOMContentLoaded', () => {
  const filterInput = document.getElementById('filter');
  filterInput.addEventListener('input', e => {
    loadData(e.target.value.trim());
  });
  loadData(); // initial load
});
