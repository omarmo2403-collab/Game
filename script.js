/* ===========================
   State
   =========================== */
let correct = 0;
let incorrect = 0;
let currentA = 0;
let currentB = 0;
let currentOp = '*';
let currentDifficulty = 'medium';
let streak = 0;
let bestStreak = 0;
let attempts = [];

// Timer state
let timerActive = false;
let timerInterval = null;
let timerSeconds = 60;
const TIMER_DURATION = 60;

// Difficulty ranges
const DIFFICULTY = {
  easy: {
    '+': { min: 2, max: 20 },
    '-': { min: 2, max: 20 },
    '*': { min: 2, max: 5 },
    '/': { min: 2, max: 5 },
  },
  medium: {
    '+': { min: 2, max: 99 },
    '-': { min: 2, max: 99 },
    '*': { min: 2, max: 12 },
    '/': { min: 2, max: 12 },
  },
  hard: {
    '+': { min: 10, max: 999 },
    '-': { min: 10, max: 999 },
    '*': { min: 3, max: 20 },
    '/': { min: 3, max: 20 },
  },
};

const OPS = ['+', '-', '*', '/'];

/* ===========================
   Utility
   =========================== */
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickOperands(op) {
  const range = DIFFICULTY[currentDifficulty][op] || { min: 2, max: 12 };
  let a, b;
  switch (op) {
    case '+':
      a = randomInt(range.min, range.max);
      b = randomInt(range.min, range.max);
      break;
    case '-':
      a = randomInt(range.min, range.max);
      b = randomInt(range.min, a);
      break;
    case '*':
      a = randomInt(range.min, range.max);
      b = randomInt(range.min, range.max);
      break;
    case '/':
      b = randomInt(range.min, range.max);
      a = b * randomInt(2, range.max);
      break;
    default:
      a = randomInt(range.min, range.max);
      b = randomInt(range.min, range.max);
  }
  return [a, b];
}

function opSymbol(op) {
  switch (op) {
    case '+': return '+';
    case '-': return '−';
    case '*': return '×';
    case '/': return '÷';
    default: return op;
  }
}

function opLabel(op) {
  switch (op) {
    case '+': return 'Addition';
    case '-': return 'Subtraction';
    case '*': return 'Multiplication';
    case '/': return 'Division';
    default: return '';
  }
}

function getEffectiveOp() {
  if (currentOp === 'mix') {
    return OPS[randomInt(0, OPS.length - 1)];
  }
  return currentOp;
}

/* ===========================
   High Score (localStorage)
   =========================== */
function getHighScoreKey() {
  return `mathblitz_hs_${currentOp}_${currentDifficulty}`;
}

function loadHighScore() {
  const hs = localStorage.getItem(getHighScoreKey());
  return hs ? parseInt(hs, 10) : 0;
}

function saveHighScore(score) {
  const current = loadHighScore();
  if (score > current) {
    localStorage.setItem(getHighScoreKey(), score);
    return true; // new best
  }
  return false;
}

function updateHighScoreDisplay() {
  const hsEl = document.getElementById('highscore');
  const rowEl = document.getElementById('highscore-row');
  hsEl.textContent = loadHighScore();
  rowEl.classList.remove('new-best');
}

/* ===========================
   Streak
   =========================== */
function updateStreak(isCorrect) {
  const streakEl = document.getElementById('streak-display');
  const countEl = document.getElementById('streak-count');

  if (isCorrect) {
    streak++;
    if (streak > bestStreak) bestStreak = streak;
  } else {
    streak = 0;
  }

  if (streak >= 2) {
    streakEl.classList.remove('hidden');
    countEl.textContent = streak;
    // re-trigger animation
    streakEl.style.animation = 'none';
    // force reflow
    void streakEl.offsetWidth;
    streakEl.style.animation = '';
  } else {
    streakEl.classList.add('hidden');
  }
}

/* ===========================
   Timer
   =========================== */
