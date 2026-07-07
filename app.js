const letters = ["А", "Б", "В", "Г", "Д"];

const questions = [
  {
    type: "single",
    text: "На етикетці продукції А написано: «Термін зберігання 6 діб». Визначте термін зберігання продукції В, якщо він у 3 рази більший.",
    options: ["2 доби", "3 доби", "6 діб", "9 діб", "18 діб"],
    correct: 4,
    explanation: "Термін зберігання продукції В у 3 рази більший: 6 · 3 = 18 діб."
  },
  {
    type: "single",
    text: "У Віктора є бабуся, якій сьогодні виповнилося 52 роки. Якщо її вік округлити до десятків років, то вийде ...",
    options: ["0", "26", "50", "60", "100"],
    correct: 2,
    explanation: "Число 52 ближче до 50, ніж до 60, тому після округлення до десятків отримуємо 50."
  },
  {
    type: "single",
    text: "У групі навчаються 16 студентів. На кожного має припадати не менше 4 м² площі аудиторії. Чому може дорівнювати площа аудиторії?",
    options: ["58 м²", "72 м²", "48 м²", "56 м²", "60 м²"],
    correct: 1,
    explanation: "Мінімальна площа: 16 · 4 = 64 м². Із варіантів норму виконує лише 72 м²."
  },
  {
    type: "single",
    text: "За шість однакових порцій вареників з вишнями заплатили n г. о. Скільки коштує одна така порція?",
    options: ["n − 6", "n + 6", "6n", "n / 6", "6 / n"],
    correct: 3,
    explanation: "Щоб знайти ціну однієї порції, загальну вартість n треба поділити на 6."
  },
  {
    type: "single",
    text: "Кількість місць у кінозалі А дорівнює m. Визначте кількість місць у кінозалі В, якщо їх кількість у 10 разів більша.",
    options: ["m / 10", "m − 10", "m + 10", "10 / m", "10m"],
    correct: 4,
    explanation: "У 10 разів більше означає помножити на 10, отже в залі В є 10m місць."
  },
  {
    type: "single",
    text: "На курсах дизайнерів інтер’єру навчаються x юнаків та y дівчат. Кожен юнак створив по 5 проєктів, а кожна дівчина — по 2. Всього створено 110 проєктів. Укажіть рівняння.",
    options: ["2x + 5y = 110", "5x + 2y = 110", "10xy = 110", "7 + x + y = 110", "7xy = 110"],
    correct: 1,
    explanation: "Юнаки створили 5x проєктів, дівчата — 2y. Разом: 5x + 2y = 110."
  },
  {
    type: "single",
    text: "Марина вже вміє готувати 15 страв. Вона планує щотижня опановувати x нових страв, щоб через 4 тижні вміти готувати 43 страви. Визначте x.",
    options: ["8", "5", "4", "6", "7"],
    correct: 4,
    explanation: "Маємо рівняння 15 + 4x = 43. Тоді 4x = 28, звідси x = 7."
  },
  {
    type: "single",
    text: "Відомо, що n однакових надувних човнів коштують m гривень. Скільки гривень коштують 5 таких човнів?",
    options: ["m / 5n", "5 / mn", "n / 5m", "5mn", "5m / n"],
    correct: 4,
    explanation: "Один човен коштує m / n гривень, а п’ять таких човнів коштують 5m / n гривень."
  },
  {
    type: "single",
    text: "3D-принтер друкує одну піцу за 12 хвилин. Яку найбільшу кількість піц може надрукувати цей 3D-принтер за 4 години?",
    options: ["3", "16", "20", "24", "48"],
    correct: 2,
    explanation: "4 години = 240 хвилин. 240 : 12 = 20 піц."
  },
  {
    type: "single",
    text: "У німецькому супермаркеті ціна кожного товару становить певну кількість євро і 99 центів. Дітріх витратив 79 євро і 98 центів. Скільки товарів він купив?",
    image: "assets/task-10-prices.png",
    imageAlt: "Цінники з цінами 12.99, 5.99 і 6.99",
    options: ["2", "1", "3", "79", "98"],
    correct: 0,
    explanation: "Кожний товар має 99 центів у ціні. Два такі товари дають 198 центів, тобто 1 євро 98 центів. Отже, кількість товарів — 2."
  },
  {
    type: "open",
    text: "Марина відправила 75 мемів, Юля — на 15 менше, ніж Марина, а Микита відправив у 2 рази більше, ніж обидві дівчини разом. Скільки мемів відправив Микита?",
    placeholder: "Уведіть число",
    answers: ["270"],
    displayAnswer: "270",
    explanation: "Юля відправила 75 − 15 = 60 мемів. Разом дівчата відправили 135 мемів, а Микита — 135 · 2 = 270."
  },
  {
    type: "open",
    text: "Один волейбольний м’яч коштує 10 г. о., а набір з чотирьох таких м’ячів — 35 г. о. Клуб планує придбати 70 м’ячів. Якою буде найменша сума?",
    placeholder: "Уведіть число",
    answers: ["615"],
    displayAnswer: "615",
    explanation: "Найвигідніше взяти 17 наборів по 4 м’ячі: це 68 м’ячів за 595 г. о. Ще 2 м’ячі коштують 20 г. о. Разом 615 г. о."
  },
  {
    type: "open",
    text: "В Олени 12 цукерок з білого шоколаду і 17 з чорного, у Марини — 15 білих і 25 чорних. Олена з’їла одну чорну цукерку. Скільки чорних цукерок має з’їсти Марина, щоб відношення білих до чорних стало однаковим?",
    placeholder: "Уведіть число",
    answers: ["5"],
    displayAnswer: "5",
    explanation: "В Олени після цього 12 білих і 16 чорних, тобто 12 : 16 = 3 : 4. Для Марини: 15 : (25 − x) = 3 : 4, отже x = 5."
  },
  {
    type: "open",
    text: "Щодня учениця витрачає на малювання удвічі більше часу, ніж на навчання. Якщо вона буде малювати на 50 хв менше, а навчатися — на 10 хв більше, то ці часи стануть рівними. Скільки хвилин щодня дівчина малює?",
    placeholder: "Уведіть число",
    answers: ["120"],
    displayAnswer: "120",
    explanation: "Нехай навчання триває x хв, тоді малювання — 2x. Маємо 2x − 50 = x + 10, тому x = 60, а малювання триває 120 хв."
  },
  {
    type: "open",
    text: "Марина хоче орендувати квадроцикл на a днів. У компанії А: 26 г. о. фіксовано і 5 г. о. за день. У компанії В: 15 г. о. фіксовано і 5,5 г. о. за день. За якого найменшого цілого a компанія А буде дешевшою?",
    placeholder: "Уведіть число",
    answers: ["23"],
    displayAnswer: "23",
    explanation: "Порівнюємо: 26 + 5a < 15 + 5,5a. Тоді 11 < 0,5a, тобто a > 22. Найменше ціле значення — 23."
  }
];

