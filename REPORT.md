**What was built**  
A static web page (`public/`) that fetches the latest Hacker News top stories via a free Cloudflare Worker (`worker.js`). The worker filters for a hard‑coded whitelist of AI‑lab names (OpenAI, Anthropic, DeepMind, Google AI, Meta AI) and returns a minimal JSON payload. The client‑side script tags each story with a very simple sentiment label (positive / neutral / negative) using tiny word lists and displays the list. A text box lets users filter the list; input is safely escaped before rendering.

**Features**  
- Zero‑install static front‑end (HTML + CSS + vanilla JS).  
- Free Cloudflare Worker that proxies the Hacker News API and performs the whitelist filter.  
- Inline sentiment scoring (no external libraries).  
- User‑controlled filter box with proper escaping.  
- Works locally with a simple HTTP server; deployable to any static host.

**How it makes money**  
A freemium model: the free version shows only the latest ~30 stories and a basic sentiment tag. A paid tier (hosted on a paid Cloudflare plan or a custom backend) could:
1. Store historical sentiment data and render multi‑day charts.  
2. Export CSV/JSON for investors.  
3. Offer webhook alerts when sentiment spikes.  

**How to get users**  
1. **Reddit & HN communities** – post a short “real‑time AI‑lab sentiment monitor” link in r/MachineLearning, r/ArtificialIntelligence, and the “Show HN” thread.  
2. **Twitter/X** – tweet a screenshot of the dashboard with hashtags #AI, #HackerNews, #Sentiment. Tag influential AI researchers to spark retweets.  
3. **Developer newsletters** – submit a one‑sentence description to newsletters like “Import AI” or “The Algorithm”.  
4. **Product‑hunt launch** – create a simple landing page, link to the static site, and ask early adopters for feedback.  

**Not finished**  
- No persistent storage → history limited to the current fetch.  
- Sentiment analysis is extremely naive; a proper library (e.g., VADER) would improve accuracy.  
- No authentication or rate‑limit handling for the worker.  

**First steps for growth**  
- Deploy the worker to a personal Cloudflare account and add a custom domain (`sentiment.yourdomain.com`).  
- Write a short “How‑to‑use” blog post and share it in AI‑focused Discord servers.  
- Collect email addresses via a tiny Mailchimp embed for a future “premium alerts” feature.  
