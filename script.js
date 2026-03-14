const questions = [
  {
    question: "Which number comes next: 2, 4, 8, 16, ?",
    answers: ["18", "24", "32", "20"],
    correct: 2
  },
  {
    question: "If all Bloops are Razzies and all Razzies are Lazzies, then all Bloops are:",
    answers: ["Lazzies", "Not Lazzies", "Only sometimes Lazzies", "None of the above"],
    correct: 0
  },
  {
    question: "What is the next leap year?",
    answers: ["2027", "2028", "2029", "2030"],
    correct: 1
  },
  {
    question: "Which shape usually has 3 sides?",
    answers: ["Square", "Triangle", "Circle", "Rectangle"],
    correct: 1
  },
  {
    question: "If 5 machines make 5 items in 5 minutes, how long do 100 machines take to make 100 items?",
    answers: ["5 minutes", "20 minutes", "100 minutes", "1 minute"],
    correct: 0
  },
 {
    question: "What is the only continent without an active volcano?",
    answers: ["Africa", "Europe", "Antarctica", "Australia"],
    correct: 3
}

];

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswerIndex = null;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const progressFill = document.getElementById("progress-fill");

const resultTitleEl = document.getElementById("result-title");
const resultMessageEl = document.getElementById("result-message");

const failSound = document.getElementById("fail-sound");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const progressEl = document.getElementById("progress");
const scoreTextEl = document.getElementById("score-text");

const darkModeBtn = document.getElementById("dark-mode-btn");
const darkModePopup = document.getElementById("dark-mode-popup");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", goToNextQuestion);
restartBtn.addEventListener("click", restartQuiz);
darkModeBtn.addEventListener("click", activateDarkMode);

function activateDarkMode() {

  const isDarkMode = document.body.classList.toggle("dark-mode");

  if (isDarkMode) {
    darkModeBtn.textContent = "Light Mode";

    darkModePopup.classList.remove("hidden");

    setTimeout(() => {
      darkModePopup.classList.add("hidden");
    }, 5000);

  } else {
    darkModeBtn.textContent = "Dark Mode";
  }

}

function startQuiz() {
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  currentQuestionIndex = 0;
  score = 0;

  showQuestion();
}

function showQuestion() {
  selectedAnswerIndex = null;
  nextBtn.classList.add("hidden");
  answersEl.innerHTML = "";

  const currentQuestion = questions[currentQuestionIndex];

  progressEl.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;

  const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
  progressFill.style.width = `${progressPercent}%`;

  questionEl.textContent = currentQuestion.question;

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.classList.add("answer-btn");

    button.addEventListener("click", () => selectAnswer(index));

    answersEl.appendChild(button);
  });
}

function selectAnswer(index) {
  selectedAnswerIndex = index;
  nextBtn.classList.remove("hidden");
}

function goToNextQuestion() {
  if (selectedAnswerIndex === questions[currentQuestionIndex].correct) {
    score++;
  }

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  scoreTextEl.textContent = `You got ${score} out of ${questions.length}.`;

    if (score < 5) {
        setTimeout(() => {
            failSound.currentTime = 0;
            failSound.volume = 0.9;
            failSound.play();
    }, 400);
}

  if (score === 6) {
    resultTitleEl.textContent = "You are not cooked";
    resultMessageEl.textContent = "Full marks. You must be a genius.";
  } else if (score === 5) {
    resultTitleEl.textContent = "Almost cooked";
    resultMessageEl.textContent = "Keep trying buddy.";
  } else if (score === 4) {
    resultTitleEl.textContent = "Just a little bit cooked";
    resultMessageEl.textContent = "Not bad, but you need to step up.";
  } else if (score === 3) {
    resultTitleEl.textContent = "COOKED!!!";
    resultMessageEl.textContent = "Go and open one of your dusty books and educate yourself.";
  } else if (score === 2) {
    resultTitleEl.textContent = "Beyond cooked";
    resultMessageEl.textContent = "This is concerning, LOCK IN before its too late.";
  } else if (score === 1) {
    resultTitleEl.textContent = "Burnt to a crisp";
    resultMessageEl.textContent = "I just know you point at the words when you're reading.";
  } else {
    resultTitleEl.textContent = "Give up";
    resultMessageEl.textContent = "Have you never heard of a triangle????.";
  }
}

function restartQuiz() {
  startQuiz();
}