/* Sample listening answer sheet (original practice text). Replace with your own questions. */
window.TEST_DATA = {
  instructions: "Listen to the recording in the video. Then choose the correct answer.",
  questions: [
    { heading: "Teil 1" },
    { q: "Warum ruft Herr Becker an?", type: "mc", options: ["Er möchte einen Termin ändern.", "Er möchte ein Zimmer buchen.", "Er hat seinen Schlüssel verloren."], answer: "a" },
    { q: "Der neue Termin ist am Donnerstag.", type: "tf", answer: "richtig" },
    { q: "Um wie viel Uhr ist der Termin? (Uhrzeit)", type: "text", answer: ["14 Uhr", "14.00 Uhr", "14:00 Uhr", "14.00", "14:00"] },
  ],
};
