const colors = ["green", "red", "yellow", "blue"];
let gameSequence = [];
let userSequence = [];
let level = 0;
let started = false;

const buttons = document.querySelectorAll(".btn");
const startBtn = document.getElementById("start-btn");
const levelDisplay = document.getElementById("level");

startBtn.addEventListener("click", startGame);

buttons.forEach(btn => {
  btn.addEventListener("click", () => handleUserClick(btn.id));
});

function startGame() {
  gameSequence = [];
  userSequence = [];
  level = 0;
  started = true;
  levelDisplay.textContent = "Level: 0";
  nextSequence();
}

function nextSequence() {
  userSequence = [];
  level++;
  levelDisplay.textContent = "Level: " + level;
  const randomColor = colors[Math.floor(Math.random() * 4)];
  gameSequence.push(randomColor);

  // Show sequence flashes
  let delay = 0;
  gameSequence.forEach(color => {
    setTimeout(() => flashColor(color), delay);
    delay += 600;
  });
}

function flashColor(color) {
  const btn = document.getElementById(color);
  btn.classList.add("flash");
  setTimeout(() => btn.classList.remove("flash"), 300);
}

function handleUserClick(color) {
  if (!started) return;

  userSequence.push(color);
  flashColor(color);
  checkAnswer(userSequence.length - 1);
}

function checkAnswer(currentIndex) {
  if (userSequence[currentIndex] !== gameSequence[currentIndex]) {
    gameOver();
    return;
  }

  if (userSequence.length === gameSequence.length) {
    setTimeout(nextSequence, 1000);
  }
}

function gameOver() {
  levelDisplay.textContent = "Game Over! Press Start to play again.";
  started = false;
  document.body.style.backgroundColor = "#8b0000";
  setTimeout(() => {
    document.body.style.backgroundColor = "#222";
  }, 500);
}
