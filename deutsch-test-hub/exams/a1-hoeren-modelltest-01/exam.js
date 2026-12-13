/* Sample listening answer sheet: watch the video, then answer. */
window.TEST_DATA = {
  instructions: "Listen to the recording in the video. Then choose the correct answer.",
  questions: [
    { heading: "Teil 1" },
    { q: "Wo ist das Gespräch?", type: "mc", options: ["Im Supermarkt", "Am Bahnhof", "In der Schule"], answer: "b" },
    { q: "Der Zug fährt um 9 Uhr ab.", type: "tf", answer: "richtig" },
    { q: "Wie viel kostet die Fahrkarte? (Zahl)", type: "text", answer: ["12", "12 Euro", "zwölf"] },
  ],
};