function startTimer() {
  timerActive = true;
  timerSeconds = TIMER_DURATION;

  const toggleBtn = document.getElementById('timer-toggle');
  const label = document.getElementById('timer-label');
  const display = document.getElementById('timer-display');

  toggleBtn.classList.add('active');
  label.textContent = 'Stop Timer';
  display.classList.remove('hidden');

  resetGame();
  updateTimerUI();

  timerInterval = setInterval(() => {
    timerSeconds--;
    updateTimerUI();

    if (timerSeconds <= 0) {
      endTimer();
    }
  }, 1000);
}

function endTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerActive = false;

  const toggleBtn = document.getElementById('timer-toggle');
  const label = document.getElementById('timer-label');

  toggleBtn.classList.remove('active');
  label.textContent = 'Start Timed Mode';

  // Show final results
  const resultEl = document.getElementById('result');
  resultEl.textContent = `⏱ Time's up! You got ${correct} correct!`;
  resultEl.className = 'result correct-feedback';

  // Check high score
  const isNewBest = saveHighScore(correct);
  updateHighScoreDisplay();
  if (isNewBest) {
    document.getElementById('highscore-row').classList.add('new-best');
  }

  // Disable input
  document.getElementById('answer').disabled = true;
  document.getElementById('submit').disabled = true;
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerActive = false;

  const toggleBtn = document.getElementById('timer-toggle');
  const label = document.getElementById('timer-label');
  const display = document.getElementById('timer-display');

  toggleBtn.classList.remove('active');
  label.textContent = 'Start Timed Mode';
  display.classList.add('hidden');

  document.getElementById('answer').disabled = false;
  document.getElementById('submit').disabled = false;
}

function updateTimerUI() {
  const bar = document.getElementById('timer-bar');
  const text = document.getElementById('timer-text');
  const pct = (timerSeconds / TIMER_DURATION) * 100;

  bar.style.width = pct + '%';
  text.textContent = timerSeconds + 's';

  if (timerSeconds <= 10) {
    bar.classList.add('warning');
    text.classList.add('warning');
  } else {
    bar.classList.remove('warning');
    text.classList.remove('warning');
  }
}

/* ===========================
   Game Logic
   =========================== */
let activeOp = '*'; // the operation for the current question (matters in mix mode)

function newQuestion() {
  activeOp = getEffectiveOp();
  [currentA, currentB] = pickOperands(activeOp);

  const questionEl = document.getElementById('question');
  questionEl.textContent = `${currentA} ${opSymbol(activeOp)} ${currentB} = ?`;
  questionEl.classList.remove('pop');
  void questionEl.offsetWidth; // force reflow
  questionEl.classList.add('pop');

  document.getElementById('answer').value = '';
  document.getElementById('result').textContent = '';
  document.getElementById('result').className = 'result';
  document.getElementById('answer').focus();
}

function getCorrectAnswer() {
  switch (activeOp) {
    case '+': return currentA + currentB;
    case '-': return currentA - currentB;
    case '*': return currentA * currentB;
    case '/': return currentA / currentB;
    default: return currentA * currentB;
  }
}

function checkAnswer() {
  const answerInput = document.getElementById('answer');
  const userInput = answerInput.value;
  if (userInput === '') return;

  const userAnswer = Number(userInput);
  const correctAnswer = getCorrectAnswer();
  let isCorrect = false;

  if (activeOp === '/') {
    isCorrect = Math.abs(userAnswer - correctAnswer) < 0.0001;
  } else {
    isCorrect = userAnswer === correctAnswer;
  }

  // Record attempt
  attempts.push({
    question: `${currentA} ${opSymbol(activeOp)} ${currentB}`,
    userAnswer: userInput,
    correctAnswer: correctAnswer,
    isCorrect: isCorrect,
    op: activeOp,
  });

  updateAttemptsHistory();
  updateStreak(isCorrect);

  const resultEl = document.getElementById('result');

  if (isCorrect) {
    correct++;
    resultEl.textContent = '✓ Correct!';
    resultEl.className = 'result correct-feedback';
    document.getElementById('correct').textContent = correct;

    // high score check (non-timer mode too)
    const isNewBest = saveHighScore(correct);
    updateHighScoreDisplay();
    if (isNewBest) {
      document.getElementById('highscore-row').classList.add('new-best');
    }

    setTimeout(newQuestion, 600);
  } else {
    incorrect++;
    resultEl.textContent = `✗ The answer was ${correctAnswer}`;
    resultEl.className = 'result incorrect-feedback';
    document.getElementById('incorrect').textContent = incorrect;
    setTimeout(newQuestion, 1100);
  }
}

