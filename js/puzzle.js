const puzzleContainer = document.getElementById("puzzleContainer");
const closePuzzle = document.getElementById("closePuzzle");
const puzzleGrid = document.getElementById("puzzleGrid");

let puzzleOrder = [];
let selectedPiece = null;
let puzzleSolved = false;

function buildPuzzle() {
    puzzleGrid.innerHTML = "";
    puzzleSolved = false;
    selectedPiece = null;

    puzzleOrder = [0,1,2,3,4,5,6,7,8];

    do {
        shuffleArray(puzzleOrder);
    } while (isSolved(puzzleOrder));

    puzzleOrder.forEach((pieceIndex, slotIndex) => {
        const piece = document.createElement("div");
        piece.className = "puzzlePiece";
        piece.dataset.piece = pieceIndex;
        piece.dataset.slot = slotIndex;

        const col = pieceIndex % 3;
        const row = Math.floor(pieceIndex / 3);
        piece.style.backgroundPosition = `${col * 50}% ${row * 50}%`;

        piece.addEventListener("click", () => onPieceClick(piece));

        puzzleGrid.appendChild(piece);
    });
}

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

function isSolved(arr) {
    return arr.every((val, idx) => val === idx);
}

function onPieceClick(piece) {
    if (puzzleSolved) return;

    if (!selectedPiece) {
        selectedPiece = piece;
        piece.classList.add("selected");
        return;
    }

    if (selectedPiece === piece) {
        piece.classList.remove("selected");
        selectedPiece = null;
        return;
    }

    swapPieces(selectedPiece, piece);

    selectedPiece.classList.remove("selected");
    selectedPiece = null;

    checkSolved();
}

function swapPieces(a, b) {
    const slotA = a.dataset.slot;
    const slotB = b.dataset.slot;

    const bgA = a.style.backgroundPosition;
    const bgB = b.style.backgroundPosition;

    const pieceA = a.dataset.piece;
    const pieceB = b.dataset.piece;

    a.style.backgroundPosition = bgB;
    b.style.backgroundPosition = bgA;

    a.dataset.piece = pieceB;
    b.dataset.piece = pieceA;
}

function checkSolved() {
    const pieces = Array.from(puzzleGrid.children);
    const solved = pieces.every((p, idx) => Number(p.dataset.piece) === idx);

    if (solved) {
        puzzleSolved = true;
        pieces.forEach(p => p.classList.add("solved"));

        if (typeof unlockAchievement === "function") {
            unlockAchievement("puzzle", "Armaste el recuerdo");
        }

        setTimeout(() => {
            puzzleContainer.classList.remove("show");
            openScroll("¡Excelente!\n\nOtra aventura completada, ellas dos estando juntas por siempre... .");
        }, 900);
    }
}

function openPuzzle() {
    mapContainer.classList.remove("show");
    chestIcon.classList.remove("show");
    puzzleContainer.classList.add("show");
    buildPuzzle();
}

closePuzzle.addEventListener("click", (e) => {
    e.stopPropagation();
    puzzleContainer.classList.remove("show");
    mapContainer.classList.add("show");
    chestIcon.classList.add("show");
});