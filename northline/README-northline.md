# Northline — commercial-cleaning website demonstration

A self-contained, fictional portfolio demonstration for a website repair and conversion-focused web-design service.

## Files

- `index.html` — responsive commercial cleaning website concept
- `quote.html` — interactive, three-step quotation journey and sample lead-brief generator
- `comparison.html` — side-by-side generic vs structured enquiry demonstration
- `style.css` — shared styling, responsive layouts and print rules
- `app.js` — navigation, form validation, step transitions and summary generation
- `assets/office-scene.svg` — original office illustration, no third-party image dependency

## How to view

Open `index.html` directly in any current web browser; the site is static and works locally. Follow the links to the quotation form and comparison page. To preview the same structure through a local server, run `python -m http.server 8000` in this folder and open `http://localhost:8000`.

## Useful demo sequence for a prospect

1. Open `index.html` and show the services and call-to-action.
2. Open `comparison.html` and show what a generic contact form misses.
3. Choose **Try the interactive form** and complete the three steps in `quote.html`.
4. Show the generated lead brief and explain what a real business would receive after secure deployment.

## Important limitations

- **Northline is fictional.** Company identity, service coverage and operational claims are illustrative.
- The quote flow is **demo-only**. No submissions are sent, logged, saved or transmitted. The page creates an in-memory summary that disappears on reload.
- The copy-to-clipboard feature uses only local browser APIs initiated by the user.
- For real use, replace the fictional copy, configure a secure form backend, add a business-specific privacy notice, verify real services and credentials, test accessibility, and set a policy for retention of lead information.
- The site does not claim to increase conversion by a quantified amount. Conversion can only be assessed using real traffic and before/after measurements.
- The illustration is original SVG, embedded locally for offline usability.

## What could be customized for the first client

The brand, typography and colours; verified area coverage; service descriptions; FAQ answers; approved photographs; social proof and trust marks (only if real); contact details; form fields, notification routing, spam controls and analytics.

## Deploying a static preview

Upload all files (preserving the folder structure) to a static hosting provider such as Cloudflare Pages or Netlify. Ensure links to `style.css`, `app.js`, and `assets/office-scene.svg` stay relative. Before accepting real visitor information, integrate a secure contact form with an appropriate privacy notice.
