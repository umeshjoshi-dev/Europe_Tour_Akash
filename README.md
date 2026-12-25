# आठवणींच्या वाटेवर… — Marathi flipbook

This version uses the original cover artwork and a real page-turn reader. The 13 Marathi articles are stored as editable text in `articles.json`; the contents page and page layout are generated automatically.

## Upload to your existing GitHub repository
1. Keep a backup of the current repository (optional but recommended).
2. In the repository, delete the old website files/folders, then commit the deletion.
3. Extract this ZIP on your computer.
4. Upload the **contents** of this folder to the repository root (so `index.html`, `articles.json`, `book-index.json`, `pages/` are at the top level).
5. Commit changes. Keep GitHub Pages set to `main` and `/ (root)`.

## Reading controls
- Swipe gently left/right to turn pages; keyboard arrows work on desktop.
- On phones, pinch with two fingers to zoom (up to 3×). The page area can be scrolled while zoomed.
- The cover has no extra previous/next buttons or distracting controls.

## Add or edit articles later
Edit `articles.json`. Each article has `number`, `title`, optional `subtitle` and `country`, and a `body` array of paragraphs. The contents and page breaks are regenerated in the browser automatically. Keep article numbers unique and in the order you want them to appear. Photos can be added later in a future enhancement without converting article text to images.

The flip animation library loads from jsDelivr, so an internet connection is needed when opening the reader.
