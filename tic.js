
let currentPlayer = "X";
let game = true;
const statusText = document.getElementById("status");
const cells = document.querySelectorAll(".cell");

const winningCombinations = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function playMove(index) {
  const cellElement = cells[index];
  if (cellElement.textContent || !game) return;

  cellElement.textContent = currentPlayer;
  cellElement.classList.add(currentPlayer === 'X' ? 'player-x' : 'player-o');

  const winningCombo = checkWinner();
  if (winningCombo) {
    statusText.textContent = `Player ${currentPlayer} Wins!`;
    game = false;
    winningCombo.forEach(i => cells[i].classList.add("winner-cell"));
    return;
  }

  if (checkDraw()) {
    statusText.textContent = "It's a Draw!";
    game = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {
  for (let combo of winningCombinations) {
    if (combo.every(i => cells[i].textContent === currentPlayer)) return combo;
  }
  return null;
}

function checkDraw() {
  return [...cells].every(cell => cell.textContent !== '');
}

function response(action) {
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('player-x', 'player-o', 'winner-cell');
  });
  game = true;
  currentPlayer = action === 'new' ? 'X' : currentPlayer;
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}


