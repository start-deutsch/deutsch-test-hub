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
    id: "a1-hören-modelltest-01",
    exam: "a1-hören-modelltest-01",
    title: "Goethe A1 Hören Modelltest 01",
    level: "A1",
    module: "Hören",
    date: "2026-12-07",
    youtube: "https://youtu.be/bcVZ4ti-WGA?si=jZ5iaiqSq-tHa3yD",
    description: "Goethe A1 Hören Modelltest 01 mit Lösungen | German A1 Listening Test with answers! Prepare for the Goethe-Zertifikat A1 (Start Deutsch 1) exam with this German A1 listening model test. Practice your listening comprehension, understand spoken German, and check your answers with the solutions.",
  },
  {
    id: "a1-hören-modelltest-02",
    exam: "a1-hören-modelltest-02",
    title: "Goethe A1 Hören Modelltest 02",
    level: "A1",
    module: "Hören",
    date: "2026-12-07",
    youtube: "https://youtu.be/zoU7_8oT0n0?si=0ZBc9Qr2QZPaGAvB",
    description: "Sample video entry. Add your YouTube link in tests/index.js.",
  },
  {
    id: "a1-lesen-modelltest-01",
    exam: "a1-lesen-modelltest-01",
    title: "Goethe A1 Lesen Modelltest 01",
    level: "A1",
    module: "Lesen",
    date: "2026-12-07",
    youtube: "https://youtu.be/IdDsFGNZECc?si=L1kSxLRclAbpnWTo",
    description: "Sample video entry. Add your YouTube link in tests/index.js.",
  },
  {
    id: "a2-hören-modelltest-01",
    exam: "a2-hören-modelltest-01",
    title: "Goethe A2 Hören Modelltest 01",
    level: "A2",
    module: "Hören",
    date: "2026-12-07",
    youtube: "https://youtu.be/W8CcbNrpbaM?si=kVukPfdpq8GqPZkM",
    description: "Sample video entry. Add your YouTube link in tests/index.js.",
  },
];
