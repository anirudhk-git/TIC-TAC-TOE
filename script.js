// Get the HTML elements that JavaScript needs to work with.
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart-button");

// This array stores the value in each of the nine board positions.
let board = ["", "", "", "", "", "", "", "", ""];

// X starts the game.
let currentPlayer = "X";
let gameActive = true;

// Each group of three numbers represents a possible winning line.
const winningCombinations = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal
    [2, 4, 6]  // Other diagonal
];

// Handle a click on one of the nine cells.
function handleCellClick(event) {
    const clickedCell = event.target;
    const cellIndex = Number(clickedCell.dataset.index);

    // Ignore the move if the game has ended or the cell is occupied.
    if (!gameActive || board[cellIndex] !== "") {
        return;
    }

    // Save the current player's mark in the board array.
    board[cellIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());
    clickedCell.disabled = true;

    // Check whether this move wins the game.
    const winningLine = checkWinner();

    if (winningLine) {
        statusText.textContent = `Player ${currentPlayer} wins!`;
        gameActive = false;

        // Highlight the three cells that made the winning line.
        winningLine.forEach(function (index) {
            cells[index].classList.add("winner");
        });
        return;
    }

    // If there are no empty spaces and nobody won, the game is a draw.
    if (checkDraw()) {
        statusText.textContent = "It's a draw!";
        gameActive = false;
        return;
    }

    // Change to the other player.
    switchPlayer();
}

// Return the winning combination if the current board has one.
function checkWinner() {
    for (let i = 0; i < winningCombinations.length; i++) {
        const combination = winningCombinations[i];
        const a = combination[0];
        const b = combination[1];
        const c = combination[2];

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            return combination;
        }
    }

    return null; // No winner yet.
}

// Check whether every cell has been filled.
function checkDraw() {
    return board.every(function (cell) {
        return cell !== "";
    });
}

// Switch between X and O and update the message.
function switchPlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

// Clear the board and prepare a new game.
function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    statusText.textContent = "Player X's turn";

    // Clear every cell and remove the styles from the previous game.
    cells.forEach(function (cell) {
        cell.textContent = "";
        cell.disabled = false;
        cell.classList.remove("x", "o", "winner");
    });
}

// Add a click event listener to each cell.
cells.forEach(function (cell) {
    cell.addEventListener("click", handleCellClick);
});

// Add a click event listener to the restart button.
restartButton.addEventListener("click", restartGame);
