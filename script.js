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
    for (let book of library){
        if(!shelf){
            return;
        }
        const bookCard = document.createElement("div");
        bookCard.classList.add("card");

        const title = document.createElement("p");
        title.textContent="Title: "+book.title;

        const author = document.createElement("p");
        author.textContent="Author: "+book.author;

        const pages = document.createElement("p");
        pages.textContent="Number of pages: "+book.pages;

        const hasRead = document.createElement("p");
        hasRead.textContent="Read: "+book.hasRead;

        const notes = document.createElement("p");
        notes.textContent="Additional information: "+book.notes;

        bookCard.append(title, author, pages, hasRead, notes);
        shelf.append(bookCard);
    }
    
}

showLibrary();