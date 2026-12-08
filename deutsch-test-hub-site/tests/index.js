/*
  LIST OF MODEL TEST VIDEOS. Add one block per video (the site sorts by date, newest first).
  Videos need no folder. Interactive answer sheets are separate: see exams/index.js.

  id:          lowercase, no spaces, e.g. "a1-hoeren-modelltest-02"
  title:       shown on the site
  level:       "A1", "A2", "B1" or "B2"
  module:      "hoeren", "lesen", "schreiben" or "sprechen"
  date:        publish date as YYYY-MM-DD
  youtube:     YouTube link or the 11-character video ID
  description: optional one-line text
  exam:        optional. The id of the matching practice exam in exams/index.js.
               When set, the video page shows a "Practice this test online" button.
*/
window.TESTS = [
  {
    id: "a2-hoeren-modelltest-01",
    exam: "a2-hoeren-modelltest-01",
    title: "Goethe A2 Hören Modelltest 01 (sample)",
    level: "A2",
    module: "hoeren",
    date: "2026-12-07",
    youtube: "",
    description: "Sample video entry. Add your YouTube link in tests/index.js.",
  },
  {
    id: "a1-lesen-modelltest-01",
    exam: "a1-lesen-modelltest-01",
    title: "Goethe A1 Lesen Modelltest 01 (sample)",
    level: "A1",
    module: "lesen",
    date: "2026-12-06",
    youtube: "",
    description: "Sample video entry. Add your YouTube link in tests/index.js.",
  },
  {
    id: "a1-hoeren-modelltest-01",
    exam: "a1-hoeren-modelltest-01",
    title: "Goethe A1 Hören Modelltest 01 (sample)",
    level: "A1",
    module: "hoeren",
    date: "2026-12-05",
    youtube: "",
    description: "Sample video entry. Add your YouTube link in tests/index.js.",
  },
];
