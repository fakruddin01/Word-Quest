// A1 level word list - very easy words for beginners
const WORDS = [
  { word: "cat", hint: "A small animal that says meow" },
  { word: "dog", hint: "A pet animal that says woof" },
  { word: "sun", hint: "It is yellow and hot in the sky" },
  { word: "book", hint: "You read this" },
  { word: "car", hint: "You drive this on the road" },
  { word: "pen", hint: "You write with this" },
  { word: "cup", hint: "You drink from this" },
  { word: "bed", hint: "You sleep on this" },
  { word: "tree", hint: "It is green and tall" },
  { word: "fish", hint: "It lives in water" },
  { word: "ball", hint: "You play with this" },
  { word: "hat", hint: "You wear this on your head" },
  { word: "bag", hint: "You carry things in this" },
  { word: "door", hint: "You open this to go in" },
  { word: "hand", hint: "You have five fingers on this" },
  { word: "foot", hint: "You walk with this" },
  { word: "eye", hint: "You see with this" },
  { word: "ear", hint: "You hear with this" },
  { word: "nose", hint: "You smell with this" },
  { word: "milk", hint: "A white drink from cows" },
  { word: "egg", hint: "A chicken makes this" },
  { word: "cake", hint: "A sweet food for birthdays" },
  { word: "apple", hint: "A red or green fruit" },
  { word: "bread", hint: "You eat this for breakfast" },
  { word: "chair", hint: "You sit on this" },
  { word: "table", hint: "You eat on this" },
  { word: "phone", hint: "You call people with this" },
  { word: "house", hint: "You live in this" },
  { word: "rain", hint: "Water falls from the sky" },
  { word: "snow", hint: "White and cold from the sky" },
];


const MAX_QUESTIONS = 10;
const MAX_LIVES = 3;


const welcomeScreen = document.getElementById("welcome-screen");
const gameScreen = document.getElementById("game-screen");
const resultsScreen = document.getElementById("results-screen");

const startBtn = document.getElementById("start-game");
const submitBtn = document.getElementById("submit-guess");
const playAgainBtn = document.getElementById("play-again");
const backHomeBtn = document.getElementById("back-home");

const questionNumberEl = document.getElementById("question-number");
const livesEl = document.getElementById("lives");
const livesHeartsEl = document.getElementById("lives-hearts");
const scoreEl = document.getElementById("score");
const maskedWordEl = document.getElementById("masked-word");
const guessInput = document.getElementById("guess-input");
const feedbackEl = document.getElementById("feedback");
const usedLettersEl = document.getElementById("used-letters");

const finalScoreEl = document.getElementById("final-score");
const correctCountEl = document.getElementById("correct-count");
const totalCountEl = document.getElementById("total-count");
const progressFillEl = document.getElementById("results-progress-fill");
const progressTextEl = document.getElementById("results-progress-text");
const correctListEl = document.getElementById("correct-list");
const incorrectListEl = document.getElementById("incorrect-list");


let currentIndex = 0;
let lives = MAX_LIVES;
let score = 0;
let usedWords = [];
let correctWords = [];
let skipCount = 0;  // Track number of skipped questions

let guessedLetters = [];
let missedLetters = [];
let revealedIndices = [];



