# आठवणींच्या वाटेवर... — Marathi travel book sample

This is a static, four-page flipbook website prepared from your uploaded PDF.

## Files
- `index.html` — the book reader and page-turn controls
- `pages/page-1.jpg` to `pages/page-4.jpg` — rendered pages from your PDF

## Publish it free with GitHub Pages

1. Sign in at https://github.com
2. Click the **+** button (top-right) and choose **New repository**.
3. Repository name: `marathi-travel-book`
4. Choose **Public**.
5. Tick **Add a README file** if the option is shown.
6. Click **Create repository**.
7. On the repository page, click **Add file** → **Upload files**.
8. Unzip this website ZIP on your computer first.
9. Drag the `index.html` file and the whole `pages` folder into the upload area. (You can drag both together.)
10. Scroll down and click **Commit changes**.
11. In the repository, open **Settings**.
12. In the left sidebar, choose **Pages** (under “Code and automation”).
13. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
14. Set **Branch** to `main` and folder to `/ (root)`.
15. Click **Save**.
16. Wait a minute or two, then refresh the Pages settings screen. GitHub will show your public website URL, usually `https://YOUR-USERNAME.github.io/marathi-travel-book/`.
17. Open that URL on your phone and computer to test it.

## Important
- The repository must be **Public** for free GitHub Pages on a personal GitHub account.
- The first page is the cover. On desktop, it appears by itself; the next turn opens the two-page spread. On phones, the reader switches to a single-page view.
- The reader loads the page-flip library from jsDelivr CDN, so the visitor needs an internet connection.
- Keep a backup of your original Canva design and PDF.
- This is a sample, not a permanent guarantee: GitHub Pages is a free service and its terms, limits, and availability can change.

## Updating the book later
1. Edit the design in Canva.
2. Download the complete updated PDF.
3. Render each PDF page as a JPG image (or ask ChatGPT to prepare an updated website package).
4. Replace the existing `pages/page-*.jpg` files in the GitHub repository with the new page images.
5. Commit the changes. The same website URL will update.

## If the website shows 404
- Check that `index.html` is in the repository root, not inside an extra nested folder.
- Check Settings → Pages is set to branch `main`, folder `/ (root)`.
- Wait a few minutes and refresh.
