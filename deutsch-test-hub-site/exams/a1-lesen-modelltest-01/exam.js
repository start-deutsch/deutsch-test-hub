/* Sample answer sheet. The text below is original practice material, not official Goethe content. */
window.TEST_DATA = {
  instructions: "Read the email and answer the questions.",
  passPercent: 60,
  questions: [
    {
      heading: "Teil 1",
      text: "Hallo Anna,\nam Samstag habe ich Geburtstag. Ich mache eine kleine Party bei mir zu Hause, Bahnhofstraße 12. Die Party beginnt um 18 Uhr. Bitte bring einen Salat mit. Kommst du?\nViele Grüße, Lena",
    },
    {
      q: "Wann beginnt die Party?",
      type: "mc",
      options: ["Um 16 Uhr", "Um 18 Uhr", "Um 20 Uhr"],
      answer: "b",
      explanation: "Im Text steht: „Die Party beginnt um 18 Uhr.“",
    },
    {
      q: "Lena feiert die Party in einem Restaurant.",
      type: "tf",
      answer: "falsch",
      explanation: "Lena feiert bei sich zu Hause.",
    },
    {
      q: "Was steht in der E-Mail? (Zwei Antworten)",
      type: "mc",
      options: ["Anna soll einen Salat mitbringen.", "Anna soll Getränke kaufen.", "Die Party ist am Samstag."],
      answer: ["a", "c"],
    },
    {
      q: "In welcher Straße wohnt Lena?",
      type: "text",
      answer: ["Bahnhofstraße", "Bahnhofstrasse"],
      explanation: "Lena wohnt in der Bahnhofstraße 12.",
    },
  ],
};