const state = {
  current: 0,
  answers: Array(questions.length).fill(null),
  checked: Array(questions.length).fill(false),
  submitted: false,
  result: null
};

const storageKey = "arithmetic-word-problems-test-v2";
const elements = {
  card: document.querySelector("#questionCard"),
  grid: document.querySelector("#questionGrid"),
  progressText: document.querySelector("#progressText"),
  progressBar: document.querySelector("#progressBar"),
  prev: document.querySelector("#prevButton"),
  next: document.querySelector("#nextButton"),
  finish: document.querySelector("#finishTopButton"),
  reset: document.querySelector("#resetButton"),
  mobilePosition: document.querySelector("#mobilePosition"),
  resultPanel: document.querySelector("#resultPanel"),
  resultTemplate: document.querySelector("#resultTemplate"),
  theme: document.querySelector("#themeButton")
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function normalize(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replaceAll("−", "-")
    .replaceAll(",", ".")
    .replace(/[·×\s]/g, "")
    .replace(/^\+/, "");
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify({
    current: state.current,
    answers: state.answers,
    checked: state.checked,
    submitted: state.submitted,
    result: state.result
  }));
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved || !Array.isArray(saved.answers) || saved.answers.length !== questions.length) return;
    state.current = Math.max(0, Math.min(questions.length - 1, saved.current || 0));
    state.answers = saved.answers;
    state.checked = Array.isArray(saved.checked) && saved.checked.length === questions.length
      ? saved.checked
      : Array(questions.length).fill(false);
    state.submitted = Boolean(saved.submitted);
    state.result = saved.result || null;
  } catch {
    localStorage.removeItem(storageKey);
  }
}

function isComplete(index) {
  const answer = state.answers[index];
  return questions[index].type === "single"
    ? Number.isInteger(answer)
    : typeof answer === "string" && answer.trim().length > 0;
}

function openIsCorrect(question, answer) {
  const normalized = normalize(answer);
  return question.answers.some((accepted) => normalize(accepted) === normalized);
}

