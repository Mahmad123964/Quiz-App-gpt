const questions = [
  {
    question: "Which data structure uses FIFO order?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    answer: "Queue",
  },
  {
    question: "What is the time complexity of Binary Search?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    answer: "O(log n)",
  },
  {
    question: "Which data structure uses LIFO order?",
    options: ["Queue", "Array", "Stack", "Linked List"],
    answer: "Stack",
  },
  {
    question: "Which traversal visits Left → Root → Right?",
    options: ["Preorder", "Postorder", "Inorder", "Level Order"],
    answer: "Inorder",
  },
  {
    question: "Which sorting algorithm has best average performance?",
    options: ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"],
    answer: "Quick Sort",
  },
  {
    question: "What is the worst-case complexity of Bubble Sort?",
    options: ["O(log n)", "O(n)", "O(n²)", "O(1)"],
    answer: "O(n²)",
  },
  {
    question: "Which data structure is best for recursion?",
    options: ["Queue", "Heap", "Stack", "Graph"],
    answer: "Stack",
  },
  {
    question: "Which algorithm is used to find shortest path?",
    options: ["DFS", "Bubble Sort", "Dijkstra", "Binary Search"],
    answer: "Dijkstra",
  },
  {
    question: "Which data structure stores key-value pairs?",
    options: ["HashMap", "Stack", "Queue", "Tree"],
    answer: "HashMap",
  },
  {
    question: "Which traversal uses Queue internally?",
    options: ["DFS", "BFS", "Inorder", "Postorder"],
    answer: "BFS",
  },
];

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

const questionText = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const questionCount = document.getElementById("questionCount");
const timerElement = document.getElementById("timer");
const progress = document.getElementById("progress");

const finalScore = document.getElementById("finalScore");
const scoreText = document.getElementById("scoreText");

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

shuffleArray(questions);

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  resetState();

  let q = questions[currentQuestion];

  questionCount.innerText = `Question ${currentQuestion + 1} / ${questions.length}`;

  progress.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

  questionText.innerText = q.question;

  const shuffledOptions = shuffleArray([...q.options]);

  shuffledOptions.forEach((option) => {
    const btn = document.createElement("div");
    btn.classList.add("option");
    btn.innerText = option;

    btn.addEventListener("click", () => selectAnswer(btn, q.answer));

    optionsContainer.appendChild(btn);
  });

  startTimer();
}

function resetState() {
  nextBtn.style.display = "none";
  optionsContainer.innerHTML = "";
  clearInterval(timer);
  timeLeft = 15;
  timerElement.innerText = timeLeft;
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerElement.innerText = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);
      autoShowCorrect();
    }
  }, 1000);
}

function selectAnswer(selectedBtn, correctAnswer) {
  clearInterval(timer);

  const options = document.querySelectorAll(".option");

  options.forEach((option) => {
    option.classList.add("disabled");

    if (option.innerText === correctAnswer) {
      option.classList.add("correct");
    }
  });

  if (selectedBtn.innerText === correctAnswer) {
    score++;
  } else {
    selectedBtn.classList.add("wrong");
  }

  nextBtn.style.display = "block";
}

function autoShowCorrect() {
  const options = document.querySelectorAll(".option");

  options.forEach((option) => {
    option.classList.add("disabled");

    if (option.innerText === questions[currentQuestion].answer) {
      option.classList.add("correct");
    }
  });

  nextBtn.style.display = "block";
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScore.innerText = score;

  if (score >= 8) {
    scoreText.innerText = "🔥 Excellent DSA Knowledge!";
  } else if (score >= 5) {
    scoreText.innerText = "👍 Good Job! Keep Practicing.";
  } else {
    scoreText.innerText = "📘 Practice More DSA Questions.";
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;

  shuffleArray(questions);

  resultScreen.classList.remove("active");
  startScreen.classList.add("active");
}
