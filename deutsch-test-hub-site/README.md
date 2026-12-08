# Deutsch Test Hub – simple website

A plain website: no login, no database, no build step. It works on GitHub Pages as it is.

## How the site is organised

- **Model Tests / Videos** = your YouTube model test videos. List: `tests/index.js` (no folders needed).
- **Practice Exam** = the interactive answer sheets, published separately. List: `exams/index.js`,
  one folder per exam with an `exam.js` file holding the questions.
- A video and an exam can point to each other (`exam:` in `tests/index.js`, `test:` in `exams/index.js`).

## Every week: publish a new video (2 minutes)

1. Open `tests/index.js`, copy one block and change `id`, `title`, `level`, `module`, `date`, and paste your YouTube link into `youtube`.
2. Upload the change to GitHub.

## Every week: publish a new practice exam (about 5 minutes)

1. Copy the folder `exams/_template` and rename the copy, for example `a1-hoeren-exam-02` (lowercase, no spaces).
2. Open `exam.js` inside it and write the questions (the file explains the three question types).
3. Open `exams/index.js`, copy one block and change `id` (same as the folder name), `title`, `level`, `module`, `date`.
   Set `test:` to the matching video id if there is one.
4. Upload the changes to GitHub. The site updates in a minute or two.

To remove something, delete its block in the index file (and the exam's folder).
If an answer sheet has a mistake, the exam page shows exactly which question to fix.

## One-time setup

- `assets/site.js`, top of the file: set your YouTube channel link and contact email.
- Optional: save a photo as `assets/hero.jpg` (for example the Brandenburg Gate) and it appears on the right of the homepage banner. Use a photo you have the right to use.
- Delete the sample videos and exams when your first real ones are ready.
- GitHub Pages: create a repository, upload everything in this folder, then
  Settings → Pages → Deploy from branch → `main` / root. For `deutschtesthub.com`, add the domain under
  Settings → Pages → Custom domain and point your DNS to GitHub as instructed there.

## Preview on your computer

Double-click `index.html`. Everything works without a server, including answer sheets.

## Google AdSense checklist

Already done in this site: Privacy Policy page (linked in every footer), Disclaimer saying the site is not affiliated with the Goethe-Institut, no ads code near the video player or answer buttons, YouTube loads only after a click, `ads.txt`, `robots.txt`, `sitemap.xml`.

Do these yourself:
1. Replace the sample content with real, original tests and videos. Apply only when you have plenty (for example 15+ practice exams and several videos). Never copy official Goethe exam papers.
2. Fill in `contactEmail` in `assets/site.js`.
3. Add the YouTube links to `tests/index.js` so the Videos pages are not empty. Remove the "(sample)" items.
4. In AdSense go to Privacy & messaging and publish a consent message (Google-certified CMP) for EEA, UK and Switzerland visitors.
5. After approval, paste the AdSense snippet where the `<!-- AdSense -->` comment is (index, tests, exams, videos, about, privacy). Leave `test.html` and `exam.html` without ads. Put your publisher ID into `ads.txt`.
6. Label ad areas "Advertisement", never ask visitors to click ads, and never click your own ads.
