const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "X";
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];

const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

cells.forEach((cell, index) => {
  cell.addEventListener("click", () => handleClick(cell, index));
});

function handleClick(cell, index) {
  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  if (currentPlayer === "X") {
  cell.innerHTML = `
    <svg viewBox="0 0 100 100" class="mark">
      <line x1="20" y1="20" x2="80" y2="80" />
      <line x1="80" y1="20" x2="20" y2="80" />
    </svg>
  `;
} else {
  cell.innerHTML = `
    <svg viewBox="0 0 100 100" class="mark">
      <circle cx="50" cy="50" r="30" />
    </svg>
  `;
}

  checkResult();
}

function checkResult() {
  let roundWon = false;

  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      roundWon = true;
      highlightWinningCells(pattern); // 🔥 call here
      break;
    }
  }

  if (roundWon) {
    statusText.textContent = `Player ${currentPlayer} WINS 🎉`;
    statusText.classList.add("win");
    gameActive = false;
    return;
  }

  if (!board.includes("")) {
    statusText.textContent = "It's a draw 😐";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

restartBtn.addEventListener("click", () => {
  board = ["", "", "", "", "", "", "", "", ""];
  cells.forEach(cell => {
    cell.textContent = "";
    cell.style.background = "#f1f1f1";
    cell.style.transform = "scale(1)";
  });
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's turn";
  statusText.classList.remove("win");
});

function highlightWinningCells(pattern) {
  pattern.forEach(index => {
    cells[index].style.background = "#caffbf";
    cells[index].style.transform = "scale(1.1)";
  });
}