function showScreen(screen) {
  [welcomeScreen, gameScreen, resultsScreen].forEach((s) =>
    s.classList.remove("screen--active")
  );
  screen.classList.add("screen--active");
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function renderLives() {
  livesEl.textContent = lives;

  if (livesHeartsEl) {
    livesHeartsEl.innerHTML = "";

    for (let i = 0; i < MAX_LIVES; i++) {
      const heart = document.createElement("span");
      heart.classList.add("heart-icon");

      if (i < lives) {
        heart.classList.add("full");
      } else {
        heart.classList.add("empty");
      }

      livesHeartsEl.appendChild(heart);
    }
  }
}




function computeRevealedIndices(word) {
  const chars = word.toUpperCase().split("");
  const letterIds = chars
    .map((ch, i) => ({ ch, i }))
    .filter((x) => /[A-Z]/.test(x.ch))
    .map((x) => x.i);

  const total = letterIds.length;
  const revealCount = Math.max(1, Math.floor(total / 2));
  const shuffled = shuffle([...letterIds]);
  return shuffled.slice(0, revealCount);
}

function buildMaskedWord(word, letters, revealedIdx) {
  const revealSet = new Set(revealedIdx);
  return word
    .toUpperCase()
    .split("")
    .map((ch, i) => {
      if (!/[A-Z]/.test(ch)) return ch;
      const lower = ch.toLowerCase();
      if (revealSet.has(i)) return ch;
      return letters.includes(lower) ? ch : "_";
    })
    .join(" ");
}

function renderMaskedCurrent() {
  const current = usedWords[currentIndex];
  maskedWordEl.textContent = buildMaskedWord(
    current.word,
    guessedLetters,
    revealedIndices
  );
}

function renderUsedLetters() {
  if (!usedLettersEl) return;
  usedLettersEl.innerHTML = "";

  guessedLetters.forEach((letter) => {
    const chip = document.createElement("div");
    chip.className = "used-letter-chip";
    chip.textContent = letter.toUpperCase();
    usedLettersEl.appendChild(chip);
  });

  missedLetters.forEach((letter) => {
    const chip = document.createElement("div");
    chip.className = "used-letter-chip miss";
    chip.textContent = letter.toUpperCase();
    usedLettersEl.appendChild(chip);
  });
}

function setFeedback(message, type) {
  if (!feedbackEl) return;
  feedbackEl.textContent = message || "";
  feedbackEl.className = "feedback-pill";
  if (type === "success") feedbackEl.classList.add("success");
  if (type === "error") feedbackEl.classList.add("error");
}

function wordFullyRevealed(word, letters, revealedIdx) {
  const revealSet = new Set(revealedIdx);
  return word
    .toLowerCase()
    .split("")
    .every(
      (ch, i) =>
        !/[a-z]/.test(ch) ||
        revealSet.has(i) ||
        letters.includes(ch.toLowerCase())
    );
}



function startGame() {
  lives = MAX_LIVES;
  score = 0;
  currentIndex = 0;
  skipCount = 0;  // Reset skip counter
  usedWords = shuffle([...WORDS]).slice(0, MAX_QUESTIONS);
  correctWords = [];

  renderLives();
  scoreEl.textContent = score;

  showScreen(gameScreen);
  loadCurrentWord();
  guessInput.focus();
}

function loadCurrentWord() {
  const current = usedWords[currentIndex];
  if (!current) {
    finishGame();
    return;
  }

  guessedLetters = [];
  missedLetters = [];
  revealedIndices = computeRevealedIndices(current.word);

  renderMaskedCurrent();
  renderUsedLetters();
  setFeedback("", null);
  questionNumberEl.textContent = currentIndex + 1;
  guessInput.value = "";

  // Display hint
  const hintTextEl = document.getElementById("hint-text");
  if (hintTextEl) {
    hintTextEl.textContent = current.hint;
  }
}

function handleLetterGuess(letter, current) {
  const lower = letter.toLowerCase();
  if (!/[a-z]/.test(lower)) {
    setFeedback("Please enter a letter.", "error");
    return;
  }

  if (guessedLetters.includes(lower) || missedLetters.includes(lower)) {
    setFeedback(`You already tried '${letter.toUpperCase()}'.`, "error");
    return;
  }

  if (current.word.toLowerCase().includes(lower)) {
    guessedLetters.push(lower);
    renderMaskedCurrent();
    renderUsedLetters();
    setFeedback(
      `Correct! The letter '${letter.toUpperCase()}' is in the word.`,
      "success"
    );

    if (wordFullyRevealed(current.word, guessedLetters, revealedIndices)) {
      score += 10;
      scoreEl.textContent = score;
      correctWords.push(current.word);

      setTimeout(() => {
        currentIndex++;
        loadCurrentWord();
      }, 800);
    }
  } else {
    missedLetters.push(lower);
    renderUsedLetters();
    lives--;
    renderLives();
    setFeedback(
      `Sorry, '${letter.toUpperCase()}' is not in the word.`,
      "error"
    );

    if (lives <= 0) {
      finishGame();
    }
  }
}

function handleWordGuess(guess, current) {
  const cleanGuess = guess.trim().toLowerCase();
  if (!cleanGuess) {
    setFeedback("Please type a word.", "error");
    return;
  }

  const target = current.word.toLowerCase();

  if (cleanGuess === target) {
    score += 10;
    scoreEl.textContent = score;
    setFeedback(
      `Correct! The word is "${current.word.toUpperCase()}".`,
      "success"
    );


    revealedIndices = current.word
      .split("")
      .map((_, idx) => idx);
    renderMaskedCurrent();

    correctWords.push(current.word);

    setTimeout(() => {
      currentIndex++;
      loadCurrentWord();
    }, 800);
  } else {
    lives--;
    renderLives();
    setFeedback("Not correct. Try again!", "error");

    if (lives <= 0) {
      finishGame();
    }
  }
}

function skipQuestion() {
  skipCount++;

  // If skipped more than 2 questions, lose a life
  if (skipCount > 2) {
    lives--;
    renderLives();
    setFeedback("You skipped too many! Lost 1 life.", "error");

    if (lives <= 0) {
      finishGame();
      return;
    }
  } else {
    setFeedback(`Question skipped (${skipCount}/2 free skips used)`, "error");
  }

  // Move to next question after a short delay
  setTimeout(() => {
    currentIndex++;
    loadCurrentWord();
  }, 800);
}

function handleGuess() {
  const current = usedWords[currentIndex];
  if (!current) return;

  const raw = guessInput.value.trim();
  if (!raw) {
    setFeedback("Please type a letter or a word.", "error");
    return;
  }

  if (raw.length === 1) {
    handleLetterGuess(raw, current);
  } else {
    handleWordGuess(raw, current);
  }

  guessInput.value = "";
  guessInput.focus();
}

function finishGame() {
  showScreen(resultsScreen);

  finalScoreEl.textContent = score;

  const total = usedWords.length;
  const correct = correctWords.length;

  if (correctCountEl) correctCountEl.textContent = correct;
  if (totalCountEl) totalCountEl.textContent = total;


  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
  if (progressFillEl) {
    progressFillEl.style.width = percent + "%";
  }


  if (progressTextEl) {
    let msg = "Keep it up!";
    if (percent === 100) msg = "Perfect score!";
    else if (percent >= 70) msg = "Great job!";
    else if (percent >= 40) msg = "Nice try, keep practicing!";
    else msg = "Don't worry, try again and improve!";
    progressTextEl.textContent = msg;
  }


  correctListEl.innerHTML = "";
  incorrectListEl.innerHTML = "";

  const correctSet = new Set(correctWords);

  usedWords.forEach((entry) => {
    const li = document.createElement("li");
    li.className = "results-item";

    const icon = document.createElement("div");
    icon.className = "results-item-icon";

    const wordSpan = document.createElement("span");
    wordSpan.className = "results-item-word";
    wordSpan.textContent = entry.word.toUpperCase();

    const isCorrect = correctSet.has(entry.word);
    icon.textContent = isCorrect ? "✓" : "✕";

    li.appendChild(icon);
    li.appendChild(wordSpan);

    if (isCorrect) {
      correctListEl.appendChild(li);
    } else {
      incorrectListEl.appendChild(li);
    }
  });
}




startBtn.addEventListener("click", startGame);
submitBtn.addEventListener("click", handleGuess);

const skipBtn = document.getElementById("skip-question");
if (skipBtn) {
  skipBtn.addEventListener("click", skipQuestion);
}

guessInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    handleGuess();
  }
});

playAgainBtn.addEventListener("click", startGame);
backHomeBtn.addEventListener("click", () => showScreen(welcomeScreen));
