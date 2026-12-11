# 📚 Library

A simple browser-based library application built with **HTML, CSS, and Vanilla JavaScript**. The application allows users to manage a personal book collection by adding books, removing them, and tracking their reading status.

![Project Screenshot](./odin-library.png)

## Features

- **Add Books:** Add books by providing their title, author, number of pages, and reading status.
- **View Books:** Display all books in your library as individual cards.
- **Delete Books:** Remove books from your collection.
- **Update Reading Status:** Toggle a book's status between Read and Not Read.
- **Unique Book IDs:** Each book receives a unique identifier using `crypto.randomUUID()`.
- **Form Validation:** Ensure required book information is provided.

## Built With

- HTML5
- CSS3
- JavaScript (Vanilla JS)

## Key Concepts Practiced

This project helped me practise and strengthen my understanding of:

- JavaScript constructors and object creation.
- Object properties and prototypes.
- Arrays and array methods, including `findIndex()`, `map()`.
- DOM manipulation and dynamic HTML rendering.
- Event handling and event delegation.
- Data attributes (`data-id`).
- Form submission and input handling.
- Managing application state and keeping the UI synchronized with data.

## Getting Started

### Run Locally

1. Clone the repository:

   ```bash
   git clone 'git@github.com:mwalania/library.git'
   ```

2. Navigate into the project directory:

   ```bash
   cd library
   ```

3. Open `index.html` in your browser.

No additional dependencies or installations are required.

## Future Improvements

- Persist books using `localStorage` so the collection survives page reloads.
- Improve form validation and user feedback.
- Add book search and filtering functionality.
- Improve accessibility and responsive design.

## Acknowledgements

Project inspired by [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-library).

---

**Author:** Lazarus Mutua

