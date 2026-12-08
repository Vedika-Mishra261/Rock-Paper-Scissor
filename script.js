const choices = ["rock", "paper", "scissors"];

const emojis = {
  rock: "🪨",
  paper: "📄",
  scissors: "✂️",
};

const playerMoveEl = document.getElementById("player-move");
const computerMoveEl = document.getElementById("computer-move");
const resultEl = document.getElementById("result");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const drawScoreEl = document.getElementById("draw-score");
const choiceButtons = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("reset-btn");

let playerScore = 0;
let computerScore = 0;
let drawScore = 0;

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function getResult(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return "draw";
  }

  if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    return "win";
  }

  return "lose";
}

function showMove(element, choice) {
  element.textContent = emojis[choice];
  element.classList.remove("pop");
  void element.offsetWidth;
  element.classList.add("pop");
}

function bumpScore(element) {
  element.classList.remove("bump");
  void element.offsetWidth;
  element.classList.add("bump");
}

function showResult(result) {
  resultEl.classList.remove("win", "lose", "draw");

  if (result === "win") {
    resultEl.textContent = "You Win!";
    resultEl.classList.add("win");
  } else if (result === "lose") {
    resultEl.textContent = "You Lose!";
    resultEl.classList.add("lose");
  } else {
    resultEl.textContent = "It's a Draw!";
    resultEl.classList.add("draw");
  }
}

function updateScores(result) {
  if (result === "win") {
    playerScore++;
    playerScoreEl.textContent = playerScore;
    bumpScore(playerScoreEl);
  } else if (result === "lose") {
    computerScore++;
    computerScoreEl.textContent = computerScore;
    bumpScore(computerScoreEl);
  } else {
    drawScore++;
    drawScoreEl.textContent = drawScore;
    bumpScore(drawScoreEl);
  }
}

function playRound(playerChoice) {
  const computerChoice = getComputerChoice();

  showMove(playerMoveEl, playerChoice);
  showMove(computerMoveEl, computerChoice);

  const result = getResult(playerChoice, computerChoice);
  showResult(result);
  updateScores(result);
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  drawScore = 0;

  playerScoreEl.textContent = "0";
  computerScoreEl.textContent = "0";
  drawScoreEl.textContent = "0";

  playerMoveEl.textContent = "❔";
  computerMoveEl.textContent = "❔";

  resultEl.textContent = "Make your move to start the game.";
  resultEl.classList.remove("win", "lose", "draw");
}

choiceButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    playRound(button.dataset.choice);
  });
});

resetBtn.addEventListener("click", resetGame);