function getQuestionScore(index) {
  const question = questions[index];
  const answer = state.answers[index];
  if (question.type === "single") return answer === question.correct ? 1 : 0;
  return openIsCorrect(question, answer || "") ? 1 : 0;
}

function renderGrid() {
  elements.grid.innerHTML = questions.map((_, index) => {
    const classes = ["grid-button"];
    if (state.checked[index]) classes.push("answered");
    if (index === state.current) classes.push("current");
    if (state.submitted) classes.push(getQuestionScore(index) === 1 ? "correct" : "incorrect");
    return `<button class="${classes.join(" ")}" type="button" data-index="${index}" aria-label="Завдання ${index + 1}">${index + 1}</button>`;
  }).join("");

  elements.grid.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => goTo(Number(button.dataset.index)));
  });
}

function renderSingle(question, index) {
  const answer = state.answers[index];
  const reviewed = state.submitted || state.checked[index];
  return `<div class="options">
    ${question.options.map((option, optionIndex) => {
      const classes = ["option"];
      if (answer === optionIndex) classes.push("selected");
      if (reviewed && optionIndex === question.correct) classes.push("correct");
      if (reviewed && answer === optionIndex && answer !== question.correct) classes.push("wrong");
      return `<label class="${classes.join(" ")}">
        <input type="radio" name="question-${index}" value="${optionIndex}" ${answer === optionIndex ? "checked" : ""} ${state.submitted ? "disabled" : ""}>
        <span class="option-letter">${letters[optionIndex]}</span>
        <span class="option-text">${escapeHtml(option)}</span>
      </label>`;
    }).join("")}
  </div>`;
}

function renderOpen(question, index) {
  const answer = state.answers[index] || "";
  const reviewed = state.submitted || state.checked[index];
  const statusClass = reviewed ? (openIsCorrect(question, answer) ? "correct" : "incorrect") : "";
  return `<div class="open-answer">
    <label for="open-answer-${index}">Ваша відповідь</label>
    <input class="${statusClass}" id="open-answer-${index}" type="text" value="${escapeHtml(answer)}" placeholder="${escapeHtml(question.placeholder)}" ${state.submitted ? "disabled" : ""} autocomplete="off">
    <p class="open-hint">Для числових відповідей можна вводити лише число.</p>
  </div>`;
}

function renderFeedback(question, index) {
  if (!state.submitted && !state.checked[index]) return "";
  const correct = getQuestionScore(index) === 1;
  const answerLine = question.type === "open" ? `<br>Правильна відповідь: <strong>${escapeHtml(question.displayAnswer)}</strong>` : "";
  return `<div class="feedback${correct ? "" : " incorrect"}">
    <strong>${correct ? "Правильно!" : "Відповідь варто переглянути"}</strong>
    ${escapeHtml(question.explanation)}${answerLine}
  </div>`;
}

function bindQuestionEvents(question, index) {
  if (state.submitted) return;

  if (question.type === "single") {
    elements.card.querySelectorAll('input[type="radio"]').forEach((input) => {
      input.addEventListener("change", () => {
        state.answers[index] = Number(input.value);
        state.checked[index] = false;
        saveState();
        render();
      });
    });
  } else {
    const input = elements.card.querySelector("input");
    input.addEventListener("input", () => {
      state.answers[index] = input.value;
      if (state.checked[index]) {
        state.checked[index] = false;
        input.classList.remove("correct", "incorrect");
        elements.card.querySelector(".feedback")?.remove();
      }
      saveState();
      renderProgress();
      renderGrid();
      updateCheckButton();
    });
  }

  const checkButton = elements.card.querySelector("#checkAnswerButton");
  if (checkButton) {
    checkButton.addEventListener("click", () => {
      state.checked[index] = true;
      saveState();
      render();
    });
  }
}

function updateCheckButton() {
  const button = elements.card.querySelector("#checkAnswerButton");
  if (button) button.disabled = !isComplete(state.current);
}

function renderQuestion() {
  const question = questions[state.current];
  const body = question.type === "single"
    ? renderSingle(question, state.current)
    : renderOpen(question, state.current);
  const image = question.image
    ? `<img class="question-illustration" src="${escapeHtml(question.image)}" alt="${escapeHtml(question.imageAlt || "")}">`
    : "";

  elements.card.innerHTML = `
    <div class="question-head">
      <span class="question-kicker">Завдання ${state.current + 1} із ${questions.length}</span>
      <span class="question-points">1 бал</span>
    </div>
    <h2 class="question-title">${escapeHtml(question.text)}</h2>
    ${image}
    ${body}
    ${state.submitted ? "" : `<div class="check-row"><button class="button button-check" id="checkAnswerButton" type="button" ${isComplete(state.current) ? "" : "disabled"}>${state.checked[state.current] ? "Перевірити ще раз" : "Перевірити відповідь"}</button></div>`}
    ${renderFeedback(question, state.current)}
  `;

  bindQuestionEvents(question, state.current);
  elements.prev.disabled = state.current === 0;
  elements.next.innerHTML = state.current === questions.length - 1 && !state.submitted
    ? "Завершити тест"
    : `Далі <span aria-hidden="true">→</span>`;
  elements.mobilePosition.textContent = `${state.current + 1} / ${questions.length}`;
}

