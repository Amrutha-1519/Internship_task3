let quizData = [];
let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timerInterval;

const timerEl = document.getElementById('time');
const questionEl = document.querySelector('.question');
const optionsEl = document.querySelector('.options');
const resultEl = document.querySelector('.result');
const scoreEl = document.getElementById('score');
const restartBtn = document.querySelector('.restart-btn');

// Fetch dynamic quiz questions from Open Trivia Database API
async function fetchQuestions() {
  let res = await fetch('https://opentdb.com/api.php?amount=5&category=18&type=multiple');
  let data = await res.json();
  quizData = data.results.map(item => ({
    question: item.question,
    options: shuffle([item.correct_answer, ...item.incorrect_answers]),
    answer: item.correct_answer
  }));
}

// Utility to shuffle options
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// Load the next question
function loadQuestion() {
  if (currentQuestion >= quizData.length) {
    endQuiz();
    return;
  }
  clearInterval(timerInterval);
  timeLeft = 30;
  timerEl.textContent = timeLeft;
  startTimer();
  
  questionEl.innerHTML = quizData[currentQuestion].question;
  optionsEl.innerHTML = '';
  quizData[currentQuestion].options.forEach(option => {
    const btn = document.createElement('button');
    btn.classList.add('option');
    btn.innerHTML = option;
    btn.onclick = () => checkAnswer(option);
    optionsEl.appendChild(btn);
  });
}

// Check and process the selected answer
function checkAnswer(selectedOption) {
  if (selectedOption === quizData[currentQuestion].answer) {
    score++;
  }
  currentQuestion++;
  loadQuestion();
}

// Timer countdown logic
function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      endQuiz();
    }
  }, 1000);
}

// End quiz and show result
function endQuiz() {
  clearInterval(timerInterval);
  questionEl.style.display = 'none';
  optionsEl.style.display = 'none';
  resultEl.style.display = 'block';
  scoreEl.textContent = score;
  restartBtn.style.display = 'block';
}

// Restart logic
restartBtn.addEventListener('click', async () => {
  currentQuestion = 0;
  score = 0;
  timeLeft = 30;
  timerEl.textContent = timeLeft;
  questionEl.style.display = 'block';
  optionsEl.style.display = 'flex';
  resultEl.style.display = 'none';
  restartBtn.style.display = 'none';
  
  await fetchQuestions();
  loadQuestion();
});

// Initialize quiz
(async function initialize() {
  await fetchQuestions();
  loadQuestion();
})();