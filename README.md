# Dukes-Cool-Website

A responsive, tech-inspired personal website for Duke's cybersecurity journey. It uses plain HTML, CSS, and JavaScript, so it can be hosted anywhere or embedded in Google Sites.

## Customize

Open `script.js` and edit the `profile` object near the top:

- `name`, `role`, `intro`, and `email`
- `aboutLead` and `aboutBody`
- `focus`, `marquee`, and `stats`
- `journey` timeline entries
- `interests` cards

## Preview

From this repository folder, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages

1. Merge or keep the `build/cyber-about-site` branch.
2. Open **Settings → Pages** in GitHub.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` (or your chosen branch) and `/ (root)`.
5. Save. Your public URL will appear in the Pages section.

## Put it in Google Sites

1. Publish the site with GitHub Pages or another public HTTPS host.
2. Open Google Sites and choose a page.
3. Select **Embed → Embed code**.
4. Paste:

```html
<iframe
  src="YOUR_GITHUB_PAGES_URL"
  width="100%"
  height="800"
  style="border:0"
  allowfullscreen>
</iframe>
```

5. Replace `YOUR_GITHUB_PAGES_URL` with your published URL and publish the Google Site.

> Google Sites may block or restrict some third-party embeds. An HTTPS public URL is required.
