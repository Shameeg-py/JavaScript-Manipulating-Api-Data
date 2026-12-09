const Base_Api_Url = "https://matthew-dean-brown.github.io/lifechoices_api/"


const runLibraryTasks = async () => {
  try {
    // 1. Fetch ONCE at the top
    const response = await fetch(Base_Api_Url);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();
    const books = data.books;
    const authors = data.authors;
    const loans = data.loans;

    // TODO: Fetch all books and use filter() to keep only the Fantasy books
    const checkGenre = books.filter((book) => book.genre === 'Fantasy');
    console.log("Fantasy books:", checkGenre);

   // TODO: Use sort() to order the books by rating, highest first
    const sortBook = [...books].sort((a,b)=> b.rating - a.rating);
    console.log(sortBook);
    
    // TODO: Use find() to get the first book published before 1950
    const bookDate = books.find((book)=>book.year <1950)
    console.log(bookDate);
    
   // TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
   const totalPages = books.reduce((sum, book) => sum + book.pages, 0);
    const averagePages = Number((totalPages / books.length).toFixed(1));
    console.log("Average pages:", averagePages);
    // TODO: Fetch the authors and add an authorName property to each book using its authorId
        const booksWithAuthor = books.map((book) => {
      const author = authors.find((a) => a.id === book.authorId);
      return {
        ...book,
        authorName: author ? author.name : "Unknown",
      };
    });
    console.log("Books with authorName:", booksWithAuthor);
// TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
    const author6 = authors.find((a) => a.id === 6);
    const author6Titles = books
      .filter((book) => book.authorId === author6.id)
      .map((book) => book.title);
    console.log(`Titles by ${author6.name}:`, author6Titles);
  // TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and loghow many books they have borrowed
    const memberLoans = loans.filter((loan) => loan.memberId === 1);
    console.log(`Member 1 borrowed ${memberLoans.length} books`);

  } catch (error) {
    console.error(error.message);
  }
};

runLibraryTasks();


//Hi Marker, i used 2 methods to code this, 1 to simplitfy the code on top and another that seperates them by question. ive commented the 1 out to prevent the code from running.


// const Base_Api_Url = "https://matthew-dean-brown.github.io/lifechoices_api/";

// // TODO: Fetch all books and use filter() to keep only the Fantasy books
// async function filterBooks() {
//   const responseData = await fetch(Base_Api_Url);
//   const data = await responseData.json();

//   const fantasyBooks = data.books.filter((book) => book.genre === "Fantasy");
//   console.log(`Filterd by Genre`, fantasyBooks);
// }
// filterBooks();

// // TODO: Use sort() to order the books by rating, highest first
// async function sortBooks() {
//   const responseData = await fetch(Base_Api_Url);
//   const data = await responseData.json();

//   const rateBooks = data.books.sort((a , b) => b.rating - a.rating );
//   console.log(`Sorted by Rating`, rateBooks);
// }
// sortBooks();

// // TODO: Use find() to get the first book published before 1950
// async function firstBook() {
//   const responseData = await fetch(Base_Api_Url);
//   const data = await responseData.json();

//   const findBook = data.books.find((book)=> book.year < 1950)
//   console.log(`First book before 1950`, findBook);
// }
// firstBook()

// // TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
// async function averagePage() {
//   const responseData = await fetch(Base_Api_Url);
//   const data = await responseData.json();

//   const reducePages = data.books.reduce((sum,book)=> sum+book.pages,0);
//   const average = Number((reducePages / data.books.length).toFixed(1));
//   console.log(`Average Pages`, average);
// }
// averagePage()

// // TODO: Fetch the authors and add an authorName property to each book using its authorId

// async function authorNames() {
//   const responseData = await fetch(Base_Api_Url);
//   const data = await responseData.json();

//   const booksAuthor = data.books.map((book)=>{
//     const author = data.authors.find((a)=> a.id === book.authorId);
//     return{
//       ...book,
//       authorName: author ? author.name : "Unknown" , 
//     };
//   });
//   console.log(`Books with the authors name`, booksAuthor);
// }
// authorNames()

// // TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titlesthey wrote
// async function getAuthorTitle(authorId) {
//   const responseData = await fetch(Base_Api_Url);
//   const data = await responseData.json();

//   const author = data.authors.find((a) => a.id ===authorId);
//   const title = data.books
//     .filter((book)=>book.authorId === authorId)
//   .map((book)=> book.title);

//   console.log(`Titles by ${author.name}:`, title);
// }
// getAuthorTitle(6)
// // TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and loghow many books they have borrowed
// async function getMemberLoanCount(memberId) {
//   const response = await fetch(Base_Api_Url);
//   const data = await response.json();

//   const memberLoans = data.loans.filter((loan) => loan.memberId === memberId);
//   console.log(` Member ${memberId} borrowed ${memberLoans.length} books`);
// }
// getMemberLoanCount(1);



