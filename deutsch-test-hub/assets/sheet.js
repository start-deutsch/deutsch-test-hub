/* Interactive answer sheet. Reads the data in tests/<id>/test.js and runs entirely in the browser. */

function normalizeText(s) {
  return String(s)
    .normalize("NFC")
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[.!?]+$/, "")
    .trim();
}

const LETTERS = "abcdefghij";

/** Returns a list of plain-English problems in the test file, so mistakes are easy to spot. */
function validateTest(data) {
  const problems = [];
  if (!data || !Array.isArray(data.questions) || !data.questions.length) return ["The file has no questions list."];
  let n = 0;
  data.questions.forEach((q) => {
    if (q.heading && !q.q) return;
    n++;
    const where = `Question ${n}`;
    if (!q.q) problems.push(`${where}: missing "q" (the question text).`);
    const type = q.type || "mc";
    if (type === "mc") {
      if (!Array.isArray(q.options) || q.options.length < 2) problems.push(`${where}: needs "options" with at least 2 choices.`);
      else {
        const answers = [].concat(q.answer || []);
        if (!answers.length) problems.push(`${where}: missing "answer" (for example "b").`);
        answers.forEach((a) => {
          if (LETTERS.indexOf(String(a)) < 0 || LETTERS.indexOf(String(a)) >= q.options.length)
            problems.push(`${where}: answer "${a}" does not match any option (use letters a, b, c ...).`);
        });
      }
    } else if (type === "tf") {
      if (!["richtig", "falsch"].includes(String(q.answer))) problems.push(`${where}: answer must be "richtig" or "falsch".`);
    } else if (type === "text") {
      if (![].concat(q.answer || []).length) problems.push(`${where}: missing "answer" (the accepted text).`);
    } else problems.push(`${where}: unknown type "${type}" (use "mc", "tf" or "text").`);
  });
  return problems;
}

