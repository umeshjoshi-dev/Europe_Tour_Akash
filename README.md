# आठवणींच्या वाटेवर — Marathi Travel Book Website

This is a responsive, text-based Marathi travel book website. Articles are stored separately in `articles.json`; the website builds the contents list and previous/next navigation automatically.

## Preview locally

Because the site loads `articles.json`, run it through a local web server rather than opening `index.html` directly. In this folder run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish on GitHub Pages

1. Create a public GitHub repository.
2. Upload the contents of this folder (not the ZIP itself) to the repository root.
3. In Settings → Pages, select **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. Open the published URL after GitHub finishes deployment.

## Add a new article

1. Open `articles.json`.
2. Add a new article object with `number`, `title`, `subtitle`, `country`, and `body` (an array of paragraphs).
3. Give it the desired number. The contents and navigation are sorted by `number` automatically. If inserting between existing entries, renumber the later articles so the sequence stays 1, 2, 3...
4. Commit the updated `articles.json` to GitHub.

Example:

```json
{
  "number": 14,
  "title": "नवीन लेखाचे शीर्षक",
  "subtitle": "लहान उपशीर्षक",
  "country": "देश",
  "body": ["पहिला परिच्छेद.", "दुसरा परिच्छेद."],
  "images": ["images/article-14/photo-1.jpg"]
}
```

## Add photos later

1. Upload photos into the matching folder, for example `images/article-03/`.
2. Add their paths to that article's `images` array in `articles.json`.
3. Commit both the photo files and `articles.json`.

No PDF or JPG page conversion is required. JPG/PNG photos are used as photographs within the article, not as full-page screenshots.

## Important

- Keep `index.html`, `style.css`, `app.js`, and `articles.json` together in the repository root.
- Keep the `images` folder and its subfolders.
- The current cover image is reused from the earlier four-page sample. Replace `images/cover/cover.jpg` with a final cover image whenever ready.
- The author name currently follows the sample book cover. Please confirm the exact preferred spelling before public launch.
- Text is included as supplied; factual checking and copy-editing have not been performed.
