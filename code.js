const myLibrary = [];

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
  newBook = new Book(title, author, read);
  myLibrary.push(newBook);
}