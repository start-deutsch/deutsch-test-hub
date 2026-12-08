/*
  LIST OF PRACTICE EXAMS (the interactive answer sheets). Add one block per exam.
  Every exam needs a folder with the same name as its "id" inside the exams folder,
  containing an exam.js file with the questions (copy exams/_template).

  id:          folder name, lowercase, no spaces, e.g. "a1-horen-exam-02"
  title:       shown on the site
  level:       "A1", "A2", "B1" or "B2"
  module:      "Hören", "lesen", "schreiben" or "sprechen"
  date:        publish date as YYYY-MM-DD
  description: optional one-line text
  page:        optional. Path to a ready-made answer sheet HTML page, used instead of exam.js.
  test:        optional. The id of the matching model test video in tests/index.js.
               When set, the exam page shows a "Watch the model test video" link.
*/
window.EXAMS = [
  {
    id: "a2-horen-modelltest-01",
    title: "A2 Hören Modelltest 01",
    level: "A2",
    module: "Hören",
    date: "2026-12-08",
    description: "Interactive online exam.",
    page: "exams/a2-horen-01/index.html", // ready-made answer sheet page (shown inside the site)
  },
  {
    id: "a2-horen-02",
    title: "A2 Hören Modelltest 02",
    level: "A2",
    module: "Hören",
    date: "2026-12-08",
    description: "Interactive online exam.",
    page: "exams/a2-horen-02/index.html",
  },
  {
    id: "a1-horen-modelltest-01",
    title: "A1 Hören Modelltest 01 (sample)",
    level: "A1",
    module: "Hören",
    date: "2026-12-05",
    description: "Sample interactive practice quiz",
    test: "a1-hoeren-modelltest-01",
  },
];
