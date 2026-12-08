/*
  LIST OF PRACTICE EXAMS (the interactive answer sheets). Add one block per exam.
  Every exam needs a folder with the same name as its "id" inside the exams folder,
  containing an exam.js file with the questions (copy exams/_template).

  id:          folder name, lowercase, no spaces, e.g. "a1-horen-exam-02"
  title:       shown on the site
  level:       "A1", "A2", "B1" or "B2"
  module:      "horen", "lesen", "schreiben" or "sprechen"
  date:        publish date as YYYY-MM-DD
  description: optional one-line text
  page:        optional. Path to a ready-made answer sheet HTML page, used instead of exam.js.
  test:        optional. The id of the matching model test video in tests/index.js.
               When set, the exam page shows a "Watch the model test video" link.
*/
window.EXAMS = [
  {
    id: "a2-horen-modelltest-179",
    title: "A2 Hören Modelltest 179",
    level: "A2",
    module: "horen",
    date: "2026-12-08",
    description: "Play the video and mark one answer per question. Your marks are kept in this browser. Check answers shows the key and your score.",
    page: "exams/a2-horen-modelltest-179/index.html", // ready-made answer sheet page (shown inside the site)
  },
  {
    id: "a2-horen-modelltest-01",
    title: "A2 Hören Modelltest 01 (sample)",
    level: "A2",
    module: "hoeren",
    date: "2026-12-07",
    description: "Sample interactive practice quiz",
    test: "a2-hoeren-modelltest-01",
  },
  {
    id: "a1-lesen-modelltest-01",
    title: "A1 Lesen Modelltest 01 (sample)",
    level: "A1",
    module: "lesen",
    date: "2026-12-06",
    description: "Sample test showing every question type. Delete it when you add your own.",
    test: "a1-lesen-modelltest-01",
  },
  {
    id: "a1-horen-modelltest-01",
    title: "A1 Hören Modelltest 01 (sample)",
    level: "A1",
    module: "hoeren",
    date: "2026-12-05",
    description: "Sample interactive practice quiz",
    test: "a1-hoeren-modelltest-01",
  },
];
