
const boardId = 1;

const bingoGrid = document.getElementById("bingo-grid");
const detailsPanel = document.getElementById("book-details");

// Get the squares belonging to this board.
const squares = bingoSquares
    .filter(square => square.boardId === boardId)
    .sort((a, b) => a.position - b.position);

// Get the current board information.
const board = bingoBoards.find(board => board.id === boardId);

// Display challenge dates.
document.getElementById("start-date").textContent = board.startDate;
document.getElementById("end-date").textContent = board.endDate;
document.getElementById("completed-date").textContent =
    board.completedDate || "Not completed yet";

// Calculate remaining squares.
const challengeSquares = squares.filter(square => !square.freeSpace);
const completedSquares = challengeSquares.filter(square =>
    getBookById(square.bookId)
).length;
const remainingSquares = challengeSquares.length - completedSquares;

document.getElementById("squares-remaining").textContent =
    `${remainingSquares} of ${challengeSquares.length} squares remaining`;

// Calculate completed bingo lines.
const bingoLinePositions = [
    // Horizontal lines
    [1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10],
    [11, 12, 13, 14, 15],
    [16, 17, 18, 19, 20],
    [21, 22, 23, 24, 25],

    // Vertical lines
    [1, 6, 11, 16, 21],
    [2, 7, 12, 17, 22],
    [3, 8, 13, 18, 23],
    [4, 9, 14, 19, 24],
    [5, 10, 15, 20, 25],

    // Diagonal lines
    [1, 7, 13, 19, 25],
    [5, 9, 13, 17, 21]
];

const completedLines = bingoLinePositions.filter(line =>
    line.every(position => {
        const square = squares.find(square => square.position === position);
        return square && (
            square.freeSpace || getBookById(square.bookId)
        );
    })
).length;

document.getElementById("bingo-lines").textContent =
    `${completedLines} of ${bingoLinePositions.length} lines completed`;

// Generate the cards.
squares.forEach(square => {
    const book = getBookById(square.bookId);

    const card = document.createElement("div");
    card.className = "flip-card";

    if (book || square.freeSpace) {
        card.classList.add("completed");
    } else {
        card.classList.add("incomplete");
    }

    card.dataset.squareId = square.id;

    const backContent = square.freeSpace
        ? "Free Space"
        : book
            ? book.title
            : "Challenge not complete yet";

    card.innerHTML = `
        <div class="flip-card-inner">
            <div class="flip-card-front">
                <h2>${square.prompt}</h2>
            </div>
            <div class="flip-card-back">
                <h2>${backContent}</h2>
            </div>
        </div>
    `;

    // LEFT CLICK: Only one card can be selected at a time.
    card.addEventListener("click", () => {
        const wasSelected = card.classList.contains("is-selected");

        document.querySelectorAll(".flip-card").forEach(otherCard => {
            otherCard.classList.remove("is-selected");
        });

        if (wasSelected) {
            detailsPanel.innerHTML = `
                <h2>Select a challenge</h2>
                <p>Click a bingo card to see the book details.</p>
            `;
            return;
        }

        card.classList.add("is-selected");

        if (square.freeSpace) {
            detailsPanel.innerHTML = `
                <h2>Free Space</h2>
                <p>No book required!</p>
            `;
            return;
        }

        if (!book) {
            detailsPanel.innerHTML = `
                <h2>${square.prompt}</h2>
                <p>Challenge not complete yet</p>
            `;
            return;
        }

        detailsPanel.innerHTML = `
            <h2>${square.prompt}</h2>
            <h3>${book.title}</h3>
            <p>${book.author}</p>
            <p>${"⭐".repeat(book.rating)}</p>
            <p>${book.review}</p>
        `;
    });

    // RIGHT CLICK: Toggle only this card.
    card.addEventListener("contextmenu", event => {
        event.preventDefault();
        card.classList.toggle("is-selected");
    });

    bingoGrid.appendChild(card);
});
