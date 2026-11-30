
const readingList = document.getElementById("reading-list");
const bookTally = document.getElementById("book-tally");

// Update the book count.
bookTally.textContent = books.length;

// Generate the reading list.
books.forEach(book => {

    const entry = document.createElement("details");
    entry.className = "reading-entry";

    entry.innerHTML = `
        <summary>${book.title}</summary>

        <div class="book-info">
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Rating:</strong> ${"⭐".repeat(book.rating)}</p>
            <p><strong>Review:</strong> ${book.review}</p>
        </div>
    `;

    readingList.appendChild(entry);
});