function renderSheet(root, data) {
  const problems = validateTest(data);
  if (problems.length) {
    root.append(
      el("div", { class: "notice error" }, el("strong", {}, "This answer sheet has a problem:"), el("ul", {}, problems.map((p) => el("li", {}, p)))),
    );
    return;
  }

  const passPercent = Number(data.passPercent) || 60;
  const items = []; // one entry per real question
  const form = el("form", { class: "sheet", id: "sheet-form", novalidate: true });
  let n = 0;

  data.questions.forEach((q) => {
    if (q.heading && !q.q) {
      form.append(el("h3", { class: "sheet-heading" }, q.heading), q.text ? el("p", { class: "passage" }, q.text) : null);
      return;
    }
    n++;
    const type = q.type || "mc";
    const name = "q" + n;
    const box = el("fieldset", { class: "question" }, el("legend", {}, el("span", { class: "num" }, n), " ", q.q));
    if (q.image) box.append(el("img", { class: "q-image", src: q.image, alt: q.imageAlt || "" }));
    const multi = type === "mc" && Array.isArray(q.answer) && q.answer.length > 1;
    let inputs = [];

    if (type === "mc" || type === "tf") {
      const opts = type === "tf" ? [["richtig", "Richtig"], ["falsch", "Falsch"]] : q.options.map((o, i) => [LETTERS[i], o]);
      opts.forEach(([value, label]) => {
        const input = el("input", { type: multi ? "checkbox" : "radio", name, value });
        inputs.push(input);
        box.append(el("label", { class: "choice" }, input, type === "tf" ? null : el("b", {}, value + ")"), el("span", {}, label)));
      });
    } else {
      const input = el("input", { type: "text", name, class: "text-answer", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Your answer" });
      inputs.push(input);
      box.append(input);
    }

    const feedback = el("div", { class: "feedback", hidden: true });
    box.append(feedback);
    form.append(box);

    const userAnswer = () => {
      if (type === "text") return inputs[0].value.trim();
      const chosen = inputs.filter((i) => i.checked).map((i) => i.value);
      return type === "mc" && multi ? chosen : chosen[0] || "";
    };
    const correctText = () => {
      if (type === "text") return [].concat(q.answer).join(" / ");
      if (type === "tf") return q.answer === "richtig" ? "Richtig" : "Falsch";
      return [].concat(q.answer).map((a) => `${a}) ${q.options[LETTERS.indexOf(a)]}`).join(", ");
    };
    const shownAnswer = (a) => {
      if (type === "text") return a;
      if (type === "tf") return a ? (a === "richtig" ? "Richtig" : "Falsch") : "";
      return [].concat(a).filter(Boolean).map((x) => `${x}) ${q.options[LETTERS.indexOf(x)]}`).join(", ");
    };
    const isAnswered = () => (Array.isArray(userAnswer()) ? userAnswer().length > 0 : userAnswer() !== "");
    const isCorrect = () => {
      const a = userAnswer();
      if (type === "text") return [].concat(q.answer).some((acc) => normalizeText(acc) === normalizeText(a));
      if (type === "tf") return a === q.answer;
      const want = [].concat(q.answer).slice().sort().join(",");
      return [].concat(a).slice().sort().join(",") === want;
    };

    items.push({ box, inputs, feedback, isAnswered, isCorrect, shownAnswer, userAnswer, correctText, explanation: q.explanation });
  });

  const progress = el("p", { class: "progress", "aria-live": "polite" });
  const result = el("div", { class: "result", hidden: true, tabindex: "-1" });
  const checkBtn = el("button", { type: "submit", form: "sheet-form", class: "btn primary" }, "Check my answers");
  const resetBtn = el("button", { type: "button", class: "btn", hidden: true }, "Try again");
  const bar = el("div", { class: "sheet-actions" }, checkBtn, resetBtn);

  const updateProgress = () => {
    const done = items.filter((i) => i.isAnswered()).length;
    progress.textContent = `${done} of ${items.length} answered`;
  };
  form.addEventListener("input", updateProgress);
  updateProgress();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let correct = 0;
    let blank = 0;
    items.forEach((it) => {
      const answered = it.isAnswered();
      const ok = answered && it.isCorrect();
      if (ok) correct++;
      if (!answered) blank++;
      it.box.classList.remove("is-correct", "is-wrong", "is-blank");
      it.box.classList.add(ok ? "is-correct" : answered ? "is-wrong" : "is-blank");
      it.inputs.forEach((i) => (i.disabled = true));
      it.feedback.replaceChildren(
        ...[
          el("p", { class: "verdict" }, ok ? "Correct" : answered ? "Not correct" : "Not answered"),
          ok ? null : el("p", {}, "Your answer: ", el("b", {}, answered ? it.shownAnswer(it.userAnswer()) : "none")),
          ok ? null : el("p", {}, "Correct answer: ", el("b", {}, it.correctText())),
          it.explanation ? el("p", { class: "explain" }, it.explanation) : null,
        ].filter(Boolean),
      );
      it.feedback.hidden = false;
    });
    const percent = Math.round((correct / items.length) * 100);
    const passed = percent >= passPercent;
    result.replaceChildren(
      el("p", { class: "score" }, `${correct} / ${items.length}`),
      el("p", {}, `${percent}% · ${passed ? "Passed" : "Not passed yet"} (pass mark ${passPercent}%)`),
      el("p", { class: "meta" }, `${items.length - correct - blank} wrong · ${blank} unanswered`),
    );
    result.className = "result " + (passed ? "pass" : "fail");
    result.hidden = false;
    checkBtn.hidden = true;
    resetBtn.hidden = false;
    result.focus();
    result.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  resetBtn.addEventListener("click", () => {
    form.reset();
    items.forEach((it) => {
      it.inputs.forEach((i) => (i.disabled = false));
      it.box.classList.remove("is-correct", "is-wrong", "is-blank");
      it.feedback.hidden = true;
    });
    result.hidden = true;
    checkBtn.hidden = false;
    resetBtn.hidden = true;
    updateProgress();
    window.scrollTo({ top: root.offsetTop - 80, behavior: "smooth" });
  });

  if (data.instructions) root.append(el("p", { class: "instructions" }, data.instructions));
  root.append(form, el("div", { class: "sheet-foot" }, progress, bar), result);
}
