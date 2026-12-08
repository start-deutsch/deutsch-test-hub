/*
  TEMPLATE for a practice exam. Copy this whole "_template" folder, rename the copy (for example "a1-hoeren-exam-02"),
  edit the questions below, then add the exam to exams/index.js.

  Question types:
    mc    multiple choice. "answer" is the letter of the correct option ("a" = first option).
          For several correct answers use a list: answer: ["a", "c"]
    tf    true/false. "answer" is "richtig" or "falsch".
    text  typed answer. "answer" is a list of accepted spellings. Capital letters, extra spaces,
          ß/ss and ä/ae are ignored when checking.

  Optional on any question: explanation: "shown after checking", image: "image.png" (put the file in this folder).
  A { heading: "Teil 1", text: "optional reading passage" } line starts a new part.
  Keep every line inside { } and put a comma at the end of each line. The site will tell you
  on the page if something is wrong.
*/
window.TEST_DATA = {
  instructions: "Choose the correct answer.",
  passPercent: 60,
  questions: [
    { heading: "Teil 1" },
    { q: "Question text?", type: "mc", options: ["Option 1", "Option 2", "Option 3"], answer: "a", explanation: "Optional explanation." },
    { q: "Statement to judge.", type: "tf", answer: "richtig" },
    { q: "Type the answer.", type: "text", answer: ["accepted answer", "another accepted spelling"] },
  ],
};
