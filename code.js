"use strict";
let myLibrary = [];

function Book(title, author, read) {
  if (!new.target) {
    throw new Error("Book Function used without new");
  }
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.read = read;
}

function addABook(title, author, read) {
  let newBook = new Book(title, author, read);
  myLibrary.push(newBook);
}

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