
// ==========================================
// MASTER BOOK LIST
// Add each book only once.
// ==========================================


const books = [
    {
        id: 1,
        title: "Lights Out",
        author: "Navessa Allen",
        rating: 5,
        review: ""
    },
    {
        id: 2,
        title: "Harry Potter and the Philosopher's Stone (Reread)",
        author: "JK Rowling",
        rating: 5,
        review: ""
    },
    {
        id: 3,
        title: "Harry Potter and the Chamber of Secrets (Reread)",
        author: "JK Rowling",
        rating: 5,
        review: ""
    },
    {
        id: 4,
        title: "Harry Potter and the Prisoner of Azkaban (Reread)",
        author: "JK Rowling",
        rating: 5,
        review: ""
    },
    {
        id: 5,
        title: "Harry Potter and the Goblet of Fire (Reread)",
        author: "JK Rowling",
        rating: 5,
        review: ""
    },
    {
        id: 6,
        title: "Harry Potter and the Order of the Phoenix (Reread)",
        author: "JK Rowling",
        rating: 5,
        review: ""
    },
    {
        id: 7,
        title: "Harry Potter and the Half-Blood Prince (Reread)",
        author: "JK Rowling",
        rating: 5,
        review: ""
    },
    {
        id: 8,
        title: "Harry Potter and the Deathly Hallows (Reread)",
        author: "JK Rowling",
        rating: 5,
        review: ""
    },
    {
        id: 9,
        title: "Manacled",
        author: "SenLinYu",
        rating: 5,
        review: ""
    },
    {
        id: 10,
        title: "A Court of Thorns and Roses",
        author: "Sarah J. Maas",
        rating: 5,
        review: ""
    },
    {
        id: 11,
        title: "A Court of Mist and Fury",
        author: "Sarah J. Maas",
        rating: 5,
        review: ""
    },
    {
        id: 12,
        title: "A Court of Wings and Ruin",
        author: "Sarah J. Maas",
        rating: 5,
        review: ""
    },
    {
        id: 13,
        title: "A Court of Frost and Starlight",
        author: "Sarah J. Maas",
        rating: 5,
        review: ""
    },
    {
        id: 14,
        title: "A Court of Silver Flames",
        author: "Sarah J. Maas",
        rating: 5,
        review: ""
    },
    {
        id: 15,
        title: "Good Omens",
        author: "Terry Pratchett & Neil Gaiman",
        rating: 5,
        review: ""
    },
    {
        id: 16,
        title: "Animal Farm",
        author: "George Orwell",
        rating: 5,
        review: ""
    },
    {
        id: 17,
        title: "The Power",
        author: "Naomi Alderman",
        rating: 5,
        review: ""
    },
    {
        id: 18,
        title: "The Hitchhiker's Guide to the Galaxy",
        author: "Douglas Adams",
        rating: 5,
        review: ""
    }
];



// ==========================================
// BINGO BOARDS
// Each board has its own unique ID.
// ==========================================

const bingoBoards = [
    {
        id: 1,
        name: "2026–2027 Reading Bingo",
        year: 2026,
        startDate: "1 May 2026",
        endDate: "1 May 2027",
        completedDate: null
    }
];


// ==========================================
// BINGO SQUARES
// Each square belongs to a board.
// bookId links it to the master book list.
// Use null when the square is incomplete.
// ==========================================

const bingoSquares = [

    // 2026 READING BINGO - ROW 1
    { id: 1, boardId: 1, position: 1, prompt: "Dystopian", bookId: 17 },
    { id: 2, boardId: 1, position: 2, prompt: "Fake Dating", bookId: null },
    { id: 3, boardId: 1, position: 3, prompt: "Spring Setting", bookId: null },
    { id: 4, boardId: 1, position: 4, prompt: "LGBTQ Character", bookId: null },
    { id: 5, boardId: 1, position: 5, prompt: "Oldest Book on your TBR", bookId: 18 },

    // ROW 2
    { id: 6, boardId: 1, position: 6, prompt: "Fated Mates", bookId: null },
    { id: 7, boardId: 1, position: 7, prompt: "Summer Setting", bookId: null },
    { id: 8, boardId: 1, position: 8, prompt: "Space Opera", bookId: null },
    { id: 9, boardId: 1, position: 9, prompt: "Made you LOL", bookId: 15 },
    { id: 10, boardId: 1, position: 10, prompt: "Finish a Series (4+)", bookId: 5 },

    // ROW 3
    { id: 11, boardId: 1, position: 11, prompt: "Banned Book", bookId: 16 },
    { id: 12, boardId: 1, position: 12, prompt: "Cozy Fantasy", bookId: null },
    { id: 13, boardId: 1, position: 13, prompt: "Free Space", bookId: null, freeSpace: true },
    { id: 14, boardId: 1, position: 14, prompt: "Friends to Lovers", bookId: null },
    { id: 15, boardId: 1, position: 15, prompt: "Made you Cry", bookId: null },

    // ROW 4
    { id: 16, boardId: 1, position: 16, prompt: "A Debut Author", bookId: null },
    { id: 17, boardId: 1, position: 17, prompt: "A Self Published Author", bookId: null },
    { id: 18, boardId: 1, position: 18, prompt: "Enemies to Lovers", bookId: 9 },
    { id: 19, boardId: 1, position: 19, prompt: "Fall Setting", bookId: null },
    { id: 20, boardId: 1, position: 20, prompt: "High Fantasy", bookId: null },

    // ROW 5
    { id: 21, boardId: 1, position: 21, prompt: "Winter Setting", bookId: null },
    { id: 22, boardId: 1, position: 22, prompt: "Newest Book on your TBR", bookId: null },
    { id: 23, boardId: 1, position: 23, prompt: "Buddy Read", bookId: 10 },
    { id: 24, boardId: 1, position: 24, prompt: "Classic Fairy Tale", bookId: null },
    { id: 25, boardId: 1, position: 25, prompt: "Second Chance", bookId: null }
];


// ==========================================
// MONTHLY READING CHALLENGES
// ==========================================

const monthlyChallenges = [
    {
        id: 1,
        name: "November 2026",
        prompt: "Read a book with a dystopian setting"
    }
];


// ==========================================
// CHALLENGE ENTRIES
// Connect books to monthly challenges.
// A book can appear in multiple entries.
// ==========================================

const challengeEntries = [
    {
        challengeId: 1,
        bookId: 1
    }
];


// ==========================================
// HELPER FUNCTION
// Find a book using its ID.
// ==========================================

function getBookById(bookId) {
    return books.find(book => book.id === bookId);
}