function renderProgress() {
  const checked = questions.reduce((total, _, index) => total + (state.checked[index] ? 1 : 0), 0);
  elements.progressText.textContent = `${checked} із ${questions.length}`;
  elements.progressBar.style.width = `${checked / questions.length * 100}%`;
}

function renderResult() {
  if (!state.submitted || !state.result) {
    elements.resultPanel.hidden = true;
    return;
  }

  const fragment = elements.resultTemplate.content.cloneNode(true);
  const percent = Math.round(state.result.score / questions.length * 100);
  const heading = percent >= 90 ? "Блискучий результат!" : percent >= 70 ? "Дуже впевнено!" : percent >= 50 ? "Хороша основа" : "Є над чим попрацювати";
  const copy = percent >= 70
    ? "Ти добре впорався з обчисленнями. Переглянь неточності, якщо вони є, і можна рухатися далі."
    : "Переглянь пояснення до помилок і спробуй пройти тест ще раз.";

  fragment.querySelector(".score-number strong").textContent = state.result.score;
  fragment.querySelector(".result-copy h2").textContent = heading;
  fragment.querySelector(".result-copy > p:not(.eyebrow)").textContent = `${percent}% правильних відповідей. ${copy}`;
  fragment.querySelector(".score-ring-value").style.strokeDashoffset = `${314.16 * (1 - percent / 100)}`;
  fragment.querySelector(".review-button").addEventListener("click", () => {
    const firstWrong = questions.findIndex((_, index) => getQuestionScore(index) < 1);
    goTo(firstWrong === -1 ? 0 : firstWrong);
    document.querySelector(".workspace").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  fragment.querySelector(".retry-button").addEventListener("click", resetTest);
  elements.resultPanel.replaceChildren(fragment);
  elements.resultPanel.hidden = false;
}

function render() {
  renderProgress();
  renderGrid();
  renderQuestion();
  renderResult();
  elements.finish.textContent = state.submitted ? "Результат" : "Завершити";
}

function goTo(index) {
  state.current = Math.max(0, Math.min(questions.length - 1, index));
  saveState();
  render();
}

function finishTest() {
  if (state.submitted) {
    elements.resultPanel.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const incomplete = questions.filter((_, index) => !isComplete(index)).length;
  if (incomplete && !window.confirm(`Без відповіді залишилося: ${incomplete}. Завершити тест однаково?`)) return;

  const score = questions.reduce((total, _, index) => total + getQuestionScore(index), 0);
  state.submitted = true;
  state.checked = questions.map((_, index) => isComplete(index));
  state.result = { score };
  saveState();
  render();
  elements.resultPanel.scrollIntoView({ behavior: "smooth", block: "center" });
}

function resetTest() {
  if (!window.confirm("Стерти всі відповіді та почати тест заново?")) return;
  state.current = 0;
  state.answers = Array(questions.length).fill(null);
  state.checked = Array(questions.length).fill(false);
  state.submitted = false;
  state.result = null;
  saveState();
  render();
  document.querySelector(".workspace").scrollIntoView({ behavior: "smooth", block: "start" });
}

elements.prev.addEventListener("click", () => goTo(state.current - 1));
elements.next.addEventListener("click", () => {
  if (state.current === questions.length - 1 && !state.submitted) finishTest();
  else goTo(state.current + 1);
});
elements.finish.addEventListener("click", finishTest);
elements.reset.addEventListener("click", resetTest);
elements.theme.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme === "dark";
  document.documentElement.dataset.theme = dark ? "light" : "dark";
  localStorage.setItem("math-test-theme", dark ? "light" : "dark");
});
document.querySelector(".brand").addEventListener("click", (event) => {
  event.preventDefault();
  goTo(0);
  document.querySelector(".workspace").scrollIntoView({ behavior: "smooth" });
});

document.documentElement.dataset.theme = localStorage.getItem("math-test-theme")
  || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

loadState();
render();
