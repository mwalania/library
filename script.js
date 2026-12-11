const booksContainer = document.getElementById("book-cards");
const addBookBtn = document.getElementById("add-book")
const deleteBtn = document.getElementById("delete");
const changeStatusBtn = document.getElementById("change-status");

const myLibrary = [];

function Book(title, author, pages, read_status){
  if(!new.target){
    throw Error('This constructor must be called with the new keyword');
  }

  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read_status = read_status;
}

Book.prototype.info = function(){
    console.log(`${this.id} : ${this.title} by ${this.author} has ${this.pages} pages and it is ${this.read_status}`);
}

function addBookToLibrary(title, author, pages, read_status){
  const book = new Book(title, author, pages, read_status);
  myLibrary.push(book);
}

addBookToLibrary("Kigogo", "Pauline Kea", 189, true);
addBookToLibrary("Blossoms of the Savanna", "Henry Ole Kulet", 111, false);
addBookToLibrary("Chozi la Heri", "Asumpta K Matei", 193, true);

// console.log(myLibrary)
function displayBooks() {
  // This prevents duplicates incase the function is called twice
  booksContainer.innerHTML = "";

  myLibrary.forEach((book) => {
    booksContainer.innerHTML += `
    <div class="book-card">
      <p class="book-id">Id: ${book.id}</p>
      <p class="book-title">Title: ${book.title}</p>
      <p class="author-name">Author: ${book.author}</p>
      <p class="pages">Pages: ${book.pages}</p>
      <p class="read-status">Status: ${book.read_status ? "Read" : "Not Read"}</p>
      <button class="remove-book-btn btn">Delete</button>
      <button class="change-status-btn btn">Change Read Status</button>
    </div>
    `
  });
}

displayBooks();
displayBooks();