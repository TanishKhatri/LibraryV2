"use strict";
let myLibrary = [];

class Book {
  constructor(title,author,read) {
    this.title = title;
    this.author = author;
    this.read = read;
  }
}

function addABook(title, author, read) {
  let newBook = new Book(title, author, read);
  myLibrary.push(newBook);
}

//Controls errorMessage Functionality
function errorMessageController() {
  const titleInput = document.querySelector("#titleInput");
  const authorInput = document.querySelector("#authorInput");
  const errorMessage = document.querySelector(".errorMessage");

  titleInput.addEventListener("input", () => {
    if(titleInput.validity.valueMissing) {
      errorMessage.textContent = `Title cannot be Empty!`;
      errorMessage.classList.remove("hidden");
    } else {
      errorMessage.textContent = "";
      errorMessage.classList.add("hidden");
    }
  });

  authorInput.addEventListener("input", () => {
    if(authorInput.validity.valueMissing) {
      errorMessage.textContent = `Author cannot be Empty!`;
      errorMessage.classList.remove("hidden");
    } else {
      errorMessage.textContent = "";
      errorMessage.classList.add("hidden");
    }
  });
}

errorMessageController();

function addABookButtonListener() {
  let addCardButton = document.querySelector(".addCard");
  let formDialog = document.querySelector("#addABookForm");
  console.log(addCardButton);
  console.log(formDialog);

  addCardButton.addEventListener("click", () => {
    formDialog.showModal();
  });

  let submitButton = document.querySelector(".submit");
  submitButton.addEventListener("click", () => {
    let titleInput = document.querySelector("#titleInput");
    let authorInput = document.querySelector("#authorInput");
    let readInput = document.querySelector("#readInput");

    if (!(titleInput.checkValidity() && authorInput.checkValidity() && readInput.checkValidity())) {
      return;
    }

    addABook(titleInput.value, authorInput.value, readInput.checked);
    addTheBooksToBookGrid();
    formDialog.close();
    titleInput.value = "";
    authorInput.value = "";
    readInput.checked = false;
  });
}

function addTheBooksToBookGrid() {
  let bookGrid = document.querySelector(".bookGrid");
  bookGrid.querySelectorAll(".book").forEach(book => book.remove());
  let addBookButton = document.querySelector(".addCard");
  for(let book of myLibrary) {
    let newBookTemplate = document.querySelector(".bookTemplate");
    let newBook = newBookTemplate.content.cloneNode(true);
    let title = newBook.querySelector(".title");
    title.textContent = book.title;
    let author = newBook.querySelector(".author");
    author.textContent = book.author;
    let readToggle = newBook.querySelector(".readToggle");

    if (!book.read) {
      readToggle.classList.add("unread");
    }

    readToggle.addEventListener("click", () => {
      readToggle.classList.toggle("unread");
    });

    let trash = newBook.querySelector(".trash");

    addBookButton.before(newBook);
  
    console.log(trash);
    trash.addEventListener("click", (e)=> {
      console.log(myLibrary);
      const index = myLibrary.indexOf(book);
      myLibrary.splice(index, 1);
      console.log(myLibrary);
      e.target.closest(".book").remove();
    });
  }
}

addABookButtonListener();