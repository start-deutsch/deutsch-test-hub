# Goethe Test Hub

Folder layout for the YouTube channel's answer sheets (GitHub Pages).

    index.html            landing page that lists every test
    a2-hoeren-01/         first test (A2 Hören)
    _template/            copy of the sheet to start the next test from

## Add a new test
1. Copy the `_template` folder and rename it, e.g. `a2-hoeren-02` or `b1-lesen-01`.
2. In the new `index.html`, edit the `SECTIONS` data (questions, options, key `k`, evidence `why`) and the title.
3. Add one `<li>` line for it in the top-level `index.html`.
4. Upload to GitHub and commit. The page appears at
   `https://YOUR-USERNAME.github.io/REPO-NAME/a2-hoeren-02/`.

Put that link in the video description and a pinned comment.
