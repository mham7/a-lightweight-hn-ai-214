addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request));
});

async function handleRequest(request) {
  const url = new URL(request.url);
  if (url.pathname !== '/api') {
    return new Response('Not Found', { status: 404 });
  }

  // Whitelisted AI‑lab keywords
  const labs = ['OpenAI', 'Anthropic', 'DeepMind', 'Google AI', 'Meta AI'];

  // Get the latest top story IDs (limit to first 30 for speed)
  const topRes = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
  const allIds = await topRes.json();
  const ids = allIds.slice(0, 30);

  // Fetch each story in parallel
  const fetches = ids.map(id =>
    fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).then(r => r.json())
  );
  const items = await Promise.all(fetches);

  // Keep only items whose title mentions a whitelisted lab
  const filtered = items.filter(item =>
    item && item.title && labs.some(lab => item.title.includes(lab))
  );

  // Shape the output
  const result = filtered.map(i => ({
    id: i.id,
    title: i.title,
    url: i.url || `https://news.ycombinator.com/item?id=${i.id}`,
    score: i.score,
    time: i.time
  }));

  const json = JSON.stringify(result);
  return new Response(json, {
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    }
  });
}