/* ===========================
   Attempts History
   =========================== */
function updateAttemptsHistory() {
  const list = document.getElementById('attempts-history');
  list.innerHTML = '';

  // Show latest first
  const recent = attempts.slice(-20).reverse();
  recent.forEach((attempt, i) => {
    const li = document.createElement('li');
    li.className = attempt.isCorrect ? 'correct' : 'incorrect';
    li.style.animationDelay = (i * 0.03) + 's';

    const label = opLabel(attempt.op);
    li.innerHTML = `
      <span>[${label}] ${attempt.question} = <strong>${attempt.userAnswer}</strong></span>
      <span>${attempt.isCorrect ? '✔️' : `✖️ (${attempt.correctAnswer})`}</span>
    `;
    list.appendChild(li);
  });
}

/* ===========================
   Reset
   =========================== */
function resetGame() {
  correct = 0;
  incorrect = 0;
  streak = 0;
  attempts = [];
  document.getElementById('correct').textContent = 0;
  document.getElementById('incorrect').textContent = 0;
  document.getElementById('streak-display').classList.add('hidden');
  document.getElementById('answer').disabled = false;
  document.getElementById('submit').disabled = false;
  document.getElementById('result').textContent = '';
  document.getElementById('result').className = 'result';
  updateAttemptsHistory();
  updateHighScoreDisplay();
  newQuestion();
}

/* ===========================
   Event Listeners
   =========================== */

// Submit
document.getElementById('submit').addEventListener('click', checkAnswer);
document.getElementById('answer').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') checkAnswer();
});

// Operation buttons
document.querySelectorAll('.op-btn').forEach((btn) => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.op-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-checked', 'false');
    });
    this.classList.add('active');
    this.setAttribute('aria-checked', 'true');
    currentOp = this.getAttribute('data-op');

    if (timerActive) stopTimer();
    resetGame();
  });
});

// Difficulty buttons
document.querySelectorAll('.diff-btn').forEach((btn) => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.diff-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-checked', 'false');
    });
    this.classList.add('active');
    this.setAttribute('aria-checked', 'true');
    currentDifficulty = this.getAttribute('data-diff');

    if (timerActive) stopTimer();
    resetGame();
  });
});

// Timer toggle
document.getElementById('timer-toggle').addEventListener('click', function () {
  if (timerActive) {
    stopTimer();
  } else {
    startTimer();
  }
});

// Keyboard shortcuts: 1–5 for operations
document.addEventListener('keydown', function (e) {
  // Only when not typing in input
  if (document.activeElement && document.activeElement.id === 'answer') return;

  const keyMap = { '1': '+', '2': '-', '3': '*', '4': '/', '5': 'mix' };
  if (keyMap[e.key]) {
    const op = keyMap[e.key];
    const btn = document.querySelector(`.op-btn[data-op="${op}"]`);
    if (btn) btn.click();
  }
});

/* ===========================
   Init
   =========================== */
window.onload = function () {
  // Set default active states
  document.querySelector('.op-btn[data-op="*"]').classList.add('active');
  document.querySelector('.op-btn[data-op="*"]').setAttribute('aria-checked', 'true');
  document.querySelector('.diff-btn[data-diff="medium"]').classList.add('active');

  resetGame();
};
