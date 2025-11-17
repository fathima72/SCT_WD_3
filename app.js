function shuffleArray(arr) {
  return arr
    .map(value => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}

let quizData = shuffleArray([
  {
    type: "single",
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    correct: [1]
  },
  {
    type: "multi",
    question: "Select all prime numbers:",
    options: ["2", "3", "4", "5"],
    correct: [0, 1, 3]
  },
  {
    type: "fill",
    question: "Fill in the blank: The chemical symbol for water is ____.",
    correct: ["h2o"]
  },
  {
    type: "single",
    question: "Who wrote 'Hamlet'?",
    options: ["Tolstoy", "Shakespeare", "Dickens", "Homer"],
    correct: [1]
  },
  {
    type: "multi",
    question: "Which of these are programming languages?",
    options: ["Python", "HTML", "JavaScript", "CSS"],
    correct: [0, 2]
  }
]);

let currentIndex = 0;
let userAnswers = {};
let submitted = false;

const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress-bar");

function updateProgressButtons() {
  const ans = userAnswers[currentIndex];

  let isAnswered =
    ans &&
    ((Array.isArray(ans) && ans.length > 0) ||
      (!Array.isArray(ans) && ans !== ""));

  if (isAnswered) {
    nextBtn.classList.add("active");
    prevBtn.classList.add("active");
  } else {
    nextBtn.classList.remove("active");
    prevBtn.classList.remove("active");
  }
}

function renderQuestion() {
  const q = quizData[currentIndex];

  let ans = userAnswers[currentIndex];
  let isAnswered =
    ans &&
    ((Array.isArray(ans) && ans.length > 0) ||
      (!Array.isArray(ans) && ans !== ""));

  questionNumber.innerHTML =
    `Question ${currentIndex + 1} of ${quizData.length}` +
    (isAnswered ? ` <span class="checkmark">✓</span>` : "");

  questionText.textContent = q.question;
  optionsContainer.innerHTML = "";

  if (q.type !== "fill") {
    q.options.forEach((opt, i) => {
      const div = document.createElement("div");
      div.className = "option";
      div.textContent = opt;

      if (userAnswers[currentIndex]?.includes(i)) {
        div.classList.add("selected");
      }

      if (submitted) {
        if (q.correct.includes(i)) div.classList.add("correct");
        if (userAnswers[currentIndex]?.includes(i) &&
            !q.correct.includes(i)) {
          div.classList.add("wrong");
        }
      }

      if (!submitted) div.onclick = () => selectOption(i);

      optionsContainer.appendChild(div);
    });
  }

  else {
    const input = document.createElement("input");
    input.className = "option";
    input.placeholder = "Type answer";

    input.value = userAnswers[currentIndex] || "";

    input.oninput = () => {
      userAnswers[currentIndex] = input.value;
      updateProgressButtons();
    };

    if (submitted) input.disabled = true;

    optionsContainer.appendChild(input);

    if (submitted) {
      if (q.correct.includes((userAnswers[currentIndex] || "").trim().toLowerCase())) {
        input.classList.add("correct");
      } else {
        input.classList.add("wrong");
      }
    }
  }

  updateButtons();
  updateProgressButtons();

  progressBar.style.width = ((currentIndex + 1) / quizData.length) * 100 + "%";
}

function selectOption(i) {
  if (submitted) return;

  const q = quizData[currentIndex];

  if (!userAnswers[currentIndex])
    userAnswers[currentIndex] = [];

  if (q.type === "single") {
    userAnswers[currentIndex] = [i];
  } else {
    const arr = userAnswers[currentIndex];
    const pos = arr.indexOf(i);

    if (pos === -1) arr.push(i);
    else arr.splice(pos, 1);
  }

  renderQuestion();
}

function updateButtons() {
  prevBtn.disabled = currentIndex === 0;

  if (currentIndex === quizData.length - 1) {
    nextBtn.classList.add("hidden");
    submitBtn.classList.remove("hidden");
  } else {
    nextBtn.classList.remove("hidden");
    submitBtn.classList.add("hidden");
  }
}

nextBtn.onclick = () => {
  currentIndex++;
  renderQuestion();
};

prevBtn.onclick = () => {
  currentIndex--;
  renderQuestion();
};

submitBtn.onclick = () => {
  submitted = true;

  let score = 0;

  quizData.forEach((q, i) => {
    const ans = userAnswers[i];
    if (!ans) return;

    if (q.type === "fill") {
      if (q.correct.includes(ans.trim().toLowerCase())) score++;
    } else {
      if (ans.sort().join(",") === q.correct.sort().join(",")) score++;
    }
  });

  scoreText.textContent = `Your Score: ${score} / ${quizData.length}`;

  renderQuestion();
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
};

restartBtn.onclick = () => {
  submitted = false;
  currentIndex = 0;
  userAnswers = {};

  quizData = shuffleArray(quizData);

  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  renderQuestion();
};

renderQuestion();
