let library = [{title: "The Hobbit", author: "J. R. R. Tolkien", pages: 295, hasRead: "no", notes: "A classic novel"}];

const shelf = document.querySelector(".shelf");

function Book(title, author, pages, hasRead, notes){
    if(!new.target){
        throw Error("You must use the new keyword");
    }
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.hasRead = hasRead;
    this.notes = notes;
}

function addBookToLibrary(title, author, pages, hasRead, notes){
    const newBook = new Book(title, author, pages, hasRead, notes);
    library.push(newBook);
}

function showLibrary(){
    const bookCard = document.createElement("div");
    bookCard.classList.add("card");
    bookCard.append(
        document.createElement("p").textContent="Title: "+library[0].title,
        document.createElement("p").textContent="Author: "+library[0].author,
        document.createElement("p").textContent="Number of pages: "+library[0].pages,
        document.createElement("p").textContent="Read: "+library[0].hasRead,
        document.createElement("p").textContent="Additional information: "+library[0].notes
    );
    shelf.append(bookCard);
}

showLibrary();