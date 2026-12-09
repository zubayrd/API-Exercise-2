const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function runLibraryExercise() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch library data (${response.status})`);
    }

    const data = await response.json()
    const books = data.books ?? []
    const authors = data.authors ?? []
    const loans = data.loans ?? []

    // TODO: Fetch all books and use filter() to keep only the Fantasy books
    const fantasyBooks = books.filter((book) => book.genre === "Fantasy")
    console.log("Fantasy books:", fantasyBooks);

    // TODO: Use sort() to order the books by rating, highest first
    const booksByRatingDesc = [...books].sort((a, b) => b.rating - a.rating)
    console.log("Books ordered by rating (highest first):", booksByRatingDesc);

    // TODO: Use find() to get the first book published before 1950
    const firstPre1950Book = books.find((book) => book.year < 1950)
    console.log("First book published before 1950:", firstPre1950Book);

    // TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
    const totalPages = books.reduce((sum, book) => sum + book.pages, 0);
    const averagePages = books.length > 0 ? Number((totalPages / books.length).toFixed(1)) : 0
    console.log("Average number of pages:", averagePages);

    // TODO: Fetch the authors and add an authorName property to each book using its authorId
    const authorById = new Map(authors.map((author) => [author.id, author.name]))
    const booksWithAuthorName = books.map((book) => ({
      ...book,
      authorName: authorById.get(book.authorId) ?? "Unknown Author",
    }))
    console.log("Books with authorName:", booksWithAuthorName);

    // TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
    const author6 = authors.find((author) => author.id === 6)
    const titlesByAuthor6 = books
      .filter((book) => book.authorId === 6)
      .map((book) => book.title);
    console.log(`Titles written by ${author6?.name ?? "Author 6"}:`, titlesByAuthor6);

    // TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed
    const member1Loans = loans.filter((loan) => loan.memberId === 1)
    console.log(`Member 1 has borrowed ${member1Loans.length} book(s).`, member1Loans)
  } catch (error) {
    console.error("Error running library exercise:", error);
  }
}

runLibraryExercise()
