/*
  LIST OF PRACTICE EXAMS (the interactive answer sheets). Add one block per exam.
  Every exam needs a folder with the same name as its "id" inside the exams folder,
  containing an exam.js file with the questions (copy exams/_template).

  id:          folder name, lowercase, no spaces, e.g. "a1-horen-exam-02"
  title:       shown on the site
  level:       "A1", "A2", "B1" or "B2"
  module:      "hoeren", "lesen", "schreiben" or "sprechen"
  modules:     optional array for a combined exam, e.g. ["hoeren", "lesen"]
  date:        publish date as YYYY-MM-DD
  description: optional one-line text
  page:        optional. Path to a standalone ready-made answer sheet HTML page, used instead of exam.js.
  test:        optional. The id of the matching model test video in tests/index.js.
               When set, the exam page shows a "Watch the model test video" link.
*/
window.EXAMS = [
  {
    id: "a1-horen-lesen-03",
    title: "A1 Hören & Lesen Modelltest 03",
    level: "A1",
    modules: ["hoeren", "lesen"],
    date: "2026-12-28",
    description: "Interactive Online Exam with 15 Questions",
    page: "exams/a1-horen-lesen-03/index.html",
  },
  {
    id: "a1-lesen-06",
    title: "A1 Lesen Modelltest 06",
    level: "A1",
    module: "lesen",
    date: "2026-12-24",
    description: "Interactive Online Exam with 15 Questions",
    page: "exams/a1-lesen-06/index.html",
  },
  {
    id: "a1-horen-10",
    title: "A1 Hören Modelltest 10",
    level: "A1",
    module: "hoeren",
    date: "2026-12-20",
    description: "Interactive Online Exam with 15 Questions",
    page: "exams/a1-horen-10/index.html",
    test: "a1-hoeren-modelltest-10",
  },
  {
    id: "a2-lesen-02",
    title: "A2 Lesen Modelltest 02",
    level: "A2",
    module: "lesen",
    date: "2026-12-16",
    description: "Interactive Online Exam with 20 Questions",
    page: "exams/a2-lesen-02/index.html",
  },
  {
    id: "a2-horen-02",
    title: "A2 Hören Modelltest 02",
    level: "A2",
    module: "hoeren",
    date: "2026-12-12",
    description: "Interactive Online Exam with 20 Questions",
    page: "exams/a2-horen-02/index.html",
  },
  {
    id: "a2-horen-01",
    title: "A2 Hören Modelltest 01",
    level: "A2",
    module: "hoeren",
    date: "2026-11-18",
    description: "Interactive Online Exam with 20 Questions",
    page: "exams/a2-horen-01/index.html", // ready-made answer sheet page
  },
];
