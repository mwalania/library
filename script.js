const booksContainer = document.getElementById("book-cards");
const addBookBtn = document.getElementById("add-book")
const deleteBtn = document.getElementById("delete");
const bookForm = document.getElementById("book-form");
const changeStatusBtn = document.getElementById("change-status");
const formContainer = document.querySelector(".form-wrapper");
const closeFormIcon = document.getElementById("close-form");
const cancelFormBtn = document.querySelector(".cancel-btn");
const addBookFormBtn = document.querySelector(".add-btn");

const titleInput = document.getElementById("book-title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const readStatus = document.getElementById("status");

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
    <div class="book-card" data-id="${book.id}">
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


// displayBooks();

const openForm = () => {
  formContainer.hidden = false;
}

const closeForm = () => {
  formContainer.hidden = true;
}

const resetForm = () => {
  titleInput.value = "";
  authorInput.value = "";
  pagesInput.value = "";
  readStatus.checked = false;
}

addBookBtn.addEventListener("click", openForm);
cancelFormBtn.addEventListener("click", () => {
  closeForm();
  resetForm();
});
closeFormIcon.addEventListener("click", () => {
  closeForm();
  resetForm();
});

booksContainer.addEventListener("click", (e) => {
  const bookCard = e.target.closest(".book-card");
  if (!bookCard) return;

  const bookId = bookCard.dataset.id;
  const bookIndex = myLibrary.findIndex((book) => book.id === bookId);
  if (bookIndex === -1) return;
  
  if (e.target.classList.contains("remove-book-btn")) {
    myLibrary.splice(bookIndex, 1);
    displayBooks();
  }
  else if (e.target.classList.contains("change-status-btn")) {
    myLibrary[bookIndex].read_status = myLibrary[bookIndex].read_status === true
    ? false
    : true
    ;
    displayBooks();
  }
});

bookForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const bookTitle = titleInput.value;
  const author = authorInput.value;
  const pages = Number(pagesInput.value);
  const status = readStatus.checked;

  addBookToLibrary(bookTitle, author, pages, status);
  displayBooks();
  closeForm();
  resetForm();
})


displayBooks();