# Dukes-Cool-Website

A one-file, responsive cybersecurity portfolio page.

The complete page is in `index.html`. All HTML, CSS, and JavaScript are embedded in that one file, so it can be previewed or uploaded to a compatible HTML host.

## Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Put it in Google Sites

Google Sites does not allow uploading a standalone HTML file directly. Host `index.html` using GitHub Pages or another public HTTPS host, then embed it:

1. Publish this branch with GitHub Pages under **Settings → Pages**.
2. In Google Sites, choose **Embed → Embed code**.
3. Paste:

```html
<iframe
  src="YOUR_PUBLIC_INDEX_URL"
  width="100%"
  height="800"
  style="border:0"
  allowfullscreen>
</iframe>
```

4. Replace `YOUR_PUBLIC_INDEX_URL` with the HTTPS URL for `index.html` and publish the Google Site.
