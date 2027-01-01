# AI Lab Sentiment Dashboard (minimal version)

A tiny static site that shows Hacker News stories mentioning major AI labs and tags each story with a very simple sentiment label.

## How to run locally

1. **Clone / copy the repo**  
   All files are self‑contained, no npm or build step required.

2. **Serve the `public/` folder**  
   ```bash
   cd public
   # Python 3
   python -m http.server 8000
   # then open http://localhost:8000 in a browser
   ```

3. **Deploy the Cloudflare Worker (optional but required for live data)**  
   * Install Wrangler (Cloudflare's CLI) if you haven’t already:  
     ```bash
     npm i -g @cloudflare/wrangler
     ```
   * Initialise a worker project in the root folder:  
     ```bash
     wrangler init --site .
     ```
   * Replace the generated `worker.js` with the one provided here.  
   * Publish:  
     ```bash
     wrangler publish
     ```
   * The worker will be reachable at `https://<your-subdomain>.workers.dev/api`.  
     If you host the static files on the same domain, you can proxy `/api` to that URL (or edit `app.js` to point to the full URL).

4. **Open the site** – you’ll see a list of recent HN stories that mention OpenAI, Anthropic, DeepMind, Google AI or Meta AI, each marked **positive**, **neutral** or **negative**.

## Security notes

* All user‑supplied text (the filter box) is escaped via `textContent` before being inserted into the DOM.  
* The worker returns JSON with `Access-Control-Allow-Origin: *` so the static page can fetch it from any host.

No API keys, no paid services. Enjoy!  

---  

© 2027 – MIT License
